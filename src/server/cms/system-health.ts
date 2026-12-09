import "server-only";
import { HeadBucketCommand } from "@aws-sdk/client-s3";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { createNeonSqlClient } from "@/server/db/neon";
import {
  createStorageS3Client,
  readStorageConfigFromEnv,
} from "@/server/storage/s3-client";

export type ServiceCheckStatus =
  | "operational"
  | "configured"
  | "unavailable"
  | "untested";

export type SystemServiceProbe = Readonly<{
  id: string;
  name: string;
  status: ServiceCheckStatus;
  summary: string;
  detail: string;
  latencyMs?: number;
}>;

export type EnvironmentFlagStatus = Readonly<{
  key: string;
  configured: boolean;
  purpose: string;
}>;

export type SystemHealthSnapshot = Readonly<{
  checkedAt: string;
  runtimeEnvironment: string;
  services: readonly SystemServiceProbe[];
  environmentFlags: readonly EnvironmentFlagStatus[];
}>;

/**
 * Probes actual operational status of Neon Postgres, Neon Auth config, S3 object storage,
 * Cloudflare Email Service binding, and Workers runtime compatibility without exposing secrets.
 */
export async function collectSystemHealthSnapshot(): Promise<SystemHealthSnapshot> {
  const checkedAt = new Date().toISOString();
  const isWorkersRuntime =
    typeof globalThis !== "undefined" &&
    "WebSocketPair" in globalThis;

  // 1. Neon Postgres live ping
  let dbProbe: SystemServiceProbe;
  if (!process.env.neon_db?.trim()) {
    dbProbe = {
      id: "neon-postgres",
      name: "Neon Postgres",
      status: "unavailable",
      summary: "Connection string not configured",
      detail: "Missing required `neon_db` environment variable.",
    };
  } else {
    const start = Date.now();
    try {
      const sql = createNeonSqlClient();
      await sql.query("SELECT 1 AS ok");
      dbProbe = {
        id: "neon-postgres",
        name: "Neon Postgres",
        status: "operational",
        summary: "Connected and responding via HTTP SQL",
        detail: "Verified live `SELECT 1` round-trip to Neon Serverless Postgres.",
        latencyMs: Date.now() - start,
      };
    } catch {
      dbProbe = {
        id: "neon-postgres",
        name: "Neon Postgres",
        status: "unavailable",
        summary: "Query failed",
        detail: "Could not complete live connectivity probe to Neon Postgres.",
      };
    }
  }

  // 2. Neon Auth configuration & HTTP endpoint reachability
  let authProbe: SystemServiceProbe;
  const authUrl = process.env.Auth_URL?.trim();
  if (!authUrl) {
    authProbe = {
      id: "neon-auth",
      name: "Neon Auth",
      status: "unavailable",
      summary: "Not configured",
      detail: "Missing required `Auth_URL` environment variable.",
    };
  } else {
    const start = Date.now();
    try {
      const res = await fetch(`${authUrl.replace(/\/+$/, "")}/ok`, {
        method: "GET",
        signal: AbortSignal.timeout(4000),
      });
      authProbe = {
        id: "neon-auth",
        name: "Neon Auth",
        status: res.ok || res.status === 404 ? "operational" : "configured",
        summary: res.ok ? "Auth endpoint reachable" : `Endpoint responded (HTTP ${res.status})`,
        detail: `Verified HTTP reachability against configured Neon Auth origin.`,
        latencyMs: Date.now() - start,
      };
    } catch {
      authProbe = {
        id: "neon-auth",
        name: "Neon Auth",
        status: "unavailable",
        summary: "Auth endpoint unreachable",
        detail: "HTTP probe to Neon Auth failed or timed out.",
      };
    }
  }

  // 3. S3 Object Storage (HeadBucket probe)
  let storageProbe: SystemServiceProbe;
  try {
    const cfg = readStorageConfigFromEnv();
    const s3 = createStorageS3Client(cfg);
    const start = Date.now();
    await s3.send(new HeadBucketCommand({ Bucket: cfg.bucket }));
    storageProbe = {
      id: "object-storage",
      name: "Object Storage (S3)",
      status: "operational",
      summary: `Bucket "${cfg.bucket}" reachable (${cfg.region})`,
      detail: "Verified `HeadBucket` authorization and path-style endpoint connectivity.",
      latencyMs: Date.now() - start,
    };
  } catch {
    storageProbe = {
      id: "object-storage",
      name: "Object Storage (S3)",
      status: "unavailable",
      summary: "Bucket probe failed or misconfigured",
      detail: "Verify AWS S3 endpoint, region, bucket name, and access key configuration.",
    };
  }

  // 4. Cloudflare Email Service binding presence; this check never sends an email.
  let emailBindingConfigured = false;
  try {
    emailBindingConfigured = Boolean((await getCloudflareContext({ async: true })).env.EMAIL);
  } catch {
    emailBindingConfigured = false;
  }
  const emailProbe: SystemServiceProbe = {
    id: "cloudflare-email",
    name: "Cloudflare Email Service",
    status: emailBindingConfigured ? "configured" : "unavailable",
    summary: emailBindingConfigured ? "EMAIL binding configured" : "EMAIL binding unavailable",
    detail: emailBindingConfigured
      ? "Native Cloudflare Email Service binding is available for OTP delivery. This health check does not send a message."
      : "Add the EMAIL send_email binding to the active Cloudflare Worker configuration.",
  };

  // 5. Turnstile & Workers compatibility summary
  const turnstileConfigured = Boolean(
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() &&
      process.env.TURNSTILE_SECRET_KEY?.trim(),
  );
  const turnstileProbe: SystemServiceProbe = {
    id: "turnstile",
    name: "Cloudflare Turnstile",
    status: turnstileConfigured ? "configured" : "unavailable",
    summary: turnstileConfigured
      ? "Configured on OTP verification step"
      : "Missing site or secret key",
    detail: turnstileConfigured
      ? "Server-side verification (`siteverify`) enforced on `/api/admin/auth/verify-otp` (`expectedAction: admin_verify_otp`). Token validation runs during live login requests."
      : "Set NEXT_PUBLIC_TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY.",
  };

  const workerProbe: SystemServiceProbe = {
    id: "cf-workers",
    name: "Cloudflare Workers / OpenNext",
    status: "configured",
    summary: isWorkersRuntime
      ? "Executing inside Workers isolate"
      : "Node.js preview/server runtime (OpenNext target configured)",
    detail:
      "Rich-text editor (`Tiptap`) executes strictly client-side; code highlighting uses WASM-free Shiki JS regex engine; public media delivery uses `/api/media/[...key]` without Node filesystem assumptions.",
  };

  const envKeys: EnvironmentFlagStatus[] = [
    { key: "neon_db", configured: Boolean(process.env.neon_db?.trim()), purpose: "Neon Serverless Postgres URL" },
    { key: "Auth_URL", configured: Boolean(process.env.Auth_URL?.trim()), purpose: "Neon Auth base URL" },
    { key: "TURNSTILE_SECRET_KEY", configured: Boolean(process.env.TURNSTILE_SECRET_KEY?.trim()), purpose: "Server-side Turnstile siteverify secret" },
    { key: "NEXT_PUBLIC_TURNSTILE_SITE_KEY", configured: Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim()), purpose: "Client Turnstile widget key" },
    { key: "AWS_ENDPOINT_URL_S3", configured: Boolean(process.env.AWS_ENDPOINT_URL_S3?.trim()), purpose: "Neon Object Storage S3 endpoint" },
    { key: "AWS_S3_BUCKET", configured: Boolean(process.env.AWS_S3_BUCKET?.trim()), purpose: "Target media storage bucket name" },
    { key: "AWS_ACCESS_KEY_ID", configured: Boolean(process.env.AWS_ACCESS_KEY_ID?.trim()), purpose: "S3 access key credential" },
    { key: "AWS_SECRET_ACCESS_KEY", configured: Boolean(process.env.AWS_SECRET_ACCESS_KEY?.trim()), purpose: "S3 secret key credential" },
    { key: "EMAIL", configured: emailBindingConfigured, purpose: "Cloudflare Email Service binding" },
  ];

  return {
    checkedAt,
    runtimeEnvironment: isWorkersRuntime ? "Cloudflare Workers" : `Node.js ${process.version}`,
    services: [
      dbProbe,
      authProbe,
      storageProbe,
      emailProbe,
      turnstileProbe,
      workerProbe,
    ],
    environmentFlags: envKeys,
  };
}
