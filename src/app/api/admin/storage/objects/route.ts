import { ListObjectsV2Command } from "@aws-sdk/client-s3";
import { requireAdminSession } from "@/server/auth/session";
import { apiErrorFromUnknown, apiSuccess } from "@/server/http/api-response";
import {
  createStorageS3Client,
  readStorageConfigFromEnv,
} from "@/server/storage/s3-client";

export type StoredMediaObject = Readonly<{
  key: string;
  size: number;
  lastModified: string | null;
}>;

export async function GET(): Promise<Response> {
  try {
    await requireAdminSession();

    const config = readStorageConfigFromEnv();
    const client = createStorageS3Client(config);

    const listed = await client.send(
      new ListObjectsV2Command({
        Bucket: config.bucket,
        MaxKeys: 100,
      }),
    );

    const objects: StoredMediaObject[] = (listed.Contents ?? [])
      .filter((entry): entry is { Key: string; Size?: number; LastModified?: Date } =>
        typeof entry.Key === "string",
      )
      .map((entry) => ({
        key: entry.Key,
        size: entry.Size ?? 0,
        lastModified: entry.LastModified ? entry.LastModified.toISOString() : null,
      }));

    return apiSuccess(
      {
        bucket: config.bucket,
        region: config.region,
        objects,
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "admin.storage.list.failed" });
  }
}
