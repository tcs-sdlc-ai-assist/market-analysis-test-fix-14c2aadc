# Market Research Workspace

This repository is a minimal full-stack TypeScript project for drafting AI-assisted market research briefs. It uses a React frontend, an Express backend, and a simple Docker setup for local development.

The app works even when no `.env` file exists. In that case, the backend returns deterministic mock research data so the UI and API still run end to end.

## Stack

- React + Vite + TypeScript in `frontend/`
- Express + TypeScript in `backend/`
- Docker Compose for local containerized development

## Run locally

```bash
npm install
npm run dev
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:3001`

## Run with Docker

```bash
docker compose up --build
```

## Environment

Copy `.env.example` to `.env` if you want to override defaults.

- Without API credentials, the backend serves mock market research output.
- To try a real model call, set `USE_MOCK_AI=false` and provide `OPENAI_API_KEY`.
- `OPENAI_BASE_URL` can point to the default OpenAI API or another compatible endpoint.

## API

`POST /api/research`

Request body:

```json
{
  "topic": "AI copilot for financial analysts",
  "objective": "Assess market readiness and buyer demand",
  "geography": "North America",
  "audience": "Mid-market finance teams"
}
```

Response body:

```json
{
  "summary": "Concise narrative",
  "opportunities": ["..."],
  "risks": ["..."],
  "competitors": ["..."],
  "nextSteps": ["..."],
  "sourceMode": "mock"
}
```

## Notes

The backend includes a small `legacy/` area with older helper modules that are not part of the main request flow but resemble code typically kept around in inherited internal tools.
