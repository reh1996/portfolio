# Portfolio — Rehan Ali Syed

Personal portfolio website for a Full Stack Software Engineer. A modern, animated, bilingual (EN/DE) single-page site built as a real full-stack application: a **React + TypeScript** frontend talking to a **Go** REST API.

**Stack highlights**

| Layer | Tech |
| --- | --- |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS 4 |
| Animation | Framer Motion, GSAP ScrollTrigger, Lenis smooth scroll |
| i18n | react-i18next (English / German) |
| Backend | Go 1.24, Chi router, structured logging (`slog`) |
| Infra | Docker (distroless), docker-compose, GitHub Actions CI, Vercel + Fly.io |

## Architecture

```
portfolio/
├── frontend/              # React + TS + Vite single-page app
│   ├── src/sections/      # Hero, About, Experience, Projects, Skills, GitHub, Education, Contact
│   ├── src/components/    # Cursor, Magnetic, Marquee, Reveal/SplitText, Nav, Footer
│   ├── src/i18n/          # EN/DE UI translations
│   └── src/data/          # Build-time content snapshot (fallback when API is cold)
├── backend/               # Go REST API
│   ├── cmd/server/        # Entrypoint with graceful shutdown
│   └── internal/
│       ├── api/           # Router, config, CORS
│       ├── content/       # Bilingual résumé content served as JSON
│       ├── github/        # GitHub stats proxy with in-memory cache
│       ├── contact/       # Contact form: validation + optional webhook forward
│       └── middleware/    # Structured request logging, per-IP rate limiting
└── .github/workflows/     # CI: lint, build, test, docker
```

### API

| Endpoint | Description |
| --- | --- |
| `GET /healthz` | Health check |
| `GET /api/v1/profile` | Profile / summary (bilingual) |
| `GET /api/v1/experience` | Work experience |
| `GET /api/v1/projects` | Projects |
| `GET /api/v1/skills` | Skill categories |
| `GET /api/v1/education` | Education |
| `GET /api/v1/github/repos` | Live GitHub repos (cached 10 min) |
| `GET /api/v1/github/stats` | Aggregate GitHub stats (cached 10 min) |
| `POST /api/v1/contact` | Contact form (rate limited: 5/min/IP) |

The frontend bundles a snapshot of the content endpoints, so the site renders instantly and stays fully functional even when the API is unreachable — live data (GitHub stats, contact form) hydrates on top.

## Development

```bash
# Backend (http://localhost:8080)
cd backend && go run ./cmd/server

# Frontend (http://localhost:5174)
cd frontend && npm install && npm run dev
```

Or with Docker:

```bash
docker compose up
```

### Backend configuration (env vars)

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `8080` | Listen port |
| `ALLOWED_ORIGINS` | localhost dev origins | Comma-separated CORS allowlist |
| `GITHUB_USERNAME` | `reh1996` | GitHub profile to proxy |
| `GITHUB_TOKEN` | — | Optional; raises GitHub API rate limits |
| `CONTACT_WEBHOOK_URL` | — | Optional; forwards contact messages (Discord/Slack-style webhook) |

### Frontend configuration

Copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_URL` to the API base URL.

## Deployment

**Frontend → Vercel**

1. Import the repo on Vercel, set the root directory to `frontend`.
2. Set env var `VITE_API_URL` to the deployed API URL (e.g. `https://rehan-portfolio-api.fly.dev`).
3. `vercel.json` already handles the SPA rewrites.

**Backend → Fly.io**

```bash
cd backend
fly launch --copy-config   # uses fly.toml + Dockerfile
fly secrets set ALLOWED_ORIGINS=https://<your-site>.vercel.app
fly deploy
```

## Testing & CI

```bash
cd backend && go vet ./... && go test ./...
cd frontend && npm run lint && npm run build
```

CI (GitHub Actions) runs lint, build and tests for both apps plus a Docker image build on every push and PR.

## Roadmap

- [ ] Blog (route scaffolded at `/blog`)
- [ ] OpenAPI spec for the API
- [ ] Visitor analytics endpoint
