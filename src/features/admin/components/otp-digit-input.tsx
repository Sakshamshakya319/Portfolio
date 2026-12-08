"use client";

import { type ClipboardEvent, type KeyboardEvent, useEffect, useRef } from "react";

const SLOT_COUNT = 6;

function normalizeSlots(rawValue: string): string[] {
  return Array.from({ length: SLOT_COUNT }, (_, idx) => {
    const ch = rawValue[idx] ?? "";
    return /^\d$/.test(ch) ? ch : "";
  });
}

/**
 * Accessible 6-digit numeric verification input supporting per-slot editing,
 * multi-digit clipboard paste, mobile SMS/OTP autofill, and keyboard navigation.
 */
export function OtpDigitInput({
  value,
  onChange,
  disabled = false,
  autoFocus = true,
  hasError = false,
  labelId,
}: Readonly<{
  value: string;
  onChange: (nextValue: string) => void;
  disabled?: boolean;
  autoFocus?: boolean;
  hasError?: boolean;
  labelId: string;
}>) {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const digits = normalizeSlots(value);

  useEffect(() => {
    if (autoFocus) {
      inputRefs.current[0]?.focus();
    }
  }, [autoFocus]);

  const commitSlots = (nextSlots: string[]) => {
    const serialized = nextSlots
      .map((ch) => (/^\d$/.test(ch) ? ch : " "))
      .join("")
      .trimEnd();
    onChange(serialized);
  };

  const setDigitAt = (index: number, raw: string) => {
    const cleaned = raw.replace(/\D/g, "");
    if (cleaned.length > 1) {
      const pastedSlots = Array.from(
        { length: SLOT_COUNT },
        (_, idx) => cleaned[idx] ?? "",
      );
      commitSlots(pastedSlots);
      const targetIndex = Math.min(cleaned.length, SLOT_COUNT - 1);
      inputRefs.current[targetIndex]?.focus();
      return;
    }

    const nextChars = normalizeSlots(value);
    nextChars[index] = cleaned;
    commitSlots(nextChars);

    if (cleaned && index < SLOT_COUNT - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace") {
      if (!digits[index] && index > 0) {
        event.preventDefault();
        const nextChars = normalizeSlots(value);
        nextChars[index - 1] = "";
        commitSlots(nextChars);
        inputRefs.current[index - 1]?.focus();
      }
      return;
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      inputRefs.current[index - 1]?.focus();
      return;
    }

    if (event.key === "ArrowRight" && index < SLOT_COUNT - 1) {
      event.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "");
    if (!pasted) {
      return;
    }
    event.preventDefault();
    const pastedSlots = Array.from(
      { length: SLOT_COUNT },
      (_, idx) => pasted[idx] ?? "",
    );
    commitSlots(pastedSlots);
    const targetIndex = Math.min(pasted.length, SLOT_COUNT - 1);
    inputRefs.current[targetIndex]?.focus();
  };

  return (
    <div
      aria-labelledby={labelId}
      className="grid grid-cols-6 gap-1.5 min-[360px]:gap-2.5"
      role="group"
    >
      {digits.map((digit, index) => (
        <input
          aria-label={`Verification digit ${index + 1} of ${SLOT_COUNT}`}
          autoComplete={index === 0 ? "one-time-code" : "off"}
          className={`h-12 w-full rounded-sm border bg-white text-center font-mono text-lg font-semibold text-[#191917] transition-colors outline-none focus:ring-2 sm:h-13 sm:text-xl ${
            hasError
              ? "border-[#B93813] focus:border-[#B93813] focus:ring-[#B93813]/20"
              : "border-[#D0CCC0] focus:border-[#B93813] focus:ring-[#B93813]/15"
          } disabled:cursor-not-allowed disabled:bg-[#F7F6F2] disabled:text-[#595851]`}
          disabled={disabled}
          inputMode="numeric"
          key={index}
          maxLength={index === 0 ? SLOT_COUNT : 1}
          onChange={(e) => setDigitAt(index, e.target.value)}
          onFocus={(e) => e.currentTarget.select()}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={handlePaste}
          pattern="[0-9]*"
          ref={(el) => {
            inputRefs.current[index] = el;
          }}
          type="text"
          value={digit}
        />
      ))}
    </div>
  );
}
