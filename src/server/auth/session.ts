import "server-only";
import { cookies } from "next/headers";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import {
  createNeonSqlClient,
  findVerifiedNeonAdminByEmail,
  type NeonAdminUserRecord,
} from "@/server/db/neon";

export const ADMIN_SESSION_COOKIE_NAME = "lp_admin_session" as const;
export const ADMIN_PENDING_COOKIE_NAME = "lp_admin_pending" as const;
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours
const PENDING_OTP_TTL_SECONDS = 60 * 10; // 10 minutes

export type AdminSessionPayload = Readonly<{
  purpose?: "session";
  sub: string;
  email: string;
  name: string;
  role: "admin";
  iat: number;
  exp: number;
}>;

export type AdminPendingOtpPayload = Readonly<{
  purpose: "pending_otp";
  sub: string;
  email: string;
  name: string;
  challengeId: string;
  iat: number;
  exp: number;
}>;

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]!);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(encoded: string): Uint8Array | null {
  try {
    const padded =
      encoded.replace(/-/g, "+").replace(/_/g, "/") +
      "===".slice((encoded.length + 3) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

export function constantTimeEqualBytes(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) {
    return false;
  }
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a[i]! ^ b[i]!;
  }
  return diff === 0;
}

export function resolveSessionSecret(
  env: Record<string, string | undefined> = process.env,
): string {
  const secret =
    env.ADMIN_SESSION_SECRET?.trim() ||
    env.TURNSTILE_SECRET_KEY?.trim() ||
    env.AWS_SECRET_ACCESS_KEY?.trim();

  if (!secret || secret.length < 16) {
    throw new AppError({
      code: ERROR_CODES.INVALID_CONFIGURATION,
      publicMessage: "Administrative session configuration is missing.",
      internalMessage:
        "Missing server secret material for signing admin sessions.",
    });
  }
  return `lp-admin-session-v1:${secret}`;
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    textEncoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

/**
 * Mints a compact HMAC-SHA256 signed session token using Web Crypto.
 */
export async function signAdminSessionToken(
  admin: Readonly<{ id: string; email: string; name: string }>,
  options?: Readonly<{ secret?: string; nowSeconds?: number; ttlSeconds?: number }>,
): Promise<string> {
  const nowSeconds = options?.nowSeconds ?? Math.floor(Date.now() / 1000);
  const ttlSeconds = options?.ttlSeconds ?? SESSION_TTL_SECONDS;
  const payload: AdminSessionPayload = {
    purpose: "session",
    sub: admin.id,
    email: admin.email,
    name: admin.name,
    role: "admin",
    iat: nowSeconds,
    exp: nowSeconds + ttlSeconds,
  };

  const payloadSegment = toBase64Url(textEncoder.encode(JSON.stringify(payload)));
  const key = await importHmacKey(options?.secret ?? resolveSessionSecret());
  const sigBuffer = await crypto.subtle.sign(
    "HMAC",
    key,
    textEncoder.encode(payloadSegment),
  );
  const sigSegment = toBase64Url(new Uint8Array(sigBuffer));
  return `${payloadSegment}.${sigSegment}`;
}

/**
 * Verifies an HMAC-SHA256 signed admin session token and checks expiration.
 */
export async function verifyAdminSessionToken(
  token: string | undefined | null,
  options?: Readonly<{ secret?: string; nowSeconds?: number }>,
): Promise<AdminSessionPayload | null> {
  if (!token) {
    return null;
  }

  const parts = token.split(".");
  if (parts.length !== 2) {
    return null;
  }
  const [payloadSegment, sigSegment] = parts;
  if (!payloadSegment || !sigSegment) {
    return null;
  }

  const providedSig = fromBase64Url(sigSegment);
  const payloadBytes = fromBase64Url(payloadSegment);
  if (!providedSig || !payloadBytes) {
    return null;
  }

  const key = await importHmacKey(options?.secret ?? resolveSessionSecret());
  const expectedSigBuffer = await crypto.subtle.sign(
    "HMAC",
    key,
    textEncoder.encode(payloadSegment),
  );
  const expectedSig = new Uint8Array(expectedSigBuffer);
  if (!constantTimeEqualBytes(providedSig, expectedSig)) {
    return null;
  }

  try {
    const parsed = JSON.parse(textDecoder.decode(payloadBytes)) as Partial<
      AdminSessionPayload & { purpose?: unknown }
    >;
    const nowSeconds = options?.nowSeconds ?? Math.floor(Date.now() / 1000);
    if (
      (parsed.purpose !== undefined && parsed.purpose !== "session") ||
      typeof parsed.sub !== "string" ||
      typeof parsed.email !== "string" ||
      parsed.role !== "admin" ||
      typeof parsed.exp !== "number" ||
      parsed.exp <= nowSeconds
    ) {
      return null;
    }

    return {
      purpose: "session",
      sub: parsed.sub,
      email: parsed.email,
      name: typeof parsed.name === "string" ? parsed.name : "Admin",
      role: "admin",
      iat: typeof parsed.iat === "number" ? parsed.iat : nowSeconds,
      exp: parsed.exp,
    };
  } catch {
    return null;
  }
}

/**
 * Reads the incoming session cookie and verifies live admin status against Neon Postgres.
 */
export async function getVerifiedAdminSession(): Promise<NeonAdminUserRecord | null> {
  try {
    const cookieStore = await cookies();
    const rawCookie = cookieStore.get(ADMIN_SESSION_COOKIE_NAME)?.value;
    const payload = await verifyAdminSessionToken(rawCookie);
    if (!payload) {
      return null;
    }

    const sql = createNeonSqlClient();
    const admin = await findVerifiedNeonAdminByEmail(sql, payload.email);
    if (!admin || admin.id !== payload.sub) {
      return null;
    }
    return admin;
  } catch {
    return null;
  }
}

/**
 * Fails closed with AppError(UNAUTHORIZED) unless a valid verified admin session is present.
 */
export async function requireAdminSession(): Promise<NeonAdminUserRecord> {
  const admin = await getVerifiedAdminSession();
  if (!admin) {
    throw new AppError({
      code: ERROR_CODES.UNAUTHORIZED,
      publicMessage: "Administrative authentication is required.",
      internalMessage: "Rejected request without verified admin session cookie.",
    });
  }
  return admin;
}

export function buildAdminSessionCookieOptions() {
  return {
    name: ADMIN_SESSION_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}

/**
 * Mints a short-lived HMAC-SHA256 pending OTP token bound to an already-verified password + Turnstile login.
 */
export async function signPendingOtpToken(
  input: Readonly<{ id: string; email: string; name: string; challengeId: string }>,
  options?: Readonly<{ secret?: string; nowSeconds?: number; ttlSeconds?: number }>,
): Promise<string> {
  const nowSeconds = options?.nowSeconds ?? Math.floor(Date.now() / 1000);
  const ttlSeconds = options?.ttlSeconds ?? PENDING_OTP_TTL_SECONDS;
  const payload: AdminPendingOtpPayload = {
    purpose: "pending_otp",
    sub: input.id,
    email: input.email,
    name: input.name,
    challengeId: input.challengeId,
    iat: nowSeconds,
    exp: nowSeconds + ttlSeconds,
  };

  const payloadSegment = toBase64Url(textEncoder.encode(JSON.stringify(payload)));
  const key = await importHmacKey(options?.secret ?? resolveSessionSecret());
  const sigBuffer = await crypto.subtle.sign(
    "HMAC",
    key,
    textEncoder.encode(payloadSegment),
  );
  const sigSegment = toBase64Url(new Uint8Array(sigBuffer));
  return `${payloadSegment}.${sigSegment}`;
}

/**
 * Verifies an HMAC-SHA256 pending OTP token without ever accepting a full session token as pending or vice versa.
 */
export async function verifyPendingOtpToken(
  token: string | undefined | null,
  options?: Readonly<{ secret?: string; nowSeconds?: number }>,
): Promise<AdminPendingOtpPayload | null> {
  if (!token) {
    return null;
  }

  const parts = token.split(".");
  if (parts.length !== 2) {
    return null;
  }
  const [payloadSegment, sigSegment] = parts;
  if (!payloadSegment || !sigSegment) {
    return null;
  }

  const providedSig = fromBase64Url(sigSegment);
  const payloadBytes = fromBase64Url(payloadSegment);
  if (!providedSig || !payloadBytes) {
    return null;
  }

  const key = await importHmacKey(options?.secret ?? resolveSessionSecret());
  const expectedSigBuffer = await crypto.subtle.sign(
    "HMAC",
    key,
    textEncoder.encode(payloadSegment),
  );
  const expectedSig = new Uint8Array(expectedSigBuffer);
  if (!constantTimeEqualBytes(providedSig, expectedSig)) {
    return null;
  }

  try {
    const parsed = JSON.parse(textDecoder.decode(payloadBytes)) as Partial<AdminPendingOtpPayload>;
    const nowSeconds = options?.nowSeconds ?? Math.floor(Date.now() / 1000);
    if (
      parsed.purpose !== "pending_otp" ||
      typeof parsed.sub !== "string" ||
      typeof parsed.email !== "string" ||
      typeof parsed.challengeId !== "string" ||
      typeof parsed.exp !== "number" ||
      parsed.exp <= nowSeconds
    ) {
      return null;
    }

    return {
      purpose: "pending_otp",
      sub: parsed.sub,
      email: parsed.email,
      name: typeof parsed.name === "string" ? parsed.name : "Admin",
      challengeId: parsed.challengeId,
      iat: typeof parsed.iat === "number" ? parsed.iat : nowSeconds,
      exp: parsed.exp,
    };
  } catch {
    return null;
  }
}

export async function getVerifiedPendingOtpChallenge(): Promise<AdminPendingOtpPayload | null> {
  try {
    const cookieStore = await cookies();
    const rawCookie = cookieStore.get(ADMIN_PENDING_COOKIE_NAME)?.value;
    return await verifyPendingOtpToken(rawCookie);
  } catch {
    return null;
  }
}

export function buildPendingOtpCookieOptions() {
  return {
    name: ADMIN_PENDING_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: PENDING_OTP_TTL_SECONDS,
  };
}
