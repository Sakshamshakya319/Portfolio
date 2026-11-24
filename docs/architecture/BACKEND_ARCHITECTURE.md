# Backend Architecture — Living Portfolio

> **Status:** Approved Baseline  
> **Runtime Target:** Cloudflare Workers V8 Isolate Runtime (via OpenNext)  
> **Database:** Cloudflare D1 Serverless Relational Database  
> **Data Layer:** Drizzle ORM (Type-Safe Query Builder)  
> **Related Document:** [Database Overview](./DATABASE_OVERVIEW.md)

---

## 1. Edge Server Architecture Overview

The backend operates entirely within the stateless **Cloudflare Workers** runtime. There is no long-running Node.js process, persistent filesystem, or stateful memory cache across cold starts. Every request is handled by an isolated V8 worker instance.

```mermaid
flowchart TD
    Request["Incoming HTTP Request"] --> EdgeMiddleware["Edge Middleware / Guard"]
    
    subgraph ValidationAuth["Validation & Security Layer"]
        EdgeMiddleware --> AccessJWT["Cloudflare Access JWT Check"]
        AccessJWT --> ZodValidation["Zod Request Body & Param Validation"]
    end

    subgraph ServiceLayer["Domain Service Layer (src/server/services/*)"]
        ZodValidation --> ProjectService["ProjectService"]
        ZodValidation --> JournalService["JournalService"]
        ZodValidation --> ActivityService["ActivityService"]
        ZodValidation --> AdminService["AdminService"]
    end

    subgraph RepoLayer["Repository Layer (src/server/repositories/*)"]
        ProjectService --> ProjectRepo["ProjectRepository"]
        JournalService --> JournalRepo["JournalRepository"]
        ActivityService --> ActivityRepo["ActivityRepository"]
        AdminService --> AuditRepo["AuditRepository"]
    end

    subgraph DatabaseLayer["Data Access (src/db/*)"]
        ProjectRepo --> DrizzleClient["Drizzle ORM (env.DB Binding)"]
        JournalRepo --> DrizzleClient
        ActivityRepo --> DrizzleClient
        AuditRepo --> DrizzleClient
        DrizzleClient --> CloudflareD1["Cloudflare D1 (SQLite)"]
    end
```

---

## 2. Layered Architecture Principles

### 2.1. Separation of Concerns
1. **API Handlers (`src/app/api/*`):** Responsible only for parsing HTTP requests, invoking validation schemas, catching errors, and returning formatted JSON responses with appropriate cache headers.
2. **Domain Services (`src/server/services/*`):** Encapsulate business logic, state transitions (e.g. publishing a blog post automatically creating an activity log entry), authorization rules, and cache invalidation triggers.
3. **Repositories (`src/server/repositories/*`):** Mediate direct data retrieval and persistence using Drizzle ORM. They abstract SQL queries and ensure relational integrity.
4. **Validation Schemas (`src/server/validation/*`):** Reusable Zod schemas defining the shape of every inbound mutation payload.

### 2.2. Dependency Injection via Worker Environment
Cloudflare Workers inject external resources through the `env` context.
- **Database Binding:** `env.DB` (the native Cloudflare D1 database instance).
- **Access Config:** `env.CF_ACCESS_TEAM_DOMAIN`, `env.CF_ACCESS_AUD`.
- **Bot Defense Secret:** `env.TURNSTILE_SECRET_KEY`.

Database instances are created per request using a factory helper:
```typescript
import { drizzle } from "drizzle-orm/d1";
import * as schema from "@/db/schema";

export function getDb(d1: D1Database) {
  return drizzle(d1, { schema });
}
```

---

## 3. Request Lifecycle and Error Boundaries

1. **Incoming Request:** Cloudflare Edge evaluates routing. If an `/admin/*` path is requested, Cloudflare Access validates the visitor's identity token before the Worker is invoked.
2. **Worker Execution:** The Next.js request handler initializes in an isolate.
3. **Execution Safety:** All mutations execute inside structured `try/catch` blocks.
4. **Structured Error Protocol:**
   - Client errors (validation, invalid credentials) return `400 Bad Request` or `401 Unauthorized` with structured JSON detail: `{ error: string, issues?: ZodIssue[] }`.
   - Unexpected server errors return `500 Internal Server Error` with an anonymous error trace ID; detailed error stack traces are emitted to Cloudflare Workers Logs and never leaked to the client.
5. **CPU Budget Discipline:** Query complexity is constrained with explicit pagination limits (default 20 records per page) and indexed lookups to ensure execution completes within the 10ms CPU limit.

---

## 4. Related Documentation

- [System Architecture](./SYSTEM_ARCHITECTURE.md)
- [Database Overview](./DATABASE_OVERVIEW.md)
- [Security Architecture](./SECURITY_ARCHITECTURE.md)
- [Cloudflare Strategy](../deployment/CLOUDFLARE_STRATEGY.md)
