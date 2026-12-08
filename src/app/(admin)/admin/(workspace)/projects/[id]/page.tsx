import { redirect } from "next/navigation";

export default async function ProjectEntryRedirectPage({
  params,
}: Readonly<{ params: Promise<{ id: string }> }>) {
  const { id } = await params;
  redirect(`/admin/projects/${id}/edit`);
}
