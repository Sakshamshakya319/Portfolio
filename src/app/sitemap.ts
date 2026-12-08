import type { MetadataRoute } from "next";
import { publicEnv } from "@/config/public-env";
import { IMPLEMENTED_PUBLIC_ROUTES } from "@/constants/routes";
import { getAllArticles } from "@/features/journal/data/articles";
import { getAllExperiments } from "@/features/lab/data/experiments";
import { getAllProjects } from "@/features/projects/data/projects";
import {
  buildJournalArticlePath,
  buildLabExperimentPath,
  buildProjectDetailPath,
} from "@/lib/routes/paths";
import { listPublishedPublicArticles } from "@/server/cms/articles";
import { listPublishedPublicProjects } from "@/server/cms/projects";

export const dynamic = "force-dynamic";

/**
 * Synchronous deterministic sitemap builder used by unit tests and static fallback.
 * Deliberately excludes /admin routes.
 */
export function buildSitemapEntries(baseOrigin?: string): MetadataRoute.Sitemap {
  const origin = baseOrigin ?? "http://localhost:3000";
  const staticRoutes = [
    { path: IMPLEMENTED_PUBLIC_ROUTES.home, priority: 1 },
    { path: IMPLEMENTED_PUBLIC_ROUTES.work, priority: 0.9 },
    { path: IMPLEMENTED_PUBLIC_ROUTES.about, priority: 0.8 },
    { path: IMPLEMENTED_PUBLIC_ROUTES.blog, priority: 0.8 },
    { path: IMPLEMENTED_PUBLIC_ROUTES.lab, priority: 0.7 },
    { path: IMPLEMENTED_PUBLIC_ROUTES.now, priority: 0.6 },
    { path: IMPLEMENTED_PUBLIC_ROUTES.contact, priority: 0.7 },
    { path: IMPLEMENTED_PUBLIC_ROUTES.resume, priority: 0.7 },
  ];

  const dynamicProjectRoutes = getAllProjects().map((project) => ({
    path: buildProjectDetailPath(project.slug),
    priority: 0.8,
  }));

  const dynamicArticleRoutes = getAllArticles().map((article) => ({
    path: buildJournalArticlePath(article.slug),
    priority: 0.7,
  }));

  const dynamicExperimentRoutes = getAllExperiments().map((experiment) => ({
    path: buildLabExperimentPath(experiment.slug),
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...dynamicProjectRoutes,
    ...dynamicArticleRoutes,
    ...dynamicExperimentRoutes,
  ].map((entry) => ({
    url: `${origin}${entry.path === "/" ? "" : entry.path}`,
    changeFrequency: "monthly",
    priority: entry.priority,
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = publicEnv.appUrl?.origin ?? "http://localhost:3000";
  const staticEntries = buildSitemapEntries(origin).filter(
    (entry) =>
      !entry.url.includes("/blog/") && !entry.url.includes("/work/"),
  );

  const [articles, projects] = await Promise.all([
    listPublishedPublicArticles(),
    listPublishedPublicProjects(),
  ]);

  const articleEntries: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${origin}${buildJournalArticlePath(article.slug)}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const projectEntries: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${origin}${buildProjectDetailPath(project.slug)}`,
    lastModified: new Date(project.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticEntries, ...projectEntries, ...articleEntries];
}
