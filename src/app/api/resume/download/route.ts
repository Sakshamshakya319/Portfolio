import { HeadObjectCommand } from "@aws-sdk/client-s3";
import { getPublishedResume } from "@/server/cms/resume";
import { createNeonSqlClient } from "@/server/db/neon";
import { apiErrorFromUnknown } from "@/server/http/api-response";
import { createPresignedDownloadUrl } from "@/server/storage/presign";
import { createStorageS3Client, readStorageConfigFromEnv } from "@/server/storage/s3-client";

export const dynamic = "force-dynamic";

export async function getResumeResponse(disposition: "attachment" | "inline"): Promise<Response> {
  const resume = await getPublishedResume(createNeonSqlClient());
  if (!resume) {
    return new Response("No résumé is currently available.", {
      status: 404,
      headers: { "Cache-Control": "no-store", "Content-Type": "text/plain; charset=utf-8" },
    });
  }
  const config = readStorageConfigFromEnv();
  const client = createStorageS3Client(config);
  const head = await client.send(new HeadObjectCommand({ Bucket: config.bucket, Key: resume.mediaKey })).catch(() => null);
  if (!head || head.ContentType !== "application/pdf" || Number(head.ContentLength ?? 0) !== resume.sizeBytes) {
    return new Response("The published résumé file is temporarily unavailable.", {
      status: 404,
      headers: { "Cache-Control": "no-store", "Content-Type": "text/plain; charset=utf-8" },
    });
  }
  const signed = await createPresignedDownloadUrl(client, {
    bucket: config.bucket,
    key: resume.mediaKey,
    expiresInSeconds: 120,
    disposition,
    filename: "Saksham-Shakya-Resume.pdf",
  });
  return new Response(null, {
    status: 302,
    headers: {
      Location: signed.url,
      "Cache-Control": "private, no-store, max-age=0",
      Pragma: "no-cache",
      Vary: "Cookie",
    },
  });
}

export async function GET(): Promise<Response> {
  try {
    return await getResumeResponse("attachment");
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "resume.download.failed" });
  }
}
