"use client";

import {
  Activity,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  FileText,
  FlaskConical,
  FolderKanban,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Server,
  Settings,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";
import { SkipToContent } from "@/components/layout/skip-to-content";
import { siteConfig } from "@/config/site";
import { IMPLEMENTED_PUBLIC_ROUTES } from "@/constants/routes";
import {
  StudioFocusProvider,
  useStudioFocus,
} from "@/features/admin/components/studio-focus-context";
import { StudioToastProvider } from "@/features/admin/components/studio-toast";

export type StudioAdminUser = Readonly<{
  id: string;
  email: string;
  name: string;
  role: string | null;
}>;

type NavItem = Readonly<{
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
  exact?: boolean;
}>;

type NavGroup = Readonly<{
  heading: string;
  items: readonly NavItem[];
}>;

const NAV_GROUPS: readonly NavGroup[] = [
  {
    heading: "Workspace",
    items: [
      { label: "Overview", href: "/admin", icon: LayoutDashboard, exact: true },
      { label: "Activity", href: "/admin/activity", icon: Activity },
    ],
  },
  {
    heading: "Content",
    items: [
      { label: "Blog Posts", href: "/admin/blog", icon: FileText },
      { label: "Projects", href: "/admin/projects", icon: FolderKanban },
      { label: "Developer Lab", href: "/admin/experiments", icon: FlaskConical },
      { label: "Media Library", href: "/admin/media", icon: ImageIcon },
    ],
  },
  {
    heading: "Identity",
    items: [
      { label: "Profile & Bio", href: "/admin/profile", icon: User },
      { label: "Résumé", href: "/admin/resume", icon: FileText },
      { label: "SEO Defaults", href: "/admin/seo", icon: Search },
    ],
  },
  {
    heading: "Configuration",
    items: [
      { label: "Settings", href: "/admin/settings", icon: Settings, exact: true },
      { label: "Security", href: "/admin/settings/security", icon: ShieldCheck },
      { label: "System Health", href: "/admin/settings/system", icon: Server },
    ],
  },
];

const SEGMENT_LABELS: Record<string, string> = {
  admin: "Portfolio Studio",
  blog: "Blog Posts",
  projects: "Projects",
  experiments: "Developer Lab",
  media: "Media Library",
  activity: "Activity",
  profile: "Profile & Bio",
  resume: "Résumé",
  seo: "SEO Defaults",
  settings: "Settings",
  security: "Security",
  system: "System Health",
  new: "New",
  edit: "Editor",
  preview: "Preview",
};

function isItemActive(pathname: string, item: NavItem): boolean {
  if (item.exact) {
    return pathname === item.href;
  }
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function buildBreadcrumbs(pathname: string): { label: string; href: string }[] {
  const parts = pathname.split("/").filter(Boolean);
  const crumbs: { label: string; href: string }[] = [];
  let acc = "";
  for (const part of parts) {
    acc += `/${part}`;
    const isUuid = /^[0-9a-f-]{20,}$/i.test(part);
    if (isUuid) {
      continue;
    }
    crumbs.push({
      label: SEGMENT_LABELS[part] ?? part,
      href: acc,
    });
  }
  return crumbs;
}

/**
 * Shared Portfolio Studio shell featuring collapsible responsive sidebar, mobile drawer,
 * breadcrumb header, admin account menu, and toast notification provider.
 */
export function StudioShell({
  admin,
  children,
}: Readonly<{
  admin: StudioAdminUser;
  children: ReactNode;
}>) {
  return (
    <StudioFocusProvider>
      <StudioShellInner admin={admin}>{children}</StudioShellInner>
    </StudioFocusProvider>
  );
}

function StudioShellInner({
  admin,
  children,
}: Readonly<{
  admin: StudioAdminUser;
  children: ReactNode;
}>) {
  const pathname = usePathname();
  const router = useRouter();
  const { focusMode } = useStudioFocus();
  const isEditorView =
    pathname.startsWith("/admin/blog/new") ||
    /^\/admin\/blog\/[^/]+\/(edit|preview)$/.test(pathname);
  const hideStudioChrome = isEditorView && focusMode;

  const [compactSidebar, setCompactSidebar] = useState(false);
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [accountMenuPath, setAccountMenuPath] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  const mobileMenuOpen = mobileMenuPath === pathname;
  const accountMenuOpen = accountMenuPath === pathname;

  useEffect(() => {
    if (!mobileMenuOpen && !accountMenuOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuPath(null);
        setAccountMenuPath(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [accountMenuOpen, mobileMenuOpen]);

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  };

  const breadcrumbs = buildBreadcrumbs(pathname);
  const effectiveCompact = compactSidebar || isEditorView;

  const renderSidebarNav = (isMobileDrawer = false) => (
    <div className="flex h-full flex-col justify-between">
      <div className="space-y-6">
        <div
          className={`flex items-center ${
            effectiveCompact && !isMobileDrawer ? "justify-center" : "justify-between"
          } gap-2 px-1`}
        >
          <Link
            className="flex items-center gap-2.5 overflow-hidden"
            href="/admin"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#25372D] font-mono text-xs font-semibold tracking-wider text-white">
              SS
            </span>
            {effectiveCompact && !isMobileDrawer ? null : (
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold tracking-tight text-[#171A17]">
                  {siteConfig.studioName}
                </p>
                <p className="truncate font-mono text-[10px] uppercase tracking-[0.16em] text-[#545954]">
                  {siteConfig.brand}
                </p>
              </div>
            )}
          </Link>

          {isMobileDrawer ? (
            <button
              aria-label="Close Studio navigation"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#545954] hover:bg-[#F3F5F2] hover:text-[#171A17]"
              onClick={() => setMobileMenuPath(null)}
              type="button"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        <nav aria-label="Portfolio Studio navigation" className="space-y-5">
          {NAV_GROUPS.map((group) => (
            <div className="space-y-1" key={group.heading}>
              {effectiveCompact && !isMobileDrawer ? null : (
                <p className="px-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#6B706B]">
                  {group.heading}
                </p>
              )}
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = isItemActive(pathname, item);
                  return (
                    <li key={item.href}>
                      <Link
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-10 items-center gap-2.5 rounded-md px-2.5 text-sm font-medium transition-colors ${
                          effectiveCompact && !isMobileDrawer ? "justify-center px-0" : ""
                        } ${
                          active
                            ? "bg-[#EEF1EC] text-[#171A17]"
                            : "text-[#545954] hover:bg-[#F3F5F2] hover:text-[#171A17]"
                        }`}
                        href={item.href}
                        title={item.label}
                      >
                        <Icon
                          aria-hidden="true"
                          className={`h-4 w-4 shrink-0 ${
                            active ? "text-[#25372D]" : "text-[#626762]"
                          }`}
                        />
                        {effectiveCompact && !isMobileDrawer ? null : (
                          <span className="truncate">{item.label}</span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="space-y-2 border-t border-[#E2E5E0] pt-4">
        <Link
          className={`flex min-h-10 items-center gap-2.5 rounded-md px-2.5 text-xs font-medium text-[#545954] hover:bg-[#F3F5F2] hover:text-[#171A17] ${
            effectiveCompact && !isMobileDrawer ? "justify-center px-0" : ""
          }`}
          href={IMPLEMENTED_PUBLIC_ROUTES.home}
          title="View public portfolio"
        >
          <ExternalLink aria-hidden="true" className="h-4 w-4 shrink-0" />
          {effectiveCompact && !isMobileDrawer ? null : <span>View Portfolio</span>}
        </Link>

        {effectiveCompact && !isMobileDrawer ? (
          <button
            aria-label="Sign out"
            className="flex min-h-10 w-full items-center justify-center rounded-md text-[#545954] hover:bg-red-50 hover:text-red-700"
            disabled={signingOut}
            onClick={() => void handleSignOut()}
            title="Sign out"
            type="button"
          >
            <LogOut aria-hidden="true" className="h-4 w-4" />
          </button>
        ) : (
          <div className="rounded-md border border-[#E2E5E0] bg-[#F7F8F6] p-2.5">
            <p className="truncate text-xs font-semibold text-[#171A17]">{admin.name}</p>
            <p className="truncate font-mono text-[11px] text-[#545954]">{admin.email}</p>
            <button
              className="mt-2 inline-flex min-h-8 w-full items-center justify-center gap-1.5 rounded border border-[#E2E5E0] bg-white px-2 text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2] disabled:opacity-60"
              disabled={signingOut}
              onClick={() => void handleSignOut()}
              type="button"
            >
              <LogOut aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{signingOut ? "Signing out…" : "Sign out"}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <StudioToastProvider>
      <div className="studio-shell min-h-screen bg-[#F7F8F6] text-[#171A17]">
        <SkipToContent />

        <div className="flex min-h-screen">
          {/* Desktop Sidebar (hidden cleanly when distraction-free focus mode is active) */}
          {!hideStudioChrome ? (
            <aside
              className={`hidden shrink-0 border-r border-[#E2E5E0] bg-white p-3.5 transition-[width] duration-200 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col ${
                effectiveCompact ? "lg:w-[4.25rem]" : "lg:w-[15.5rem]"
              }`}
            >
              {renderSidebarNav(false)}
            </aside>
          ) : null}

          {/* Mobile Off-Canvas Sidebar Drawer */}
          {!hideStudioChrome && mobileMenuOpen ? (
            <div
              aria-modal="true"
              className="fixed inset-0 z-50 flex lg:hidden"
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  setMobileMenuPath(null);
                }
              }}
              role="dialog"
            >
              <div
                aria-hidden="true"
                className="fixed inset-0 bg-black/45"
                onClick={() => setMobileMenuPath(null)}
              />
              <aside className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col overflow-y-auto border-r border-[#E2E5E0] bg-white p-4 shadow-xl">
                {renderSidebarNav(true)}
              </aside>
            </div>
          ) : null}

          {/* Main Right Workspace Column */}
          <div className="flex min-w-0 flex-1 flex-col">
            {!hideStudioChrome ? (
              <header className="sticky top-0 z-30 border-b border-[#E2E5E0] bg-white/95 backdrop-blur-xs">
              <div className="flex min-h-14 items-center justify-between gap-3 px-4 sm:px-6">
                <div className="flex min-w-0 items-center gap-2.5">
                  <button
                    aria-label="Open Studio navigation"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E2E5E0] bg-white text-[#171A17] hover:bg-[#F3F5F2] lg:hidden"
                    onClick={() => setMobileMenuPath(pathname)}
                    type="button"
                  >
                    <Menu aria-hidden="true" className="h-4 w-4" />
                  </button>

                  {!isEditorView ? (
                    <button
                      aria-label={compactSidebar ? "Expand sidebar" : "Collapse sidebar"}
                      className="hidden h-9 w-9 items-center justify-center rounded-md text-[#545954] hover:bg-[#F3F5F2] hover:text-[#171A17] lg:inline-flex"
                      onClick={() => setCompactSidebar((prev) => !prev)}
                      title={compactSidebar ? "Expand sidebar" : "Collapse sidebar"}
                      type="button"
                    >
                      {compactSidebar ? (
                        <PanelLeftOpen aria-hidden="true" className="h-4 w-4" />
                      ) : (
                        <PanelLeftClose aria-hidden="true" className="h-4 w-4" />
                      )}
                    </button>
                  ) : null}

                  <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1 text-sm">
                    {breadcrumbs.map((crumb, idx) => {
                      const isLast = idx === breadcrumbs.length - 1;
                      return (
                        <span className="flex min-w-0 items-center gap-1" key={crumb.href}>
                          {idx > 0 ? (
                            <ChevronRight
                              aria-hidden="true"
                              className="h-3.5 w-3.5 shrink-0 text-[#838882]"
                            />
                          ) : null}
                          {isLast ? (
                            <span className="truncate font-medium text-[#171A17]">
                              {crumb.label}
                            </span>
                          ) : (
                            <Link
                              className="truncate text-[#545954] hover:text-[#171A17]"
                              href={crumb.href}
                            >
                              {crumb.label}
                            </Link>
                          )}
                        </span>
                      );
                    })}
                  </nav>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <Link
                    className="hidden min-h-9 items-center gap-1.5 rounded-md border border-[#E2E5E0] bg-white px-3 text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2] sm:inline-flex"
                    href={IMPLEMENTED_PUBLIC_ROUTES.blog}
                  >
                    <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>View Journal</span>
                  </Link>

                  <div className="relative">
                    <button
                      aria-expanded={accountMenuOpen}
                      aria-haspopup="menu"
                      className="inline-flex min-h-9 items-center gap-2 rounded-md border border-[#E2E5E0] bg-white px-2.5 text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2]"
                      onClick={() =>
                        setAccountMenuPath((prev) => (prev === pathname ? null : pathname))
                      }
                      type="button"
                    >
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#25372D] font-mono text-[10px] font-semibold text-white">
                        {admin.name.slice(0, 1).toUpperCase()}
                      </span>
                      <span className="hidden max-w-[110px] truncate sm:inline">
                        {admin.name}
                      </span>
                      <ChevronDown aria-hidden="true" className="h-3.5 w-3.5 text-[#545954]" />
                    </button>

                    {accountMenuOpen ? (
                      <div
                        className="absolute right-0 mt-1.5 w-56 rounded-md border border-[#E2E5E0] bg-white p-1.5 shadow-lg"
                        role="menu"
                      >
                        <div className="border-b border-[#E2E5E0] px-2.5 py-2">
                          <p className="truncate text-xs font-semibold text-[#171A17]">
                            {admin.name}
                          </p>
                          <p className="truncate font-mono text-[11px] text-[#545954]">
                            {admin.email}
                          </p>
                        </div>
                        <Link
                          className="mt-1 flex min-h-9 items-center gap-2 rounded px-2.5 text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2]"
                          href="/admin/profile"
                          role="menuitem"
                        >
                          <User aria-hidden="true" className="h-3.5 w-3.5 text-[#545954]" />
                          <span>Profile settings</span>
                        </Link>
                        <Link
                          className="flex min-h-9 items-center gap-2 rounded px-2.5 text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2]"
                          href="/admin/settings/security"
                          role="menuitem"
                        >
                          <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 text-[#545954]" />
                          <span>Security settings</span>
                        </Link>
                        <Link
                          className="flex min-h-9 items-center gap-2 rounded px-2.5 text-xs font-medium text-[#171A17] hover:bg-[#F3F5F2]"
                          href={IMPLEMENTED_PUBLIC_ROUTES.home}
                          role="menuitem"
                        >
                          <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 text-[#545954]" />
                          <span>View public portfolio</span>
                        </Link>
                        <button
                          className="mt-1 flex min-h-9 w-full items-center gap-2 rounded border-t border-[#E2E5E0] px-2.5 pt-1 text-left text-xs font-medium text-red-700 hover:bg-red-50"
                          disabled={signingOut}
                          onClick={() => void handleSignOut()}
                          role="menuitem"
                          type="button"
                        >
                          <LogOut aria-hidden="true" className="h-3.5 w-3.5" />
                          <span>{signingOut ? "Signing out…" : "Sign out"}</span>
                        </button>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            </header>
            ) : null}

            <main
              className={`min-w-0 flex-1 ${
                isEditorView ? "p-0" : "mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8"
              }`}
              id="main-content"
              tabIndex={-1}
            >
              {children}
            </main>
          </div>
        </div>
      </div>
    </StudioToastProvider>
  );
}
