import type { ArticleStatus } from "@/lib/cms/types";

export type ArticleMenuAction =
  | "preview"
  | "view"
  | "publish"
  | "unpublish"
  | "duplicate"
  | "archive"
  | "restore"
  | "delete";

const ACTIONS_BY_STATUS: Readonly<Record<ArticleStatus, readonly ArticleMenuAction[]>> = {
  draft: ["preview", "publish", "duplicate", "archive", "delete"],
  published: [
    "preview",
    "view",
    "unpublish",
    "duplicate",
    "archive",
    "delete",
  ],
  archived: ["preview", "restore", "duplicate", "delete"],
};

export function getArticleMenuActions(
  status: ArticleStatus,
): readonly ArticleMenuAction[] {
  return ACTIONS_BY_STATUS[status];
}
