# Universal Command Palette Architecture

## Role and invocation

The palette is a fast discovery/action overlay; a visible Search button and normal navigation remain available. Desktop supports `Ctrl+K` and `Cmd+K`; Escape closes. Do not capture shortcuts while focus is in input/textarea/contenteditable or when a browser/assistive-technology command should take precedence. Mobile opens a visible search dialog/sheet without requiring a keyboard shortcut.

## Categories and approved commands

| Category | Examples |
| --- | --- |
| Navigate | Home, Work, Journal, Lab, About, Now, Changelog, Résumé, Contact, Settings |
| Theme | Switch to Obsidian/Canvas/Terminal/Blueprint/Focus |
| Experience | Replay introduction, open motion/accessibility preferences, reset visitor preferences after confirmation |
| Content | Published projects, articles, experiments, technologies, tags, public activity |
| Utility | Copy current page link, download résumé if supplied, open verified professional link |

Use a typed registry with stable IDs, visible label, category, search terms, allowed action type, explicit route or validated arguments, availability and accessible description. Never evaluate strings from content, run shell/code, accept arbitrary URLs, or expose drafts/admin data. Commands that reset preferences confirm and affect only local preferences. External URLs must be allowlisted and opened with appropriate safe behavior.

## Search behavior and states

Empty query shows grouped navigation and actions. After query, categorize published content, indicate content type and concise match context. Arrow keys move selection; Enter activates; Escape closes; focus returns to opener. Announce result count/selection without repeated noisy announcements. No-results and service errors provide a direct fallback to section indexes.

Keep the palette client bundle small and lazily load content search. Local route/theme commands work immediately without server calls. Private CMS has a distinct, independently authorized command surface; the public registry cannot include admin actions/data.
