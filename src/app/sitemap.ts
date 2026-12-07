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

/**
 * Generates public sitemap entries exclusively for implemented public routes and detail pages.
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

export default function sitemap(): MetadataRoute.Sitemap {
  return buildSitemapEntries(publicEnv.appUrl?.origin);
}
