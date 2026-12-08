import { AlertTriangle, Info, Lightbulb } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import {
  extractPlainTextFromTiptap,
  isSafeArticleImageSrc,
  isSafeArticleLinkHref,
} from "@/lib/cms/document";
import { slugifyCmsText } from "@/lib/cms/slug";
import type { TiptapDoc, TiptapNode } from "@/lib/cms/types";
import { highlightCodeLines } from "@/server/cms/shiki";
import { CodeCopyButton } from "./code-copy-button";

function renderInlineMarks(node: TiptapNode, keyPrefix: string): ReactNode {
  if (node.type === "hardBreak") {
    return <br key={keyPrefix} />;
  }
  if (node.type !== "text" || typeof node.text !== "string") {
    return null;
  }

  let content: ReactNode = node.text;
  const marks = node.marks ?? [];

  for (let i = 0; i < marks.length; i += 1) {
    const mark = marks[i]!;
    switch (mark.type) {
      case "bold":
        content = <strong key={`${keyPrefix}-b-${i}`}>{content}</strong>;
        break;
      case "italic":
        content = <em key={`${keyPrefix}-i-${i}`}>{content}</em>;
        break;
      case "underline":
        content = (
          <u className="underline underline-offset-4" key={`${keyPrefix}-u-${i}`}>
            {content}
          </u>
        );
        break;
      case "strike":
        content = <s key={`${keyPrefix}-s-${i}`}>{content}</s>;
        break;
      case "code":
        content = (
          <code
            className="rounded border border-border-subtle bg-bg-sunken px-1.5 py-0.5 font-mono text-[0.87em] text-text-primary"
            key={`${keyPrefix}-c-${i}`}
          >
            {content}
          </code>
        );
        break;
      case "highlight":
        content = (
          <mark
            className="rounded-xs bg-amber-200/75 px-1 text-[#191917]"
            key={`${keyPrefix}-h-${i}`}
          >
            {content}
          </mark>
        );
        break;
      case "link": {
        const rawHref = typeof mark.attrs?.href === "string" ? mark.attrs.href : "";
        if (!isSafeArticleLinkHref(rawHref)) {
          break;
        }
        const isExternal = rawHref.startsWith("http");
        content = (
          <a
            className="font-medium text-accent-primary underline underline-offset-4 transition-colors hover:text-accent-hover"
            href={rawHref}
            key={`${keyPrefix}-a-${i}`}
            rel={isExternal ? "noopener noreferrer nofollow" : undefined}
            target={isExternal ? "_blank" : undefined}
          >
            {content}
          </a>
        );
        break;
      }
      default:
        break;
    }
  }

  return <Fragment key={keyPrefix}>{content}</Fragment>;
}

function renderInlineContent(nodes: readonly TiptapNode[] | undefined, keyPrefix: string): ReactNode {
  if (!nodes || nodes.length === 0) {
    return null;
  }
  return nodes.map((child, idx) => renderInlineMarks(child, `${keyPrefix}-${idx}`));
}

function getAlignmentClass(attrs?: Readonly<Record<string, unknown>>): string {
  const align = attrs?.textAlign;
  if (align === "center") return "text-center";
  if (align === "right") return "text-right";
  if (align === "justify") return "text-justify";
  return "";
}

/**
 * Renders sanitized Tiptap ProseMirror JSON into accessible React Server Components
 * with Shiki JS syntax highlighting and zero dangerouslySetInnerHTML usage.
 */
export async function ArticleContentRenderer({
  doc,
}: Readonly<{
  doc: TiptapDoc;
}>) {
  const usedHeadingIds = new Map<string, number>();

  const nextHeadingId = (node: TiptapNode): string => {
    const text = extractPlainTextFromTiptap(node).replace(/\s+/g, " ").trim();
    const base = slugifyCmsText(text || "section");
    const count = usedHeadingIds.get(base) ?? 0;
    usedHeadingIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  };

  const renderNodes = async (
    nodes: readonly TiptapNode[],
    prefix: string,
  ): Promise<ReactNode[]> => {
    const rendered: ReactNode[] = [];

    for (let index = 0; index < nodes.length; index += 1) {
      const node = nodes[index]!;
      const key = `${prefix}-${index}`;

      switch (node.type) {
        case "paragraph": {
          const alignClass = getAlignmentClass(node.attrs);
          rendered.push(
            <p
              className={`max-w-[68ch] text-base leading-relaxed text-text-secondary sm:text-[17px] ${alignClass}`}
              key={key}
            >
              {node.content && node.content.length > 0 ? (
                renderInlineContent(node.content, key)
              ) : (
                <br />
              )}
            </p>,
          );
          break;
        }

        case "heading": {
          const level =
            node.attrs?.level === 3 || node.attrs?.level === 4 ? node.attrs.level : 2;
          const id = nextHeadingId(node);
          const alignClass = getAlignmentClass(node.attrs);

          if (level === 2) {
            rendered.push(
              <h2
                className={`scroll-mt-24 pt-4 font-display text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl ${alignClass}`}
                id={id}
                key={key}
              >
                {renderInlineContent(node.content, key)}
              </h2>,
            );
          } else if (level === 3) {
            rendered.push(
              <h3
                className={`scroll-mt-24 pt-3 font-display text-xl font-semibold tracking-tight text-text-primary sm:text-2xl ${alignClass}`}
                id={id}
                key={key}
              >
                {renderInlineContent(node.content, key)}
              </h3>,
            );
          } else {
            rendered.push(
              <h4
                className={`scroll-mt-24 pt-2 font-display text-lg font-semibold text-text-primary ${alignClass}`}
                id={id}
                key={key}
              >
                {renderInlineContent(node.content, key)}
              </h4>,
            );
          }
          break;
        }

        case "bulletList":
          rendered.push(
            <ul
              className="max-w-[68ch] list-disc space-y-2 pl-6 text-base leading-relaxed text-text-secondary marker:text-accent-primary sm:text-[17px]"
              key={key}
            >
              {node.content ? await renderNodes(node.content, key) : null}
            </ul>,
          );
          break;

        case "orderedList":
          rendered.push(
            <ol
              className="max-w-[68ch] list-decimal space-y-2 pl-6 text-base leading-relaxed text-text-secondary marker:font-mono marker:text-sm marker:text-accent-primary sm:text-[17px]"
              key={key}
              start={typeof node.attrs?.start === "number" ? node.attrs.start : 1}
            >
              {node.content ? await renderNodes(node.content, key) : null}
            </ol>,
          );
          break;

        case "listItem":
          rendered.push(
            <li className="space-y-1.5" key={key}>
              {node.content ? await renderNodes(node.content, key) : null}
            </li>,
          );
          break;

        case "taskList":
          rendered.push(
            <ul className="max-w-[68ch] space-y-2 pl-1" key={key}>
              {node.content ? await renderNodes(node.content, key) : null}
            </ul>,
          );
          break;

        case "taskItem": {
          const checked = node.attrs?.checked === true;
          rendered.push(
            <li className="flex items-start gap-2.5 text-base leading-relaxed text-text-secondary" key={key}>
              <span
                aria-checked={checked}
                className={`mt-1.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-xs border text-[10px] font-bold ${
                  checked
                    ? "border-accent-primary bg-accent-primary text-text-on-accent"
                    : "border-border-default bg-bg-surface text-transparent"
                }`}
                role="checkbox"
              >
                ✓
              </span>
              <div className="min-w-0 flex-1 space-y-1">
                {node.content ? await renderNodes(node.content, key) : null}
              </div>
            </li>,
          );
          break;
        }

        case "blockquote":
          rendered.push(
            <blockquote
              className="max-w-[66ch] space-y-2 border-l-2 border-accent-primary bg-bg-surface py-3 pl-5 pr-4 font-serif text-lg italic leading-relaxed text-text-primary"
              key={key}
            >
              {node.content ? await renderNodes(node.content, key) : null}
            </blockquote>,
          );
          break;

        case "callout": {
          const variant =
            node.attrs?.variant === "warning" || node.attrs?.variant === "tip"
              ? node.attrs.variant
              : "info";
          const Icon =
            variant === "warning"
              ? AlertTriangle
              : variant === "tip"
                ? Lightbulb
                : Info;
          const styleMap = {
            info: "border-border-default bg-bg-surface text-text-primary",
            tip: "border-emerald-300 bg-emerald-50/70 text-emerald-950",
            warning: "border-amber-300 bg-amber-50/80 text-amber-950",
          };
          rendered.push(
            <aside
              className={`my-4 max-w-[68ch] rounded-sm border p-4 ${styleMap[variant]}`}
              key={key}
            >
              <div className="flex items-start gap-3">
                <Icon aria-hidden="true" className="mt-1 h-4 w-4 shrink-0" />
                <div className="min-w-0 flex-1 space-y-2">
                  {node.content ? await renderNodes(node.content, key) : null}
                </div>
              </div>
            </aside>,
          );
          break;
        }

        case "codeBlock": {
          const rawCode = extractPlainTextFromTiptap(node);
          const lang =
            typeof node.attrs?.language === "string" ? node.attrs.language : "plaintext";
          const highlighted = await highlightCodeLines(rawCode, lang);
          rendered.push(
            <div
              className="my-5 max-w-[68ch] overflow-hidden rounded-sm border border-[#2a2e2b] bg-[#0d1117] text-[#e6edf3] shadow-sm"
              key={key}
            >
              <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-white/[0.04] px-4 py-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-300">
                  {highlighted.language}
                </span>
                <CodeCopyButton code={rawCode} />
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:text-[13px]">
                <code>
                  {highlighted.lines.map((lineTokens, lineIdx) => (
                    <span className="block min-h-[1.25rem]" key={`${key}-l-${lineIdx}`}>
                      {lineTokens.length === 0
                        ? "\n"
                        : lineTokens.map((tok, tokIdx) => (
                            <span
                              key={`${key}-l-${lineIdx}-t-${tokIdx}`}
                              style={tok.color ? { color: tok.color } : undefined}
                            >
                              {tok.content}
                            </span>
                          ))}
                    </span>
                  ))}
                </code>
              </pre>
            </div>,
          );
          break;
        }

        case "horizontalRule":
          rendered.push(
            <hr className="my-6 max-w-[68ch] border-border-subtle" key={key} />,
          );
          break;

        case "image": {
          const src = typeof node.attrs?.src === "string" ? node.attrs.src : "";
          if (!isSafeArticleImageSrc(src)) {
            break;
          }
          const alt = typeof node.attrs?.alt === "string" ? node.attrs.alt : "";
          const caption = typeof node.attrs?.title === "string" ? node.attrs.title : "";
          rendered.push(
            <figure className="my-6 max-w-[68ch] space-y-2" key={key}>
              <div className="overflow-hidden rounded-sm border border-border-subtle bg-bg-sunken">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt={alt || caption || "Article visual"}
                  className="h-auto w-full object-cover"
                  loading="lazy"
                  src={src}
                />
              </div>
              {caption ? (
                <figcaption className="font-mono text-xs text-text-tertiary">
                  {caption}
                </figcaption>
              ) : null}
            </figure>,
          );
          break;
        }

        case "table":
          rendered.push(
            <div className="my-6 max-w-[68ch] overflow-x-auto rounded-sm border border-border-subtle bg-bg-surface" key={key}>
              <table className="w-full border-collapse text-left text-sm">
                <tbody>
                  {node.content ? await renderNodes(node.content, key) : null}
                </tbody>
              </table>
            </div>,
          );
          break;

        case "tableRow":
          rendered.push(
            <tr className="border-b border-border-subtle last:border-b-0" key={key}>
              {node.content ? await renderNodes(node.content, key) : null}
            </tr>,
          );
          break;

        case "tableHeader":
          rendered.push(
            <th
              className="border-r border-border-subtle bg-bg-sunken px-3.5 py-2.5 font-semibold text-text-primary last:border-r-0"
              colSpan={typeof node.attrs?.colspan === "number" ? node.attrs.colspan : 1}
              key={key}
              rowSpan={typeof node.attrs?.rowspan === "number" ? node.attrs.rowspan : 1}
            >
              {node.content ? await renderNodes(node.content, key) : null}
            </th>,
          );
          break;

        case "tableCell":
          rendered.push(
            <td
              className="border-r border-border-subtle px-3.5 py-2.5 text-text-secondary last:border-r-0"
              colSpan={typeof node.attrs?.colspan === "number" ? node.attrs.colspan : 1}
              key={key}
              rowSpan={typeof node.attrs?.rowspan === "number" ? node.attrs.rowspan : 1}
            >
              {node.content ? await renderNodes(node.content, key) : null}
            </td>,
          );
          break;

        default:
          break;
      }
    }

    return rendered;
  };

  return <div className="space-y-4">{await renderNodes(doc.content, "doc")}</div>;
}
