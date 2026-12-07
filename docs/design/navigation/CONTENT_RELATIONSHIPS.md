# Content Relationships

## Purpose

Define explicit, editorially controlled links between portfolio content. These relationships support discovery and explain how projects, writing, experiments, and identity pages connect.

## Relationship model

| From | To | Relationship | Display |
|---|---|---|---|
| Project | Journal entry | `informed_by` / `expanded_in` | “Related writing” |
| Project | Lab experiment | `demonstrates` | “Explore the experiment” |
| Project | Project | `related_project` | “Related work” |
| Journal entry | Project | `discusses` | Inline link or related work |
| Lab experiment | Project | `derived_from` | “Built from this project” |
| Any published item | About / Now / Contact | `contextual_link` | Editorial inline link |

Relationships are explicit CMS records with source, target, relationship type, display label (optional), and sort order. Validate that both records exist, have compatible types, and are published. Exclude draft, archived, deleted, and scheduled records until publication. Never infer links with AI or show a recommendation based solely on behavioral tracking.

## Rendering and lifecycle

- Related content is optional; hide the module when there are no eligible links.
- Editors choose the ordering and may remove a relationship without deleting either content item.
- On publish, include the item in search and sitemap data and expose its published relationships.
- On unpublish/archive, remove it from public search, sitemaps, and relationship modules. Existing inbound links resolve to a deliberate not-found or redirect policy.
- Do not expose draft titles, identifiers, or counts through public APIs.

## Acceptance

Relationships are deterministic, typed, published-only, editor-controlled, and reversible without changing source content.
