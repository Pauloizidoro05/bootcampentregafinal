# Bootcamp PWA-ready Conversion

This repository was converted to a minimal PWA + API monorepo.

How to run locally (Docker Compose):
1. Build and run:
   ```bash
   docker compose up --build
   ```
2. PWA: http://localhost:8080
   API: http://localhost:3000/api/hello

What was added:
- apps/web (static PWA with manifest + service-worker)
- apps/api (Node/Express API with example endpoints)
- Dockerfiles for web and api, and docker-compose.yml
- Playwright E2E test in /e2e
- CONVERSION_PLAN.json

Notes:
- To publish PWA to GitHub Pages, copy the `apps/web/public` contents to the `gh-pages` branch root or /docs and enable Pages.
