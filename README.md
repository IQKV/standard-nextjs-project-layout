# Next.js Project Layout

GitHub template for bootstrapping modern full-stack Next.js applications on the iQ Key Value platform. Provides a standardized App Router layout with PostgreSQL and Drizzle ORM, Better Auth, Tailwind CSS v4, shadcn/ui, and a multi-stage Docker build — all quality tooling pre-wired, with no Vercel lock-in.

[![License](https://img.shields.io/github/license/IQKV/standard-nextjs-project-layout?style=flat-square)](LICENSE)

## About

This template gives you a production-ready starting point:

- **Next.js 16 App Router** — React Server Components, Server Actions and route handlers, built with Turbopack
- **React 19 + TypeScript 6** — strict types and the `@/*` path alias
- **PostgreSQL + Drizzle ORM** — typed schema in `lib/db/schema.ts`, versioned migrations via `drizzle-kit`, and a pooled `postgres` client
- **Better Auth** — email/password sessions behind a single catch-all route handler and enforced in middleware
- **Zod** — schemas validated at every trust boundary (forms, Server Actions, route handlers)
- **Tailwind CSS v4** — CSS-first configuration via `@tailwindcss/postcss`; no `tailwind.config`
- **shadcn/ui** — Radix primitives with Lucide icons and Sonner toasts, generated into `components/ui`
- **Resend** — transactional email client preinstalled
- **Docker** — multi-stage build producing a standalone image, with `drizzle-kit migrate` on boot
- **Vendor neutral** — runs on any container host; Vercel is optional, never required
- **Quality tools** — ESLint, Oxlint, Stylelint, Oxfmt, Vitest, Husky git hooks, commitlint, and release-it
- **CI** — GitHub Actions build/lint/test, commit-message and PR-title checks, and Dependabot

## Template Usage

1. Click **[Use this template](https://github.com/IQKV/standard-nextjs-project-layout/generate)** to create your repository
2. Run through [scaffolding.md](scaffolding.md) to replace the `standard-nextjs-project-layout` / `@iqkv/standard-nextjs-project-layout` tokens
3. Update `package.json` — `name`, `description`, and `repository`
4. Rewrite this `README.md` — use [README.template.md](README.template.md) as the target structure
5. Delete `scaffolding.md` when you are done

## Documentation

- [API Documentation](./docs/api/README.md)
- [Architecture Overview](./docs/architecture/README.md)
- [Deployment Guide](./docs/deployment/README.md)
- [Contributing Guidelines](.github/CONTRIBUTING.md)

## Tech Stack

- Next.js 16 (App Router, Turbopack) + React 19 + TypeScript 6
- PostgreSQL with Drizzle ORM (`drizzle-orm`, `drizzle-kit`, `postgres`)
- Better Auth for authentication and Zod for validation
- Tailwind CSS v4 + shadcn/ui (Radix, Lucide, Sonner)
- Resend for transactional email
- Docker / Docker Compose
- ESLint, Oxlint, Stylelint, Oxfmt, Vitest

## Prerequisites

- Node.js >= 24 & pnpm 10
- PostgreSQL 16+ (or Docker Compose)
- Docker & Docker Compose (for the container workflow)

## Quick Start

```bash
# Clone the repository (or create one from the template)
git clone https://github.com/IQKV/standard-nextjs-project-layout.git my-app
cd my-app

# Install dependencies and git hooks
pnpm install

# Copy environment variables
cp .env.example .env
# Edit .env — set DATABASE_URL and BETTER_AUTH_SECRET

# Apply database migrations
pnpm db:migrate

# Run the app
pnpm dev
# → http://localhost:3000
```

## Environment Variables

| Variable             | Default                 | Description                          |
| -------------------- | ----------------------- | ------------------------------------ |
| `DATABASE_URL`       | (required)              | PostgreSQL connection string         |
| `BETTER_AUTH_SECRET` | (required)              | Signing secret for auth sessions     |
| `BETTER_AUTH_URL`    | `http://localhost:3000` | Public base URL of the app           |
| `RESEND_API_KEY`     | (required)              | Resend API key (transactional email) |
| `RESEND_FROM`        | `noreply@example.com`   | Default sender address               |

> Copy `.env.example` to `.env` and fill in values per environment.

## Commands

```bash
# Development
pnpm dev              # Turbopack dev server
pnpm build            # Production build
pnpm start            # Serve the production build

# Database
pnpm db:generate      # Generate migrations from the schema
pnpm db:migrate       # Apply migrations
pnpm db:push          # Push the schema directly (dev only)
pnpm db:seed          # Seed the database
pnpm db:studio        # Open Drizzle Studio

# Quality
pnpm lint             # ESLint + Oxlint + Stylelint
pnpm type-check       # tsc --noEmit
pnpm test             # Vitest
pnpm formatter:check  # Oxfmt check
```

## Docker

```bash
# Build image (multi-stage, standalone output)
docker build -t iqkv/standard-nextjs-project-layout:latest .

# Run the full stack (app + PostgreSQL)
docker compose up --build
```

The runtime image applies migrations with `drizzle-kit migrate` before `next start`, so the schema is current on boot.

## Project Structure

```
.
├── app/                      # App Router — routes, layouts, route handlers
│   ├── (auth)/               # Sign-in / sign-up route group
│   ├── api/auth/[...all]/    # Better Auth catch-all handler
│   ├── layout.tsx            # Root layout (fonts, providers, Toaster)
│   └── page.tsx              # Landing page
├── components/ui/            # shadcn/ui components
├── lib/
│   ├── db/
│   │   ├── index.ts          # Pooled postgres client
│   │   ├── schema.ts         # Drizzle schema
│   │   └── seed.ts           # Seed script
│   ├── auth.ts               # Better Auth server instance
│   ├── auth-client.ts        # Better Auth browser client
│   ├── email.ts              # Resend client
│   └── env.ts                # Zod-validated environment
├── drizzle/                  # Generated migrations
├── public/                   # Static assets
├── Dockerfile
├── compose.yaml
├── drizzle.config.ts
├── next.config.ts            # output: "standalone"
└── package.json
```

## Branch Strategy

> **Template note:** This is the default strategy shipped with the template. Replace it with whatever model fits your team (Gitflow, GitHub Flow, environment branches, etc.) — update branch names, CI triggers, and protection rules to match.

This template uses **scaled trunk-based development**:

- `dev` is the trunk — always stable and deployable
- Short-lived feature/bugfix branches merge into `dev` via pull request
- Releases are cut from `dev` as annotated tags (`v1.2.0`) — no separate release branch

```
dev  ← trunk
├── feature/*
├── bugfix/*
├── improvement/*
├── hotfix/*
└── rfc/*
```

## Contributing

Please read our [Contributing Guidelines](.github/CONTRIBUTING.md) and [Code of Conduct](.github/CODE_OF_CONDUCT.md).

## License

This project is licensed under the Apache License. See the [LICENSE](LICENSE) file for details.

---

## Boilerplate Architecture

- **Application**: Next.js 16 App Router with React Server Components and Server Actions; Turbopack for dev and build
- **Data**: Drizzle ORM against PostgreSQL — typed schema, versioned migrations, and a pooled `postgres` client
- **Auth**: Better Auth sessions behind a single catch-all route handler, enforced in middleware
- **Validation**: Zod schemas validated at every trust boundary (forms, Server Actions, route handlers)
- **UI**: Tailwind CSS v4 (CSS-first config) with shadcn/ui on Radix, Lucide icons, and Sonner toasts
- **Email**: a Resend client for transactional mail
- **Containers**: multi-stage Dockerfile with the standalone Next.js output and a `drizzle-kit migrate` step on boot
- **Deployment**: vendor neutral — any container host works, Vercel is optional
- **Quality Tools**: ESLint, Oxlint, Stylelint, Oxfmt, Vitest, Husky hooks, and conventional commits

> See [AGENTS.md](AGENTS.md) for repository structure and agent guidelines.
