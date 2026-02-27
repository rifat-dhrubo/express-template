# Express TypeScript Template

Express + TypeScript starter with strict lint/format setup, common middleware, zod validation, and vertical-slice modules.

## Stack

- Node `22.15.1`
- `pnpm`
- ESM + TypeScript
- ESLint (strict) + Prettier

## Setup

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Server starts on `http://localhost:8000` by default.

## Scripts

- `pnpm dev` - run in watch mode
- `pnpm build` - compile to `dist`
- `pnpm start` - run compiled server
- `pnpm lint` - run ESLint
- `pnpm lint:fix` - auto-fix lint issues
- `pnpm format` - run Prettier write
- `pnpm format:check` - run Prettier check
- `pnpm typecheck` - TypeScript check only
- `pnpm commit` - interactive conventional commit

## Git Hooks

- `pre-commit`: runs `lint-staged` on staged files (`eslint --fix` + `prettier --write`)
- `commit-msg`: enforces strict Conventional Commits via `commitlint`
- `pre-push`: runs `pnpm typecheck`

Use `pnpm commit` to create Conventional Commits with Commitizen.

## Routes

- `GET /health` - infra health endpoint
- `GET /api/v1/example/greet?name=Rifat` - sample validated endpoint

## API Docs

- `GET /openapi.json` - OpenAPI 3.0.3 spec
- `GET /docs` - Swagger UI

Docs are public by default and controlled by `OPENAPI_PUBLIC=true`.

## Folder Structure

```text
src/
  config/
  core/
    errors/
    middleware/
  modules/
    health/
      health.route.ts
      health.service.ts
      health.schema.ts
    example/
      example.route.ts
      example.service.ts
      example.schema.ts
  routes/
  app.ts
  server.ts
```

## Error Format

All errors return:

```json
{
  "code": "SOME_CODE",
  "message": "Some message",
  "details": null
}
```

Validation errors return HTTP `422` with code `VALIDATION_ERROR` and normalized details:

```json
{
  "code": "VALIDATION_ERROR",
  "message": "Validation failed",
  "details": [{ "field": "query.name", "message": "String must contain at least 1 character(s)" }]
}
```
