# Security Architecture & Threat Model — Living Portfolio

> **Status:** Approved Baseline  
> **Model:** Defense-in-Depth & Zero Trust  
> **Compliance:** OWASP Top 10 (2021) & OWASP API Security Top 10 (2023)  
> **Related Document:** [Backend Architecture](./BACKEND_ARCHITECTURE.md)

---

## 1. Zero-Trust Administrative Security Model

The Living Portfolio enforces security at both the edge network layer and the application runtime layer:

```mermaid
flowchart TD
    User["Public Request to /admin/*"] --> CFEdge["Cloudflare Edge Network"]
    
    subgraph ZeroTrust["Layer 1: Network Boundary (Cloudflare Access)"]
        CFEdge --> AccessPolicy{"Identity Verification Policy"}
        AccessPolicy -->|Unauthenticated| IdPLogin["Redirect to GitHub / Google SSO"]
        IdPLogin --> AccessPolicy
        AccessPolicy -->|Authenticated & Allowed| InjectJWT["Inject Headers: Cf-Access-Jwt-Assertion"]
    end

    subgraph ApplicationGuard["Layer 2: Edge Runtime Guard (Cloudflare Worker)"]
        InjectJWT --> VerifyJWT{"Verify Access JWT (Public Key & AUD)"}
        VerifyJWT -->|Invalid / Missing| Reject["401 Unauthorized / Reject Connection"]
        VerifyJWT -->|Cryptographically Verified| CheckRole{"Check Admin Role in D1"}
        CheckRole -->|Authorized| RenderCMS["Render Administrative View / Execute Mutation"]
        CheckRole -->|Unauthorized| Forbidden["403 Forbidden"]
    end
```

### 1.1. No Reliance on Client-Side Route Hiding
Administrative functionality is never secured simply by omitting links in the UI. Every administrative page and API handler independently verifies cryptographic identity assertions before serving data or processing commands.

---

## 2. Threat Vector Mitigations

| Threat Vector | Potential Vulnerability | Mitigation Strategy |
| :--- | :--- | :--- |
| **Broken Object Level Auth (BOLA/IDOR)** | Admin editing arbitrary resources by mutating IDs | All administrative mutations require authenticated admin session context; resource ownership is validated on the server. |
| **Cross-Site Scripting (XSS)** | Malicious scripts embedded in blog content or guestbook | 1. Content Security Policy (CSP) blocking unauthorized scripts.<br>2. Blog bodies stored as structured AST (Tiptap JSON) and rendered via typed React components, not raw `dangerouslySetInnerHTML`.<br>3. Guestbook strings sanitized and HTML-encoded. |
| **SQL Injection (SQLi)** | Attacker injecting SQL via search or filter inputs | Parameterized SQL execution exclusively via **Drizzle ORM** against Cloudflare D1. Zero string concatenation in query construction. |
| **Cross-Site Request Forgery (CSRF)** | Attacker tricking admin into executing state-changing requests | SameSite cookies for session tokens, custom header validation (`X-Requested-With`, `Origin` verification), and Cloudflare Access tokens. |
| **Bot Spam & Denial of Wallet** | Automated bots flooding contact form or guestbook | **Cloudflare Turnstile** integration on public mutation endpoints. Server-side validation of Turnstile token before accepting payload. |
| **Mass Assignment** | Users injecting administrative flags into profile inputs | Strict **Zod schemas** defining whitelist of accepted fields. Extra fields are rejected or stripped. |
| **Credential Leakage** | Hardcoding API keys or database tokens in git repository | Zero credentials committed. Environment placeholders in `.env.example`; runtime secrets managed via encrypted **Wrangler Secrets**. |
| **Supply Chain Vulnerabilities**| Malicious packages in dependency tree | Monitored with `npm audit`, dependency pinning in `package-lock.json`, and regular SCA audits via `/sca-audit`. |

---

## 3. Content Security Policy (CSP) Directives

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'unsafe-eval' https://challenges.cloudflare.com https://static.cloudflareinsights.com;
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  font-src 'self' https://fonts.gstatic.com data:;
  img-src 'self' data: blob: https:;
  connect-src 'self' https://cloudflareinsights.com https://challenges.cloudflare.com;
  frame-src https://challenges.cloudflare.com;
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'none';
```
*(Note: `'unsafe-eval'` is permitted selectively in development for WebGL shader compilation and Turbopack hot reloading; locked down in production).*

---

## 4. Administrative Audit Logging

Every state-changing administrative operation records an immutable entry into `audit_logs`:
- `user_id`: Identity of the performing administrator.
- `action`: Specific operation (`post.create`, `project.delete`, `settings.update`).
- `entity` & `entity_id`: Target resource identifiers.
- `changes_json`: Structured before/after diff of modified fields.
- `ip_hash`: One-way SHA-256 hash of client IP for diagnostic auditing without storing raw PII.
- `timestamp`: UTC timestamp of the operation.

---

## 5. Related Documentation

- [Backend Architecture](./BACKEND_ARCHITECTURE.md)
- [Database Overview](./DATABASE_OVERVIEW.md)
- [Free-Tier Constraints](../deployment/FREE_TIER_CONSTRAINTS.md)
