import "server-only";
import type { NeonQueryFunction } from "@neondatabase/serverless";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import { constantTimeEqualBytes } from "./session";

export const OTP_EXPIRY_MINUTES = 10;
export const OTP_RESEND_COOLDOWN_SECONDS = 30;
const MAX_OTP_ATTEMPTS = 5;

export type OtpVerificationStatus = "verified" | "invalid" | "expired" | "locked";

const textEncoder = new TextEncoder();

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function hexToBytes(hex: string): Uint8Array | null {
  if (hex.length % 2 !== 0) {
    return null;
  }
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i += 1) {
    const parsed = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16);
    if (Number.isNaN(parsed)) {
      return null;
    }
    bytes[i] = parsed;
  }
  return bytes;
}

/**
 * Generates an unbiased 6-digit numeric verification code using Web Crypto rejection sampling.
 */
export function generateSixDigitOtp(): string {
  const buf = new Uint32Array(1);
  const limit = Math.floor(0xffffffff / 900000) * 900000;
  let value = 0;
  do {
    crypto.getRandomValues(buf);
    value = buf[0]!;
  } while (value >= limit);

  return String(100000 + (value % 900000));
}

export async function hashOtpWithSalt(otpCode: string, saltHex: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    textEncoder.encode(`${saltHex}:${otpCode}`),
  );
  return toHex(new Uint8Array(digest));
}

/**
 * Ensures the OTP challenge table exists in Neon Postgres cleanly and idempotently.
 */
export async function ensureAdminOtpTable(sql: NeonQueryFunction<false, false>): Promise<void> {
  try {
    await sql.query(`
      CREATE TABLE IF NOT EXISTS public.admin_otp_challenges (
        id UUID PRIMARY KEY,
        email TEXT NOT NULL,
        otp_hash TEXT NOT NULL,
        salt TEXT NOT NULL,
        attempts INTEGER NOT NULL DEFAULT 0,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        expires_at TIMESTAMPTZ NOT NULL,
        used_at TIMESTAMPTZ
      )
    `);
  } catch (cause) {
    throw new AppError({
      code: ERROR_CODES.SERVICE_UNAVAILABLE,
      publicMessage: "Verification storage is temporarily unreachable. Please try again.",
      internalMessage: "Failed to initialize public.admin_otp_challenges table.",
      cause,
    });
  }
}

/**
 * Creates a rate-limited, salted SHA-256 OTP challenge in Neon Postgres.
 */
export async function createOtpChallenge(
  sql: NeonQueryFunction<false, false>,
  email: string,
): Promise<{ challengeId: string; otpCode: string; expiresMinutes: number }> {
  const normalizedEmail = email.trim().toLowerCase();
  await ensureAdminOtpTable(sql);

  let recentRows: Record<string, unknown>[];
  try {
    recentRows = await sql.query(
      `SELECT id::text AS id,
              GREATEST(1, LEAST($2::int, CEIL(EXTRACT(EPOCH FROM (created_at + ($2 * INTERVAL '1 second') - NOW())))::int)) AS remaining_seconds
       FROM public.admin_otp_challenges
       WHERE lower(email) = $1
         AND used_at IS NULL
         AND created_at > NOW() - ($2 * INTERVAL '1 second')
       ORDER BY created_at DESC LIMIT 1`,
      [normalizedEmail, OTP_RESEND_COOLDOWN_SECONDS],
    );
  } catch (cause) {
    throw new AppError({
      code: ERROR_CODES.SERVICE_UNAVAILABLE,
      publicMessage: "Verification service is temporarily unavailable. Please try again.",
      internalMessage: "Neon SQL OTP cooldown query failed.",
      cause,
    });
  }

  if (recentRows.length > 0) {
    const rawRemaining = (recentRows[0] as { remaining_seconds?: unknown })?.remaining_seconds;
    const retryAfterSeconds =
      typeof rawRemaining === "number" && Number.isFinite(rawRemaining) && rawRemaining > 0
        ? Math.min(OTP_RESEND_COOLDOWN_SECONDS, Math.ceil(rawRemaining))
        : OTP_RESEND_COOLDOWN_SECONDS;

    throw new AppError({
      code: ERROR_CODES.RATE_LIMITED,
      publicMessage: `Please wait ${retryAfterSeconds} seconds before requesting another verification code.`,
      internalMessage: "Admin OTP rate-limit cooldown triggered.",
      context: { retryAfterSeconds },
    });
  }

  const saltBytes = new Uint8Array(16);
  crypto.getRandomValues(saltBytes);
  const saltHex = toHex(saltBytes);
  const otpCode = generateSixDigitOtp();
  const otpHash = await hashOtpWithSalt(otpCode, saltHex);
  const challengeId = crypto.randomUUID();

  try {
    await sql.query(
      `INSERT INTO public.admin_otp_challenges (id, email, otp_hash, salt, expires_at)
       VALUES ($1::uuid, $2, $3, $4, NOW() + ($5 * INTERVAL '1 minute'))`,
      [challengeId, normalizedEmail, otpHash, saltHex, OTP_EXPIRY_MINUTES],
    );
  } catch (cause) {
    throw new AppError({
      code: ERROR_CODES.SERVICE_UNAVAILABLE,
      publicMessage: "Unable to create verification challenge. Please try again.",
      internalMessage: "Failed to persist admin OTP challenge row.",
      cause,
    });
  }

  return { challengeId, otpCode, expiresMinutes: OTP_EXPIRY_MINUTES };
}

/**
 * Removes an unused OTP challenge if email delivery fails so the caller is not rate-limited.
 */
export async function deleteOtpChallenge(
  sql: NeonQueryFunction<false, false>,
  challengeId: string,
): Promise<void> {
  await sql.query(
    "DELETE FROM public.admin_otp_challenges WHERE id = $1::uuid AND used_at IS NULL",
    [challengeId],
  );
}

/**
 * Verifies a 6-digit OTP challenge and distinguishes invalid, expired, and locked outcomes.
 */
export async function verifyOtpChallengeDetailed(
  sql: NeonQueryFunction<false, false>,
  input: Readonly<{
    challengeId: string;
    email: string;
    otpCode: string;
  }>,
): Promise<{ status: OtpVerificationStatus }> {
  const normalizedEmail = input.email.trim().toLowerCase();
  const cleanCode = input.otpCode.trim();
  if (!/^\d{6}$/.test(cleanCode)) {
    return { status: "invalid" };
  }

  await ensureAdminOtpTable(sql);

  let rows: Record<string, unknown>[];
  try {
    rows = await sql.query(
      `SELECT id::text AS id, otp_hash, salt, attempts, used_at, (expires_at <= NOW()) AS is_expired
       FROM public.admin_otp_challenges
       WHERE id = $1::uuid
         AND lower(email) = $2
       LIMIT 1`,
      [input.challengeId, normalizedEmail],
    );
  } catch (cause) {
    throw new AppError({
      code: ERROR_CODES.SERVICE_UNAVAILABLE,
      publicMessage: "Verification service is temporarily unavailable. Please try again.",
      internalMessage: "Neon SQL OTP lookup query failed.",
      cause,
    });
  }

  const row = rows[0] as
    | {
        id: string;
        otp_hash: string;
        salt: string;
        attempts: number;
        used_at?: unknown;
        is_expired?: boolean;
      }
    | undefined;
  if (!row) {
    return { status: "invalid" };
  }

  if (row.used_at || row.is_expired === true) {
    return { status: "expired" };
  }

  if (row.attempts >= MAX_OTP_ATTEMPTS) {
    await sql
      .query("UPDATE public.admin_otp_challenges SET used_at = NOW() WHERE id = $1::uuid", [row.id])
      .catch(() => {});
    return { status: "locked" };
  }

  const candidateHashHex = await hashOtpWithSalt(cleanCode, row.salt);
  const candidateBytes = hexToBytes(candidateHashHex);
  const expectedBytes = hexToBytes(row.otp_hash);

  if (!candidateBytes || !expectedBytes || !constantTimeEqualBytes(candidateBytes, expectedBytes)) {
    const nextAttempts = row.attempts + 1;
    await sql
      .query(
        nextAttempts >= MAX_OTP_ATTEMPTS
          ? "UPDATE public.admin_otp_challenges SET attempts = attempts + 1, used_at = NOW() WHERE id = $1::uuid"
          : "UPDATE public.admin_otp_challenges SET attempts = attempts + 1 WHERE id = $1::uuid",
        [row.id],
      )
      .catch(() => {});
    return { status: nextAttempts >= MAX_OTP_ATTEMPTS ? "locked" : "invalid" };
  }

  let consumed: Record<string, unknown>[];
  try {
    consumed = await sql.query(
      `UPDATE public.admin_otp_challenges
       SET used_at = NOW()
       WHERE id = $1::uuid AND used_at IS NULL
       RETURNING id::text AS id`,
      [row.id],
    );
  } catch (cause) {
    throw new AppError({
      code: ERROR_CODES.SERVICE_UNAVAILABLE,
      publicMessage: "Unable to finalize verification right now. Please try again.",
      internalMessage: "Neon SQL OTP consume update failed.",
      cause,
    });
  }

  return { status: consumed.length === 1 ? "verified" : "expired" };
}

/**
 * Verifies a 6-digit OTP challenge with constant-time comparison, attempt locking, and single-use consumption.
 */
export async function verifyOtpChallenge(
  sql: NeonQueryFunction<false, false>,
  input: Readonly<{
    challengeId: string;
    email: string;
    otpCode: string;
  }>,
): Promise<boolean> {
  const result = await verifyOtpChallengeDetailed(sql, input);
  return result.status === "verified";
}
