export type EngineeringPrinciple = Readonly<{
  title: string;
  summary: string;
}>;

export type CapabilityGroup = Readonly<{
  area: string;
  description: string;
  items: readonly string[];
}>;

export type NowFocusItem = Readonly<{
  category: string;
  title: string;
  detail: string;
}>;

export const AUTHOR_PROFILE = {
  fullName: "Saksham Shakya",
  monogram: "SS",
  brand: "Always Building",
  creativeDirection: "The Architectural Living Archive",
  headline: "Building experiences at the intersection of engineering and creativity.",
  introStatement:
    "I design and engineer full-stack web products, interactive interfaces, and edge-ready architectures with equal attention to systems rigor and tactile craft.",
  locationNote: "Available for thoughtful engineering collaborations and full-stack product work.",
  storyParagraphs: [
    "My work sits where software architecture meets visual interaction. Across product platforms, design systems, and developer tools, I focus on clarity of structure first — clear data boundaries, honest system states, and interfaces that respect the reader's attention.",
    "Always Building is less a slogan than a working habit: treating a portfolio not as a static brochure, but as an evolving studio where real case studies, engineering notes, and interactive prototypes live side by side.",
  ],
  principles: [
    {
      title: "Clarity Before Ornament",
      summary:
        "Typography, hierarchy, and information architecture do the heavy lifting before a single motion curve or decorative stroke is added.",
    },
    {
      title: "Strict System Boundaries",
      summary:
        "Server-first rendering, typed contracts, fail-closed security defaults, and small client leaves keep complex applications predictable as they grow.",
    },
    {
      title: "Motion With Restraint",
      summary:
        "Choreography belongs in purposeful moments — welcoming visitors or clarifying state transitions — while honoring reduced-motion preferences unconditionally.",
    },
    {
      title: "Honest Engineering State",
      summary:
        "Products earn trust when deployed capabilities, architectural concepts, and works in progress are labeled without exaggeration.",
    },
  ] as readonly EngineeringPrinciple[],
  capabilities: [
    {
      area: "Frontend & Interactive UI",
      description:
        "Building accessible, responsive interfaces with strong Server Component discipline and deliberate motion.",
      items: [
        "Next.js App Router",
        "React & TypeScript (Strict)",
        "Tailwind CSS & Design Tokens",
        "SVG Choreography & Accessible Motion",
        "Responsive Layout Systems",
      ],
    },
    {
      area: "Backend & Edge Architecture",
      description:
        "Structuring type-safe data workflows, validation layers, and low-latency edge deployments.",
      items: [
        "Cloudflare Workers & OpenNext",
        "Cloudflare D1 & Drizzle ORM",
        "Zod Schema Validation",
        "Structured Error & Logging Contracts",
        "Security & Fail-Closed Routing",
      ],
    },
    {
      area: "Product Systems & Design Craft",
      description:
        "Connecting product problem-solving, multi-role workflows, and consistent visual identity.",
      items: [
        "Editorial & Multi-Page UX",
        "Multi-Role Platform Flows",
        "Design System Architecture",
        "Automated Testing (Vitest & Playwright)",
        "Accessibility (WCAG AA Target)",
      ],
    },
  ] as readonly CapabilityGroup[],
  nowFocus: [
    {
      category: "Building",
      title: "Living Portfolio Multi-Page Architecture & Portfolio Studio",
      detail:
        "Refining the public multi-page editorial experience and preparing D1-backed publishing flows for case studies, essays, and lab notes.",
    },
    {
      category: "Exploring",
      title: "Procedural Geometry & Low-Overhead Interactive Visuals",
      detail:
        "Studying clean vector tessellations, CSS-composited transitions, and constrained shader studies that degrade gracefully across devices.",
    },
    {
      category: "Writing",
      title: "Technical Essays on Edge Runtime Discipline",
      detail:
        "Documenting practical lessons on strict TypeScript contracts, client–server boundaries, and hydration safety in modern Next.js applications.",
    },
  ] as readonly NowFocusItem[],
  contactGuidance: {
    availabilityTitle: "Open for Product Engineering & Collaboration",
    availabilitySummary:
      "I am interested in full-stack engineering roles, focused product builds, design-system engineering, and interactive web collaborations.",
    directChannelNote:
      "Verified public social URLs and Turnstile-protected inbox persistence via Portfolio Studio are being wired cleanly so every inquiry channel is authentic and reliable.",
  },
} as const;
