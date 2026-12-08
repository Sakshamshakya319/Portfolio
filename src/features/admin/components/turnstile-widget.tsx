"use client";

import { AlertCircle, CheckCircle2, RefreshCw, Shield } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme?: "light" | "dark" | "auto";
      size?: "normal" | "compact" | "flexible";
      action?: string;
      callback?: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: (errorCode?: string) => void;
    },
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

type WidgetStatus = "loading" | "ready" | "verified" | "expired" | "error";

const TURNSTILE_SCRIPT_ID = "cf-turnstile-api-script";

/**
 * Explicit Cloudflare Turnstile widget strictly scoped to interactive auth/mutation forms.
 * Adapts to narrow viewports cleanly and surfaces explicit loading, expiry, and retry states.
 */
export function TurnstileWidget({
  siteKey,
  action = "admin_login",
  resetSignal,
  onTokenChange,
}: Readonly<{
  siteKey: string;
  action?: string;
  resetSignal: number;
  onTokenChange: (token: string) => void;
}>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const onTokenChangeRef = useRef(onTokenChange);
  const [status, setStatus] = useState<WidgetStatus>("loading");

  useEffect(() => {
    onTokenChangeRef.current = onTokenChange;
  }, [onTokenChange]);

  const mountWidget = useCallback(() => {
    if (!containerRef.current || !window.turnstile || widgetIdRef.current) {
      return;
    }

    const useCompact = window.matchMedia("(max-width: 379px)").matches;
    setStatus("ready");
    widgetIdRef.current = window.turnstile.render(containerRef.current, {
      sitekey: siteKey,
      theme: "light",
      size: useCompact ? "compact" : "flexible",
      action,
      callback: (token) => {
        setStatus("verified");
        onTokenChangeRef.current(token);
      },
      "expired-callback": () => {
        setStatus("expired");
        onTokenChangeRef.current("");
      },
      "error-callback": () => {
        setStatus("error");
        onTokenChangeRef.current("");
      },
    });
  }, [action, siteKey]);

  useEffect(() => {
    if (!siteKey) {
      return;
    }

    let cancelled = false;
    const handleReady = () => {
      if (!cancelled) {
        mountWidget();
      }
    };

    if (window.turnstile) {
      handleReady();
    } else {
      let script = document.getElementById(TURNSTILE_SCRIPT_ID) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement("script");
        script.id = TURNSTILE_SCRIPT_ID;
        script.src =
          "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }

      const onScriptError = () => {
        if (!cancelled) {
          setStatus("error");
          onTokenChangeRef.current("");
        }
      };

      script.addEventListener("load", handleReady);
      script.addEventListener("error", onScriptError);
      return () => {
        cancelled = true;
        script?.removeEventListener("load", handleReady);
        script?.removeEventListener("error", onScriptError);
        if (widgetIdRef.current && window.turnstile) {
          window.turnstile.remove(widgetIdRef.current);
          widgetIdRef.current = null;
        }
        onTokenChangeRef.current("");
      };
    }

    return () => {
      cancelled = true;
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
      onTokenChangeRef.current("");
    };
  }, [mountWidget, siteKey]);

  useEffect(() => {
    if (resetSignal > 0 && widgetIdRef.current && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
      setStatus("ready");
      onTokenChangeRef.current("");
    }
  }, [resetSignal]);

  const handleManualReset = () => {
    if (widgetIdRef.current && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
      setStatus("ready");
      onTokenChangeRef.current("");
    }
  };

  if (!siteKey) {
    return (
      <div
        className="flex items-start gap-2.5 rounded-sm border border-[#B93813]/30 bg-[#FEF2F0] p-3 text-xs text-[#7D2308]"
        role="alert"
      >
        <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#B93813]" />
        <span>
          Security verification key (<code>NEXT_PUBLIC_TURNSTILE_SITE_KEY</code>) is not
          configured.
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="inline-flex items-center gap-1.5 font-medium text-[#43433E]">
          <Shield aria-hidden="true" className="h-3.5 w-3.5 text-[#595851]" />
          <span>Human verification</span>
        </span>
        {status === "verified" ? (
          <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#166534]">
            <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Verified</span>
          </span>
        ) : status === "loading" ? (
          <span className="font-mono text-[11px] text-[#595851]">Initializing…</span>
        ) : status === "expired" ? (
          <button
            className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#B93813] underline-offset-4 hover:underline"
            onClick={handleManualReset}
            type="button"
          >
            <RefreshCw aria-hidden="true" className="h-3 w-3" />
            <span>Expired · Retry</span>
          </button>
        ) : status === "error" ? (
          <button
            className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#B93813] underline-offset-4 hover:underline"
            onClick={handleManualReset}
            type="button"
          >
            <RefreshCw aria-hidden="true" className="h-3 w-3" />
            <span>Retry check</span>
          </button>
        ) : (
          <span className="font-mono text-[11px] text-[#595851]">Cloudflare Turnstile</span>
        )}
      </div>

      <div className="overflow-x-auto rounded-sm border border-[#E3E1D9] bg-[#FCFBF8] p-1 sm:p-2">
        <div
          aria-busy={status === "loading"}
          className="flex min-h-[65px] w-full items-center justify-center"
          ref={containerRef}
        />
      </div>
    </div>
  );
}
