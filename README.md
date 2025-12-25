# Multi-tenant SaaS Workspace

This repository scaffold contains minimal structure for a multi-tenant SaaS project.

Structure
- backend/: backend service source (placeholder)
- frontend/: frontend app source (placeholder)
- docker-compose.yml: development Compose file exposing backend:8000 and frontend:3000
- submission.json: metadata about this submission

Quick start
1. Ensure Docker is installed.
2. From repository root run:

```powershell
docker-compose up --build
```

This will build the `backend` and `frontend` services and expose them on ports 8000 and 3001 respectively.
