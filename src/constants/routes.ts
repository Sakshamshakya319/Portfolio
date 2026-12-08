/**
 * Routes implemented and active in the public application.
 */
export const IMPLEMENTED_PUBLIC_ROUTES = {
  home: "/",
  about: "/about",
  work: "/work",
  blog: "/blog",
  lab: "/lab",
  now: "/now",
  contact: "/contact",
  resume: "/resume",
} as const;

export const IMPLEMENTED_ADMIN_ROUTES = {
  dashboard: "/admin",
  login: "/admin/login",
  unavailable: "/admin",
} as const;

/**
 * Planned secondary routes retained out of active navigation until implemented.
 */
export const PLANNED_PUBLIC_ROUTES = {
  changelog: "/changelog",
  uses: "/uses",
  guestbook: "/guestbook",
  settings: "/settings",
  search: "/search",
} as const;

/**
 * Canonical planned administrative routes inside Portfolio Studio.
 */
export const PLANNED_ADMIN_ROUTES = {
  dashboard: "/admin",
  projects: "/admin/projects",
  journal: "/admin/journal",
  experiments: "/admin/experiments",
  architecture: "/admin/architecture",
  activity: "/admin/activity",
  profile: "/admin/profile",
  media: "/admin/media",
  inbox: "/admin/inbox",
  guestbook: "/admin/guestbook",
  analytics: "/admin/analytics",
  seo: "/admin/seo",
  appearance: "/admin/appearance",
  settings: "/admin/settings",
} as const;

export type PublicRouteHref =
  (typeof IMPLEMENTED_PUBLIC_ROUTES)[keyof typeof IMPLEMENTED_PUBLIC_ROUTES];

export type NavigationLinkItem = Readonly<{
  label: string;
  href: PublicRouteHref;
}>;

/**
 * Primary top-level public navigation items.
 */
export const PUBLIC_NAVIGATION_ITEMS: readonly NavigationLinkItem[] = [
  { label: "Home", href: IMPLEMENTED_PUBLIC_ROUTES.home },
  { label: "Work", href: IMPLEMENTED_PUBLIC_ROUTES.work },
  { label: "About", href: IMPLEMENTED_PUBLIC_ROUTES.about },
  { label: "Journal", href: IMPLEMENTED_PUBLIC_ROUTES.blog },
  { label: "Lab", href: IMPLEMENTED_PUBLIC_ROUTES.lab },
  { label: "Contact", href: IMPLEMENTED_PUBLIC_ROUTES.contact },
];

/**
 * Primary footer column links pointing exclusively to implemented routes.
 */
export const FOOTER_PRIMARY_LINKS: readonly NavigationLinkItem[] = [
  { label: "Home", href: IMPLEMENTED_PUBLIC_ROUTES.home },
  { label: "Selected Work", href: IMPLEMENTED_PUBLIC_ROUTES.work },
  { label: "About", href: IMPLEMENTED_PUBLIC_ROUTES.about },
  { label: "Digital Journal", href: IMPLEMENTED_PUBLIC_ROUTES.blog },
  { label: "Developer Lab", href: IMPLEMENTED_PUBLIC_ROUTES.lab },
];

/**
 * Secondary utility and personal context footer links.
 */
export const FOOTER_UTILITY_LINKS: readonly NavigationLinkItem[] = [
  { label: "Now", href: IMPLEMENTED_PUBLIC_ROUTES.now },
  { label: "Résumé", href: IMPLEMENTED_PUBLIC_ROUTES.resume },
  { label: "Contact", href: IMPLEMENTED_PUBLIC_ROUTES.contact },
];
