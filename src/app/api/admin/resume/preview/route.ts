import { requireAdminSession } from "@/server/auth/session";
import { getResumeVersionById } from "@/server/cms/resume";
import { createNeonSqlClient } from "@/server/db/neon";
import { apiErrorFromUnknown } from "@/server/http/api-response";
import { createPresignedDownloadUrl } from "@/server/storage/presign";
import { createStorageS3Client, readStorageConfigFromEnv } from "@/server/storage/s3-client";

export const dynamic = "force-dynamic";

export async function GET(request: Request): Promise<Response> {
  try {
    await requireAdminSession();
    const id = new URL(request.url).searchParams.get("id") ?? "";
    if (!/^[0-9a-f-]{36}$/i.test(id)) return new Response("Not found", { status: 404 });
    const version = await getResumeVersionById(createNeonSqlClient(), id);
    if (!version) return new Response("Not found", { status: 404 });
    const config = readStorageConfigFromEnv();
    const signed = await createPresignedDownloadUrl(createStorageS3Client(config), {
      bucket: config.bucket,
      key: version.mediaKey,
      expiresInSeconds: 180,
      disposition: new URL(request.url).searchParams.get("download") === "1" ? "attachment" : "inline",
      filename: "Saksham-Shakya-Resume.pdf",
    });
    return new Response(null, {
      status: 302,
      headers: { Location: signed.url, "Cache-Control": "private, no-store, max-age=0" },
    });
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.resume.preview.failed" });
  }
}
