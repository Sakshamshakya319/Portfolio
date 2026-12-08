import type { ArticleStatus, ProjectStatus } from "@/lib/cms/types";

export function ContentStatusBadge({
  status,
}: Readonly<{
  status: ArticleStatus | ProjectStatus;
}>) {
  if (status === "published") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BBF7D0] bg-[#ECFDF3] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#166534]">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
        <span>Published</span>
      </span>
    );
  }

  if (status === "archived") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E5E0] bg-[#F3F5F2] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#545954]">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#838882]" />
        <span>Archived</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE68A] bg-[#FEF3C7] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#92400E]">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
      <span>Draft</span>
    </span>
  );
}
