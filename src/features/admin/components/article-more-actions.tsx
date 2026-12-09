"use client";

import {
  Archive,
  CopyPlus,
  Ellipsis,
  Eye,
  Globe,
  RotateCcw,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { createPortal } from "react-dom";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import type { ArticleStatus, CmsArticleSummary } from "@/lib/cms/types";
import {
  getArticleMenuActions,
  type ArticleMenuAction,
} from "./article-menu-actions";

type ArticleMoreActionsProps = Readonly<{
  article: CmsArticleSummary;
  busy: boolean;
  onStatusChange: (status: ArticleStatus) => void;
  onDuplicate: () => void;
  onDelete: () => void;
}>;

type MenuPosition = Readonly<{ top: number; left: number; maxHeight: number }>;

const MENU_WIDTH = 216;
const MENU_ROW_HEIGHT = 38;

const ACTION_LABELS: Readonly<Record<ArticleMenuAction, string>> = {
  preview: "Preview article",
  view: "View published article",
  publish: "Publish",
  unpublish: "Unpublish",
  duplicate: "Duplicate",
  archive: "Archive",
  restore: "Restore to drafts",
  delete: "Delete",
};

function ActionIcon({ action }: Readonly<{ action: ArticleMenuAction }>) {
  const className = "h-4 w-4 shrink-0";
  switch (action) {
    case "preview":
    case "view":
      return <Eye aria-hidden="true" className={className} />;
    case "publish":
      return <Globe aria-hidden="true" className={className} />;
    case "unpublish":
    case "restore":
      return <RotateCcw aria-hidden="true" className={className} />;
    case "duplicate":
      return <CopyPlus aria-hidden="true" className={className} />;
    case "archive":
      return <Archive aria-hidden="true" className={className} />;
    case "delete":
      return <Trash2 aria-hidden="true" className={className} />;
  }
}

export function ArticleMoreActions({
  article,
  busy,
  onStatusChange,
  onDuplicate,
  onDelete,
}: ArticleMoreActionsProps) {
  const actions = getArticleMenuActions(article.status);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuPosition, setMenuPosition] = useState<MenuPosition | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = `article-actions-${article.id}`;

  useEffect(() => {
    if (!menuOpen) return;

    menuRef.current?.querySelector<HTMLElement>("[role='menuitem']")?.focus();

    const closeFromOutside = (event: PointerEvent) => {
      const target = event.target;
      if (
        target instanceof Node &&
        !menuRef.current?.contains(target) &&
        !triggerRef.current?.contains(target)
      ) {
        setMenuOpen(false);
      }
    };
    const closeForViewportChange = () => setMenuOpen(false);

    document.addEventListener("pointerdown", closeFromOutside);
    window.addEventListener("resize", closeForViewportChange);
    window.addEventListener("scroll", closeForViewportChange, true);
    return () => {
      document.removeEventListener("pointerdown", closeFromOutside);
      window.removeEventListener("resize", closeForViewportChange);
      window.removeEventListener("scroll", closeForViewportChange, true);
    };
  }, [menuOpen]);

  const openMenu = () => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const width = Math.min(MENU_WIDTH, window.innerWidth - 16);
    const maxHeight = Math.max(120, window.innerHeight - 16);
    const estimatedHeight = Math.min(
      actions.length * MENU_ROW_HEIGHT + 12,
      maxHeight,
    );
    const belowSpace = window.innerHeight - rect.bottom;
    const top =
      belowSpace >= estimatedHeight + 8
        ? rect.bottom + 6
        : Math.max(8, rect.top - estimatedHeight - 6);
    const left = Math.max(
      8,
      Math.min(rect.right - width, window.innerWidth - width - 8),
    );

    setMenuPosition({ top, left, maxHeight });
    setMenuOpen(true);
  };

  const closeMenu = (restoreFocus = false) => {
    setMenuOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => triggerRef.current?.focus());
    }
  };

  const runAction = (action: ArticleMenuAction) => {
    closeMenu();
    switch (action) {
      case "publish":
        onStatusChange("published");
        break;
      case "unpublish":
      case "restore":
        onStatusChange("draft");
        break;
      case "archive":
        onStatusChange("archived");
        break;
      case "duplicate":
        onDuplicate();
        break;
      case "delete":
        onDelete();
        break;
      case "preview":
      case "view":
        break;
    }
  };

  const handleMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>("[role='menuitem']") ?? [],
    );
    const currentIndex = items.indexOf(document.activeElement as HTMLElement);
    let targetIndex: number | null = null;

    switch (event.key) {
      case "ArrowDown":
        targetIndex = (currentIndex + 1 + items.length) % items.length;
        break;
      case "ArrowUp":
        targetIndex = (currentIndex - 1 + items.length) % items.length;
        break;
      case "Home":
        targetIndex = 0;
        break;
      case "End":
        targetIndex = items.length - 1;
        break;
      case "Escape":
        event.preventDefault();
        closeMenu(true);
        return;
      case "Tab":
        closeMenu();
        return;
      default:
        return;
    }

    event.preventDefault();
    if (targetIndex !== null && items.length > 0) {
      items[targetIndex]?.focus();
    }
  };

  return (
    <>
      <button
        aria-controls={menuId}
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        aria-label={`More actions for ${article.title}`}
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[#E2E5E0] bg-white text-[#434943] hover:bg-[#F3F5F2] hover:text-[#171A17] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#25372D] disabled:cursor-wait disabled:opacity-50"
        disabled={busy}
        onClick={() => (menuOpen ? closeMenu() : openMenu())}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" && !menuOpen) {
            event.preventDefault();
            openMenu();
          }
        }}
        ref={triggerRef}
        type="button"
      >
        <Ellipsis aria-hidden="true" className="h-4 w-4" />
      </button>

      {menuOpen && menuPosition
        ? createPortal(
            <div
              aria-label={`Actions for ${article.title}`}
              className="fixed z-[110] w-[13.5rem] max-w-[calc(100vw-1rem)] overflow-y-auto rounded-md border border-[#D8DDD7] bg-white p-1.5 shadow-[0_12px_30px_rgba(23,26,23,0.16)]"
              id={menuId}
              onKeyDown={handleMenuKeyDown}
              ref={menuRef}
              role="menu"
              style={{
                left: menuPosition.left,
                maxHeight: menuPosition.maxHeight,
                top: menuPosition.top,
              }}
            >
              {actions.map((action) => {
                const className =
                  "flex min-h-[2.375rem] w-full items-center gap-2.5 rounded px-2.5 text-left text-xs font-medium text-[#303630] outline-none hover:bg-[#F3F5F2] focus-visible:bg-[#F3F5F2] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#25372D]";
                if (action === "preview" || action === "view") {
                  const href =
                    action === "preview"
                      ? `/admin/blog/${article.id}/preview`
                      : `/blog/${article.slug}`;
                  return (
                    <Link
                      className={className}
                      href={href}
                      key={action}
                      onClick={() => closeMenu()}
                      role="menuitem"
                      tabIndex={-1}
                    >
                      <ActionIcon action={action} />
                      <span>{ACTION_LABELS[action]}</span>
                    </Link>
                  );
                }

                const destructive = action === "delete";
                return (
                  <button
                    className={`${className} ${destructive ? "text-red-700 hover:bg-red-50 focus-visible:bg-red-50" : ""}`}
                    disabled={busy}
                    key={action}
                    onClick={() => runAction(action)}
                    role="menuitem"
                    tabIndex={-1}
                    type="button"
                  >
                    <ActionIcon action={action} />
                    <span>{ACTION_LABELS[action]}</span>
                  </button>
                );
              })}
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
