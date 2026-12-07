# Search Architecture

## Recommendation: hybrid

Local command/route/theme suggestions are immediate and require no network. Content search is server-backed only after a meaningful query is submitted/settled, and returns published projects, articles, experiments, technologies/tags, and relevant public activity. Keep `/search?q=` as a shareable, noindex results page plus the same categorized results in the palette.

| Approach | Relevance/freshness | Bundle/latency | D1/Worker cost | Decision |
| --- | --- | --- | --- | --- |
| Small client index | Instant and no server reads, but index becomes stale and adds bytes | Bundle/index must be downloaded; can be cached as a static asset | None after asset delivery | Use only for a small compact title/slug index or local nav, not full article body. |
| D1 search on every keystroke | Fresh, but too many requests and repeated reads | Worker round trip per edit | Highest; avoid | Reject. |
| Hybrid local + D1 FTS on submit | Immediate commands; fresh published text search when asked | Small client; asynchronous results | Bounded by settled queries and pagination | **Recommend.** |

Cloudflare documents D1's SQLite compatibility and support for FTS5. Use a D1 FTS5 virtual table only if measured corpus/query needs justify it; keep it synchronized from publish/update/archive and query via parameterized statements. Search documents should contain only public searchable text/metadata; do not index drafts, inbox, admin, private profile fields, or guestbook messages unless moderation policy explicitly opts them in.

## Query contract

- Begin when a query has at least two meaningful characters; debounce roughly 200–300 ms in the palette and cancel stale requests. Search page submit can execute directly.
- Normalize Unicode and whitespace consistently. Query tokens, not interpolated SQL or raw parser syntax, reach the server.
- Rank exact title/slug first, then title prefix, curated featured boost, summary/body match; stable tie-break on publication date/title. Return category, title, excerpt, route, and public date only.
- Page results with a bounded limit (proposed 20) and stable cursor/page state. A new query resets pagination.
- Empty query means navigation commands, not full content download. Empty results suggest section indexes and allow query editing. Error preserves query and offers retry/local links.
- Refresh/publish invalidates or updates the FTS row; archive/delete removes it. Cache only where freshness and user query isolation are correct; don't cache drafts or share personalized results.

## Sources and limits

- [Cloudflare D1 SQL statements](https://developers.cloudflare.com/d1/sql-api/sql-statements/) lists FTS5 among supported SQLite extensions (consulted 2026-11-29).
- D1 row/CPU use, query plans and corpus size need measurement when content exists. No search endpoint, schema, or paid service is implemented in Task 1.7.
