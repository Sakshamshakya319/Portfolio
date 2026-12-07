# Cloudflare Readiness Review

No Cloudflare account, service, binding, Wrangler configuration, or deployment was changed. Cloudflare readiness is unverified until a local OpenNext/Wrangler preview is completed.

## Current documented limits

Cloudflare's current [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) list Free plan limits of 100,000 requests/day, 10 ms CPU per request, 128 MB memory and 50 subrequests/request. Worker bundle limit is 64 MiB uncompressed; the compressed bundle cap was removed. Static assets allow 20,000 files per Worker version and 25 MiB per file. [Static asset requests are free/unlimited](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) when served as assets; `run_worker_first` routes invoke the Worker.

[D1 limits](https://developers.cloudflare.com/d1/platform/limits/) currently include 10 databases on Free, 500 MB/database, 5 GB account-wide, 7-day Time Travel, and 50 read subrequests per Worker invocation. [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/) lists 5 million rows read/day and 100,000 rows written/day on Free. Since the [September 2026 enforcement change](https://developers.cloudflare.com/changelog/post/2026-09-01-d1-free-tier-limit-enforcement/), over-limit queries fail until the daily reset; avoid architecture that assumes a soft unlimited free tier.

Turnstile's [Free plan](https://developers.cloudflare.com/turnstile/plans/) includes up to 20 widgets and unlimited challenges. [Web Analytics](https://developers.cloudflare.com/web-analytics/about/) is free and privacy-first. These do not establish that the overall site is cost-free: dynamic Workers, account-specific billing/activation, Images optimization, and future services need separate review. No Workers deployment or Cloudflare Images activation is authorized by this audit.

## Gate

Treat the figures as a dated planning snapshot, not entitlement. Recheck official docs and account configuration immediately before choosing a data model, image path, cache scheme, or production plan. Build the early compatibility spike before schema/CMS/creative work that depends on the adapter.
