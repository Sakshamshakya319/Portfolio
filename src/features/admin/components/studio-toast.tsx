"use client";

import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useState,
} from "react";

export type ToastVariant = "success" | "error" | "info";

type ToastItem = Readonly<{
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
}>;

type StudioToastContextValue = Readonly<{
  notify: (input: Omit<ToastItem, "id">) => void;
}>;

const StudioToastContext = createContext<StudioToastContextValue | null>(null);

export function useStudioToast(): StudioToastContextValue {
  const ctx = useContext(StudioToastContext);
  if (!ctx) {
    return {
      notify: () => {},
    };
  }
  return ctx;
}

export function StudioToastProvider({ children }: Readonly<{ children: ReactNode }>) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const notify = useCallback(
    (input: Omit<ToastItem, "id">) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { ...input, id }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 4500);
    },
    [],
  );

  return (
    <StudioToastContext.Provider value={{ notify }}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-4 right-4 z-[80] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2"
      >
        {toasts.map((toast) => (
          <div
            className={`pointer-events-auto flex items-start gap-2.5 rounded-md border bg-white p-3.5 shadow-lg ${
              toast.variant === "error"
                ? "border-red-200 text-red-900"
                : toast.variant === "success"
                  ? "border-emerald-200 text-emerald-950"
                  : "border-[#E2E5E0] text-[#171A17]"
            }`}
            key={toast.id}
            role={toast.variant === "error" ? "alert" : "status"}
          >
            {toast.variant === "error" ? (
              <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
            ) : toast.variant === "success" ? (
              <CheckCircle2
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
              />
            ) : (
              <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#25372D]" />
            )}

            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium leading-snug">{toast.title}</p>
              {toast.description ? (
                <p className="mt-0.5 text-xs leading-relaxed text-[#545954]">
                  {toast.description}
                </p>
              ) : null}
            </div>

            <button
              aria-label="Dismiss notification"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded text-[#545954] hover:bg-[#F3F5F2] hover:text-[#171A17]"
              onClick={() => dismiss(toast.id)}
              type="button"
            >
              <X aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </StudioToastContext.Provider>
  );
}
