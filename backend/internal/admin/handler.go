// Package admin exposes token-protected endpoints for editing site content.
package admin

import (
	"crypto/subtle"
	"encoding/json"
	"io"
	"log/slog"
	"net/http"
	"strings"

	"github.com/go-chi/chi/v5"

	"github.com/reh1996/portfolio/backend/internal/content"
)

type Handler struct {
	store *content.Store
	token string
}

func NewHandler(store *content.Store, token string) *Handler {
	return &Handler{store: store, token: token}
}

// Auth guards admin routes with a constant-time bearer-token check.
// When no token is configured, admin editing is disabled entirely.
func (h *Handler) Auth(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if h.token == "" {
			writeJSON(w, http.StatusServiceUnavailable, map[string]string{"error": "admin is disabled (ADMIN_TOKEN not set)"})
			return
		}
		got := strings.TrimPrefix(r.Header.Get("Authorization"), "Bearer ")
		if got == "" || subtle.ConstantTimeCompare([]byte(got), []byte(h.token)) != 1 {
			writeJSON(w, http.StatusUnauthorized, map[string]string{"error": "invalid token"})
			return
		}
		next.ServeHTTP(w, r)
	})
}

// GetContent returns the full editable document.
func (h *Handler) GetContent(w http.ResponseWriter, _ *http.Request) {
	writeJSON(w, http.StatusOK, h.store.Doc())
}

// PutSection replaces one section (profile, experience, projects, skills, education).
func (h *Handler) PutSection(w http.ResponseWriter, r *http.Request) {
	section := chi.URLParam(r, "section")
	body, err := io.ReadAll(io.LimitReader(r.Body, 1<<20))
	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "unreadable body"})
		return
	}
	if !json.Valid(body) {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "body is not valid JSON"})
		return
	}
	if err := h.store.SetSection(section, body); err != nil {
		writeJSON(w, http.StatusUnprocessableEntity, map[string]string{"error": err.Error()})
		return
	}
	slog.Info("content updated", "section", section)
	writeJSON(w, http.StatusOK, map[string]string{"status": "saved", "section": section})
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}
