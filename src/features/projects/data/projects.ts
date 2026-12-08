export type ProjectCategory = "All" | "Web Platforms" | "AI & Analytics" | "Systems";

export type ProjectGalleryItem = Readonly<{
  src: string;
  alt: string;
  caption: string;
}>;

export type ProjectRecord = Readonly<{
  slug: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, "All">;
  featured: boolean;
  statusLabel: string;
  role: string;
  timeframe: string;
  previewImage: string;
  previewAlt: string;
  previewCaption: string;
  secondaryVisual?: ProjectGalleryItem;
  summary: string;
  problemStatement: string;
  approach: string;
  highlights: readonly string[];
  architectureNotes: readonly string[];
  stack: readonly string[];
  outcomeNote: string;
  availabilityNote: string;
}>;

export const PORTFOLIO_PROJECTS: readonly ProjectRecord[] = [
  {
    slug: "statiq-nextgen",
    title: "StatIQ NextGen",
    tagline:
      "AI-assisted statistical learning and analytics platform rethinking dense telemetry through spatial clarity and multilingual ergonomics.",
    category: "AI & Analytics",
    featured: true,
    statusLabel: "Interface & AI Tutor Concept",
    role: "Full-Stack Product Engineer & Interface Architect",
    timeframe: "Product Redesign",
    previewImage: "/images/projects/statiq-nextgen-preview.jpg",
    previewAlt:
      "StatIQ NextGen 3D AI tutor interface concept surrounded by modular code and telemetry panels.",
    previewCaption: "AI Tutor & 3D Workspace Concept",
    summary:
      "StatIQ NextGen reimagines quantitative learning and analytics workflows by pairing an approachable 3D AI tutor presence with multi-language switching and calm spatial hierarchy so complex telemetry reads cleanly.",
    problemStatement:
      "Analytical and educational platforms frequently overwhelm users with competing dashboard panels, rigid modal flows, and English-only chrome that breaks down across diverse learner teams.",
    approach:
      "Structured the interface around focused analytical workspaces, an explicit language selection modal, and restrained 3D visual identity cues that orient hierarchy without cluttering primary metrics.",
    highlights: [
      "Unified executive and learning hierarchy prioritizing interpretive clarity over raw table noise.",
      "Dedicated multi-language selection workflow designed for accessible localization.",
      "Modular dark surface system balancing expressive 3D focus with tabular numeric legibility.",
    ],
    architectureNotes: [
      "Clear separation between interpretive AI summary panels and drill-down analytical views.",
      "Tokenized typographic scales using tabular numerals for cross-metric alignment.",
      "Interactive state boundaries designed for incremental client hydration.",
    ],
    stack: ["Next.js", "TypeScript", "Interactive Visualization", "Design Systems"],
    outcomeNote:
      "Case study documented from authorized StatIQ AI 3D Redesign visual concepts; live production telemetry is withheld until public deployment.",
    availabilityNote: "Architecture & UI walkthrough available upon request.",
  },
  {
    slug: "apna-rooms",
    title: "Apna Rooms",
    tagline:
      "End-to-end PG accommodation discovery, booking review, tenant billing portal, and operations workspace.",
    category: "Web Platforms",
    featured: true,
    statusLabel: "Multi-Role Platform Screens",
    role: "Full-Stack Architect & Product Designer",
    timeframe: "Platform Build",
    previewImage: "/images/projects/apna-rooms-tenant.jpg",
    previewAlt:
      "Apna Rooms dark tenant dashboard showing rent due status, electricity telemetry, complaint tickets, and transaction history.",
    previewCaption: "Tenant Operations Dashboard (Design Screen)",
    secondaryVisual: {
      src: "/images/projects/apna-rooms-preview.jpg",
      alt: "Apna Rooms property discovery interface featuring search filters and room listings in dark mode.",
      caption: "Public Discovery & Property Search Interface (Design Screen)",
    },
    summary:
      "Apna Rooms is a multi-role residential platform connecting room seekers, active tenants, property administrators, and service workers inside one coherent system — covering search, booking review, billing, KYC verification, complaints, and maintenance dispatch.",
    problemStatement:
      "Paying-guest housing operations are commonly fragmented across ad-hoc spreadsheets, chat threads, and disconnected rent reminders — leaving residents without transparency and operators without auditability.",
    approach:
      "Designed role-separated portals sharing a unified dual light/dark visual language: public discovery and structured booking review for prospective residents, daily bill/document/complaint workflows for tenants, and dedicated operational tooling for admins and field staff.",
    highlights: [
      "Complete resident lifecycle covering property search, booking review, KYC documents, rent payments, and complaint tickets.",
      "Administrative operations suite spanning PG inventory, billing schedules, tenant verification, and worker dispatch.",
      "Dedicated service-worker portal tracking assigned maintenance tasks independently from admin privileges.",
    ],
    architectureNotes: [
      "Role-aware workspace segmentation across Resident, Service Worker, and Administrator portals.",
      "Dual light and dark interface token parity across dense tables, drawers, and verification workflows.",
      "Predictable status state transitions for maintenance tickets, utility bills, and KYC checks.",
    ],
    stack: ["Next.js", "TypeScript", "Role-Based Access Flows", "Tailwind CSS"],
    outcomeNote:
      "Multi-role UI screens completed across resident, worker, and admin workflows; live deployment link withheld until public rollout.",
    availabilityNote: "Full system workflow walkthrough available upon request.",
  },
  {
    slug: "brainstorm-club",
    title: "Brainstorm Club",
    tagline:
      "Student innovation collective platform pairing editorial event showcases, custom emblem design, and registration workflows.",
    category: "Web Platforms",
    featured: true,
    statusLabel: "Collective Web Platform",
    role: "Creative Technologist & Frontend Lead",
    timeframe: "Collective Platform",
    previewImage: "/images/projects/brainstorm-club-preview.jpg",
    previewAlt:
      "Brainstorm Club featured hackathon showcase showing Hack The Future 2024 schedule details and live event preview.",
    previewCaption: "Featured Event & Hackathon Showcase Screen",
    secondaryVisual: {
      src: "/images/projects/brainstorm-emblem.png",
      alt: "Custom geometric BRAIN-STORM emblem graphic on a dark rounded square badge.",
      caption: "Official BRAIN-STORM Geometric Emblem",
    },
    summary:
      "Brainstorm Club is an editorial home for a university builder collective. The platform unites event spotlights, innovation announcements, registration flows, and a custom geometric emblem without feeling like a rigid campus template.",
    problemStatement:
      "Technical clubs frequently rely on generic event-template sites that look indistinguishable from one another and struggle to showcase hackathons, active members, and community projects cleanly.",
    approach:
      "Created a modular event showcase and original monogram emblem paired with crisp schedule typography, interactive landing reveals, and clean responsive registration flows.",
    highlights: [
      "Featured hackathon and calendar layouts organizing date, venue, and registration actions cleanly.",
      "Original BRAIN-STORM vector emblem crafted to scale crisply across favicons, badges, and headers.",
      "Editorial announcement hierarchy keeping event logistics scannable on mobile and desktop.",
    ],
    architectureNotes: [
      "Componentized event cards isolating motion choreography from readable schedule metadata.",
      "Accessible contrast ratios paired with sharp semantic brand accents.",
      "Reusable visual identity system shared across registration and showcase screens.",
    ],
    stack: ["React", "Next.js", "Motion Choreography", "Tailwind CSS"],
    outcomeNote:
      "Editorial web screens, custom emblem, and event layout system designed and iterated for community launches.",
    availabilityNote: "Case study and design artifacts archived here.",
  },
  {
    slug: "living-portfolio",
    title: "Living Portfolio",
    tagline:
      "Edge-native personal publishing architecture on Next.js 16, OpenNext for Cloudflare Workers, D1, and Drizzle ORM.",
    category: "Systems",
    featured: true,
    statusLabel: "Live Platform · This Site",
    role: "Creator, Systems Architect & Frontend Engineer",
    timeframe: "Ongoing · 2026",
    previewImage: "/images/projects/living-portfolio-preview.jpg",
    previewAlt:
      "Living Portfolio Canvas editorial interface displaying Saksham Shakya's hero typography and interactive 3D Polyhedral Lattice.",
    previewCaption: "Live Application Interface (sakshamshakya.in)",
    summary:
      "Living Portfolio is the engineering platform powering this website. Every architectural choice balances creative expression — an automatic Apple-Hello-inspired SVG intro and interactive Polyhedral Lattice — with strict production discipline: fail-closed /admin security, edge Worker compatibility, and full automated verification.",
    problemStatement:
      "Developer portfolios often sacrifice engineering discipline for heavy visual gimmicks or read like dry boilerplate documentation lacking personal identity.",
    approach:
      "Structured a clean modular App Router workspace (`src/features/*`, `src/db/*`, `src/server/*`) compiled via OpenNext for Cloudflare Workers, pairing Server Components with minimal interactive client leaves and deterministic pre-paint intro guards.",
    highlights: [
      "Deterministic Apple-Hello-inspired SVG welcome choreography with pre-paint visibility guard and zero replay during internal navigation.",
      "Fail-closed Portfolio Studio (`/admin`) isolation using `server-only` boundaries and `noindex` metadata.",
      "Automated verification gate spanning TypeScript strict checks, ESLint, Vitest coverage, Next.js build, and HTTP smoke verification.",
    ],
    architectureNotes: [
      "OpenNext Cloudflare Workers runtime paired with Cloudflare D1 and Drizzle ORM.",
      "Semantic OKLCH token palette supporting future multi-experience themes without duplicating page markup.",
      "Zero third-party font tracking requests and validated slug builders preventing path traversal.",
    ],
    stack: ["Next.js 16", "Cloudflare Workers", "D1 & Drizzle ORM", "Vitest", "Playwright"],
    outcomeNote:
      "Actively developed on sakshamshakya.in target architecture; Portfolio Studio write endpoints remain closed until authentication lands.",
    availabilityNote: "Live codebase running this application.",
  },
];

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  "All",
  "Web Platforms",
  "AI & Analytics",
  "Systems",
];

export function getAllProjects(): readonly ProjectRecord[] {
  return PORTFOLIO_PROJECTS;
}

export function getFeaturedProjects(): readonly ProjectRecord[] {
  return PORTFOLIO_PROJECTS.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return PORTFOLIO_PROJECTS.find((project) => project.slug === slug);
}

export function getRelatedProjects(slug: string, limit = 2): readonly ProjectRecord[] {
  return PORTFOLIO_PROJECTS.filter((project) => project.slug !== slug).slice(0, limit);
}
