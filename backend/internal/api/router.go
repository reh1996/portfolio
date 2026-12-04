package api

import (
	"encoding/json"
	"net/http"
	"time"

	"github.com/go-chi/chi/v5"
	chimw "github.com/go-chi/chi/v5/middleware"
	"github.com/go-chi/cors"

	"github.com/reh1996/portfolio/backend/internal/admin"
	"github.com/reh1996/portfolio/backend/internal/contact"
	"github.com/reh1996/portfolio/backend/internal/content"
	"github.com/reh1996/portfolio/backend/internal/github"
	"github.com/reh1996/portfolio/backend/internal/middleware"
)

func NewRouter(cfg Config) http.Handler {
	r := chi.NewRouter()

	r.Use(chimw.RealIP)
	r.Use(chimw.RequestID)
	r.Use(chimw.Recoverer)
	r.Use(chimw.Timeout(30 * time.Second))
	r.Use(middleware.SlogLogger)
	r.Use(cors.Handler(cors.Options{
		AllowedOrigins:   cfg.AllowedOrigins,
		AllowedMethods:   []string{"GET", "POST", "PUT", "OPTIONS"},
		AllowedHeaders:   []string{"Accept", "Content-Type", "Authorization"},
		AllowCredentials: false,
		MaxAge:           300,
	}))

	store := content.NewStore(cfg.ContentFile)
	gh := github.NewClient(cfg.GitHubUsername, cfg.GitHubToken, 10*time.Minute)
	contactHandler := contact.NewHandler(cfg.ContactWebhook, contact.EmailConfig{
		ResendAPIKey: cfg.ResendAPIKey,
		SMTP: contact.SMTPConfig{
			Host: cfg.SMTPHost,
			Port: cfg.SMTPPort,
			User: cfg.SMTPUser,
			Pass: cfg.SMTPPass,
		},
		To:               cfg.ContactEmail,
		From:             cfg.ContactFrom,
		FromName:         cfg.ContactName,
		SendConfirmation: cfg.Confirmation,
		SiteURL:          cfg.SiteURL,
	})
	contactLimiter := middleware.NewRateLimiter(5, time.Minute)
	adminHandler := admin.NewHandler(store, cfg.AdminToken)
	adminLimiter := middleware.NewRateLimiter(30, time.Minute)

	r.Get("/healthz", func(w http.ResponseWriter, _ *http.Request) {
		writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
	})

	r.Route("/api/v1", func(r chi.Router) {
		r.Get("/profile", contentHandler(store.Profile))
		r.Get("/experience", contentHandler(store.Experience))
		r.Get("/projects", contentHandler(store.Projects))
		r.Get("/skills", contentHandler(store.Skills))
		r.Get("/education", contentHandler(store.Education))

		r.Get("/github/repos", gh.ReposHandler)
		r.Get("/github/stats", gh.StatsHandler)

		r.With(contactLimiter.Middleware).Post("/contact", contactHandler.Submit)

		r.Route("/admin", func(r chi.Router) {
			r.Use(adminLimiter.Middleware)
			r.Use(adminHandler.Auth)
			r.Get("/content", adminHandler.GetContent)
			r.Put("/content/{section}", adminHandler.PutSection)
		})
	})

	return r
}

func contentHandler[T any](get func() T) http.HandlerFunc {
	return func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Cache-Control", "public, max-age=300")
		writeJSON(w, http.StatusOK, get())
	}
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}
