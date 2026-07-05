# Opportunity Radar

Self-hosted personal intelligence dashboard for jobs, tech news, hackathons, and alerts.

## Quick start

```bash
cp .env.example .env
docker compose up -d postgres backend
docker compose exec backend python -m app.scrapers.runner --module news
docker compose exec backend python -m app.scrapers.runner --module jobs
docker compose exec backend python -m app.scrapers.runner --module hackathons

cd frontend && npm install && npm run dev
```

Open http://localhost:3000 — API at http://localhost:8000/docs

## Stack

| Layer | Tech |
|-------|------|
| Backend | Python, FastAPI, SQLAlchemy, Alembic |
| Database | PostgreSQL 16 |
| Scrapers | httpx, feedparser, BeautifulSoup |
| Frontend | Next.js 14, TypeScript, Tailwind CSS |
| Scheduler | Cron + CLI in worker container |

## Project structure

```text
opportunity-radar/
├── backend/           # API, scrapers, services
│   ├── app/
│   ├── alembic/
│   └── sources.yaml   # Scraper source config
├── frontend/          # Next.js dashboard
├── docker-compose.yml
├── PROGRESS.md        # Implementation tracker
└── .env.example
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Dashboard with stats |
| `/news` | Tech news feed |
| `/jobs` | Job listings with filters |
| `/hackathons` | Upcoming hackathons |
| `/saved` | Saved items |
| `/alerts` | Alert rules |
| `/admin` | Scraper run logs (password protected) |

## Scraping principles

- Prefer official APIs and RSS over HTML scraping
- Rate limit every request from day one
- Never scrape LinkedIn, Indeed, Naukri, or X
- Configure sources in `backend/sources.yaml`

## Progress

See [PROGRESS.md](./PROGRESS.md) for milestone status and verification results.
