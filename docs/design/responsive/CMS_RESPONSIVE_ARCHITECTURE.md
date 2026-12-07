# Portfolio Studio Responsive Architecture

Keep Studio visually distinct from the five public themes and protected by the Task 1.7 authorization boundary. Ordinary review, moderation, and simple metadata tasks should work on mobile; larger content editing may be more efficient on tablet/desktop but cannot be silently impossible.

| Area | Desktop | Tablet | Mobile |
|---|---|---|---|
| Shell | Persistent sidebar + content frame | Collapsible sidebar | Accessible drawer + single-column main |
| Dashboard | Summary cards and recent activity | Reflow cards | Prioritized status list and primary quick actions |
| Collections | Tables with sorting/bulk controls | Hide low-priority columns, keep labels | Row cards with labeled fields/actions; pagination/filter visible |
| Forms | Multi-column only for related groups | Collapse panels | Single column, full-width fields, sticky actions only if focus-safe |
| Moderation/inbox | Split list/detail | Select then detail | List/detail route or modal, no tiny split pane |
| Publishing | Contextual review and preview | Sequential panels | Draft status, save, preview, publish controls visible and distinct |
| Media | Grid with metadata | Flexible grid | List/compact cards; selection announces state |

Unsaved changes prompt only when there are real changes and preserve draft on cancellation/error. Dialogs have explicit cancel/close and focus management. Tables may have bounded horizontal scroll only for genuinely 2D records and should offer a mobile field-list alternative. Admin never links into public theme or palette actions unless explicitly safe. No private content in public responsive fallbacks.
