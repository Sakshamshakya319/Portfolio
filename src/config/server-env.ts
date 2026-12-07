import "server-only";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import { validateSafeHttpUrl } from "@/lib/validation/primitives";

export type ServerEnvironmentInput = Readonly<{
  turnstileSecretKey?: string;
  cloudflareAccessAudience?: string;
  cloudflareAccessTeamDomain?: string;
}>;

export type ServerEnvironment = Readonly<{
  turnstileSecretKey?: string;
  cloudflareAccessAudience?: string;
  cloudflareAccessTeamDomain?: URL;
}>;

/**
 * Normalize server-only configuration supplied by the active runtime adapter.
 * This module deliberately does not read process.env or Worker bindings.
 */
export function parseServerEnvironment(
  input: ServerEnvironmentInput,
): ServerEnvironment {
  const turnstileSecretKey = optionalNonEmptyValue(
    input.turnstileSecretKey,
    "TURNSTILE_SECRET_KEY",
  );
  const cloudflareAccessAudience = optionalNonEmptyValue(
    input.cloudflareAccessAudience,
    "CLOUDFLARE_ACCESS_AUD",
  );
  const cloudflareAccessTeamDomain = parseAccessTeamDomain(
    input.cloudflareAccessTeamDomain,
  );

  return Object.freeze({
    turnstileSecretKey,
    cloudflareAccessAudience,
    cloudflareAccessTeamDomain,
  });
}

export function requireServerValue(
  value: string | undefined,
  variableName: "TURNSTILE_SECRET_KEY" | "CLOUDFLARE_ACCESS_AUD",
): string {
  const normalizedValue = optionalNonEmptyValue(value, variableName);

  if (normalizedValue === undefined) {
    const message = `Missing required server configuration: ${variableName}.`;
    throw new AppError({
      code: ERROR_CODES.INVALID_CONFIGURATION,
      publicMessage: message,
      internalMessage: message,
    });
  }

  return normalizedValue;
}

function optionalNonEmptyValue(
  value: string | undefined,
  variableName: string,
): string | undefined {
  if (value === undefined) {
    return undefined;
  }

  if (value.trim() === "") {
    const message = `Invalid server configuration: ${variableName} must not be empty.`;
    throw new AppError({
      code: ERROR_CODES.INVALID_CONFIGURATION,
      publicMessage: message,
      internalMessage: message,
    });
  }

  return value;
}

function parseAccessTeamDomain(value: string | undefined): URL | undefined {
  const normalizedValue = optionalNonEmptyValue(
    value,
    "CLOUDFLARE_ACCESS_TEAM_DOMAIN",
  );

  if (normalizedValue === undefined) {
    return undefined;
  }

  const result = validateSafeHttpUrl(normalizedValue, {
    field: "CLOUDFLARE_ACCESS_TEAM_DOMAIN",
    allowHttp: false,
    allowLocalhost: true,
    allowPath: false,
  });

  if (!result.ok) {
    const message =
      "Invalid server configuration: CLOUDFLARE_ACCESS_TEAM_DOMAIN must be an HTTPS origin.";
    throw new AppError({
      code: ERROR_CODES.INVALID_CONFIGURATION,
      publicMessage: message,
      internalMessage: message,
    });
  }

  return result.data;
}
