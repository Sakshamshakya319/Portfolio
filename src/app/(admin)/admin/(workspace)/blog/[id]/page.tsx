import { redirect } from "next/navigation";

export default async function BlogEntryRedirectPage({
  params,
}: Readonly<{ params: Promise<{ id: string }> }>) {
  const { id } = await params;
  redirect(`/admin/blog/${id}/edit`);
}
