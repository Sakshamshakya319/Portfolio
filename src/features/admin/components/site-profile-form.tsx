"use client";

import { Loader2, Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import type { CmsSiteProfile } from "@/lib/cms/types";
import { useStudioToast } from "./studio-toast";

export function SiteProfileForm({
  mode,
  initialProfile,
}: Readonly<{
  mode: "profile" | "seo" | "settings";
  initialProfile: CmsSiteProfile;
}>) {
  const router = useRouter();
  const { notify } = useStudioToast();
  const [form, setForm] = useState<CmsSiteProfile>(initialProfile);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await fetch("/api/admin/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const body = (await res.json().catch(() => null)) as
        | { success: true; data: { profile: CmsSiteProfile } }
        | { success: false; error?: { message?: string } }
        | null;

      if (!res.ok || !body || !body.success) {
        notify({
          title: "Save failed",
          description:
            body && !body.success && body.error?.message
              ? body.error.message
              : "Could not update configuration.",
          variant: "error",
        });
        return;
      }

      setForm(body.data.profile);
      notify({ title: "Changes saved to Neon Postgres", variant: "success" });
      router.refresh();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form className="max-w-3xl space-y-6" onSubmit={handleSubmit}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#171A17]">
            {mode === "profile"
              ? "Profile & Bio"
              : mode === "seo"
                ? "SEO Defaults"
                : "Workspace Settings"}
          </h1>
          <p className="mt-1 text-sm text-[#545954]">
            {mode === "profile"
              ? "Manage public editorial identity, tagline, and currently building notes."
              : mode === "seo"
                ? "Configure default search titles and descriptions used across public pages."
                : "Configure general Portfolio Studio preferences and naming."}
          </p>
        </div>

        <button
          className="inline-flex min-h-10 items-center gap-2 rounded-md bg-[#25372D] px-4 text-sm font-medium text-white hover:bg-[#1B2921] disabled:opacity-60"
          disabled={isSaving}
          type="submit"
        >
          {isSaving ? (
            <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
          ) : (
            <Save aria-hidden="true" className="h-4 w-4" />
          )}
          <span>{isSaving ? "Saving…" : "Save changes"}</span>
        </button>
      </div>

      <div className="space-y-4 rounded-md border border-[#E2E5E0] bg-white p-5 sm:p-6">
        {mode === "profile" ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#171A17]" htmlFor="prof-name">
                  Full Name
                </label>
                <input
                  className="mt-1 min-h-10 w-full rounded-md border border-[#E2E5E0] px-3 text-sm text-[#171A17]"
                  id="prof-name"
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  type="text"
                  value={form.fullName}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#171A17]" htmlFor="prof-brand">
                  Brand Signature
                </label>
                <input
                  className="mt-1 min-h-10 w-full rounded-md border border-[#E2E5E0] px-3 text-sm text-[#171A17]"
                  id="prof-brand"
                  onChange={(e) => setForm({ ...form, brandName: e.target.value })}
                  type="text"
                  value={form.brandName}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#171A17]" htmlFor="prof-role">
                Role Title
              </label>
              <input
                className="mt-1 min-h-10 w-full rounded-md border border-[#E2E5E0] px-3 text-sm text-[#171A17]"
                id="prof-role"
                onChange={(e) => setForm({ ...form, roleTitle: e.target.value })}
                type="text"
                value={form.roleTitle}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#171A17]" htmlFor="prof-tagline">
                Editorial Tagline
              </label>
              <input
                className="mt-1 min-h-10 w-full rounded-md border border-[#E2E5E0] px-3 text-sm text-[#171A17]"
                id="prof-tagline"
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                type="text"
                value={form.tagline}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#171A17]" htmlFor="prof-bio">
                Biography
              </label>
              <textarea
                className="mt-1 w-full rounded-md border border-[#E2E5E0] p-3 text-sm text-[#171A17]"
                id="prof-bio"
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                rows={4}
                value={form.bio}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#171A17]" htmlFor="prof-now">
                Currently Building Summary
              </label>
              <textarea
                className="mt-1 w-full rounded-md border border-[#E2E5E0] p-3 text-sm text-[#171A17]"
                id="prof-now"
                onChange={(e) => setForm({ ...form, nowSummary: e.target.value })}
                rows={3}
                value={form.nowSummary}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#171A17]" htmlFor="prof-loc">
                  Location Label
                </label>
                <input
                  className="mt-1 min-h-10 w-full rounded-md border border-[#E2E5E0] px-3 text-sm text-[#171A17]"
                  id="prof-loc"
                  onChange={(e) => setForm({ ...form, locationLabel: e.target.value })}
                  type="text"
                  value={form.locationLabel}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#171A17]" htmlFor="prof-avail">
                  Availability Status
                </label>
                <input
                  className="mt-1 min-h-10 w-full rounded-md border border-[#E2E5E0] px-3 text-sm text-[#171A17]"
                  id="prof-avail"
                  onChange={(e) =>
                    setForm({ ...form, availabilityLabel: e.target.value })
                  }
                  type="text"
                  value={form.availabilityLabel}
                />
              </div>
            </div>
          </>
        ) : mode === "seo" ? (
          <>
            <div>
              <label className="block text-xs font-medium text-[#171A17]" htmlFor="seo-title">
                Default Site Meta Title
              </label>
              <input
                className="mt-1 min-h-10 w-full rounded-md border border-[#E2E5E0] px-3 text-sm text-[#171A17]"
                id="seo-title"
                onChange={(e) => setForm({ ...form, defaultSeoTitle: e.target.value })}
                type="text"
                value={form.defaultSeoTitle}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#171A17]" htmlFor="seo-desc">
                Default Meta Description
              </label>
              <textarea
                className="mt-1 w-full rounded-md border border-[#E2E5E0] p-3 text-sm text-[#171A17]"
                id="seo-desc"
                onChange={(e) =>
                  setForm({ ...form, defaultSeoDescription: e.target.value })
                }
                rows={4}
                value={form.defaultSeoDescription}
              />
              <p className="mt-1 font-mono text-[11px] text-[#545954]">
                {form.defaultSeoDescription.length} characters
              </p>
            </div>
          </>
        ) : (
          <>
            <div>
              <label className="block text-xs font-medium text-[#171A17]" htmlFor="set-studio">
                Workspace Name
              </label>
              <input
                className="mt-1 min-h-10 w-full rounded-md border border-[#E2E5E0] px-3 text-sm text-[#171A17]"
                id="set-studio"
                onChange={(e) => setForm({ ...form, studioName: e.target.value })}
                type="text"
                value={form.studioName}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#171A17]" htmlFor="set-email">
                Primary Contact Email
              </label>
              <input
                className="mt-1 min-h-10 w-full rounded-md border border-[#E2E5E0] px-3 text-sm text-[#171A17]"
                id="set-email"
                onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                type="email"
                value={form.contactEmail}
              />
            </div>
            <div className="flex items-center gap-2.5 pt-2">
              <input
                checked={form.editorCompactSidebar}
                className="h-4 w-4 rounded border-[#E2E5E0]"
                id="set-compact"
                onChange={(e) =>
                  setForm({ ...form, editorCompactSidebar: e.target.checked })
                }
                type="checkbox"
              />
              <label className="text-sm text-[#171A17]" htmlFor="set-compact">
                Prefer compact sidebar when opening workspace pages
              </label>
            </div>
          </>
        )}
      </div>
    </form>
  );
}
