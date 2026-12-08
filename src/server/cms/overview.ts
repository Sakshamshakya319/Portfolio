import "server-only";
import type { NeonQueryFunction } from "@neondatabase/serverless";
import { ListObjectsV2Command } from "@aws-sdk/client-s3";
import { getAllExperiments } from "@/features/lab/data/experiments";
import type {
  CmsActivityRecord,
  CmsArticleSummary,
  CmsProjectRecord,
  WorkspaceOverviewStats,
} from "@/lib/cms/types";
import {
  createStorageS3Client,
  readStorageConfigFromEnv,
} from "@/server/storage/s3-client";
import { listCmsActivity } from "./activity";
import { listAdminArticles } from "./articles";
import { listAdminProjects } from "./projects";
import { ensureCmsSchema } from "./schema";

export type WorkspaceOverviewData = Readonly<{
  stats: WorkspaceOverviewStats;
  recentArticles: readonly CmsArticleSummary[];
  draftArticles: readonly CmsArticleSummary[];
  recentProjects: readonly CmsProjectRecord[];
  recentActivity: readonly CmsActivityRecord[];
}>;

/**
 * Fetches live database-backed statistics, recent content, drafts, and activity for /admin overview.
 */
export async function getWorkspaceOverview(
  sql: NeonQueryFunction<false, false>,
): Promise<WorkspaceOverviewData> {
  await ensureCmsSchema(sql);

  const [articles, projects, recentActivity, dbMediaRows] = await Promise.all([
    listAdminArticles(sql, { sort: "updated_desc", limit: 100 }),
    listAdminProjects(sql),
    listCmsActivity(sql, { limit: 10 }),
    sql.query("SELECT COUNT(*)::int AS cnt FROM public.cms_media"),
  ]);

  let mediaAssetsCount = Number((dbMediaRows[0] as { cnt?: unknown })?.cnt ?? 0);
  if (mediaAssetsCount === 0) {
    try {
      const cfg = readStorageConfigFromEnv();
      const s3 = createStorageS3Client(cfg);
      const listed = await s3.send(
        new ListObjectsV2Command({ Bucket: cfg.bucket, MaxKeys: 200 }),
      );
      mediaAssetsCount = listed.Contents?.length ?? 0;
    } catch {
      mediaAssetsCount = 0;
    }
  }

  const publishedArticles = articles.filter((a) => a.status === "published");
  const draftArticles = articles.filter((a) => a.status === "draft");
  const archivedArticles = articles.filter((a) => a.status === "archived");
  const publishedProjects = projects.filter((p) => p.status === "published");

  return {
    stats: {
      totalArticles: articles.length,
      publishedArticles: publishedArticles.length,
      draftArticles: draftArticles.length,
      archivedArticles: archivedArticles.length,
      totalProjects: projects.length,
      publishedProjects: publishedProjects.length,
      totalExperiments: getAllExperiments().length,
      mediaAssetsCount,
    },
    recentArticles: articles.slice(0, 6),
    draftArticles: draftArticles.slice(0, 5),
    recentProjects: projects.slice(0, 4),
    recentActivity,
  };
}
