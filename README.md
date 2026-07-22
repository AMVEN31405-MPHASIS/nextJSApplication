# Distributor Profiling System Backend

Enterprise backend foundation built with Node.js, Express, TypeScript, Prisma, and PostgreSQL.

This project is organized in layered architecture and module boundaries:

Route -> Controller -> Validation -> Service -> Repository -> Prisma

## Stack

- Node.js (LTS)
- Express.js
- TypeScript (strict mode)
- PostgreSQL
- Prisma ORM
- Redis (infrastructure ready)
- ESLint + Prettier
- Docker + Docker Compose

## Architecture Overview

- `src/core`: technical infrastructure (database, logger, errors, security, cache)
- `src/config`: environment and runtime configuration
- `src/middleware`: cross-cutting request pipeline middleware
- `src/shared`: shared helpers (response wrapper)
- `src/routes`: root router + API versioning
- `src/modules`: feature modules
- `prisma`: schema and seed

## Import Strategy

Absolute import alias is enabled:

- `@/*` -> `src/*`

Examples:

- `import { env } from '@/config/env';`
- `import routes from '@/routes';`

## API Versioning

All routes are mounted under:

- `/api/v1`

Health endpoint:

- `GET /api/v1/health`

## Available Module Route Prefixes

- `/api/v1/auth`
- `/api/v1/distributors`
- `/api/v1/responses`
- `/api/v1/masters`
- `/api/v1/crm`
- `/api/v1/questionnaires`

## Prerequisites

- Node.js `>= 22`
- npm `>= 10`
- PostgreSQL (local/container)
- Redis (optional for infrastructure testing)

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env
```

PowerShell alternative:

```powershell
Copy-Item .env.example .env
```

3. Generate Prisma client:

```bash
npm run prisma:generate
```

4. Run migrations (development):

```bash
npm run prisma:migrate:dev
```

5. Seed baseline data (optional):

```bash
npm run prisma:seed
```

6. Start development server:

```bash
npm run dev
```

Default URL:

- `http://localhost:3000`

If port `3000` is already used, set another port before start.

PowerShell example:

```powershell
$env:PORT=3001; npm run dev
```

## Core Scripts

- `npm run dev`: start development server via nodemon + tsx
- `npm run build`: compile TypeScript and rewrite path aliases for dist
- `npm run start`: run compiled app
- `npm run typecheck`: strict TypeScript check
- `npm run lint`: lint project
- `npm run lint:fix`: lint autofix
- `npm run format`: prettier check
- `npm run format:write`: prettier write
- `npm run deps:check-circular`: circular dependency scan using Madge

## Prisma Scripts

- `npm run prisma:generate`
- `npm run prisma:migrate`
- `npm run prisma:migrate:dev`
- `npm run prisma:migrate:deploy`
- `npm run prisma:migrate:reset`
- `npm run prisma:seed`
- `npm run prisma:studio`

## Validation Checklist

Use this sequence before creating PRs:

```bash
npm install
npm run typecheck
npm run lint
npm run build
npm run deps:check-circular
```

## Docker

Start app + PostgreSQL:

```bash
docker compose up --build
```

- API: `http://localhost:3000`
- PostgreSQL: `localhost:5432`

## Notes

- Starter modules are scaffolded for architecture demonstration.
- Dummy implementations are intentional where business logic is not yet defined.
