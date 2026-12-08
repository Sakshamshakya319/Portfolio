export type ArticleStatus = "draft" | "published" | "archived";
export type ProjectStatus = "draft" | "published" | "archived";
export type MediaKind = "image" | "document";

export type TiptapMark = {
  type: string;
  attrs?: Record<string, unknown>;
};

export type TiptapNode = {
  type: string;
  attrs?: Record<string, unknown>;
  content?: TiptapNode[];
  marks?: TiptapMark[];
  text?: string;
};

export type TiptapDoc = {
  type: "doc";
  content: TiptapNode[];
};

export type ArticleHeadingItem = Readonly<{
  id: string;
  text: string;
  level: 2 | 3 | 4;
}>;

export type CmsArticleRecord = Readonly<{
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: string;
  tags: readonly string[];
  status: ArticleStatus;
  contentJson: TiptapDoc;
  contentSchemaVersion: number;
  revision: number;
  coverMediaKey: string | null;
  coverMediaAlt: string;
  seoTitle: string;
  seoDescription: string;
  ogImageKey: string | null;
  canonicalUrl: string;
  authorId: string;
  authorName: string;
  wordCount: number;
  readingMinutes: number;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}>;

export type CmsArticleSummary = Readonly<{
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: string;
  tags: readonly string[];
  status: ArticleStatus;
  revision: number;
  coverMediaKey: string | null;
  coverMediaAlt: string;
  authorName: string;
  wordCount: number;
  readingMinutes: number;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}>;

export type CmsProjectRecord = Readonly<{
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: string;
  featured: boolean;
  status: ProjectStatus;
  statusLabel: string;
  role: string;
  timeframe: string;
  previewImage: string;
  previewAlt: string;
  previewCaption: string;
  summary: string;
  problemStatement: string;
  approach: string;
  highlights: readonly string[];
  architectureNotes: readonly string[];
  stack: readonly string[];
  outcomeNote: string;
  availabilityNote: string;
  revision: number;
  createdAt: string;
  updatedAt: string;
}>;

export type CmsMediaRecord = Readonly<{
  key: string;
  filename: string;
  contentType: string;
  kind: MediaKind;
  sizeBytes: number;
  altText: string;
  caption: string;
  createdAt: string;
  updatedAt: string;
}>;

export type CmsActivityRecord = Readonly<{
  id: string;
  actorName: string;
  action: string;
  entityType: "article" | "project" | "media" | "profile" | "system";
  entityId: string;
  entityTitle: string;
  createdAt: string;
}>;

export type CmsSiteProfile = Readonly<{
  fullName: string;
  brandName: string;
  studioName: string;
  roleTitle: string;
  tagline: string;
  bio: string;
  nowSummary: string;
  contactEmail: string;
  locationLabel: string;
  availabilityLabel: string;
  defaultSeoTitle: string;
  defaultSeoDescription: string;
  defaultOgImageKey: string | null;
  editorCompactSidebar: boolean;
  updatedAt: string;
}>;

export type WorkspaceOverviewStats = Readonly<{
  totalArticles: number;
  publishedArticles: number;
  draftArticles: number;
  archivedArticles: number;
  totalProjects: number;
  publishedProjects: number;
  totalExperiments: number;
  mediaAssetsCount: number;
}>;

export const ARTICLE_CATEGORIES = [
  "Architecture",
  "Engineering",
  "Interaction",
  "Design Systems",
  "Security",
  "Notes",
] as const;

export const CODE_BLOCK_LANGUAGES = [
  { value: "typescript", label: "TypeScript" },
  { value: "tsx", label: "TSX / React" },
  { value: "javascript", label: "JavaScript" },
  { value: "sql", label: "SQL" },
  { value: "bash", label: "Bash / Shell" },
  { value: "json", label: "JSON" },
  { value: "css", label: "CSS" },
  { value: "html", label: "HTML" },
  { value: "python", label: "Python" },
  { value: "yaml", label: "YAML" },
  { value: "markdown", label: "Markdown" },
  { value: "plaintext", label: "Plain text" },
] as const;
