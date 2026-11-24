# Database Architecture & Domain Overview — Living Portfolio

> **Status:** Approved Baseline  
> **Database Engine:** Cloudflare D1 (Serverless SQLite at the Edge)  
> **ORM & Schema:** Drizzle ORM (Type-Safe SQLite Driver)  
> **Related Document:** [Backend Architecture](./BACKEND_ARCHITECTURE.md)

---

## 1. Domain Entities and Ownership Map

```mermaid
erDiagram
    ADMIN_USERS ||--o{ AUDIT_LOGS : performs
    PROFILE ||--o{ EXPERIENCES : contains
    PROFILE ||--o{ EDUCATION : contains
    PROFILE ||--o{ SKILLS : groups
    PROFILE ||--o{ ACHIEVEMENTS : lists

    PROJECTS ||--o{ PROJECT_MEDIA : has
    PROJECTS ||--o{ PROJECT_VERSIONS : tracks
    PROJECTS ||--o{ ARCHITECTURE_DIAGRAMS : displays

    CATEGORIES ||--o{ BLOG_POSTS : classifies
    BLOG_POSTS ||--o{ POST_REVISIONS : preserves
    BLOG_POSTS ||--o{ POST_TAGS : associates
    TAGS ||--o{ POST_TAGS : associates

    EXPERIMENTS ||--o{ LAB_METRICS : records
    ACTIVITIES ||--|| BLOG_POSTS : references
    ACTIVITIES ||--|| PROJECTS : references

    CONTACT_SUBMISSIONS ||--o{ INBOX_NOTES : contains
    GUESTBOOK_MESSAGES }|..|| ADMIN_USERS : moderates
```

---

## 2. Relational Tables vs. Validated Structured JSON

To combine relational integrity with flexible content presentation, the database explicitly separates structured tabular metadata from dynamic document structures:

### 2.1. Relational Tabular Columns
- Primary keys (`UUID` / `text`), foreign key constraints (`ON DELETE CASCADE`), publication timestamps, slugs, view counters, category links, and taxonomy flags.
- Heavily indexed for fast SQL filtering, ordering, and joining.

### 2.2. Validated Structured JSON Columns
Certain document-heavy domains are stored as JSON blobs within SQLite `TEXT` columns, strictly validated against Zod schemas upon insertion/update:
1. **Rich Article Content (`blog_posts.content`):** Validated **Tiptap ProseMirror AST JSON**. Storing the structured document tree prevents XSS risks associated with raw HTML while enabling programmatic transformations (e.g. calculating reading time, extracting table of contents).
2. **Interactive Diagrams (`architecture_diagrams.graph_data`):** Validated **React Flow Node/Edge JSON**. Stores coordinates, node types, edge connections, and labels for interactive architectural visualizers.
3. **Lab Experiment Parameters (`experiments.config`):** Validated numeric/string controls for real-time shader uniforms and interactive demonstration settings.

> [!CAUTION]
> **Zero Executable Code in Database:** Under no circumstances are raw JavaScript strings, `eval()`, React component source code, or unsanitized `<script>` tags stored in or executed from the database. All interactive components must resolve to verified local React components registered in client code registries.

---

## 3. Data Domains Breakdown

| Domain | Entity | Key Attributes | Relational vs. JSON Storage |
| :--- | :--- | :--- | :--- |
| **Administration** | `admin_users` | `id`, `email`, `role`, `created_at` | Pure Relational |
| | `audit_logs` | `id`, `user_id`, `action`, `entity`, `entity_id`, `changes_json`, `ip_hash`, `timestamp` | Relational + JSON diff |
| **Profile** | `profile` | `id`, `full_name`, `title`, `bio`, `location`, `status`, `avatar_url` | Pure Relational |
| | `experiences` | `id`, `company`, `role`, `start_date`, `end_date`, `is_current`, `highlights_json` | Relational + JSON array |
| | `education` | `id`, `institution`, `degree`, `field_of_study`, `start_year`, `end_year` | Pure Relational |
| | `skills` | `id`, `category`, `name`, `proficiency_level`, `is_featured`, `display_order` | Pure Relational |
| | `achievements` | `id`, `title`, `issuer`, `date_awarded`, `url`, `description` | Pure Relational |
| **Projects** | `projects` | `id`, `slug`, `title`, `summary`, `description`, `featured`, `status`, `demo_url`, `repo_url` | Pure Relational |
| | `project_media` | `id`, `project_id`, `type`, `url`, `alt_text`, `display_order` | Pure Relational |
| | `project_versions` | `id`, `project_id`, `version_tag`, `release_date`, `changelog_json` | Relational + JSON array |
| | `architecture_diagrams` | `id`, `project_id`, `title`, `graph_data_json`, `created_at` | Relational + Validated JSON |
| **Digital Journal**| `blog_posts` | `id`, `slug`, `title`, `summary`, `content_json`, `status`, `reading_time_min`, `published_at` | Relational + Tiptap AST |
| | `post_revisions` | `id`, `post_id`, `revision_number`, `content_json`, `created_at` | Relational + Tiptap AST |
| | `categories` | `id`, `slug`, `name`, `description` | Pure Relational |
| | `tags` | `id`, `slug`, `name` | Pure Relational |
| | `post_tags` | `post_id`, `tag_id` (Composite Primary Key) | Pure Relational (M:N) |
| **Developer Lab** | `experiments` | `id`, `slug`, `title`, `description`, `component_key`, `config_json`, `status` | Relational + Validated JSON |
| **Living Activity**| `activities` | `id`, `type`, `title`, `description`, `reference_url`, `timestamp` | Pure Relational |
| **Engagement** | `contact_submissions` | `id`, `name`, `email`, `subject`, `message`, `status`, `created_at` | Pure Relational |
| | `guestbook_messages` | `id`, `author_name`, `message`, `is_approved`, `created_at` | Pure Relational |
| **Configuration** | `site_settings` | `key` (PK), `value_json`, `updated_at` | Key-Value Validated JSON |

---

## 4. Performance & Indexing Strategy

To operate comfortably within Cloudflare D1 free-tier limits (5M rows read/day):
- **Unique Indexes:** Every slug column (`projects.slug`, `blog_posts.slug`, `categories.slug`, `tags.slug`) has a unique index for instantaneous $O(1)$ lookup.
- **Filtering Indexes:** Compound indexes on `(status, published_at DESC)` for `blog_posts` and `(status, featured DESC)` for `projects`.
- **Foreign Key Indexes:** Explicit indexes on all foreign key columns to optimize join performance.
- **Strict Pagination:** Unbounded `SELECT * FROM table` queries are strictly prohibited in application repositories. All listing endpoints enforce `LIMIT 20 OFFSET ?`.

---

## 5. Related Documentation

- [Backend Architecture](./BACKEND_ARCHITECTURE.md)
- [Security Architecture](./SECURITY_ARCHITECTURE.md)
- [Free-Tier Constraints](../deployment/FREE_TIER_CONSTRAINTS.md)
