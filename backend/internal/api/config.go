package api

import (
	"os"
	"strings"
)

// Config holds all runtime configuration, sourced from environment variables.
type Config struct {
	Port           string
	AllowedOrigins []string
	GitHubUsername string
	GitHubToken    string // optional, raises rate limits
	ContactWebhook string // optional, e.g. a Discord/Slack webhook for contact messages
	ResendAPIKey   string // optional; emails contact messages via Resend when set
	ContactEmail   string // recipient for contact emails
	ContactFrom    string // sender address for outgoing emails
	Confirmation   bool   // auto-reply to visitors (requires verified Resend domain)
	SiteURL        string // public site URL, used in notification emails
	AdminToken     string // optional; admin content editing is disabled when empty
	ContentFile    string // optional; path where edited content is persisted
}

func LoadConfig() Config {
	cfg := Config{
		Port:           getEnv("PORT", "8080"),
		GitHubUsername: getEnv("GITHUB_USERNAME", "reh1996"),
		GitHubToken:    os.Getenv("GITHUB_TOKEN"),
		ContactWebhook: os.Getenv("CONTACT_WEBHOOK_URL"),
		ResendAPIKey:   os.Getenv("RESEND_API_KEY"),
		ContactEmail:   getEnv("CONTACT_EMAIL", "s.rehanali96@gmail.com"),
		ContactFrom:    getEnv("CONTACT_FROM", "Portfolio <onboarding@resend.dev>"),
		Confirmation:   os.Getenv("CONTACT_CONFIRMATION") == "true",
		SiteURL:        getEnv("SITE_URL", "https://portfolio-srehanali.vercel.app"),
		AdminToken:     os.Getenv("ADMIN_TOKEN"),
		ContentFile:    getEnv("CONTENT_FILE", "content.json"),
	}

	origins := getEnv("ALLOWED_ORIGINS", "http://localhost:3000")
	for _, o := range strings.Split(origins, ",") {
		if o = strings.TrimSpace(o); o != "" {
			cfg.AllowedOrigins = append(cfg.AllowedOrigins, o)
		}
	}
	return cfg
}

func getEnv(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return fallback
}
