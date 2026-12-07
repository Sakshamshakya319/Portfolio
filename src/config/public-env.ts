import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";
import { validateSafeHttpUrl } from "@/lib/validation/primitives";

export type PublicEnvironment = Readonly<{
  appUrl?: URL;
}>;

const invalidAppUrlMessage =
  "Invalid NEXT_PUBLIC_APP_URL: expected an HTTP(S) origin without credentials, query, or fragment; production URLs must use HTTPS and may not use a loopback hostname.";

export function parsePublicAppUrl(
  value: string | undefined,
  nodeEnvironment: string | undefined,
): URL | undefined {
  if (value === undefined) {
    return undefined;
  }

  if (value.trim() === "") {
    return undefined;
  }

  const isProduction = nodeEnvironment === "production";
  const result = validateSafeHttpUrl(value, {
    field: "NEXT_PUBLIC_APP_URL",
    allowHttp: !isProduction,
    allowLocalhost: !isProduction,
    allowPath: false,
  });

  if (!result.ok) {
    throw new AppError({
      code: ERROR_CODES.INVALID_CONFIGURATION,
      publicMessage: invalidAppUrlMessage,
      internalMessage: invalidAppUrlMessage,
    });
  }

  return result.data;
}

export const publicEnv: PublicEnvironment = Object.freeze({
  appUrl: parsePublicAppUrl(
    process.env.NEXT_PUBLIC_APP_URL,
    process.env.NODE_ENV,
  ),
});
