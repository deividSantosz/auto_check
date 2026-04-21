# AutoCheck Project Context

This document serves as the primary technical context and instructional guide for Gemini CLI when working on the AutoCheck project.

## Project Overview

AutoCheck is a full-stack automotive intelligence platform designed to help used car buyers make informed decisions. It consolidates market prices (FIPE), technical specifications, fuel consumption, and expert tips on chronic problems for various car models.

### Key Technologies
- **Frontend:** Next.js (TypeScript), Tailwind CSS, Axios.
- **Backend:** FastAPI (Python), SQLModel (ORM), PostgreSQL.
- **Dependency Management:** Poetry (Backend), NPM (Frontend).

## Repository Structure

```text
auto_check/
├── backend/                # FastAPI Application
│   ├── app/                # Core application logic
│   │   ├── models/         # SQLModel database schemas
│   │   ├── routers/        # API route definitions
│   │   ├── services/       # Business logic layer
│   │   ├── database.py     # DB configuration and session management
│   │   └── main.py         # FastAPI entry point
│   ├── seed.py             # Database seeding script
│   └── pyproject.toml      # Poetry configuration and dependencies
└── frontend-next/          # Next.js Application
    ├── app/                # Next.js App Router
    │   ├── car/[id]/       # Car detail pages
    │   ├── catalogo/       # Car catalog/listing
    │   ├── components/     # Reusable UI components
    │   ├── services/       # API clients (Axios)
    │   └── types/          # TypeScript interfaces
    └── package.json        # Frontend dependencies and scripts
```

## Setup and Development

### Backend (Python/FastAPI)

- **Prerequisites:** Python 3.12+, Poetry.
- **Install Dependencies:** `cd backend && poetry install`
- **Run Development Server:** `cd backend && poetry run task run` (Runs on `http://localhost:8000` with reload)
- **Database Seeding:** `cd backend && poetry run task seed`
- **Run Tests:** `cd backend && poetry run task test`

### Frontend (Next.js)

- **Prerequisites:** Node.js, NPM.
- **Install Dependencies:** `cd frontend-next && npm install`
- **Run Development Server:** `cd frontend-next && npm run dev` (Runs on `http://localhost:3000`)
- **Build for Production:** `cd frontend-next && npm run build`

## Development Conventions

- **API Design:** Follow RESTful principles. Routes are defined in `backend/app/routers/`.
- **Database:** Uses SQLModel for unified schema and model definitions. Ensure models in `backend/app/models/` are properly documented.
- **Frontend Architecture:** Utilizes Next.js App Router. Components should be functional and prefer Tailwind CSS for styling.
- **Type Safety:** Maintain strict TypeScript definitions in `frontend-next/app/types/` to match backend models.
- **CORS:** Allowed origins are configured in `backend/app/main.py`.

## Core Features Status

- [x] Vehicle Catalog and Real-time Search
- [x] Technical Specifications and Consumption Data
- [x] Expert Analysis (Pros, Cons, Chronic Issues)
- [ ] Comparison Tool (Backlog)
- [ ] Price/Year Filters (Backlog)
- [ ] Admin Area for Management (Backlog)
