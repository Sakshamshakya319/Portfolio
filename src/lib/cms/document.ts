import type { JournalSection } from "@/features/journal/data/articles";
import type {
  ArticleHeadingItem,
  TiptapDoc,
  TiptapMark,
  TiptapNode,
} from "./types";
import { slugifyCmsText } from "./slug";

const MAX_DOCUMENT_DEPTH = 24;
const MAX_TOTAL_NODES = 6000;
const CONTROL_CHAR_PATTERN = /[\u0000-\u001f\u007f]/;

const ALLOWED_NODE_TYPES = new Set<string>([
  "doc",
  "paragraph",
  "heading",
  "bulletList",
  "orderedList",
  "listItem",
  "taskList",
  "taskItem",
  "blockquote",
  "codeBlock",
  "horizontalRule",
  "hardBreak",
  "text",
  "image",
  "table",
  "tableRow",
  "tableHeader",
  "tableCell",
  "callout",
]);

const ALLOWED_MARK_TYPES = new Set<string>([
  "bold",
  "italic",
  "underline",
  "strike",
  "code",
  "highlight",
  "link",
]);

const ALLOWED_TEXT_ALIGN = new Set<string>(["left", "center", "right", "justify"]);
const ALLOWED_CALLOUT_VARIANTS = new Set<string>(["info", "tip", "warning"]);

export const EMPTY_TIPTAP_DOC: TiptapDoc = Object.freeze({
  type: "doc",
  content: [{ type: "paragraph", content: [] }],
});

/**
 * Validates href destinations so XSS schemes (`javascript:`, `data:`, `vbscript:`) are rejected.
 */
export function isSafeArticleLinkHref(rawHref: string): boolean {
  const href = rawHref.trim();
  if (!href || CONTROL_CHAR_PATTERN.test(href)) {
    return false;
  }
  if (href.startsWith("/") && !href.startsWith("//")) {
    return true;
  }
  if (href.startsWith("#")) {
    return href.length > 1;
  }
  try {
    const parsed = new URL(href);
    return (
      parsed.protocol === "https:" ||
      parsed.protocol === "http:" ||
      parsed.protocol === "mailto:"
    );
  } catch {
    return false;
  }
}

/**
 * Validates image src paths cleanly, blocking `javascript:`, SVG data URLs, and short-lived S3 signatures.
 */
export function isSafeArticleImageSrc(rawSrc: string): boolean {
  const src = rawSrc.trim();
  if (!src || CONTROL_CHAR_PATTERN.test(src)) {
    return false;
  }
  if (src.startsWith("/api/media/") || src.startsWith("/images/")) {
    return !src.includes("..") && !src.includes("\\");
  }
  try {
    const parsed = new URL(src);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return false;
    }
    const lowerSearch = parsed.search.toLowerCase();
    // Reject ephemeral AWS S3 presigned URLs so short-lived tokens never get baked into articles.
    if (lowerSearch.includes("x-amz-signature=") || lowerSearch.includes("x-amz-credential=")) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function sanitizeMarks(rawMarks: unknown): TiptapMark[] | undefined {
  if (!Array.isArray(rawMarks) || rawMarks.length === 0) {
    return undefined;
  }

  const sanitized: TiptapMark[] = [];
  for (const item of rawMarks) {
    if (!item || typeof item !== "object") {
      continue;
    }
    const mark = item as { type?: unknown; attrs?: unknown };
    if (typeof mark.type !== "string" || !ALLOWED_MARK_TYPES.has(mark.type)) {
      continue;
    }

    if (mark.type === "link") {
      const attrs = (mark.attrs && typeof mark.attrs === "object" ? mark.attrs : {}) as Record<
        string,
        unknown
      >;
      const href = typeof attrs.href === "string" ? attrs.href.trim() : "";
      if (!isSafeArticleLinkHref(href)) {
        continue;
      }
      sanitized.push({
        type: "link",
        attrs: {
          href,
          target: href.startsWith("http") ? "_blank" : null,
          rel: href.startsWith("http") ? "noopener noreferrer nofollow" : null,
        },
      });
      continue;
    }

    if (mark.type === "highlight") {
      const attrs = (mark.attrs && typeof mark.attrs === "object" ? mark.attrs : {}) as Record<
        string,
        unknown
      >;
      const color = typeof attrs.color === "string" ? attrs.color.trim() : undefined;
      sanitized.push(
        color && /^#[0-9a-f]{3,8}$/i.test(color)
          ? { type: "highlight", attrs: { color } }
          : { type: "highlight" },
      );
      continue;
    }

    sanitized.push({ type: mark.type });
  }

  return sanitized.length > 0 ? sanitized : undefined;
}

function sanitizeAttrs(
  nodeType: string,
  rawAttrs: unknown,
): Record<string, unknown> | undefined {
  const attrs = (rawAttrs && typeof rawAttrs === "object" ? rawAttrs : {}) as Record<
    string,
    unknown
  >;

  switch (nodeType) {
    case "heading": {
      const rawLevel = typeof attrs.level === "number" ? attrs.level : 2;
      const level = rawLevel === 2 || rawLevel === 3 || rawLevel === 4 ? rawLevel : 2;
      const textAlign =
        typeof attrs.textAlign === "string" && ALLOWED_TEXT_ALIGN.has(attrs.textAlign)
          ? attrs.textAlign
          : undefined;
      return textAlign ? { level, textAlign } : { level };
    }
    case "paragraph": {
      const textAlign =
        typeof attrs.textAlign === "string" && ALLOWED_TEXT_ALIGN.has(attrs.textAlign)
          ? attrs.textAlign
          : undefined;
      return textAlign ? { textAlign } : undefined;
    }
    case "taskItem":
      return { checked: attrs.checked === true };
    case "orderedList":
      return {
        start:
          typeof attrs.start === "number" && Number.isInteger(attrs.start) && attrs.start > 0
            ? attrs.start
            : 1,
      };
    case "codeBlock": {
      const language =
        typeof attrs.language === "string"
          ? attrs.language.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 32)
          : "plaintext";
      return { language: language || "plaintext" };
    }
    case "image": {
      const src = typeof attrs.src === "string" ? attrs.src.trim() : "";
      if (!isSafeArticleImageSrc(src)) {
        return undefined;
      }
      const alt = typeof attrs.alt === "string" ? attrs.alt.trim().slice(0, 300) : "";
      const title = typeof attrs.title === "string" ? attrs.title.trim().slice(0, 400) : "";
      return {
        src,
        alt,
        ...(title ? { title } : {}),
      };
    }
    case "callout": {
      const variant =
        typeof attrs.variant === "string" && ALLOWED_CALLOUT_VARIANTS.has(attrs.variant)
          ? attrs.variant
          : "info";
      return { variant };
    }
    case "tableCell":
    case "tableHeader": {
      const colspan =
        typeof attrs.colspan === "number" && attrs.colspan > 1 && attrs.colspan <= 12
          ? Math.round(attrs.colspan)
          : 1;
      const rowspan =
        typeof attrs.rowspan === "number" && attrs.rowspan > 1 && attrs.rowspan <= 12
          ? Math.round(attrs.rowspan)
          : 1;
      return { colspan, rowspan };
    }
    default:
      return undefined;
  }
}

/**
 * Validates and deeply sanitizes untrusted Tiptap/ProseMirror JSON input before DB storage or rendering.
 */
export function sanitizeTiptapDocument(rawDoc: unknown): TiptapDoc {
  if (!rawDoc || typeof rawDoc !== "object") {
    throw new Error("Invalid document payload: expected an object.");
  }

  const candidate = rawDoc as { type?: unknown; content?: unknown };
  if (candidate.type !== "doc") {
    throw new Error("Invalid document root type: expected 'doc'.");
  }

  let nodeCount = 0;

  const sanitizeNode = (nodeInput: unknown, depth: number): TiptapNode | null => {
    if (depth > MAX_DOCUMENT_DEPTH) {
      throw new Error("Article structure exceeds maximum supported nesting depth.");
    }
    nodeCount += 1;
    if (nodeCount > MAX_TOTAL_NODES) {
      throw new Error("Article exceeds maximum supported block count.");
    }

    if (!nodeInput || typeof nodeInput !== "object") {
      return null;
    }

    const raw = nodeInput as {
      type?: unknown;
      attrs?: unknown;
      content?: unknown;
      marks?: unknown;
      text?: unknown;
    };
    if (typeof raw.type !== "string" || !ALLOWED_NODE_TYPES.has(raw.type) || raw.type === "doc") {
      return null;
    }

    if (raw.type === "text") {
      if (typeof raw.text !== "string") {
        return null;
      }
      const marks = sanitizeMarks(raw.marks);
      return marks ? { type: "text", text: raw.text, marks } : { type: "text", text: raw.text };
    }

    const attrs = sanitizeAttrs(raw.type, raw.attrs);
    if (raw.type === "image" && !attrs) {
      // Drop unsafe image URLs cleanly rather than trusting malformed/presigned sources
      return null;
    }

    const children: TiptapNode[] = [];
    if (Array.isArray(raw.content)) {
      for (const child of raw.content) {
        const cleanChild = sanitizeNode(child, depth + 1);
        if (cleanChild) {
          children.push(cleanChild);
        }
      }
    }

    return {
      type: raw.type,
      ...(attrs ? { attrs } : {}),
      ...(children.length > 0 ? { content: children } : {}),
    };
  };

  const sanitizedContent: TiptapNode[] = [];
  if (Array.isArray(candidate.content)) {
    for (const child of candidate.content) {
      const cleanChild = sanitizeNode(child, 1);
      if (cleanChild) {
        sanitizedContent.push(cleanChild);
      }
    }
  }

  return {
    type: "doc",
    content: sanitizedContent.length > 0 ? sanitizedContent : [{ type: "paragraph" }],
  };
}

/**
 * Extracts plain text recursively from a sanitized Tiptap document or node.
 */
export function extractPlainTextFromTiptap(node: TiptapNode | TiptapDoc): string {
  if (typeof (node as TiptapNode).text === "string") {
    return (node as TiptapNode).text ?? "";
  }
  const children = node.content ?? [];
  if (children.length === 0) {
    return "";
  }
  return children.map((child) => extractPlainTextFromTiptap(child)).join(" ");
}

/**
 * Computes word count and reading time in minutes (210 WPM baseline).
 */
export function computeArticleMetrics(doc: TiptapDoc, title = "", excerpt = ""): {
  wordCount: number;
  readingMinutes: number;
  plainText: string;
} {
  const docText = extractPlainTextFromTiptap(doc);
  const combined = `${title} ${excerpt} ${docText}`
    .replace(/\s+/g, " ")
    .trim();
  const wordCount = combined ? combined.split(" ").length : 0;
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 210));
  return { wordCount, readingMinutes, plainText: docText.replace(/\s+/g, " ").trim() };
}

/**
 * Builds deterministic table-of-contents entries for headings cleanly matching renderer anchor IDs.
 */
export function extractArticleHeadings(doc: TiptapDoc): ArticleHeadingItem[] {
  const headings: ArticleHeadingItem[] = [];
  const usedIds = new Map<string, number>();

  const walk = (nodes: readonly TiptapNode[]) => {
    for (const node of nodes) {
      if (node.type === "heading") {
        const rawLevel = node.attrs?.level;
        const level: 2 | 3 | 4 = rawLevel === 3 || rawLevel === 4 ? rawLevel : 2;
        const text = extractPlainTextFromTiptap(node).replace(/\s+/g, " ").trim();
        if (text) {
          const baseId = slugifyCmsText(text);
          const count = usedIds.get(baseId) ?? 0;
          usedIds.set(baseId, count + 1);
          const id = count === 0 ? baseId : `${baseId}-${count + 1}`;
          headings.push({ id, text, level });
        }
      }
      if (node.content) {
        walk(node.content);
      }
    }
  };

  walk(doc.content);
  return headings;
}

/**
 * Converts existing structured static Digital Journal sections into Tiptap ProseMirror JSON.
 */
export function legacySectionsToTiptapDoc(
  sections: readonly JournalSection[],
): TiptapDoc {
  const nodes: TiptapNode[] = [];

  for (const section of sections) {
    nodes.push({
      type: "heading",
      attrs: { level: 2 },
      content: [{ type: "text", text: section.heading }],
    });

    for (const paragraph of section.paragraphs) {
      nodes.push({
        type: "paragraph",
        content: [{ type: "text", text: paragraph }],
      });
    }

    if (section.codeSnippet) {
      nodes.push({
        type: "codeBlock",
        attrs: { language: "typescript" },
        content: [{ type: "text", text: section.codeSnippet.code }],
      });
    }
  }

  return sanitizeTiptapDocument({
    type: "doc",
    content: nodes,
  });
}
