# Cloudflare Free-Tier Constraints & Risk Analysis — Living Portfolio

> **Status:** Verified Against Official Documentation  
> **Verification Date:** November 2026  
> **Primary Objective:** 100% Free-Tier Operation with Zero Unexpected Financial Exposure  
> **Related Document:** [Cloudflare Strategy](./CLOUDFLARE_STRATEGY.md)

---

## 1. Verified Official Free-Tier Limits

The following specifications are retrieved from official Cloudflare platform documentation and reflect the active operational boundaries of the free tier:

| Service / Resource | Verified Free-Tier Limit | Source Link | Behavioral Consequence on Exceeding Limit |
| :--- | :--- | :--- | :--- |
| **Workers: Requests** | **100,000 requests / day** | [Workers Platform Limits](https://developers.cloudflare.com/workers/platform/limits/) | Returns `429 Too Many Requests` when quota is exhausted. Resets at 00:00 UTC. |
| **Workers: CPU Time** | **10 ms / invocation** | [Workers Platform Limits](https://developers.cloudflare.com/workers/platform/limits/) | Worker is terminated with an unhandled runtime error if execution exceeds 10ms CPU time. |
| **Workers: Memory** | **128 MB / isolate** | [Workers Platform Limits](https://developers.cloudflare.com/workers/platform/limits/) | Isolate crashes with out-of-memory error. |
| **Workers: Script Size** | **64 MiB (uncompressed)** | [Workers Platform Limits](https://developers.cloudflare.com/workers/platform/limits/) | Deployment rejected by Wrangler at build time. |
| **Workers: Subrequests** | **50 subrequests / request** | [Workers Platform Limits](https://developers.cloudflare.com/workers/platform/limits/) | Additional `fetch()` or binding calls throw runtime exceptions. |
| **Workers: Total Workers**| **100 Workers / account** | [Workers Platform Limits](https://developers.cloudflare.com/workers/platform/limits/) | Cannot create new Workers beyond 100. |
| **Workers: Static Assets**| **Free & Unlimited requests** | [Static Assets Limits](https://developers.cloudflare.com/workers/static-assets/) | Static asset requests do **not** consume daily 100k Worker invocation quota. |
| **Static Assets: Storage** | **20,000 files / version** (max 25 MiB/file) | [Static Assets Limits](https://developers.cloudflare.com/workers/static-assets/) | Deployment fails if file count or file size exceeds limits. |
| **D1: Daily Read Rows** | **5,000,000 rows / day** | [D1 Platform Limits](https://developers.cloudflare.com/d1/platform/limits/) | Queries fail and throw database errors when limit is reached. Resets at 00:00 UTC. |
| **D1: Daily Write Rows**| **100,000 rows / day** | [D1 Platform Limits](https://developers.cloudflare.com/d1/platform/limits/) | Mutations fail and throw errors when limit is reached. Resets at 00:00 UTC. |
| **D1: Database Storage** | **500 MB / database** (5 GB account total) | [D1 Platform Limits](https://developers.cloudflare.com/d1/platform/limits/) | Writes fail when database size reaches 500 MB. |
| **D1: Databases Count** | **10 databases / account** | [D1 Platform Limits](https://developers.cloudflare.com/d1/platform/limits/) | Account cannot create more than 10 D1 databases. |
| **D1: Query Complexity** | **50 queries / invocation** | [D1 Platform Limits](https://developers.cloudflare.com/d1/platform/limits/) | Worker invocation blocked from executing >50 D1 queries. |
| **D1: Backup Retention** | **7 days (Time Travel)** | [D1 Platform Limits](https://developers.cloudflare.com/d1/platform/limits/) | Point-in-time recovery available for up to 7 days. |
| **Cloudflare Access** | **50 users free** | [Cloudflare Access Pricing](https://developers.cloudflare.com/cloudflare-one/) | **Strict Hard Cap:** 51st user is blocked from logging in. Zero surprise billing. |
| **Cloudflare Turnstile** | **Free & Unlimited** | [Turnstile Documentation](https://developers.cloudflare.com/turnstile/) | No request quota for legitimate site traffic. |
| **Web Analytics** | **Free & Unlimited** | [Web Analytics Overview](https://developers.cloudflare.com/analytics/web-analytics/) | Privacy-first tracking with zero cookie banners. |

---

## 2. Critical Financial Exposure Finding: Cloudflare R2

> [!WARNING]
> **Cloudflare R2 Requires a Credit Card on File**  
> While Cloudflare R2 includes a monthly free allowance (10 GB storage, 1M Class A operations, 10M Class B operations), activating R2 **strictly requires a valid credit/debit card on file** because it operates under a pay-as-you-go model with automated overage billing.  
> Unlike Workers or D1, which hard-stop when free quotas are exceeded, R2 will bill for overages.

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

## 4. OpenNext Runtime Compatibility Conclusion

The Next.js 16.4.6 foundation deployed via `@opennextjs/cloudflare` is **fully compatible** with the Cloudflare Workers free tier, provided that:
- Node.js native filesystem or networking calls are strictly absent from runtime request paths.
- Database access is mediated exclusively via the native D1 binding (`env.DB`).
- Static assets bypass Worker execution.

---

## 5. Related Documentation

- [Cloudflare Strategy](./CLOUDFLARE_STRATEGY.md)
- [System Architecture](../architecture/SYSTEM_ARCHITECTURE.md)
- [Backend Architecture](../architecture/BACKEND_ARCHITECTURE.md)
- [Security Architecture](../architecture/SECURITY_ARCHITECTURE.md)
