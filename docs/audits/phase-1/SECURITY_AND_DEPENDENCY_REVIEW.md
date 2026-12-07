# Security and Dependency Review

## Results and limits

- `npm audit --json` reported zero advisories on 2026-11-29 for the current lockfile. Registry network access was required; no update/install was performed. This is point-in-time advisory coverage only.
- `.env.example` contains placeholders and documented public values; local real `.env*` files were not observed. No secret scanner is configured, so absence of a high-confidence text match is not proof of secret-free history.
- There are no implemented authentication, authorization, API, database, contact, CSP, CSRF, rate-limit or Turnstile controls to audit. Security architecture docs describe requirements, not active protections.
- Admin routes must check Cloudflare Access JWT server-side for every protected page and mutation. Keep identity, publishing, and storage authorization separate from navigation visibility.
- Do not treat a content AST as safe by type alone. Use a constrained schema, allowlisted nodes/attributes/URLs and safe React rendering; test stored and reflected XSS payloads.
- Production CSP needs a reviewed nonce/hash strategy. Development-only allowances must not leak into production; no blanket `unsafe-eval` production policy.
- Contact intake is a P0 backlog item; guestbook remains optional P2. Before implementation, define retention/deletion, rate limiting, abuse handling, Turnstile server verification, private inbox access, and user-facing privacy notice.

## Tool coverage

No dedicated secret scanner, SAST, container scanner, or browser security test is configured. No new tooling was installed. Reassess with phase-specific controls when source routes and services exist.
