# TaskFlow

TaskFlow is a full-stack task management app for planning work, tracking deadlines, and reviewing completion trends. It gives each user a workspace with a dashboard, a searchable task list, a Kanban board, a calendar, and analytics.

**[Open the live demo](https://frontend-ashen-nine-41.vercel.app/login)**

On the login page, select **Auto Login** in the **Testing** section or enter the demo email `demo@taskflow.example` and password `TaskFlowDemo29!`. The demo account is shared and includes sample tasks across all statuses and priorities. Create a separate account to test in your own workspace.

## Features

- **Dashboard** with task counts, overdue work, upcoming deadlines, and weekly productivity.
- **Task management** with create, edit, and delete actions, search, and status and priority filters.
- **Kanban and calendar** views for reviewing work by status or due date.
- **Analytics** with 30-day, 90-day, and year-to-date views, completion metrics, and CSV export.
- **Accounts** with registration, sign-in, and profile management. Next.js stores the session token in an HTTP-only cookie and uses it for authenticated requests to the API.

## Stack

| Layer | Technology | Hosting |
| --- | --- | --- |
| Frontend | Next.js, React, TypeScript, Tailwind CSS | Vercel |
| API | NestJS, TypeScript, Prisma | Render |
| Database | PostgreSQL | Neon |

The frontend lives in [`frontend/`](frontend/), the API in [`backend/`](backend/), and the database schema, migrations, and demo seed in [`backend/prisma/`](backend/prisma/).

## Local development

Use Node.js 22 or newer, npm, and Docker Compose. If you already have a PostgreSQL database, set its connection string in `backend/.env` and skip the Docker command.

From the repository root, start PostgreSQL and set up the backend. The commands below use PowerShell.

```powershell
docker compose up -d postgres
cd backend
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
npm ci
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
npm run start:dev
```

The seed is optional. It creates the demo account and populates 24 sample tasks. Rerunning it refreshes those sample tasks and their relative dates.

In a second terminal, from the repository root:

```powershell
cd frontend
if (-not (Test-Path .env.local)) { Copy-Item .env.example .env.local }
npm ci
npm run dev
```

Open [the local frontend](http://localhost:3000). The API is available under `http://localhost:3001/api`. If you already have environment files, keep them and update their values directly.

## Deployment

### Render API

Create a Node.js web service with `backend` as the root directory.

| Setting | Value |
| --- | --- |
| Build command | `npm ci --include=dev && npx prisma generate && npm run build` |
| Start command | `npm run start:prod` |
| `DATABASE_URL` | Pooled Neon PostgreSQL connection string |
| `JWT_SECRET` | A strong, unique secret for signing sessions |
| `CORS_ORIGINS` | `https://frontend-ashen-nine-41.vercel.app` for this deployment |

Render supplies `PORT`. For a new database, run `npx prisma migrate deploy` from `backend/` using the database's direct Neon connection before starting the service.

### Vercel frontend

Set the root directory to `frontend` and use the **Next.js** framework preset. Set the following environment variable for the deployment.

```env
NEXT_PUBLIC_API_URL=https://zenone-labs-fullstack-task-athithya.onrender.com/api
```

Keep the `/api` suffix when pointing the frontend at a different backend. Store database credentials and JWT secrets in Render's environment settings and keep local environment files out of Git.

## API overview

All paths below are relative to the `/api` prefix. Profile, task, and analytics requests require a bearer token from sign-in.

| Resource | Routes |
| --- | --- |
| Authentication | `POST /auth/register`, `POST /auth/login` |
| Profile | `GET /users/profile`, `PUT /users/profile` |
| Tasks | `GET /tasks`, `POST /tasks`, `GET /tasks/:id`, `PUT /tasks/:id`, `DELETE /tasks/:id` |
| Reporting | `GET /tasks/stats`, `GET /analytics/metrics`, `GET /analytics/activity` |
