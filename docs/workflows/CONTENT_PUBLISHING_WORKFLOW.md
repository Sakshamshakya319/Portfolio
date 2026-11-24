# Content Publishing Workflow — Living Portfolio

> **Status:** Approved Baseline  
> **Subsystem:** Private CMS & Content Lifecycle  
> **Related Document:** [Backend Architecture](../architecture/BACKEND_ARCHITECTURE.md)

---

## 1. Content Lifecycle Overview

The Living Portfolio distinguishes sharply between **Content Updates** (real-time edge data mutations requiring zero application redeployment) and **Application Updates** (code changes requiring compilation and deployment):

```mermaid
stateDiagram-v2
    [*] --> Draft: Author creates content in CMS
    Draft --> Draft: Autosave & revision updates
    Draft --> Validated: Validation against Zod schema
    Validated --> Preview: Authenticated preview in CMS
    Preview --> Draft: Needs edits
    Preview --> Published: Admin triggers 'Publish'
    
    state Published {
        [*] --> StoreD1: Commit to Cloudflare D1
        StoreD1 --> PurgeCache: Trigger Edge Cache Invalidation
        StoreD1 --> EmitActivity: Create Living Activity Log Entry
        StoreD1 --> UpdateSitemap: Invalidate Dynamic Sitemap Cache
    }
    
    Published --> Archived: Admin unpublishes / archives
    Archived --> Draft: Restore to draft
```

---

## 2. Content Updates vs. Application Updates

| Dimension | Content Updates (Zero Deployment) | Application Updates (Code & Deploy) |
| :--- | :--- | :--- |
| **Examples** | New blog articles, project case study text, revised experience milestones, activity logs, guestbook moderation. | New WebGL shaders, novel 3D models, new React components, database schema alterations, routing modifications. |
| **Mechanism** | Private CMS UI submitting validated JSON payloads to edge API endpoints (`/api/admin/*`). | Local code edit, Git commit, TypeScript check, OpenNext compilation, and `wrangler deploy`. |
| **Downtime / Latency** | Instantaneous (< 500ms worldwide via edge D1 mutation). | ~1-2 minute build and deployment pipeline. |
| **Storage Destination**| Cloudflare D1 database (tables & validated AST JSON columns). | Git repository and compiled Worker bundle / Static Asset storage. |

---

## 3. Step-by-Step Publishing Lifecycle

### 3.1. Authoring & Draft Management
1. The authenticated administrator creates a new entry (e.g. blog post or project case study) in the CMS Studio.
2. Content is authored using the **Tiptap** block editor, which automatically generates a clean ProseMirror JSON AST.
3. Drafts are autosaved into D1 with `status = 'draft'`. Each manual save increments the `post_revisions` table, preserving full version history.

### 3.2. Validation & Security Checks
1. Before publishing, the client payload is validated on the Worker using a strict **Zod** schema.
2. Schema ensures required metadata exists: `title`, `slug`, `summary`, valid Tiptap AST structure, and reading time estimate.
3. Content is verified for zero unauthorized script tags or malformed JSON.

### 3.3. Preview Mode
1. The administrator can view an authenticated preview of the draft rendered identically to the public site, with theme switching active.
2. Preview mode uses a temporary signed preview token to fetch draft rows without exposing unpublished content to the public.

### 3.4. Publication & Side Effects
Upon clicking **Publish**:
1. Post status transitions to `status = 'published'` with `published_at = CURRENT_TIMESTAMP`.
2. **Edge Cache Invalidation:** The Worker triggers Cloudflare Cache API to purge the specific post URL (`/blog/[slug]`) and the blog index (`/blog`).
3. **Automated Activity Entry:** The system automatically inserts a new row into `activities` (e.g., *"Published article: 'Building on the Edge'"*), instantly updating the Living Activity Timeline and "Now" page.
4. **SEO & Dynamic Sitemap:** The dynamic sitemap endpoint (`/sitemap.xml`) serves fresh entries on next fetch.
5. **Audit Logging:** An entry is appended to `audit_logs` recording the user, action, and timestamp.

### 3.5. Archiving and Unpublishing
- Posts or projects can be set to `status = 'archived'`.
- Archived records remain safely preserved in D1 for future reference or reactivation but are immediately excluded from public queries and search indexes.

---

## 4. Media Storage Strategy: Static Assets vs. Future R2

- **Initial Baseline (Zero-Cost):** All portfolio media (hero graphics, project screenshots, 3D models) are bundled inside `public/` and deployed as **Cloudflare Static Assets**.
- **Content Updates with Media:** Media is committed to the repository and deployed via Git.
- **Future R2 Phase (Optional):** If dynamic, in-browser media uploads are required through the CMS in the future, Cloudflare R2 can be integrated with signed upload URLs, subject to user authorization of a payment method.

---

## 5. Related Documentation

- [Backend Architecture](../architecture/BACKEND_ARCHITECTURE.md)
- [Database Overview](../architecture/DATABASE_OVERVIEW.md)
- [Security Architecture](../architecture/SECURITY_ARCHITECTURE.md)
- [Cloudflare Strategy](../deployment/CLOUDFLARE_STRATEGY.md)
