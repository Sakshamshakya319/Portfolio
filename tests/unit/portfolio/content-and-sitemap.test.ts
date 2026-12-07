import { describe, expect, it } from "vitest";
import { buildSitemapEntries } from "@/app/sitemap";
import { AUTHOR_PROFILE } from "@/features/identity/data/profile";
import {
  estimateReadingMinutes,
  getAllArticles,
  getArticleBySlug,
} from "@/features/journal/data/articles";
import { getAllExperiments, getExperimentBySlug } from "@/features/lab/data/experiments";
import {
  getAllProjects,
  getFeaturedProjects,
  getProjectBySlug,
  getRelatedProjects,
} from "@/features/projects/data/projects";

describe("Portfolio domain catalogs and sitemap", () => {
  it("resolves featured, single, and related projects cleanly", () => {
    const all = getAllProjects();
    expect(all.length).toBeGreaterThanOrEqual(4);
    expect(getFeaturedProjects().length).toBeGreaterThan(0);

    const apna = getProjectBySlug("apna-rooms");
    expect(apna?.title).toBe("Apna Rooms");
    expect(getProjectBySlug("does-not-exist")).toBeUndefined();

    const related = getRelatedProjects("apna-rooms", 2);
    expect(related.length).toBe(2);
    expect(related.some((item) => item.slug === "apna-rooms")).toBe(false);
  });

  it("provides journal articles with valid slug lookups and computed reading time", () => {
    const articles = getAllArticles();
    expect(articles.length).toBeGreaterThanOrEqual(3);

    for (const article of articles) {
      expect(getArticleBySlug(article.slug)?.title).toBe(article.title);
      expect(estimateReadingMinutes(article)).toBeGreaterThanOrEqual(1);
    }

    expect(getArticleBySlug("missing-essay")).toBeUndefined();
  });

  it("provides interactive lab studies and separates concepts clearly", () => {
    const experiments = getAllExperiments();
    expect(experiments.some((item) => item.status === "Interactive")).toBe(true);
    expect(getExperimentBySlug("polyhedral-lattice")?.kind).toBe("lattice");
    expect(getExperimentBySlug("nonexistent")).toBeUndefined();
    expect(AUTHOR_PROFILE.fullName).toBe("Saksham Shakya");
  });

  it("generates public sitemap URLs while excluding /admin routes", () => {
    const entries = buildSitemapEntries("https://sakshamshakya.example");
    const urls = entries.map((entry) => entry.url);

    expect(urls).toContain("https://sakshamshakya.example");
    expect(urls).toContain("https://sakshamshakya.example/work");
    expect(urls).toContain("https://sakshamshakya.example/work/living-portfolio");
    expect(urls).toContain("https://sakshamshakya.example/about");
    expect(urls).toContain("https://sakshamshakya.example/blog");
    expect(urls).toContain("https://sakshamshakya.example/lab/polyhedral-lattice");
    expect(urls).toContain("https://sakshamshakya.example/now");
    expect(urls).toContain("https://sakshamshakya.example/contact");
    expect(urls).toContain("https://sakshamshakya.example/resume");
    expect(urls.some((url) => url.includes("/admin"))).toBe(false);
  });
});
