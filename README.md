# MLBB Stats

A full-stack Mobile Legends Bang Bang statistics platform — hero tier lists, builds, counters, player profiles, and tournament data.

## Stack

| Layer | Technology | Hosting |
|-------|-----------|---------|
| Frontend | Next.js 14+ (TypeScript, Tailwind) | Vercel |
| Backend | Laravel 11 (REST API) | Render |
| Database | PostgreSQL | Supabase |

## Data Sources

| Source | Data |
|--------|------|
| [OpenMLBB API](https://openmlbb.fastapicloud.dev/api) | Hero roster, stats, builds, counters, player profiles |
| [PandaScore](https://pandascore.co) | MLBB tournament & match data |

## Project Structure

```
MLBB-API/
├── frontend/          # Next.js TypeScript app (deploy to Vercel)
├── backend/           # Laravel 11 REST API (deploy to Render)
├── database/
│   └── supabase-schema.sql   # Run this in Supabase SQL Editor
└── render.yaml        # Render.com deploy manifest
```

## Quick Start

### 1. Database — Supabase
1. Create a new project at [supabase.com](https://supabase.com)
2. Open the SQL Editor and run `database/supabase-schema.sql`
3. Copy your project URL, anon key, and service role key

### 2. Backend — Laravel (local)
```bash
cd backend
cp .env.example .env
# Fill in DB_HOST, DB_PASSWORD, PANDASCORE_API_KEY, etc.
php artisan key:generate
composer install
php artisan migrate
php artisan serve
```

### 3. Frontend — Next.js (local)
```bash
cd frontend
cp .env.local.example .env.local
# Set NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
npm install
npm run dev
```

## Deployment

### Render (Backend)
1. Push to GitHub
2. New Web Service → connect repo → select `backend/` as root
3. Render auto-detects `render.yaml` — add env vars in the dashboard
4. Set `APP_KEY`, `DB_*`, `PANDASCORE_API_KEY`, `FRONTEND_URL`

### Vercel (Frontend)
1. Import repo at [vercel.com/new](https://vercel.com/new)
2. Set root directory to `frontend/`
3. Add env vars: `NEXT_PUBLIC_BACKEND_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## API Endpoints (Laravel)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/heroes` | All heroes (filter by role, lane) |
| GET | `/api/heroes/{slug}` | Hero detail |
| GET | `/api/heroes/{slug}/stats` | Win/pick/ban rates |
| GET | `/api/heroes/{slug}/builds` | Recommended builds |
| GET | `/api/heroes/{slug}/counters` | Counter heroes |
| GET | `/api/heroes/{slug}/synergies` | Synergy heroes |
| GET | `/api/tier-list` | Full tier list |
| GET | `/api/academy/items` | Item catalog |
| GET | `/api/academy/emblems` | Emblem catalog |
| GET | `/api/players/search` | Search player by name |
| GET | `/api/players/{server}/{id}` | Player profile |
| GET | `/api/tournaments` | Tournament list |
| GET | `/api/matches` | Match list |
| GET | `/api/health` | Health check |

## Contributors

See [CONTRIBUTORS.md](./CONTRIBUTORS.md).
