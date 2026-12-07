# Information Architecture — Living Portfolio

> **Status:** Task 1.7 proposed architecture · **Scope:** documentation only · **Audience:** visitors and Portfolio Studio editors

## Organizing idea

The portfolio has four public content destinations—**Work**, **Journal**, **Lab**, and **Identity**—connected by explicit editorial relationships. Navigation should describe visitor goals in ordinary language; visitors do not need to understand the underlying Next.js or Cloudflare architecture.

```mermaid
flowchart LR
  Identity[Identity: / and /about] --> Work[Work: projects and case studies]
  Work --> Journal[Journal: articles and notes]
  Journal --> Lab[Lab: experiments]
  Lab --> Work
  Work --> Activity[Now and Changelog]
  Journal --> Activity
  Identity --> Contact[/contact and /resume]
  More[Uses and Guestbook] --> Identity
  Search[Search and Command Palette] -. discover .-> Work
  Search -. discover .-> Journal
  Search -. discover .-> Lab
```

## Decisions

1. Preserve the agreed public paths and six homepage chapters. Keep one canonical route tree across all five themes.
2. Use **Work / Journal / Lab / About** as the compact global navigation. Keep Résumé as a high-salience utility action; expose secondary pages through footer, contextual links, and the palette.
3. Use query parameters for Work filters and Journal category/tag filtering. Do not create category, tag, or technology route trees yet.
4. Add `/search` for shareable, accessible, noindex results, and `/feed.xml` as a machine-readable Journal feed. Keep changelog releases as anchors on `/changelog` until they need standalone editorial content.
5. Keep settings on `/settings`; visitor preferences remain local. Do not create separate routes for each preference.
6. Keep content relationships explicit and curated. Never fabricate related links to fill a component.
7. Put architecture diagram editing inside a project editor; `/admin/architecture` is a diagram catalog and diagnostics view, not a second authoring system.
8. Group small Portfolio Studio profile modules and settings in tabs. Keep high-frequency editorial collections as distinct routes.

## Discovery hierarchy

- **Global:** primary navigation, visible search affordance/command palette, résumé action, theme selector.
- **Section:** index pages, filters, sort, category/tag controls, pagination, contextual section navigation.
- **Detail:** breadcrumb where it helps, table of contents on long content, previous/next, related projects/articles/experiments.
- **Secondary:** footer sections for More, Professional, and Experience.
- **Administration:** protected Portfolio Studio sidebar and scoped admin commands; never mixed with public search or navigation.

## Scope and assumptions

Personas are design assumptions, not interview or analytics findings. Sitemap and route records define contracts, not implemented routes or promises about unpublished content. The current repository has a single `(public)` root page and no implemented route inventory beyond it.

**Related:** [Website Sitemap](WEBSITE_SITEMAP.md) · [Primary Navigation](PRIMARY_NAVIGATION.md) · [Visitor Journeys](VISITOR_JOURNEYS.md) · [Route Architecture](NEXTJS_ROUTE_ARCHITECTURE.md)
