# Project Name

<!-- TEMPLATE: This README.template.md is a starter template. Copy parts into your real README.md and replace placeholders. -->

<details>
  <summary><strong>How to use this template (click to expand)</strong></summary>

1. Rename the title above to your project name and optionally add a logo right below it.
2. Add badges (build, tests, coverage, license) under the title.
3. Fill each section below with your actual project content (keep the section order if you like it).
4. Replace placeholder code blocks and bullet points with real commands and steps.
5. Keep the "Documentation" links if you want quick access to template docs, or remove them in your final README.md.
6. Remove this guidance block after you finish customizing.

</details>

- Add your project logo.
- Write a short introduction to the project.
- If you are using badges, add them here.

<details>
  <summary><strong>Badge examples (optional)</strong></summary>

- Build: <code>![CI](https://img.shields.io/github/actions/workflow/status/ORG/REPO/ci.yml?label=CI)</code>
- Tests: <code>![Tests](https://img.shields.io/badge/tests-passing-brightgreen)</code>
- Coverage: <code>![Coverage](https://img.shields.io/badge/coverage-100%25-brightgreen)</code>
- License: <code>![License](https://img.shields.io/github/license/ORG/REPO)</code>

</details>

## About

Add a detailed introduction about the project here, everything you want the reader to know.

## Documentation

- [API Documentation](docs/api/README.md)
- [Architecture Overview](docs/architecture/README.md)
- [Deployment Guide](docs/deployment/README.md)
- [Contributing Guidelines](.github/CONTRIBUTING.md)

---

<details>
  <summary><strong>✅ Pre-publish checklist (remove in final README)</strong></summary>

- [ ] Title updated and logo added
- [ ] Badges added (CI, tests, coverage, license)
- [ ] About/Usage/Installation/Commands completed
- [ ] Development prerequisites and environment documented
- [ ] Architecture notes reflect your stack and modules
- [ ] Links verified (Quick Start, docs, external resources)

</details>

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

> See [AGENTS.md](AGENTS.md) for detailed project structure and agent guidelines.
