"use client";

import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  MailCheck,
  RotateCcw,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { IMPLEMENTED_PUBLIC_ROUTES } from "@/constants/routes";
import { maskEmailAddress } from "@/lib/auth/mask-email";
import { AuthLatticeArtwork } from "./auth-lattice-artwork";
import { OtpDigitInput } from "./otp-digit-input";
import { TurnstileWidget } from "./turnstile-widget";

type LoginStep = "credentials" | "otp";

type ApiResponseBody<T> =
  | { success: true; data: T }
  | { success: false; error?: { code?: string; message?: string } };

function resolveReadableAuthError(
  response: Response,
  body: ApiResponseBody<unknown> | null,
  fallbackMessage: string,
): string {
  if (body && !body.success && body.error?.message) {
    return body.error.message;
  }

  switch (response.status) {
    case 400:
      return "Please check your entries and try again.";
    case 401:
      return "Invalid email, password, or verification code.";
    case 403:
      return "Security verification failed. Please complete the Turnstile check again.";
    case 429:
      return "Too many verification requests. Please wait a moment before trying again.";
    case 503:
      return "Authentication or email delivery service is temporarily unavailable.";
    default:
      return fallbackMessage;
  }
}

/**
 * Redesigned split-screen Canvas authentication flow for Portfolio Studio:
 * - Left architectural brand panel with lightweight Evolving Polyhedral Lattice vector motion.
 * - Right clean light-editorial auth stage supporting Credentials + Turnstile -> Single-Use Email OTP.
 */
export function AdminLoginExperience({
  turnstileSiteKey,
  redirectTo = "/admin",
}: Readonly<{
  turnstileSiteKey: string;
  redirectTo?: string;
}>) {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  const [step, setStep] = useState<LoginStep>("credentials");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [resetSignal, setResetSignal] = useState(0);

  const [challengeId, setChallengeId] = useState("");
  const [maskedEmail, setMaskedEmail] = useState("");
  const [expiresMinutes, setExpiresMinutes] = useState(10);
  const [otpCode, setOtpCode] = useState("");
  const [cooldownSeconds, setCooldownSeconds] = useState(0);

  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);

  const isSubmittingRef = useRef(false);
  const lastAutoAttemptKeyRef = useRef("");

  const otpDigits = otpCode.replace(/\D/g, "");
  const isOtpComplete = otpDigits.length === 6;

  useEffect(() => {
    if (cooldownSeconds <= 0) {
      return;
    }
    const timer = window.setInterval(() => {
      setCooldownSeconds((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldownSeconds]);

  const handleRequestOtp = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    setErrorMessage(null);
    setStatusMessage(null);

    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setErrorMessage("Please enter a valid administrator email address.");
      return;
    }
    if (!password) {
      setErrorMessage("Please enter your password.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/admin/auth/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmedEmail,
          password,
        }),
      });

      const body = (await response.json().catch(() => null)) as ApiResponseBody<{
        challengeId: string;
        maskedEmail?: string;
        expiresMinutes: number;
        cooldownSeconds?: number;
      }> | null;

      if (!response.ok || !body || !body.success) {
        const retryHeader = Number.parseInt(response.headers.get("Retry-After") ?? "", 10);
        if (response.status === 429 && Number.isFinite(retryHeader) && retryHeader > 0) {
          setCooldownSeconds(retryHeader);
        }
        setErrorMessage(
          resolveReadableAuthError(
            response,
            body,
            "Unable to start verification right now. Please try again.",
          ),
        );
        return;
      }

      lastAutoAttemptKeyRef.current = "";
      setChallengeId(body.data.challengeId);
      setMaskedEmail(body.data.maskedEmail ?? maskEmailAddress(trimmedEmail));
      setExpiresMinutes(body.data.expiresMinutes);
      setCooldownSeconds(body.data.cooldownSeconds ?? 30);
      setPassword("");
      setShowPassword(false);
      setOtpCode("");
      setTurnstileToken("");
      setStep("otp");
      setStatusMessage(
        `Verification code sent to ${body.data.maskedEmail ?? maskEmailAddress(trimmedEmail)}. Valid for ${body.data.expiresMinutes} minutes.`,
      );
    } catch {
      setErrorMessage(
        "Unable to reach the authentication server. Check your connection and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const submitOtpVerification = useCallback(
    async (digitsOnly: string, tokenToVerify: string) => {
      if (isSubmittingRef.current) {
        return;
      }

      setErrorMessage(null);
      if (!/^\d{6}$/.test(digitsOnly)) {
        setErrorMessage("Please enter all 6 numeric digits from your verification email.");
        return;
      }
      if (!tokenToVerify) {
        setErrorMessage("Please complete the Cloudflare Turnstile check below to verify.");
        return;
      }

      isSubmittingRef.current = true;
      setIsSubmitting(true);
      try {
        const response = await fetch("/api/admin/auth/verify-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            challengeId,
            email: email.trim().toLowerCase(),
            otpCode: digitsOnly,
            turnstileToken: tokenToVerify,
          }),
        });

        const body = (await response.json().catch(() => null)) as ApiResponseBody<{
          email: string;
          name: string;
          role: "admin";
        }> | null;

        if (!response.ok || !body || !body.success) {
          setTurnstileToken("");
          setResetSignal((prev) => prev + 1);
          setErrorMessage(
            resolveReadableAuthError(
              response,
              body,
              "Verification failed. Check the 6-digit code and try again.",
            ),
          );
          return;
        }

        setStatusMessage("Identity verified. Entering Portfolio Studio…");
        router.push(redirectTo);
        router.refresh();
      } catch {
        setTurnstileToken("");
        setResetSignal((prev) => prev + 1);
        setErrorMessage(
          "Unable to reach the verification service. Please check your connection and try again.",
        );
      } finally {
        isSubmittingRef.current = false;
        setIsSubmitting(false);
      }
    },
    [challengeId, email, redirectTo, router],
  );

  useEffect(() => {
    if (
      step !== "otp" ||
      !isOtpComplete ||
      !turnstileToken ||
      isSubmitting ||
      isResending
    ) {
      return;
    }

    const attemptKey = `${challengeId}:${otpDigits}`;
    if (lastAutoAttemptKeyRef.current === attemptKey) {
      return;
    }

    lastAutoAttemptKeyRef.current = attemptKey;
    void submitOtpVerification(otpDigits, turnstileToken);
  }, [
    challengeId,
    isOtpComplete,
    isResending,
    isSubmitting,
    otpDigits,
    step,
    submitOtpVerification,
    turnstileToken,
  ]);

  const handleOtpChange = (nextValue: string) => {
    setOtpCode(nextValue);
    if (nextValue.replace(/\D/g, "").length < 6 && turnstileToken) {
      setTurnstileToken("");
    }
  };

  const handleVerifyOtp = async (event: FormEvent) => {
    event.preventDefault();
    await submitOtpVerification(otpDigits, turnstileToken);
  };

  const handleResendOtp = async () => {
    if (isResending || isSubmitting || cooldownSeconds > 0) {
      return;
    }

    setErrorMessage(null);
    setStatusMessage(null);
    setIsResending(true);
    try {
      const response = await fetch("/api/admin/auth/resend-otp", {
        method: "POST",
      });

      const body = (await response.json().catch(() => null)) as ApiResponseBody<{
        challengeId: string;
        maskedEmail?: string;
        expiresMinutes: number;
        cooldownSeconds?: number;
      }> | null;

      if (!response.ok || !body || !body.success) {
        const retryHeader = Number.parseInt(response.headers.get("Retry-After") ?? "", 10);
        if (response.status === 429 && Number.isFinite(retryHeader) && retryHeader > 0) {
          setCooldownSeconds(retryHeader);
        }
        setErrorMessage(
          resolveReadableAuthError(
            response,
            body,
            "Unable to resend a verification code right now.",
          ),
        );
        return;
      }

      lastAutoAttemptKeyRef.current = "";
      setChallengeId(body.data.challengeId);
      setExpiresMinutes(body.data.expiresMinutes);
      setCooldownSeconds(body.data.cooldownSeconds ?? 30);
      setOtpCode("");
      setTurnstileToken("");
      setStatusMessage(
        `A fresh 6-digit code was sent to ${body.data.maskedEmail ?? maskedEmail}.`,
      );
    } catch {
      setErrorMessage("Network error while resending code. Please try again.");
    } finally {
      setIsResending(false);
    }
  };

  const handleReturnToCredentials = async () => {
    lastAutoAttemptKeyRef.current = "";
    setStep("credentials");
    setOtpCode("");
    setTurnstileToken("");
    setChallengeId("");
    setErrorMessage(null);
    setStatusMessage(null);
    await fetch("/api/admin/auth/cancel-otp", { method: "POST" }).catch(() => {});
  };

  return (
    <div className="min-h-screen w-full bg-[#F7F6F2] text-[#191917] lg:grid lg:grid-cols-12">
      {/* Left Architectural Brand Panel (Desktop lg+) */}
      <aside
        aria-label={`${siteConfig.studioName} identity`}
        className="relative hidden flex-col justify-between overflow-hidden border-r border-[#272A28] bg-[#161918] p-10 text-[#F7F6F2] lg:col-span-5 lg:flex xl:p-14"
      >
        <AuthLatticeArtwork />

        <div className="relative z-10 flex items-center justify-between gap-4">
          <Link
            className="group inline-flex items-center gap-3 text-sm font-medium text-[#F7F6F2] transition-opacity hover:opacity-90"
            href={IMPLEMENTED_PUBLIC_ROUTES.home}
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-sm border border-[#323634] bg-[#1D211F] font-mono text-xs font-semibold tracking-widest text-[#F7F6F2]">
              SS
              <span
                aria-hidden="true"
                className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#D94D24]"
              />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-sm font-semibold tracking-tight">
                {siteConfig.authorName}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B8B6AE]">
                {siteConfig.brand}
              </span>
            </span>
          </Link>
        </div>

        <div className="relative z-10 my-auto max-w-md space-y-6 py-12">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#D94D24]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-xs bg-[#D94D24]" />
            <span>{siteConfig.studioName}</span>
          </div>

          <h2 className="font-display text-4xl leading-[1.04] font-semibold tracking-[-0.03em] text-[#F7F6F2] xl:text-5xl">
            Your creative workspace.
          </h2>

          <p className="font-serif text-xl leading-relaxed text-[#D6D4CC]">
            Create, manage and publish your digital identity.
          </p>

          <div className="grid grid-cols-3 gap-4 border-t border-[#2B2E2C] pt-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A2A098]">
                Identity
              </p>
              <p className="mt-1 text-xs font-medium text-[#F7F6F2]">Neon Auth</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A2A098]">
                Verification
              </p>
              <p className="mt-1 text-xs font-medium text-[#F7F6F2]">Turnstile</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A2A098]">
                Access
              </p>
              <p className="mt-1 text-xs font-medium text-[#F7F6F2]">Single-use OTP</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between gap-4 border-t border-[#252826] pt-6 font-mono text-[11px] text-[#A2A098]">
          <span>sakshamshakya.in</span>
          <span>{siteConfig.name}</span>
        </div>
      </aside>

      {/* Right Authentication Form Stage */}
      <main
        className="flex min-h-screen flex-col justify-between bg-[#F7F6F2] px-3 py-5 min-[420px]:px-6 sm:px-10 lg:col-span-7 lg:px-14 lg:py-10"
        id="main-content"
      >
        {/* Top Utility Navigation */}
        <header className="mx-auto flex w-full max-w-[440px] items-center justify-between gap-3 lg:max-w-none">
          <Link
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#43433E] underline-offset-4 transition-colors hover:text-[#191917] hover:underline"
            href={IMPLEMENTED_PUBLIC_ROUTES.home}
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-sm bg-[#161918] font-mono text-[10px] font-semibold text-[#F7F6F2] lg:hidden">
              SS
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#595851]">
              {siteConfig.studioName}
            </span>
          </div>
        </header>

        {/* Centered Editorial Auth Surface */}
        <div className="mx-auto my-auto w-full max-w-[432px] py-6 sm:py-10">
          <div className="rounded-sm border border-[#E3E1D9] bg-white p-4 shadow-[0_2px_6px_rgba(25,25,23,0.04),0_16px_36px_-12px_rgba(25,25,23,0.06)] min-[420px]:p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-2 border-b border-[#EFECE4] pb-4">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#B93813]">
                <Lock aria-hidden="true" className="h-3.5 w-3.5" />
                <span>
                  {step === "credentials"
                    ? "Step 01 · Secure Workspace"
                    : "Step 02 · Email Verification"}
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#595851]">Admin</span>
            </div>

            <AnimatePresence initial={false} mode="wait">
              {step === "credentials" ? (
                <motion.div
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  key="credentials-step"
                  transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                >
                  <div className="space-y-2">
                    <h1 className="font-display text-2xl font-semibold tracking-tight text-[#191917] sm:text-3xl">
                      Welcome Back
                    </h1>
                    <p className="text-sm leading-relaxed text-[#595851]">
                      Sign in with your administrator credentials to receive a one-time
                      verification code.
                    </p>
                  </div>

                  {errorMessage ? (
                    <div
                      className="mt-5 flex items-start gap-2.5 rounded-sm border border-[#B93813]/30 bg-[#FEF2F0] px-3.5 py-3 text-sm leading-snug text-[#7D2308]"
                      role="alert"
                    >
                      <AlertCircle
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#B93813]"
                      />
                      <span>{errorMessage}</span>
                    </div>
                  ) : null}

                  <form
                    action="/api/admin/auth/request-otp"
                    className="mt-6 space-y-5"
                    method="post"
                    noValidate
                    onSubmit={handleRequestOtp}
                  >
                    <div className="space-y-1.5">
                      <label
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#43433E]"
                        htmlFor="admin-email"
                      >
                        Email address
                      </label>
                      <input
                        autoComplete="email"
                        className="min-h-11 w-full rounded-sm border border-[#D0CCC0] bg-white px-3.5 py-2.5 text-sm text-[#191917] transition-colors outline-none placeholder:text-[#8A887E] focus:border-[#B93813] focus:ring-2 focus:ring-[#B93813]/15"
                        id="admin-email"
                        name="email"
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        required
                        type="email"
                        value={email}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#43433E]"
                        htmlFor="admin-password"
                      >
                        Password
                      </label>
                      <div className="relative flex items-center">
                        <input
                          autoComplete="current-password"
                          className="min-h-11 w-full rounded-sm border border-[#D0CCC0] bg-white py-2.5 pl-3.5 pr-12 text-sm text-[#191917] transition-colors outline-none placeholder:text-[#8A887E] focus:border-[#B93813] focus:ring-2 focus:ring-[#B93813]/15"
                          id="admin-password"
                          name="password"
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Enter your password"
                          required
                          type={showPassword ? "text" : "password"}
                          value={password}
                        />
                        <button
                          aria-label={showPassword ? "Hide password" : "Show password"}
                          aria-pressed={showPassword}
                          className="absolute right-0 inline-flex h-11 w-11 items-center justify-center rounded-r-sm text-[#595851] transition-colors hover:text-[#191917] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B93813]"
                          onClick={() => setShowPassword((prev) => !prev)}
                          type="button"
                        >
                          {showPassword ? (
                            <EyeOff aria-hidden="true" className="h-4 w-4" />
                          ) : (
                            <Eye aria-hidden="true" className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <button
                      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#B93813] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#972B0C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B93813] disabled:cursor-not-allowed disabled:opacity-65"
                      disabled={isSubmitting}
                      type="submit"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                          <span>Verifying credentials…</span>
                        </>
                      ) : (
                        <>
                          <MailCheck aria-hidden="true" className="h-4 w-4" />
                          <span>Continue securely</span>
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  key="otp-step"
                  transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                >
                  <div className="space-y-2">
                    <h1 className="font-display text-2xl font-semibold tracking-tight text-[#191917] sm:text-3xl">
                      Verify your identity
                    </h1>
                    <p className="text-sm leading-relaxed text-[#595851]">
                      Enter the 6-digit verification code sent to{" "}
                      <span className="font-mono font-medium text-[#191917]">{maskedEmail}</span>.
                      Expires in {expiresMinutes} minutes.
                    </p>
                  </div>

                  {statusMessage && !errorMessage ? (
                    <div
                      className="mt-5 flex items-start gap-2.5 rounded-sm border border-[#86EFAC] bg-[#ECFDF3] px-3.5 py-3 text-sm leading-snug text-[#166534]"
                      role="status"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]"
                      />
                      <span>{statusMessage}</span>
                    </div>
                  ) : null}

                  {errorMessage ? (
                    <div
                      className="mt-5 flex items-start gap-2.5 rounded-sm border border-[#B93813]/30 bg-[#FEF2F0] px-3.5 py-3 text-sm leading-snug text-[#7D2308]"
                      role="alert"
                    >
                      <AlertCircle
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#B93813]"
                      />
                      <span>{errorMessage}</span>
                    </div>
                  ) : null}

                  <form
                    action="/api/admin/auth/verify-otp"
                    className="mt-6 space-y-5"
                    method="post"
                    noValidate
                    onSubmit={handleVerifyOtp}
                  >
                    <div className="space-y-2">
                      <span
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#43433E]"
                        id="otp-group-label"
                      >
                        6-digit verification code
                      </span>
                      <OtpDigitInput
                        autoFocus
                        disabled={isSubmitting || isResending}
                        hasError={Boolean(errorMessage)}
                        labelId="otp-group-label"
                        onChange={handleOtpChange}
                        value={otpCode}
                      />
                      {!isOtpComplete ? (
                        <p className="text-xs text-[#595851]">
                          Turnstile verification will appear automatically once all 6 digits are
                          entered.
                        </p>
                      ) : null}
                    </div>

                    {isOtpComplete ? (
                      <div className="space-y-2">
                        <TurnstileWidget
                          action="admin_verify_otp"
                          onTokenChange={setTurnstileToken}
                          resetSignal={resetSignal}
                          siteKey={turnstileSiteKey}
                        />
                        {!turnstileToken && !isSubmitting ? (
                          <p className="text-xs text-[#595851]">
                            Completing security check — your sign-in submits automatically once
                            verified.
                          </p>
                        ) : null}
                      </div>
                    ) : null}

                    <button
                      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#B93813] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#972B0C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B93813] disabled:cursor-not-allowed disabled:opacity-65"
                      disabled={isSubmitting || isResending || !isOtpComplete}
                      type="submit"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                          <span>Verifying code…</span>
                        </>
                      ) : (
                        <span>Verify and Sign In</span>
                      )}
                    </button>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EFECE4] pt-4 text-xs">
                      <button
                        className="inline-flex min-h-10 items-center gap-1.5 font-medium text-[#191917] underline-offset-4 transition-colors hover:text-[#B93813] hover:underline disabled:cursor-not-allowed disabled:text-[#6B6A62] disabled:no-underline"
                        disabled={isSubmitting || isResending || cooldownSeconds > 0}
                        onClick={() => void handleResendOtp()}
                        type="button"
                      >
                        <RotateCcw
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 ${isResending ? "animate-spin" : ""}`}
                        />
                        <span>
                          {isResending
                            ? "Sending fresh code…"
                            : cooldownSeconds > 0
                              ? `Resend code in ${cooldownSeconds}s`
                              : "Resend code"}
                        </span>
                      </button>

                      <button
                        className="inline-flex min-h-10 items-center font-medium text-[#595851] underline-offset-4 transition-colors hover:text-[#191917] hover:underline"
                        disabled={isSubmitting || isResending}
                        onClick={() => void handleReturnToCredentials()}
                        type="button"
                      >
                        Change account
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Calm Security Colophon */}
        <footer className="mx-auto flex w-full max-w-[440px] flex-wrap items-center justify-between gap-2 border-t border-[#E3E1D9] pt-4 text-xs text-[#595851] lg:max-w-none">
          <p>
            Protected by Cloudflare Turnstile, Neon Auth, and single-use Email OTP.
          </p>
          <p className="font-mono text-[11px] text-[#595851]">
            &copy; {siteConfig.copyrightYear} {siteConfig.authorName}
          </p>
        </footer>
      </main>
    </div>
  );
}
