// Package contact handles contact-form submissions. Messages are logged
// and optionally forwarded to a configured webhook (Slack/Discord-style).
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

type Handler struct {
	webhookURL string
	http       *http.Client
}

type Message struct {
	Name    string `json:"name"`
	Email   string `json:"email"`
	Subject string `json:"subject"`
	Body    string `json:"message"`
}

func NewHandler(webhookURL string) *Handler {
	return &Handler{
		webhookURL: webhookURL,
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
