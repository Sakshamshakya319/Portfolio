export type JournalSection = Readonly<{
  id: string;
  heading: string;
  paragraphs: readonly string[];
  codeSnippet?: Readonly<{
    label: string;
    code: string;
  }>;
}>;

export type JournalArticle = Readonly<{
  slug: string;
  title: string;
  subtitle: string;
  topic: string;
  publishedLabel: string;
  summary: string;
  sections: readonly JournalSection[];
}>;

export const JOURNAL_ARTICLES: readonly JournalArticle[] = [
  {
    slug: "edge-first-nextjs-boundaries",
    title: "Enforcing Client–Server Boundaries for Next.js on Cloudflare Workers",
    subtitle: "Why runtime discipline and `server-only` guards matter long before your first CMS table ships.",
    topic: "Architecture",
    publishedLabel: "Engineering Essay",
    summary:
      "Practical patterns for structuring an App Router application so Server Components remain the default, sensitive server modules stay unreachable from browser bundles, and local Wrangler verification catches runtime surprises early.",
    sections: [
      {
        id: "why-boundaries-drift",
        heading: "Why App Router Boundaries Drift Over Time",
        paragraphs: [
          "In a rapidly evolving codebase, the easiest mistake to make is importing a convenience helper into a file marked with `'use client'` without noticing that it transitively pulls in database configuration, server environment parsing, or Node-only assumptions.",
          "When targeting Cloudflare Workers through OpenNext, those accidental imports carry an extra penalty: bundle bloat or runtime incompatibility across edge isolates. Establishing strict boundaries from day one turns runtime safety into a compile-time and test-time guarantee.",
        ],
      },
      {
        id: "isolating-leaf-islands",
        heading: "Keep Client Components Strictly at Leaf Boundaries",
        paragraphs: [
          "Layouts, metadata resolution, and editorial prose belong cleanly on the server. Only genuinely stateful UI — active route highlighting, an accessible mobile navigation drawer, filter tabs, or interactive geometric canvases — needs browser JavaScript.",
          "Passing typed serializable props down from Server Components to thin `'use client'` leaves keeps hydration minimal and eliminates loading waterfall surprises.",
        ],
        codeSnippet: {
          label: "Typed boundary contract",
          code: `import "server-only";\n\n// Server-only environment and query modules stay physically unimportable\n// from interactive client leaves, enforced by build + Vitest checks.`,
        },
      },
      {
        id: "verifying-the-actual-worker",
        heading: "Never Confuse `next build` With Worker Compatibility",
        paragraphs: [
          "A green local Node dev server is helpful for iteration, but only building the actual OpenNext bundle and probing a running Worker verifies real request handling, asset resolution, and D1 bindings.",
        ],
      },
    ],
  },
  {
    slug: "deterministic-intro-choreography",
    title: "Choreographing a Deterministic SVG Welcome Sequence Without Flicker",
    subtitle: "Designing an Apple-Hello-inspired greeting that plays cleanly on document load without re-triggering on route navigation.",
    topic: "Interaction",
    publishedLabel: "Motion Essay",
    summary:
      "How a tiny pre-paint guard, SVG stroke dash geometry, and document-level lifecycle flags deliver an uninterrupted welcome moment on initial loads while keeping internal navigation instantaneous.",
    sections: [
      {
        id: "preventing-initial-flash",
        heading: "Solving the Pre-Hydration Content Flash",
        paragraphs: [
          "Any introductory overlay controlled purely inside React state faces a brief window before hydration where underlying page text could flash into view.",
          "Pairing a minimal inline pre-paint guard scoped strictly to `/` with a clean handoff inside the mounted controller keeps the first paint composed from frame zero, and cleanly steps aside the moment React takes ownership.",
        ],
      },
      {
        id: "respecting-navigation-intent",
        heading: "Document Load vs. In-App Link Navigation",
        paragraphs: [
          "Visitors expect a signature welcome when landing on or refreshing the homepage, not every time they click Home from a project case study. Tracking a module-scoped document settlement flag allows fresh loads to replay naturally while client-side `<Link href='/'>` transitions land straight into the hero.",
        ],
        codeSnippet: {
          label: "Deterministic route eligibility",
          code: "// Intro runs only on fresh '/' document loads, honoring reduced-motion\n// preferences and bypassing non-root routes like /work, /about, and /blog cleanly.",
        },
      },
    ],
  },
  {
    slug: "obsidian-design-tokens-oklch",
    title: "Designing High-Contrast Obsidian Surfaces with Semantic OKLCH Tokens",
    subtitle: "Using perceptually uniform color steps to give dark editorial interfaces warmth, depth, and legible contrast.",
    topic: "Design Systems",
    publishedLabel: "Craft Essay",
    summary:
      "Why perceptual lightness and subtle cool chroma in OKLCH outperform muddy grays for long-form developer reading, code presentation, and sculptural SVG geometry.",
    sections: [
      {
        id: "perceptual-steps",
        heading: "Building Layered Depth Without Blur Clutter",
        paragraphs: [
          "Heavy glassmorphism hides structure behind expensive backdrop blurs that hurt legibility and frame pacing. Defining four deliberate surface steps — sunken, base, surface, and elevated — in OKLCH creates clear hierarchy purely through tonal separation.",
        ],
      },
      {
        id: "typography-and-restraint",
        heading: "Letting Display, Editorial Prose, and Monospace Stay in Their Lanes",
        paragraphs: [
          "Monospace type shines in small index markers, code excerpts, and metadata timestamps. When promoted to long sentences or entire navigation bars, it fatigues the eye. Reserving clean sans for navigation/body copy, crisp display sans for headings, and serif accents for reflective statements keeps the page calm and human.",
        ],
      },
    ],
  },
];

export function estimateReadingMinutes(article: JournalArticle): number {
  const words = [
    article.title,
    article.subtitle,
    article.summary,
    ...article.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      section.codeSnippet?.code ?? "",
    ]),
  ]
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.ceil(words / 185));
}

export function getAllArticles(): readonly JournalArticle[] {
  return JOURNAL_ARTICLES;
}

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((article) => article.slug === slug);
}
