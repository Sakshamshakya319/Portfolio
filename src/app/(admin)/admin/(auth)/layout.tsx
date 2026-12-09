import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Sign In",
  robots: {
    index: false,
    follow: false,
  },
  referrer: "no-referrer",
};

/**
 * Isolated full-viewport authentication layout free of workspace chrome or navigation sidebars.
 */
export default function AdminAuthLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#191917] selection:bg-[#d94d24]/15 selection:text-[#191917]">
      {children}
    </div>
  );
}
