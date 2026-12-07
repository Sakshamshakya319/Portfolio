# Project Explorer Responsive Architecture

Keep Task 1.7 URL-backed query state. The index uses a fluid project grid and filter controls that move into a collapsible panel/dialog only when inline controls would crowd the result list. Show selected facets and Clear all above results; applied filters remain visible in the URL/history.

| Region | Desktop | Tablet | Mobile |
|---|---|---|---|
| Filters | Inline toolbar/sidebar as fit allows | Wrapping toolbar or disclosure | Compact filter button + selected chips/count; full-screen accessible dialog only if needed |
| Cards | Asymmetric showcase | Adaptive 2-col/stack based on card width | Single column; title, summary, key evidence and link visible |
| Case study | 1000px container, media and narrative columns | Stack media/details as needed | Single flow; metadata summary, figures, architecture, decisions in logical sequence |
| TOC | Visible side index where helpful | Collapsible navigation | Native disclosure list; anchors preserve URL and focus context |
| Screenshots | Responsive image with dimensions | Same ratio or stack | Full available width; caption and aspect stable |
| Diagram | Interactive canvas with controls + text summary | Bounded viewport | Simplified diagram + component/relationship outline; no shrink-to-illegibility |

Sticky TOC is optional and desktop-oriented; never cover target headings or keyboard focus, and disable it where zoom/short height makes it intrusive. Case-study architecture and version history remain readable without JavaScript. Filter no-results/error behavior follows [Task 1.7 state contracts](../navigation/LOADING_EMPTY_ERROR_STATES.md).
