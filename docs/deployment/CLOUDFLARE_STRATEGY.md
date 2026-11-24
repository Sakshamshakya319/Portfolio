# Cloudflare Deployment Strategy — Living Portfolio

> **Status:** Approved Baseline  
> **Deployment Target:** Cloudflare Workers (via OpenNext)  
> **Infrastructure Model:** Zero-Cost Serverless Edge  
> **Related Document:** [Free-Tier Constraints](./FREE_TIER_CONSTRAINTS.md)

---

## 1. Deployment Topology & Build Pipeline

```mermaid
flowchart TD
    GitCommit["Git Tag / Production Push"] --> GitHubActions["Build & Verification Pipeline"]
    
    subgraph BuildPipeline["Local / CI Verification"]
        GitHubActions --> Typecheck["npm run typecheck"]
        Typecheck --> Lint["npm run lint"]
        Lint --> OpenNextBuild["npx @opennextjs/cloudflare build"]
    end

    subgraph OpenNextArtifacts["OpenNext Compilation"]
        OpenNextBuild --> WorkerBundle[".open-next/worker.js (Server Code)"]
        OpenNextBuild --> StaticAssets[".open-next/assets/ (Static Assets)"]
    end

    subgraph CloudflareDeploy["Wrangler Edge Deployment"]
        WorkerBundle --> WranglerDeploy["wrangler deploy"]
        StaticAssets --> WranglerDeploy
        WranglerDeploy --> CFWorkers["Cloudflare Workers Runtime"]
        WranglerDeploy --> CFStatic["Cloudflare Static Asset Storage"]
    end

    subgraph DatabaseSync["Database Migrations"]
        GitHubActions --> DrizzleMigrations["drizzle-kit generate"]
        DrizzleMigrations --> D1Apply["wrangler d1 migrations apply DB --remote"]
        D1Apply --> CFD1["Cloudflare D1 Production Database"]
    end
```

---

## 2. OpenNext & Wrangler Configuration Architecture

### 2.1. Wrangler Configuration (`wrangler.jsonc`)
The planned configuration declares bindings and static asset routing:
```jsonc
{
  "name": "living-portfolio",
  "main": ".open-next/worker.js",
  "compatibility_date": "2026-11-24",
  "compatibility_flags": ["nodejs_compat"],
  "assets": {
    "directory": ".open-next/assets",
    "binding": "ASSETS",
    "run_worker_first": false
  },
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "living-portfolio-db",
      "database_id": "<D1_DATABASE_ID>"
    }
  ],
  "observability": {
    "enabled": true
  }
}
```

### 2.2. The `run_worker_first: false` Advantage
By setting `run_worker_first: false`, all requests matching static asset paths (images, fonts, 3D models, textures, client JS chunks) are served directly by Cloudflare's global CDN **without invoking the Worker script**. This ensures that heavy asset traffic consumes **0 of the 100,000 daily Worker invocations**, preserving the entire quota for dynamic HTML and API endpoints.

---

## 3. Database Provisioning and Migration Workflow

1. **Local Development:** Developers run against Cloudflare D1's local SQLite simulation (`wrangler d1 ... --local`).
2. **Schema Declaration:** Tables are defined in TypeScript (`src/db/schema/*`) using Drizzle ORM.
3. **Migration Generation:** Running `npx drizzle-kit generate` produces discrete, deterministic SQL migration files in `drizzle/`.
4. **Remote Deployment:** Schema migrations are deployed using:
   ```bash
   wrangler d1 migrations apply living-portfolio-db --remote
   ```
5. **Time Travel Safety:** Cloudflare D1 maintains automated 7-day Time Travel point-in-time recovery, allowing instantaneous rollback if an erroneous migration occurs.

---

## 4. Edge Caching and Content Invalidation

```mermaid
sequenceDiagram
    autonumber
    actor Visitor
    participant CDN as Cloudflare Edge CDN
    participant Worker as Next.js Worker
    participant D1 as Cloudflare D1
    actor Admin

    Visitor->>CDN: GET /blog/scalable-architecture
    alt Cache Hit (Within TTL)
        CDN-->>Visitor: 200 OK (Edge Cached HTML)
    else Cache Miss / Revalidate
        CDN->>Worker: Invoke Next.js Server Handler
        Worker->>D1: Query Post by Slug
        D1-->>Worker: Return Post Record
        Worker-->>CDN: 200 OK + Cache-Control: s-maxage=86400, stale-while-revalidate=3600
        CDN-->>Visitor: 200 OK
    end

    Note over Admin,Worker: Admin updates article in Private CMS
    Admin->>Worker: POST /api/admin/journal/[id]
    Worker->>D1: Update Post Record
    Worker->>CDN: Trigger Cache Purge for /blog/scalable-architecture
```

Public pages utilize stale-while-revalidate headers. When content is published or edited via the private CMS, the domain service invokes a targeted cache purge, ensuring visitors receive fresh content without global cache thrashing.

---

## 5. Security & Analytics Setup

- **Cloudflare Access:** Configured in the Zero Trust dashboard to protect the `/admin/*` route pattern with GitHub OAuth and hardware security key (WebAuthn/YubiKey) support.
- **Cloudflare Turnstile:** Invisible bot defense widget embedded on contact and guestbook forms.
- **Cloudflare Web Analytics:** Lightweight JS beacon loaded asynchronously for zero-cookie visitor analytics.

---

## 6. Related Documentation

- [Free-Tier Constraints](./FREE_TIER_CONSTRAINTS.md)
- [System Architecture](../architecture/SYSTEM_ARCHITECTURE.md)
- [Backend Architecture](../architecture/BACKEND_ARCHITECTURE.md)
- [Security Architecture](../architecture/SECURITY_ARCHITECTURE.md)
