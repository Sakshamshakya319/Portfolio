# Phase 1 Risk Register

| ID | Risk | Priority | Evidence / impact | Mitigation and owner gate |
|---|---|---|---|---|
| R1 | Task 1.3 creative direction awaits user approval | P0 | Theme, font, motif choices can be costly to reverse | Get review before visual implementation. |
| R2 | OpenNext/Workers compatibility not proven | P0 | Local `next build` does not exercise adapter/runtime | Early Phase 3 preview spike before D1/CMS/creative investment. |
| R3 | Docs imply features exist | P0 | Current app has placeholder `/` only | Keep status labels specified/implemented/verified distinct; revise status text. |
| R4 | Auth and security controls are design-only | P0 | No admin/API/auth code exists | Deny-by-default Access JWT integration tests before admin/CMS launch. |
| R5 | D1 quota assumptions may fail under load | P1 | Free daily limits are enforced | Usage estimates, query budgets, cache strategy and failure handling. |
| R6 | Font licensing/asset sourcing incomplete | P1 | Family/license references exist, files absent | Source correct variable font files and retain license notices. |
| R7 | Theme status-token source ambiguity | P1 | Semantic map references variables omitted from theme palette JSON | Declare shared global status tokens and test every background combination. |
| R8 | Typography/contrast specs may not match actual rendered results | P1 | Formula and legacy HEX matrix discrepancies | Reconcile canonical token source, then test real fonts/components. |
| R9 | WebGL and animation budget is unmeasured | P1 | No installed stack or GPU/browser tests | Select versioned stack after compatibility check; profile real devices, ship static fallback. |
| R10 | Contact and guestbook bundled despite different risk | P1 | Contact is core; guestbook increases moderation/privacy scope | Split FEAT-15 and create separate P2 guestbook item. |
| R11 | Dependency and account constraints can change | P2 | No frozen adapter plan or account validation | Recheck official docs/limits at implementation and deployment time. |

Priority reflects implementation sequence, not impact probability. Reassess as evidence changes.
