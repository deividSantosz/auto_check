# AutoCheck — Agent Instructions

Monorepo: `backend/` (Python/FastAPI/Poetry) + `frontend-next/` (Next.js 16/TypeScript).

## Commands

### Backend (Python 3.12+, Poetry)
```bash
cd backend && poetry install              # install deps
cd backend && poetry run task run         # dev server (port 8000, hot reload)
cd backend && poetry run task test        # run tests (pytest -v)
cd backend && poetry run task seed        # seed/refresh DB (drops all tables!)
```

### Docker (root)
```bash
docker compose up --build       # start all services (port 3000 + 8000 + 5432)
docker compose run --rm backend poetry run task seed  # seed DB inside container
```

## Architecture

- **Backend entrypoint**: `backend/app/main.py` — FastAPI, CORS (localhost:3000/5173/5174), creates tables on startup
- **Single API router**: `backend/app/routers/car_router.py` at `/cars/` — `GET /` (list, optional `name` query param) and `GET /{id}`
- **Model**: `backend/app/models/car.py` — `Car` SQLModel table
- **DB**: PostgreSQL at `backend/app/database.py` — lê `DATABASE_URL` env var; fallback hardcoded: `postgresql://postgres:1234567@localhost:5432/autocar_db`. Veja `backend/.env.example`.
- **Frontend API client**: `frontend-next/app/services/api.ts` — Axios, base URL `http://localhost:8000`
- **Types**: `frontend-next/app/types/car.ts` — mirrors backend `Car` model
- **Path alias**: `@/` → root of `frontend-next/` (configured in tsconfig.json)

## Quirks

- `poetry run task seed` drops all tables before reseeding — destructive. No Docker o seed roda automático na primeira inicialização via `entrypoint.sh` e `init_db.py`.
- Car `categoria` field values: "Hatch", "Sedan", "SUV", "Picape" — used for frontend filtering
- Frontend has a `/comparar` route for comparing up to 3 cars
- Backend engine `echo` mode: set `SQL_ECHO=true` env var (default: off)
- Tests use SQLite file at `/tmp/autocheck_test.db` (isolado do PostgreSQL)
- `poetry install` precisa de `--no-root` dentro do Docker (README.md ausente em `backend/`)
