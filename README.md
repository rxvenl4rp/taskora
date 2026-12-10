# Taskora Automation Service — first milestone

This is a separate service from the Next.js website. It provides:
- `GET /health` — public health check for Render.
- `POST /api/browser/check` — authenticated Playwright/Chromium infrastructure check.
- `POST /api/jobs` — authenticated request validation and receipt (not yet a processing queue).

## Deploy on Render

Create a **New → Web Service** using the same Taskora GitHub repository.

Set:
- **Root Directory:** `taskora-automation-server`
- **Runtime:** Docker
- **Health Check Path:** `/health`

Add environment variable:
- `TASKORA_SERVICE_TOKEN` = a long random secret. Do not put this in browser-side code or commit it to GitHub.

The website and service should use separate environment variables and deployments.

## Important scope

This scaffold deliberately does not collect Sparx passwords, log into Sparx, bypass access controls, or submit schoolwork. The next stage is authenticated user/session linking, durable job storage, and an answer-review workflow.
