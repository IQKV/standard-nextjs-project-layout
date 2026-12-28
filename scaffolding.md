# Scaffolding a New Project from This Template

Every token that must be replaced when creating a new project from
`standard-nextjs-project-layout`, the files that reference it, and the
application files this template still needs to grow.

---

## Token Map

The example column uses a hypothetical **task-board** project.

| Token                                  | Kind              | Example replacement |
| -------------------------------------- | ----------------- | ------------------- |
| `standard-nextjs-project-layout`       | repository / slug | `task-board`        |
| `@iqkv/standard-nextjs-project-layout` | package name      | `@iqkv/task-board`  |

---

## Step-by-Step

### 1. Copy and rename the repository

```bash
cp -r standard-nextjs-project-layout task-board
cd task-board
```

### 2. Global text replacement

Apply these **in order** — the scoped package name first, then the slug:

```
@iqkv/standard-nextjs-project-layout  →  @iqkv/task-board
standard-nextjs-project-layout        →  task-board
```

Common places: `package.json`, `README.md`, `README.template.md`, `docs/**`,
`.github/**`, `scaffolding.md`.

### 3. Update `package.json`

| Field         | Value                    |
| ------------- | ------------------------ |
| `name`        | `@iqkv/task-board`       |
| `description` | your project description |
| `repository`  | your repository URL      |

### 4. Regenerate the lockfile

```bash
pnpm install
```

### 5. Verify

```bash
pnpm formatter:check
pnpm lint
pnpm type-check
```

### 6. Delete this file

```bash
git rm scaffolding.md
```

---

## Application Files to Build

This template currently ships repository tooling only. The follow-up step adds
the application itself; the layout mirrors [README.md](README.md#project-structure).

- [ ] `tsconfig.json` — strict mode, `@/*` path alias
- [ ] `eslint.config.mjs` — flat config extending `eslint-config-next`
- [ ] `next.config.ts` — `output: "standalone"`
- [ ] `postcss.config.mjs` — `@tailwindcss/postcss`
- [ ] `drizzle.config.ts` — schema and migrations paths
- [ ] `.env.example` — `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `RESEND_*`
- [ ] `app/layout.tsx`, `app/page.tsx`, `app/globals.css`
- [ ] `app/api/auth/[...all]/route.ts` — Better Auth handler
- [ ] `middleware.ts` — session enforcement and security headers
- [ ] `lib/env.ts` — Zod-validated environment
- [ ] `lib/db/index.ts`, `lib/db/schema.ts`, `lib/db/seed.ts`
- [ ] `lib/auth.ts`, `lib/auth-client.ts`
- [ ] `lib/email.ts` — Resend client
- [ ] `components/ui/*` — shadcn/ui components, including the Sonner `Toaster`
- [ ] `Dockerfile` and `compose.yaml` — standalone multi-stage build + migrate
- [ ] `vitest.config.ts` and a first test

---

## Checklist

- [ ] Repository and package renamed
- [ ] `package.json` name, description, and repository updated
- [ ] `pnpm-lock.yaml` regenerated
- [ ] CI green (formatter, lint, type-check)
- [ ] `README.md` rewritten from `README.template.md`
- [ ] `scaffolding.md` deleted
