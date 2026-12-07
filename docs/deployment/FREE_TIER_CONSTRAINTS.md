# Cloudflare Free-Tier Constraints & Risk Analysis — Living Portfolio

> **Status:** Dated planning snapshot; recheck official limits before implementation or deployment
> **Verification Date:** November 2026
> **Cost Objective:** Minimize cost; free-tier use and zero billing are not guaranteed
> **Related Document:** [Cloudflare Strategy](./CLOUDFLARE_STRATEGY.md)

---

## 1. Verified Official Free-Tier Limits

The following specifications are retrieved from official Cloudflare platform documentation and reflect the active operational boundaries of the free tier:

| Service / Resource | Verified Free-Tier Limit | Source Link | Behavioral Consequence on Exceeding Limit |
| :--- | :--- | :--- | :--- |
| **Workers: Requests** | **100,000 requests / day** | [Workers Platform Limits](https://developers.cloudflare.com/workers/platform/limits/) | Returns `429 Too Many Requests` when quota is exhausted. Resets at 00:00 UTC. |
| **Workers: CPU Time** | **10 ms / invocation** | [Workers Platform Limits](https://developers.cloudflare.com/workers/platform/limits/) | Worker is terminated with an unhandled runtime error if execution exceeds 10ms CPU time. |
| **Workers: Memory** | **128 MB / isolate** | [Workers Platform Limits](https://developers.cloudflare.com/workers/platform/limits/) | Isolate crashes with out-of-memory error. |
| **Workers: Script Size** | **64 MiB uncompressed; no compressed-size cap** | [Workers Platform Limits](https://developers.cloudflare.com/workers/platform/limits/) | Deployment rejected if the uncompressed limit is exceeded. |
| **Workers: Subrequests** | **50 subrequests / request** | [Workers Platform Limits](https://developers.cloudflare.com/workers/platform/limits/) | Additional `fetch()` or binding calls throw runtime exceptions. |
| **Workers: Total Workers**| **100 Workers / account** | [Workers Platform Limits](https://developers.cloudflare.com/workers/platform/limits/) | Cannot create new Workers beyond 100. |
| **Workers: Static Assets**| **Free/unlimited asset requests** | [Static Assets Billing and Limits](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) | Requests routed to the Worker (for example via `run_worker_first`) do invoke compute. |
| **Static Assets: Storage** | **20,000 files / version** (max 25 MiB/file) | [Static Assets Limits](https://developers.cloudflare.com/workers/static-assets/) | Deployment fails if file count or file size exceeds limits. |
| **D1: Daily Read Rows** | **5,000,000 rows / day** | [D1 Platform Limits](https://developers.cloudflare.com/d1/platform/limits/) | Queries fail and throw database errors when limit is reached. Resets at 00:00 UTC. |
| **D1: Daily Write Rows**| **100,000 rows / day** | [D1 Platform Limits](https://developers.cloudflare.com/d1/platform/limits/) | Mutations fail and throw errors when limit is reached. Resets at 00:00 UTC. |
| **D1: Database Storage** | **500 MB / database** (5 GB account total) | [D1 Platform Limits](https://developers.cloudflare.com/d1/platform/limits/) | Writes fail when database size reaches 500 MB. |
| **D1: Databases Count** | **10 databases / account** | [D1 Platform Limits](https://developers.cloudflare.com/d1/platform/limits/) | Account cannot create more than 10 D1 databases. |
| **D1: Read Subrequests** | **50 read subrequests / Worker invocation** | [D1 Platform Limits](https://developers.cloudflare.com/d1/platform/limits/) | Treat as a subrequest limit, not a generic SQL query-count guarantee. |
| **D1: Backup Retention** | **7 days (Time Travel)** | [D1 Platform Limits](https://developers.cloudflare.com/d1/platform/limits/) | Point-in-time recovery available for up to 7 days. |
| **Cloudflare Access** | Plan/account-specific; verify current seat limits | [Cloudflare One setup](https://developers.cloudflare.com/cloudflare-one/setup/) | Confirm current organization plan and onboarding requirements before selecting identity configuration. |
| **Cloudflare Turnstile** | Free plan; up to 20 widgets, unlimited challenges | [Turnstile plans](https://developers.cloudflare.com/turnstile/plans/) | Configure server-side token validation and monitor plan changes. |
| **Web Analytics** | Free, privacy-first product | [Web Analytics overview](https://developers.cloudflare.com/web-analytics/about/) | Verify any privacy and disclosure obligations for the final setup. |

---

## 2. Critical Financial Exposure Finding: Cloudflare R2

> [!NOTE]
> **Dynamic media storage is not selected.** R2 activation, account billing requirements, and current allowances need a separate account-specific review and user decision before use.

### Architectural Decision on Media Storage
To honor the user's strict zero-cost, no-credit-card requirement:
1. **Initial Phase Media Strategy:** All images, textures, 3D models (`.glb`), custom fonts, and static documents are bundled inside the repository's `public/` directory and deployed via **Cloudflare Workers Static Assets**.
2. **Advantages:**
   - Free and unlimited request serving.
   - Zero billing risk (no credit card required).
   - Generous capacity: up to 20,000 files, up to 25 MiB per individual asset.
3. **Future Optional R2 Evaluation:** Cloudflare R2 integration is deferred to a future phase and will only be implemented if the user explicitly approves adding payment credentials for dynamic CMS media uploads.

---

## 3. Potential Free-Tier Blockers & Mitigation Engineering

```mermaid
flowchart TD
    subgraph Risks["Identified Free-Tier Risks"]
        R1["10 ms CPU Limit per Invocation"]
        R2["100,000 Daily Worker Requests"]
        R3["5,000,000 Daily D1 Read Rows"]
    end

    subgraph Mitigations["Engineered Mitigations"]
        M1["Offload WebGL/Three.js to client browser; pre-render static HTML"]
        M2["run_worker_first: false routes static assets to CDN directly"]
        M3["Compound SQL indexes + Edge CDN caching with stale-while-revalidate"]
    end

    R1 --> M1
    R2 --> M2
    R3 --> M3
```

### Risk 1: The 10 ms CPU Time Limit
- **The Threat:** Heavy template rendering, cryptography, or in-memory parsing can exceed the 10 ms CPU budget on cold starts, crashing the Worker.
- **The Solution:**
  - Heavy 3D rendering and animations run 100% on the client's GPU via WebGL.
  - Complex markdown parsing is eliminated at runtime by storing pre-validated Tiptap JSON AST.
  - Public pages leverage edge caching (`Cache-Control: s-maxage=...`), so cache hits return instantly without invoking application logic.

### Risk 2: 100,000 Daily Requests Exhaustion
- **The Threat:** High traffic or image asset loading can burn through 100k requests in hours.
- **The Solution:**
  - Static asset requests do not invoke Worker compute.
  - Public HTML responses are cached at Cloudflare edge data centers.

### Risk 3: 5,000,000 D1 Read Rows Exhaustion
- **The Threat:** Unindexed table scans across growing blog or activity datasets can consume millions of row reads per day.
- **The Solution:**
  - Unique indexes on all slugs.
  - Compound indexes on `(status, published_at DESC)`.
  - Hard limit of 20 items per page on all queries.

---

## 4. OpenNext Runtime Compatibility Gate

No compatibility conclusion is established. The installed Next.js 16.4.6 local build has not been built or previewed with `@opennextjs/cloudflare` and Wrangler. Complete a local compatibility spike and recheck the exact adapter's Next peer range, Node compatibility, bindings, caching and asset behavior before committing to D1/CMS/creative implementation. Cloudflare Workers supports a subset of Node compatibility APIs; a blanket ban on Node APIs is not a sufficient compatibility test.

---

## 5. Related Documentation

- [Cloudflare Strategy](./CLOUDFLARE_STRATEGY.md)
- [System Architecture](../architecture/SYSTEM_ARCHITECTURE.md)
- [Backend Architecture](../architecture/BACKEND_ARCHITECTURE.md)
- [Security Architecture](../architecture/SECURITY_ARCHITECTURE.md)
