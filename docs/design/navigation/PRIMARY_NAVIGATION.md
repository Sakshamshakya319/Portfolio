# Primary Navigation Recommendation

## Evaluate the concepts

| Concept | Originality | Usability | Mobile feasibility | Accessibility | Complexity | Decision |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| A · Architectural Header | Strong match to lattice/precision language | High; conventional destinations | High | High with semantic links | Low-medium | Use as structural base. |
| B · Editorial Navigation | Strong Canvas expression | Medium; chapter labels can obscure destination | Medium | Medium; labels need route names | Medium | Use as a theme treatment, not route model. |
| C · Adaptive Experience Navigation | Strong five-theme coherence | High if semantics stay shared | High | High with shared DOM and labels | Medium | **Recommendation: A + C, with B as one skin.** |

## Recommended desktop shell

Persistent or restrained sticky header with a brand mark/“Always Building”, four named links **Work, Journal, Lab, About**, a visible Search trigger, a compact theme selector, and a clearly named Résumé utility link. The command palette is a shortcut, not a hidden replacement for visible navigation. Secondary destinations go in contextual links and footer.

One `<nav aria-label="Primary">` contains ordinary anchors. Use exact route matching for active pages; section matching marks Work active for `/work` and `/work/[slug]`, Journal for `/blog...`, Lab for `/lab...`, About for `/about`. Do not claim current page for root on every route. Indicate active state with text/shape/border as well as color and `aria-current="page"` on the exact page link.

No unlabeled icon-only core destinations. Search, theme, and menu controls have names and minimum 44px targets. A separate skip-to-main link precedes navigation. Avoid floating over content if it harms focus, contrast, or small-screen space.
