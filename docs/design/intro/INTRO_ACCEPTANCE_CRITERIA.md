# Task 1.6 Acceptance Criteria

| # | Criterion | Evidence in this task | Status |
| ---: | --- | --- | --- |
| 1 | Research distinguishes verified Apple behavior from interpretation | [Apple research](APPLE_EXPERIENCE_RESEARCH.md) includes version context, observations, sources, limits | Complete |
| 2 | Originality boundaries documented | [Brand boundaries](ORIGINALITY_AND_BRAND.md) | Complete |
| 3 | Approved narrative retained with refined copy | [Narrative and copy](NARRATIVE_AND_COPY.md) | Complete |
| 4 | Three language approaches compared with recommendation | [Multilingual exploration](MULTILINGUAL_EXPLORATION.md) | Complete |
| 5 | Five-scene storyboard covers camera, geometry, transitions, desktop/mobile, reduced motion and static alternative | [Storyboard](CINEMATIC_STORYBOARD.md) and SVGs | Complete |
| 6 | Timeline target and hard cap defined | [Timeline](MASTER_ANIMATION_TIMELINE.md), 4.5 s target / 5 s maximum | Complete |
| 7 | Skip, replay and handoff specified | [Skip/replay](SKIP_AND_REPLAY_UX.md), [transition](HOMEPAGE_TRANSITION.md) | Complete |
| 8 | Lifecycle state machine and race handling documented | [State machine](INTRO_STATE_MACHINE.md) | Complete |
| 9 | First visit, return, deep link, admin and failure rules specified | [Behavior](FIRST_VISIT_BEHAVIOR.md) | Complete |
| 10 | Persistence is local, versioned and minimal | [Persistence](INTRO_PERSISTENCE_STRATEGY.md) | Complete |
| 11 | Five themes preserve shared narrative | [Theme variations](THEME_INTRO_VARIATIONS.md) | Complete |
| 12 | Lattice transformation avoids unsupported topology assumptions | [Lattice strategy](LATTICE_TRANSFORMATION.md) | Complete |
| 13 | Responsive, accessibility, performance and Cloudflare constraints addressed | [Responsive](RESPONSIVE_COMPOSITION.md), [accessibility](ACCESSIBILITY_STRATEGY.md), [performance](PERFORMANCE_BUDGET.md), [architecture](TECHNICAL_ARCHITECTURE.md) | Complete |
| 14 | Future module ownership and animation authority are clear | [Technical architecture](TECHNICAL_ARCHITECTURE.md) | Complete |
| 15 | Documentation JSON models exist as non-runtime specifications | `specifications/*.json` | Complete |
| 16 | Original conceptual visual boards cover required ten subjects and overview | `storyboard/` | Complete |
| 17 | Future test strategy does not claim tests passed | [Testing strategy](INTRO_TESTING_STRATEGY.md) | Complete |
| 18 | Index and progress tracker updated; Task 1.7 is next | `docs/INDEX.md`, `docs/workflows/PROJECT_PROGRESS.md` | Complete |
| 19 | No application implementation/dependencies introduced | Worktree changes are documentation-only; no package/config/source file changed or dependency installed | Complete |
| 20 | JSON, links, SVG, state and timeline consistency checked | 5 JSON parse, 11 SVG XML parse, zero broken links/invalid transitions, contiguous 0–4,500 ms timeline | Complete |

Task 1.6 is a documentation milestone only. This checklist records specification evidence; implementation accessibility, performance, and browser behavior remain future validation tasks.
