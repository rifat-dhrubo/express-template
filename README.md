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

Server starts on `http://localhost:3000` by default.

## Scripts

- `pnpm dev` - run in watch mode
- `pnpm build` - compile to `dist`
- `pnpm start` - run compiled server
- `pnpm lint` - run ESLint
- `pnpm lint:fix` - auto-fix lint issues
- `pnpm format` - run Prettier write
- `pnpm format:check` - run Prettier check
- `pnpm typecheck` - TypeScript check only

## Routes

- `GET /health` - infra health endpoint
- `GET /api/v1/example/greet?name=Rifat` - sample validated endpoint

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
