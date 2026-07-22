# 1. Project Structure Overview

This repository is organized to separate infrastructure, application layers, and feature modules so new development can scale without tightly coupling concerns.

Top-level structure:

- `prisma/`
- `src/`
- `tests/`
- `.env.example`
- `Dockerfile`
- `docker-compose.yml`
- `package.json`
- `tsconfig.json`
- `eslint.config.mjs`
- `.prettierrc`
- `README.md`

Purpose of each top-level item:

- `prisma/`: Database schema, migrations, and seed assets.
- `src/`: All runtime application source code.
- `tests/`: Automated tests (unit/integration/e2e as the project evolves).
- `.env.example`: Required environment variable template.
- `Dockerfile`: Container build definition for the backend service.
- `docker-compose.yml`: Local multi-service orchestration (app, database, dependencies).
- `package.json`: Scripts, dependency manifest, and project metadata.
- `tsconfig.json`: TypeScript compiler settings and path alias configuration.
- `eslint.config.mjs`: Linting rules and code quality standards.
- `.prettierrc`: Formatting conventions.
- `README.md`: Operational setup and run instructions.

---

# 2. Source Folder Breakdown

## `src/modules/`

Why it exists:

- Holds feature-oriented application modules.
- Keeps business use-cases grouped by feature boundaries.

What belongs here:

- Module folders containing controllers, services, repositories, DTOs, types, validations, and routes.

What should NOT be placed here:

- Cross-cutting infrastructure (logger, database singleton, auth helpers).
- Global middleware used by all modules.

## `src/core/`

Why it exists:

- Centralizes technical infrastructure shared across the application.

What belongs here:

- Database client/singleton.
- Transaction helpers.
- Logging implementation.
- Security primitives (JWT/password/rate limiting).
- Error base classes and framework-agnostic primitives.
- Cache clients/configuration wrappers.

What should NOT be placed here:

- Feature-specific workflow logic.
- Route handlers.

## `src/config/`

Why it exists:

- Keeps runtime and environment configuration centralized and validated.

What belongs here:

- Environment parsing/validation.
- DB/infra config mapping.
- Exported strongly typed config objects.

What should NOT be placed here:

- Runtime business decisions.
- Side-effect-heavy initialization unrelated to configuration.

## `src/middleware/`

Why it exists:

- Hosts reusable HTTP middleware for request pipeline behavior.

What belongs here:

- Validation middleware.
- Error middleware.
- Not-found middleware.
- Generic request-level guards.

What should NOT be placed here:

- Feature orchestration logic.
- Direct data access logic.

## `src/shared/`

Why it exists:

- Stores cross-module helpers and contracts used by multiple layers.

What belongs here:

- Response wrappers.
- Generic utility abstractions that are application-wide.

What should NOT be placed here:

- Module-specific logic.
- Database access.

## `src/routes/`

Why it exists:

- Defines top-level route composition, API versioning, and route registration.

What belongs here:

- Root router (`index.ts`).
- Global routes like health checks.
- Route mounting for modules.

What should NOT be placed here:

- Business logic.
- Database access.

## `src/validations/`

Why it exists:

- Shared validation schemas reused across modules.

What belongs here:

- Common request/query/path schemas.

What should NOT be placed here:

- Module-specific schemas (those belong inside module `validations/`).

## `src/server/`

Why it exists:

- Encapsulates server lifecycle concerns.

What belongs here:

- Graceful shutdown handlers.
- Startup/shutdown hooks.

What should NOT be placed here:

- Route-level logic.
- Service/repository logic.

## `src/integrations/`

Why it exists:

- Provides a boundary for external systems and third-party adapters.

What belongs here:

- API clients for external services.
- Integration adapters and translators.

What should NOT be placed here:

- Internal domain orchestration.
- HTTP controller logic.

---

# 3. Module Architecture

Each module follows a layered structure to preserve maintainability and testability.

## `controllers/`

Responsibility:

- Translate HTTP requests into service calls.
- Return standardized HTTP responses.

Should contain:

- Request parsing, status codes, and response mapping.

Should not contain:

- Business rules or direct DB queries.

## `services/`

Responsibility:

- Orchestrate use-case flow.
- Coordinate repositories and other dependencies.

Should contain:

- Transaction boundaries, domain workflow orchestration, business-level decisions.

Should not contain:

- Transport-specific details (Express `req/res`).
- ORM query details.

## `repositories/`

Responsibility:

- Handle persistence operations.
- Encapsulate Prisma/database access.

Should contain:

- Query logic and data mapping to module contracts.

Should not contain:

- HTTP concerns.
- Cross-module orchestration logic.

## `validations/`

Responsibility:

- Validate module-specific input schemas.

Should contain:

- Request body/query/params schemas.

Should not contain:

- Service logic.

## `dto/`

Responsibility:

- Define shape of request/command payloads.

Should contain:

- DTO interfaces/types for create/update/list operations.

Should not contain:

- Persistence annotations or framework-specific decorators (unless intentionally adopted project-wide).

## `types/`

Responsibility:

- Define output and internal module type contracts.

Should contain:

- View models, list result contracts, shared module-level type aliases.

Should not contain:

- Executable logic.

## `module.routes.ts`

Responsibility:

- Declare module route endpoints and bind middleware/controller actions.

Should contain:

- Router initialization and endpoint registration.

Should not contain:

- Controller/service/repository internals.

---

# 4. Request Flow

Canonical request lifecycle:

Express Route
↓
Controller
↓
Validation
↓
Service
↓
Repository
↓
Prisma
↓
PostgreSQL

Layer responsibilities:

- Express Route: Maps URL + method to controller with middleware chain.
- Controller: Handles transport mapping (`req` -> service input, output -> HTTP response).
- Validation: Rejects invalid data before business/service execution.
- Service: Executes use-case orchestration and applies policy/transaction boundaries.
- Repository: Performs data reads/writes using Prisma.
- Prisma: ORM layer translating repository operations to SQL.
- PostgreSQL: Durable persistence layer.

---

# 5. Folder Responsibilities

| Folder | Responsibility | Contains | Should NOT Contain |
|---|---|---|---|
| `prisma/` | Data model and migrations | `schema.prisma`, migrations, seed script | HTTP/controller logic |
| `src/config/` | Typed runtime configuration | env parsing, config objects | Business workflows |
| `src/core/` | Cross-cutting infrastructure | logger, db singleton, security helpers, errors | Feature-specific orchestration |
| `src/routes/` | Global route composition/versioning | root router, health route, module mounting | Business logic |
| `src/middleware/` | Reusable request pipeline behaviors | validation/error/not-found middleware | Data access logic |
| `src/modules/` | Feature implementation boundaries | controllers/services/repositories/dto/types/validations/routes | Global infra concerns |
| `src/shared/` | Common reusable contracts/helpers | response wrappers, shared utilities | Module-specific logic |
| `src/validations/` | Shared schemas across modules | common schemas | Module-specific schemas |
| `src/server/` | Runtime lifecycle concerns | graceful shutdown/startup utilities | Request business logic |
| `src/integrations/` | External system adapters | client wrappers/adapters | Core business orchestration |
| `tests/` | Verification suite | unit/integration/e2e tests | Production runtime code |

---

# 6. Coding Guidelines

## Separation of Concerns

- Keep transport, orchestration, and persistence isolated by layer.
- A layer should depend only on adjacent abstractions and shared contracts.

## Repository Pattern

- All data operations go through repositories.
- Services never issue ORM calls directly.
- Repositories expose focused interfaces used by services.

## Clean Architecture Principles

- Outer layers (framework/DB) should not leak into core use-case orchestration.
- Controllers and repositories are implementation details around service orchestration.

## SOLID Principles

- Single Responsibility: one reason to change per class/module.
- Open/Closed: prefer extending via new classes/interfaces over modifying stable contracts.
- Liskov Substitution: implementations must satisfy declared interfaces.
- Interface Segregation: avoid broad interfaces with unrelated responsibilities.
- Dependency Inversion: services depend on repository interfaces, not concrete persistence details.

## Dependency Injection

- Constructor injection is preferred for controller/service/repository composition.
- Wiring can happen in route composition or dedicated module bootstrap files.

---

# 7. Where to Add New Code

## Adding a new module

- Create `src/modules/<module-name>/` with:
  - `controllers/`
  - `services/`
  - `repositories/`
  - `dto/`
  - `types/`
  - `validations/`
  - `module.routes.ts`
  - `index.ts`
- Mount module router in `src/routes/index.ts`.

## Adding a new API endpoint

- Add route entry in module `module.routes.ts`.
- Add or update controller method.
- Add service method for orchestration.
- Add repository method only if persistence is needed.

## Adding validation

- Module-specific: `src/modules/<module>/validations/`.
- Cross-module reusable: `src/validations/`.

## Adding DTOs

- Place in module `dto/`.
- Keep DTOs focused on input payload contracts.

## Adding repositories

- Place in module `repositories/`.
- Define interface + implementation.

## Adding services

- Place in module `services/`.
- Keep orchestration in services and persistence in repositories.

## Adding middleware

- Reusable/global middleware goes in `src/middleware/`.
- Module-only guards can be placed in the module folder if truly feature-scoped.

## Adding integrations

- Add external adapters/clients in `src/integrations/`.
- Keep external mapping isolated from controllers/services where possible.

Where NOT to add code:

- Do not place business orchestration in `routes/`, `middleware/`, `config/`, or `core/`.
- Do not place DB queries in controllers or shared helpers.

---

# 8. Best Practices

- Controllers should never contain business logic.
- Controllers should not call Prisma directly.
- Services should orchestrate, not manage HTTP primitives.
- Repositories should only perform persistence operations.
- Shared utilities should remain framework-agnostic where practical.
- Middleware should be reusable and side-effect aware.
- Validate input before entering service logic.
- Keep interfaces small and purpose-specific.
- Use typed config from `src/config` instead of `process.env` in random files.
- Keep module boundaries strict; avoid cross-module deep imports.
- Prefer absolute imports (`@/...`) for cross-folder consistency.
- Run lint, typecheck, build, and circular checks before merging.

---

# 9. File Naming Convention

Recommended conventions:

- Controller: `entity.controller.ts`
- Service: `entity.service.ts`
- Service interface: `entity.service.interface.ts`
- Repository: `entity.repository.ts`
- Repository interface: `entity.repository.interface.ts`
- DTO: `create-entity.dto.ts`, `update-entity.dto.ts`, `entity.dto.ts`
- Validation: `entity.validation.ts` or `entity.schema.ts`
- Types: `entity.types.ts`
- Module router: `module.routes.ts`
- Shared middleware: `verb-noun.middleware.ts` or descriptive naming

Naming best practices:

- Use singular entity names for files representing one concept (`user.service.ts`).
- Keep file names lowercase with hyphen separators.
- Keep one primary responsibility per file.

---

# 10. Quick Reference

One-page placement cheat sheet:

- “I need to add a new endpoint.”
  - Add route in `src/modules/<module>/module.routes.ts`
  - Add controller method in `controllers/`
  - Add service call in `services/`

- “I need to add a Prisma query.”
  - Add repository method in `repositories/`
  - Optionally expose through service if needed by workflow

- “I need to add validation.”
  - Module-specific: `src/modules/<module>/validations/`
  - Shared: `src/validations/`

- “I need to add a helper used by many modules.”
  - Put framework/infrastructure helper in `src/core/`
  - Put application-wide utility/response contract in `src/shared/`

- “I need to add an integration with an external system.”
  - Add adapter/client in `src/integrations/`
  - Call it from service layer, not controller directly (unless purely transport concern)

- “I need to add middleware.”
  - Reusable/global: `src/middleware/`
  - Register at app level (`src/app.ts`) or route level (`module.routes.ts`) as appropriate

- “I need to add environment configuration.”
  - Add schema and typed mapping in `src/config/env.ts`
  - Update `.env.example`

- “I need to add startup/shutdown behavior.”
  - Place lifecycle logic in `src/server/`

- “I need to expose a module publicly.”
  - Export from module `index.ts`
  - Mount in `src/routes/index.ts`
