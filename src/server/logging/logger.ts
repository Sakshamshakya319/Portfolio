import "server-only";
import { isAppError, type PrimitiveLogValue } from "@/lib/errors/app-error";

export type LogLevel = "debug" | "info" | "warn" | "error";

export type SafeLogContext = Readonly<Record<string, PrimitiveLogValue>>;

export type SafeErrorSummary = Readonly<{
  name: string;
  code?: string;
  isExpected?: boolean;
  message?: string;
}>;

export type StructuredLogEntry = Readonly<{
  timestamp: string;
  level: LogLevel;
  event: string;
  context?: SafeLogContext;
  error?: SafeErrorSummary;
}>;

const SENSITIVE_KEY_PATTERN =
  /pass(word)?|secret|token|auth(orization)?|cookie|session|credential|api[-_]?key|private|dsn|signature|email|body|message|payload/i;

function sanitizeLogContext(
  context: SafeLogContext | undefined,
): SafeLogContext | undefined {
  if (!context) {
    return undefined;
  }

  const sanitized: Record<string, PrimitiveLogValue> = {};
  let hasEntries = false;

  for (const [key, value] of Object.entries(context)) {
    hasEntries = true;
    if (SENSITIVE_KEY_PATTERN.test(key)) {
      sanitized[key] = "[REDACTED]";
      continue;
    }

    if (
      typeof value === "string" ||
      typeof value === "number" ||
      typeof value === "boolean" ||
      value === null
    ) {
      sanitized[key] = typeof value === "string" ? value.slice(0, 256) : value;
    }
  }

  return hasEntries ? sanitized : undefined;
}

/**
 * Summarize an unknown thrown value without serializing stack traces or nested objects.
 */
export function summarizeErrorForLog(error: unknown): SafeErrorSummary {
  if (isAppError(error)) {
    return {
      name: error.name,
      code: error.code,
      isExpected: error.isExpected,
      message: error.internalMessage ?? error.publicMessage,
    };
  }

  if (error instanceof Error) {
    return {
      name: error.name || "Error",
      isExpected: false,
      message: error.message.slice(0, 256),
    };
  }

  return {
    name: "UnknownThrownValue",
    isExpected: false,
  };
}

function emitLog(
  level: LogLevel,
  event: string,
  options?: Readonly<{
    context?: SafeLogContext;
    error?: unknown;
  }>,
): StructuredLogEntry {
  const entry: StructuredLogEntry = {
    timestamp: new Date().toISOString(),
    level,
    event,
    ...(options?.context ? { context: sanitizeLogContext(options.context) } : {}),
    ...(options?.error !== undefined ? { error: summarizeErrorForLog(options.error) } : {}),
  };

  const serialized = JSON.stringify(entry);
  switch (level) {
    case "debug":
      console.debug(serialized);
      break;
    case "info":
      console.info(serialized);
      break;
    case "warn":
      console.warn(serialized);
      break;
    case "error":
      console.error(serialized);
      break;
  }

  return entry;
}

/**
 * Runtime-compatible structured logger for Server Components and Edge Route Handlers.
 * Callers must pass explicit primitive allowlisted context only; key-name redaction is
 * defense-in-depth and does not inspect unstructured message strings for secrets.
 */
export const serverLogger = {
  debug(event: string, context?: SafeLogContext): StructuredLogEntry {
    return emitLog("debug", event, { context });
  },
  info(event: string, context?: SafeLogContext): StructuredLogEntry {
    return emitLog("info", event, { context });
  },
  warn(event: string, options?: Readonly<{ context?: SafeLogContext; error?: unknown }>): StructuredLogEntry {
    return emitLog("warn", event, options);
  },
  error(event: string, options?: Readonly<{ context?: SafeLogContext; error?: unknown }>): StructuredLogEntry {
    return emitLog("error", event, options);
  },
} as const;
