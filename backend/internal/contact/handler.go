// Package contact handles contact-form submissions. Messages are logged,
// emailed via Resend when configured, and optionally forwarded to a
// Slack/Discord-style webhook.
package contact

import (
	"bytes"
	"encoding/json"
	"fmt"
	"log/slog"
	"net/http"
	"net/mail"
	"strings"
	"time"
)

// EmailConfig enables email delivery of contact messages. SMTP (e.g.
// Gmail app password) takes priority when configured; Resend is the
// alternative transport.
type EmailConfig struct {
	ResendAPIKey     string // https://resend.com API key
	SMTP             SMTPConfig
	To               string // recipient inbox
	From             string // Resend sender address; SMTP always sends as SMTP.User
	FromName         string // display name for SMTP sender
	SendConfirmation bool   // also send an auto-reply to the visitor
	SiteURL          string // shown in the email footer
}

// SMTPConfig holds SMTP relay credentials.
type SMTPConfig struct {
	Host string
	Port string
	User string
	Pass string
}

type Handler struct {
	webhookURL string
	email      EmailConfig
	http       *http.Client
}

type Message struct {
	Name    string `json:"name"`
	Email   string `json:"email"`
	Subject string `json:"subject"`
	Body    string `json:"message"`
}

func NewHandler(webhookURL string, email EmailConfig) *Handler {
	return &Handler{
		webhookURL: webhookURL,
		email:      email,
		http:       &http.Client{Timeout: 10 * time.Second},
	}
}

func (h *Handler) Submit(w http.ResponseWriter, r *http.Request) {
	var msg Message
	r.Body = http.MaxBytesReader(w, r.Body, 16*1024)
	if err := json.NewDecoder(r.Body).Decode(&msg); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid JSON body"})
		return
	}

	if errs := validate(msg); len(errs) > 0 {
		writeJSON(w, http.StatusUnprocessableEntity, map[string]any{"errors": errs})
		return
	}

	slog.Info("contact message received",
		"name", msg.Name, "email", msg.Email, "subject", msg.Subject)

	if h.emailEnabled() {
		if err := h.sendEmail(msg); err != nil {
			slog.Error("contact email delivery failed", "error", err)
			// Fall through: webhook/logs still carry the message.
		}
		if h.email.SendConfirmation {
			if err := h.sendConfirmation(msg); err != nil {
				slog.Error("confirmation email failed", "error", err)
			} else {
				slog.Info("confirmation email sent", "to", msg.Email)
			}
		}
	}

	if h.webhookURL != "" {
		if err := h.forward(msg); err != nil {
			slog.Error("contact webhook forward failed", "error", err)
			// Message is already logged; don't fail the user request.
		}
	}

	writeJSON(w, http.StatusAccepted, map[string]string{"status": "received"})
}

func validate(m Message) map[string]string {
	errs := map[string]string{}
	if strings.TrimSpace(m.Name) == "" {
		errs["name"] = "name is required"
	}
	if _, err := mail.ParseAddress(m.Email); err != nil {
		errs["email"] = "valid email is required"
	}
	if len(strings.TrimSpace(m.Body)) < 10 {
		errs["message"] = "message must be at least 10 characters"
	}
	if len(m.Body) > 5000 {
		errs["message"] = "message must be under 5000 characters"
	}
	return errs
}

func (h *Handler) emailEnabled() bool {
	return h.smtp().enabled() || h.email.ResendAPIKey != ""
}

func (h *Handler) smtp() smtpSettings {
	return smtpSettings(h.email.SMTP)
}

// sendEmail delivers the message to the configured inbox, with Reply-To
// set to the visitor so replies go straight back to them.
func (h *Handler) sendEmail(m Message) error {
	subject := strings.TrimSpace(m.Subject)
	if subject == "" {
		subject = "Portfolio contact"
	}
	subject = fmt.Sprintf("✉️ %s — %s", m.Name, subject)
	body := emailHTML(m, h.email.SiteURL)

	if s := h.smtp(); s.enabled() {
		return sendViaSMTP(s, "Portfolio Contact", h.email.To, m.Email, subject, body)
	}
	payload, _ := json.Marshal(map[string]any{
		"from":     h.email.From,
		"to":       []string{h.email.To},
		"reply_to": m.Email,
		"subject":  subject,
		"html":     body,
	})

	return h.postResend(payload)
}

// sendConfirmation emails an auto-reply to the visitor.
func (h *Handler) sendConfirmation(m Message) error {
	const subject = "Thanks for your message — Rehan Ali Syed"
	body := confirmationHTML(m, h.email.SiteURL)

	if s := h.smtp(); s.enabled() {
		return sendViaSMTP(s, h.email.FromName, m.Email, h.email.To, subject, body)
	}
	payload, _ := json.Marshal(map[string]any{
		"from":     h.email.From,
		"to":       []string{m.Email},
		"reply_to": h.email.To,
		"subject":  subject,
		"html":     body,
	})
	return h.postResend(payload)
}

func (h *Handler) postResend(payload []byte) error {
	req, err := http.NewRequest(http.MethodPost, "https://api.resend.com/emails", bytes.NewReader(payload))
	if err != nil {
		return err
	}
	req.Header.Set("Authorization", "Bearer "+h.email.ResendAPIKey)
	req.Header.Set("Content-Type", "application/json")

	resp, err := h.http.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	if resp.StatusCode >= 300 {
		var body bytes.Buffer
		_, _ = body.ReadFrom(resp.Body)
		return fmt.Errorf("resend returned %d: %s", resp.StatusCode, strings.TrimSpace(body.String()))
	}
	return nil
}

func (h *Handler) forward(m Message) error {
	payload, _ := json.Marshal(map[string]string{
		"content": fmt.Sprintf("**New portfolio contact**\nFrom: %s <%s>\nSubject: %s\n\n%s",
			m.Name, m.Email, m.Subject, m.Body),
	})
	resp, err := h.http.Post(h.webhookURL, "application/json", bytes.NewReader(payload))
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	if resp.StatusCode >= 300 {
		return fmt.Errorf("webhook returned %d", resp.StatusCode)
	}
	return nil
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}
