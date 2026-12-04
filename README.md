# Portfolio — Rehan Ali Syed

Personal portfolio for a Full Stack Software Engineer. A premium, minimalist, bilingual (EN/DE) site in a bold editorial **Crimson Terminal** design (graphite + signal red) — built as a real full-stack application: a **Next.js + TypeScript** frontend talking to a **Go** REST API.

**Stack highlights**

| Layer | Tech |
| --- | --- |
| Frontend | Next.js (App Router), TypeScript, Tailwind CSS 4 |
| Animation | Motion (Framer Motion), Lenis smooth scroll, CSS spotlight/glow effects |
| Theming | next-themes — dark-first with light mode |
| i18n | react-i18next (English / German) |
| Backend | Go 1.24, Chi router, structured logging (`slog`) |
| Infra | Docker (distroless), docker-compose, GitHub Actions CI, Vercel + Fly.io |

## Architecture

```
portfolio/
├── frontend/                  # Next.js App Router
│   └── src/
│       ├── app/               # Layout (SEO metadata, fonts), page, OG image
│       ├── components/
│       │   ├── sections/      # Hero, About (bento), Stack, Experience, Projects, Education, Contact
│       │   └── ui/            # Spotlight, GlowCard, Marquee, Reveal, SectionHeading
│       ├── i18n/              # EN/DE UI translations
│       ├── lib/               # API client, types, hooks
│       └── data/              # Build-time content snapshot (fallback when API is cold)
├── backend/                   # Go REST API
│   ├── cmd/server/            # Entrypoint with graceful shutdown
│   └── internal/
│       ├── api/               # Router, config, CORS
│       ├── content/           # Bilingual résumé content served as JSON
│       ├── github/            # GitHub stats proxy with in-memory cache
│       ├── contact/           # Contact form: validation + optional webhook forward
│       └── middleware/        # Structured request logging, per-IP rate limiting
└── .github/workflows/         # CI: lint, build, test, docker
```

### Design system

- **Palette (dark)**: background `#1B1B1B`, surface `#212121`, border `#374151`, accent `#F44336`, text `#DEDEDE` / `#B3B3B3`
- **Typography**: Anton (condensed display headings), Roboto Flex (body), JetBrains Mono (labels) — self-hosted via `next/font`
- **Motion**: interactive dot-field background, masked text reveals, count-up stats, scroll-linked timeline, cursor-following pill, magnetic buttons and 3D tilt cards — all respecting `prefers-reduced-motion`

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
| `GET /api/v1/admin/content` | Full editable content (bearer token) |
| `PUT /api/v1/admin/content/{section}` | Update a section (bearer token) |

The frontend bundles a snapshot of the content endpoints, so the site renders instantly and stays fully functional even when the API is unreachable — live data (GitHub stats, contact form) hydrates on top.

### Content admin

A hidden, no-index admin panel lives at **`/admin`**. It provides form-based editors
(add/remove/reorder, bilingual fields) for every content section and saves through the
token-protected admin API.

1. Set `ADMIN_TOKEN` on the backend (admin endpoints are disabled without it).
2. Open `/admin`, paste the token, edit and save — changes go live immediately.
3. Edits persist to `CONTENT_FILE` (default `content.json`, gitignored). When the file
   is absent the API serves the embedded resume defaults. On Fly.io, mount a volume
   and set `CONTENT_FILE=/data/content.json` so edits survive deploys.

## Development

```bash
# Backend (http://localhost:8080)
cd backend && go run ./cmd/server

# Frontend (http://localhost:3000)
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
| `ALLOWED_ORIGINS` | `http://localhost:3000` | Comma-separated CORS allowlist |
| `GITHUB_USERNAME` | `reh1996` | GitHub profile to proxy |
| `GITHUB_TOKEN` | — | Optional; raises GitHub API rate limits |
| `CONTACT_WEBHOOK_URL` | — | Optional; forwards contact messages (Discord/Slack-style webhook) |
| `RESEND_API_KEY` | — | Optional; emails contact messages via [Resend](https://resend.com) |
| `CONTACT_EMAIL` | `s.rehanali96@gmail.com` | Recipient for contact emails |
| `CONTACT_FROM` | `Portfolio <onboarding@resend.dev>` | Resend sender address (verified-domain address in production) |
| `SMTP_HOST` / `SMTP_PORT` | `smtp.gmail.com` / `587` | SMTP relay; takes priority over Resend when `SMTP_USER`/`SMTP_PASS` are set |
| `SMTP_USER` / `SMTP_PASS` | — | e.g. Gmail address + app password; enables emailing arbitrary recipients |
| `CONTACT_NAME` | `Rehan Ali Syed` | Display name on confirmation emails |
| `CONTACT_CONFIRMATION` | `false` | `true` sends visitors an auto-reply confirmation |
| `SITE_URL` | Vercel URL | Shown in notification email footer |
| `ADMIN_TOKEN` | — | Optional; enables the `/admin` content editor |
| `CONTENT_FILE` | `content.json` | Where admin edits are persisted |

### Frontend configuration

Copy `frontend/.env.example` to `frontend/.env.local`:

- `NEXT_PUBLIC_API_URL` — Go API base URL
- `NEXT_PUBLIC_SITE_URL` — canonical URL for SEO metadata

## Deployment

**Frontend → Vercel**

1. Import the repo on Vercel; set the root directory to `frontend` (Next.js is auto-detected).
2. Set `NEXT_PUBLIC_API_URL` to the deployed API URL (e.g. `https://rehan-portfolio-api.fly.dev`) and `NEXT_PUBLIC_SITE_URL` to your site URL.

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

## Branching & release workflow

| Branch | Purpose | What happens on push |
| --- | --- | --- |
| `develop` | Integration / testing | CI + Vercel **preview** deployment |
| `main` | Production | CI + Vercel **production** deploy + Fly.io backend deploy |

Day-to-day flow:

1. Branch off `develop` (`feat/...`), open a PR into `develop` — CI + a Vercel preview run on the PR.
2. Merge to `develop` and verify on its preview URL.
3. Open a PR `develop → main`. CI must pass; merging ships to production automatically.

Protect `main` (GitHub → Settings → Branches): require the `Frontend`, `Backend` and
`Backend Docker image` checks and require PRs before merging.

## Roadmap

- [ ] Blog
- [ ] OpenAPI spec for the API
- [ ] Visitor analytics endpoint
