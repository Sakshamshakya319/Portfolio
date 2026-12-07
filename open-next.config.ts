import { defineCloudflareConfig } from "@opennextjs/cloudflare";

/**
 * OpenNext Cloudflare configuration.
 * Uses default dummy incremental/tag/queue caches so no paid or card-gated
 * storage services (such as R2 or KV) are required on the free plan.
 */
export default defineCloudflareConfig({});
