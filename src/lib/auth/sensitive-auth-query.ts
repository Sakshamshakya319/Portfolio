const SENSITIVE_AUTH_QUERY_KEYS = new Set([
  "email",
  "password",
  "pass",
  "pwd",
  "otp",
  "otpcode",
  "otp_code",
  "turnstiletoken",
  "cf-turnstile-response",
]);

/** Identifies login URLs that must be redirected to a clean, fixed path. */
export function hasSensitiveAuthQueryKey(
  query: Readonly<Record<string, string | string[] | undefined>>,
): boolean {
  return Object.keys(query).some((key) => SENSITIVE_AUTH_QUERY_KEYS.has(key.toLowerCase()));
}
