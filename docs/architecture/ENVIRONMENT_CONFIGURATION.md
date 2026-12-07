# Environment and Dependency Configuration

This guide describes the configuration the current scaffold consumes. Future service names below are interface examples only; no service credentials or bindings are currently required.

## Development runtime and packages

- Node.js `>=20.9.0` is declared in `package.json`, matching the installed Next.js 16.4.6 engine requirement. The verified environment was Node.js 24.19.0 and npm 12.0.2.
- npm and the committed `package-lock.json` are the package manager contract. No `packageManager` pin or `.nvmrc` was added: the engine range is the single Node declaration, and the lockfile provides reproducible dependency resolution.
- Installed direct dependencies are Next.js/React, Tailwind CSS with the existing Turbopack integration, TypeScript, and ESLint. Zod, Drizzle, OpenNext, Wrangler, D1, UI libraries, and creative libraries are planned, not installed.
- `npm audit` on 2026-11-29 reported zero advisories across 432 dependency entries. The audit required registry access and is point-in-time evidence, not a security certification. The lockfile contains license metadata; that inventory is not a legal license-compliance opinion.

## Current public configuration

`NEXT_PUBLIC_APP_URL` is optional. Set it to an absolute HTTP(S) origin to generate absolute metadata URLs. Local HTTP/localhost is accepted outside production; production configuration must use HTTPS and may not use a loopback hostname. If absent, Next.js keeps metadata URLs relative. Errors name the variable and constraints but never include the supplied value.

The variable is read directly in `src/config/public-env.ts` so Next.js can perform its supported build-time substitution. `NEXT_PUBLIC_*` values are public and can be frozen into client bundles at `next build`; never place credentials in them. The current value is only used for root metadata and is not passed to Client Components.

For local development, copy `.env.example` to `.env.local` and optionally uncomment the localhost URL. The example is otherwise empty of values. Next.js loads root-level `.env*` files; this repository ignores real environment files while keeping `.env.example` tracked. Do not create production secrets in the repository.

## Server-only configuration boundary

`src/config/server-env.ts` is guarded with `server-only`. It accepts optional values supplied by its caller, rejects blank values, validates the Cloudflare Access team domain as an HTTPS origin, and reports variable names only. It deliberately does **not** read `process.env`, require secrets at module load, or assume Worker bindings are exposed as process environment variables. No current feature invokes it, so missing Turnstile or Access configuration cannot block the public page.

When a feature is implemented, its server entry point must map values from the actual runtime source into this boundary and require only the values needed by that operation. Never pass the resulting object or secrets to Client Components, page props, metadata, browser APIs, or public responses.

## Cloudflare and future integrations

- A D1 database is a runtime binding, not a `DATABASE_URL`. Obtain it through the selected OpenNext/Workers binding API in the separate compatibility phase.
- Cloudflare secrets and runtime bindings are distinct from Next.js build-time environment variables. No Wrangler, OpenNext, D1, Access, or Turnstile integration is implemented here.
- Future variables such as `TURNSTILE_SECRET_KEY`, `CLOUDFLARE_ACCESS_AUD`, and `CLOUDFLARE_ACCESS_TEAM_DOMAIN` should be configured only with the corresponding feature, through the chosen runtime's secret/binding mechanism. Do not add them to `.env.example` before they are consumed.
- A local Next.js build does not verify Worker binding access or deployment compatibility.
