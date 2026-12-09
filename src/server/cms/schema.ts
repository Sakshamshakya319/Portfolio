import "server-only";
import type { NeonQueryFunction } from "@neondatabase/serverless";
import { siteConfig } from "@/config/site";
import { AUTHOR_PROFILE } from "@/features/identity/data/profile";
import {
  estimateReadingMinutes,
  JOURNAL_ARTICLES,
} from "@/features/journal/data/articles";
import { PORTFOLIO_PROJECTS } from "@/features/projects/data/projects";
import {
  computeArticleMetrics,
  legacySectionsToTiptapDoc,
} from "@/lib/cms/document";
import { AppError } from "@/lib/errors/app-error";
import { ERROR_CODES } from "@/lib/errors/error-codes";

let schemaInitialized = false;
let schemaPromise: Promise<void> | null = null;

/**
 * Ensures all Neon Postgres CMS tables, indexes, and initial baseline seeds exist idempotently.
 */
export async function ensureCmsSchema(
  sql: NeonQueryFunction<false, false>,
): Promise<void> {
  if (schemaInitialized) {
    return;
  }
  if (schemaPromise) {
    return schemaPromise;
  }

  schemaPromise = (async () => {
    try {
      await sql.query(`
        CREATE TABLE IF NOT EXISTS public.cms_articles (
          id UUID PRIMARY KEY,
          slug TEXT NOT NULL UNIQUE,
          title TEXT NOT NULL,
          subtitle TEXT NOT NULL DEFAULT '',
          excerpt TEXT NOT NULL DEFAULT '',
          category TEXT NOT NULL DEFAULT 'Architecture',
          tags JSONB NOT NULL DEFAULT '[]'::jsonb,
          status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
          content_json JSONB NOT NULL,
          content_schema_version INTEGER NOT NULL DEFAULT 1,
          revision INTEGER NOT NULL DEFAULT 1,
          cover_media_key TEXT,
          cover_media_alt TEXT NOT NULL DEFAULT '',
          seo_title TEXT NOT NULL DEFAULT '',
          seo_description TEXT NOT NULL DEFAULT '',
          og_image_key TEXT,
          canonical_url TEXT NOT NULL DEFAULT '',
          author_id TEXT NOT NULL,
          author_name TEXT NOT NULL DEFAULT 'Saksham Shakya',
          word_count INTEGER NOT NULL DEFAULT 0,
          reading_minutes INTEGER NOT NULL DEFAULT 1,
          published_at TIMESTAMPTZ,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `);

      await sql.query(`
        CREATE INDEX IF NOT EXISTS idx_cms_articles_status_published
        ON public.cms_articles (status, published_at DESC NULLS LAST, updated_at DESC)
      `);

      await sql.query(`
        CREATE INDEX IF NOT EXISTS idx_cms_articles_updated_at
        ON public.cms_articles (updated_at DESC)
      `);

      await sql.query(`
        CREATE TABLE IF NOT EXISTS public.cms_projects (
          id UUID PRIMARY KEY,
          slug TEXT NOT NULL UNIQUE,
          title TEXT NOT NULL,
          tagline TEXT NOT NULL DEFAULT '',
          category TEXT NOT NULL DEFAULT 'Web Platforms',
          featured BOOLEAN NOT NULL DEFAULT false,
          status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
          status_label TEXT NOT NULL DEFAULT '',
          role TEXT NOT NULL DEFAULT '',
          timeframe TEXT NOT NULL DEFAULT '',
          preview_image TEXT NOT NULL DEFAULT '',
          preview_alt TEXT NOT NULL DEFAULT '',
          preview_caption TEXT NOT NULL DEFAULT '',
          summary TEXT NOT NULL DEFAULT '',
          problem_statement TEXT NOT NULL DEFAULT '',
          approach TEXT NOT NULL DEFAULT '',
          highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
          architecture_notes JSONB NOT NULL DEFAULT '[]'::jsonb,
          stack JSONB NOT NULL DEFAULT '[]'::jsonb,
          outcome_note TEXT NOT NULL DEFAULT '',
          availability_note TEXT NOT NULL DEFAULT '',
          revision INTEGER NOT NULL DEFAULT 1,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `);

      await sql.query(`
        CREATE TABLE IF NOT EXISTS public.cms_media (
          key TEXT PRIMARY KEY,
          filename TEXT NOT NULL,
          content_type TEXT NOT NULL,
          kind TEXT NOT NULL DEFAULT 'image' CHECK (kind IN ('image', 'document')),
          size_bytes INTEGER NOT NULL DEFAULT 0,
          alt_text TEXT NOT NULL DEFAULT '',
          caption TEXT NOT NULL DEFAULT '',
          uploaded_by TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `);

      await sql.query(`
        CREATE TABLE IF NOT EXISTS public.cms_activity (
          id UUID PRIMARY KEY,
          actor_id TEXT,
          actor_name TEXT NOT NULL DEFAULT 'Admin',
          action TEXT NOT NULL,
          entity_type TEXT NOT NULL,
          entity_id TEXT NOT NULL,
          entity_title TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `);

      await sql.query(`
        CREATE INDEX IF NOT EXISTS idx_cms_activity_created_at
        ON public.cms_activity (created_at DESC)
      `);

      await sql.query(`
        CREATE TABLE IF NOT EXISTS public.cms_site_profile (
          id INTEGER PRIMARY KEY CHECK (id = 1),
          full_name TEXT NOT NULL,
          brand_name TEXT NOT NULL,
          studio_name TEXT NOT NULL,
          role_title TEXT NOT NULL,
          tagline TEXT NOT NULL,
          bio TEXT NOT NULL,
          now_summary TEXT NOT NULL,
          contact_email TEXT NOT NULL,
          location_label TEXT NOT NULL,
          availability_label TEXT NOT NULL,
          default_seo_title TEXT NOT NULL,
          default_seo_description TEXT NOT NULL,
          default_og_image_key TEXT,
          editor_compact_sidebar BOOLEAN NOT NULL DEFAULT false,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `);

      await sql.query(`
        ALTER TABLE public.cms_site_profile
        ADD COLUMN IF NOT EXISTS resume_professional_data JSONB NOT NULL DEFAULT
          '{"education":[],"experience":[],"skillGroups":[],"achievements":[],"links":[],"selectedProjectSlugs":[]}'::jsonb
      `);

      await sql.query(`
        CREATE TABLE IF NOT EXISTS public.cms_resume_versions (
          id UUID PRIMARY KEY,
          media_key TEXT NOT NULL REFERENCES public.cms_media(key) ON DELETE RESTRICT,
          title TEXT NOT NULL,
          version INTEGER NOT NULL UNIQUE CHECK (version > 0),
          status TEXT NOT NULL CHECK (status IN ('draft', 'published', 'archived')),
          uploaded_by TEXT,
          published_at TIMESTAMPTZ,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `);
      await sql.query(`CREATE SEQUENCE IF NOT EXISTS public.cms_resume_version_seq START WITH 1`);
      await sql.query(`
        CREATE UNIQUE INDEX IF NOT EXISTS idx_cms_resume_one_published
        ON public.cms_resume_versions (status) WHERE status = 'published'
      `);
      await sql.query(`
        CREATE INDEX IF NOT EXISTS idx_cms_resume_history
        ON public.cms_resume_versions (created_at DESC)
      `);

      // Seed legacy Digital Journal essays once if cms_articles is empty
      const articleCountRows = await sql.query(
        "SELECT COUNT(*)::int AS cnt FROM public.cms_articles",
      );
      const articleCount = Number((articleCountRows[0] as { cnt?: unknown })?.cnt ?? 0);
      if (articleCount === 0) {
        for (const legacy of JOURNAL_ARTICLES) {
          const doc = legacySectionsToTiptapDoc(legacy.sections);
          const metrics = computeArticleMetrics(doc, legacy.title, legacy.summary);
          const readingMinutes = Math.max(
            metrics.readingMinutes,
            estimateReadingMinutes(legacy),
          );
          await sql.query(
            `INSERT INTO public.cms_articles (
              id, slug, title, subtitle, excerpt, category, tags, status,
              content_json, content_schema_version, revision,
              seo_title, seo_description, author_id, author_name,
              word_count, reading_minutes, published_at
            ) VALUES (
              $1::uuid, $2, $3, $4, $5, $6, $7::jsonb, 'published',
              $8::jsonb, 1, 1,
              $9, $10, 'seed', $11,
              $12, $13, NOW()
            ) ON CONFLICT (slug) DO NOTHING`,
            [
              crypto.randomUUID(),
              legacy.slug,
              legacy.title,
              legacy.subtitle,
              legacy.summary,
              legacy.topic,
              JSON.stringify([legacy.topic, legacy.publishedLabel]),
              JSON.stringify(doc),
              legacy.title,
              legacy.summary.slice(0, 160),
              siteConfig.authorName,
              metrics.wordCount,
              readingMinutes,
            ],
          );
        }
      }

      // Seed baseline projects once if cms_projects is empty
      const projectCountRows = await sql.query(
        "SELECT COUNT(*)::int AS cnt FROM public.cms_projects",
      );
      const projectCount = Number((projectCountRows[0] as { cnt?: unknown })?.cnt ?? 0);
      if (projectCount === 0) {
        for (const proj of PORTFOLIO_PROJECTS) {
          await sql.query(
            `INSERT INTO public.cms_projects (
              id, slug, title, tagline, category, featured, status, status_label,
              role, timeframe, preview_image, preview_alt, preview_caption,
              summary, problem_statement, approach, highlights, architecture_notes,
              stack, outcome_note, availability_note
            ) VALUES (
              $1::uuid, $2, $3, $4, $5, $6, 'published', $7,
              $8, $9, $10, $11, $12,
              $13, $14, $15, $16::jsonb, $17::jsonb,
              $18::jsonb, $19, $20
            ) ON CONFLICT (slug) DO NOTHING`,
            [
              crypto.randomUUID(),
              proj.slug,
              proj.title,
              proj.tagline,
              proj.category,
              proj.featured,
              proj.statusLabel,
              proj.role,
              proj.timeframe,
              proj.previewImage,
              proj.previewAlt,
              proj.previewCaption,
              proj.summary,
              proj.problemStatement,
              proj.approach,
              JSON.stringify(proj.highlights),
              JSON.stringify(proj.architectureNotes),
              JSON.stringify(proj.stack),
              proj.outcomeNote,
              proj.availabilityNote,
            ],
          );
        }
      }

      // Seed single-row site profile if absent
      await sql.query(
        `INSERT INTO public.cms_site_profile (
          id, full_name, brand_name, studio_name, role_title, tagline, bio,
          now_summary, contact_email, location_label, availability_label,
          default_seo_title, default_seo_description
        ) VALUES (
          1, $1, $2, $3, $4, $5, $6,
          $7, $8, $9, $10,
          $11, $12
        ) ON CONFLICT (id) DO NOTHING`,
        [
          AUTHOR_PROFILE.fullName,
          siteConfig.brand,
          siteConfig.studioName,
          siteConfig.role,
          siteConfig.tagline,
          AUTHOR_PROFILE.introStatement,
          "Building the Living Portfolio editorial archive and interactive engineering lab.",
          "sakshamshakya231@gmail.com",
          "India",
          "Open to selective engineering collaborations",
          `${siteConfig.authorName} — ${siteConfig.name}`,
          siteConfig.description,
        ],
      );

      schemaInitialized = true;
    } catch (cause) {
      schemaPromise = null;
      throw new AppError({
        code: ERROR_CODES.SERVICE_UNAVAILABLE,
        publicMessage: "Content database is temporarily unreachable. Please try again shortly.",
        internalMessage: "Failed to initialize Neon Postgres CMS schema.",
        cause,
      });
    }
  })();

  return schemaPromise;
}
