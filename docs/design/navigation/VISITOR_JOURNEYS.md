# Visitor Journey Maps

> Journeys below are design scenarios, not measured funnels. Failure states always preserve a usable route and do not require decorative animation.

## 1 · First-time visitor

```mermaid
flowchart LR
  A[Open /] --> B[Resolve local theme and motion]
  B --> C{Intro eligible?}
  C -- no / reduced / Focus --> H[Homepage available]
  C -- yes --> D[Show Skip before preparation]
  D --> E{Graphics ready ≤350ms?}
  E -- yes --> F[Play ≤5s sequence]
  E -- no --> G[Static fallback]
  F --> H
  G --> H
  D -. Skip .-> H
  H --> I[Choose Work, Journal, Lab, or About]
```

Entry: `/`; intention: understand the portfolio. Friction: forced wait, motion, no preference support. Success: hero content and Skip are available immediately and the visitor reaches a destination.

## 2 · Recruiter

```mermaid
flowchart LR
  A[Home or /resume] --> B[Professional positioning]
  B --> C[Featured Work]
  C --> D[Case study]
  D --> E[Résumé]
  E --> F[Contact]
```

Entry can be `/resume` or homepage. Never require the intro/WebGL. On missing PDF, the readable résumé page remains complete. Success: project evidence, experience and contact are reachable by ordinary links.

## 3 · Technical interviewer

```mermaid
flowchart LR
  A[/work] --> B[Project detail]
  B --> C[Architecture section]
  C --> D[Engineering decisions]
  D --> E[Related article]
  E --> F[Contact]
```

Contextual anchors preserve scroll and shareable fragments; relationship absence simply omits the module. Success: the architecture-to-rationale path is legible and direct.

## 4 · Journal reader

```mermaid
flowchart LR
  A[Direct article URL] --> B[Read article]
  B --> C[TOC / section anchor]
  B --> D[Related demo]
  B --> E[Related project]
  D --> F[Return to Journal]
```

Direct deep links bypass intro and preserve the URL. Success: an article is useful without clicking; related items are explicit and published.

## 5 · Lab explorer

```mermaid
flowchart LR
  A[/lab] --> B[Inspect static preview]
  B --> C[Open experiment]
  C --> D{Start demo?}
  D -- yes --> E[Initialize one demo]
  D -- no --> F[Read explanation]
  E --> F
  F --> G[Related project/article]
```

No WebGL initializes for every listing card. Graphics failure returns a static explanation/source link. Success: visitors understand what an experiment does before loading it.

## 6 · Returning visitor

```mermaid
flowchart LR
  A[Open site] --> B[Restore valid local preferences]
  B --> C[Bypass intro]
  C --> D[Latest Journal or Work]
  D --> E[/now or /changelog]
```

Storage failure falls back to defaults without blocking the page. Success: theme remains chosen where storage allows and current material is discoverable.

## 7 · Theme explorer

```mermaid
flowchart LR
  A[Open theme selector] --> B[Preview five modes]
  B --> C[Select a theme]
  C --> D[Keep route, query and scroll]
  D --> E[Continue reading or exploring]
```

Focus is functional and static; reduced motion keeps its policy. Success: selection changes presentation only.

## 8 · Command palette user

```mermaid
flowchart LR
  A[Visible Search or Ctrl/Cmd+K] --> B[Type query or browse groups]
  B --> C{Command or content?}
  C --> D[Execute allowlisted action]
  C --> E[Open published result]
  D --> F[Announce result / close]
  E --> G[Preserve destination URL]
```

Palette handles only typed, allowlisted actions. Text-editing contexts retain shortcuts. Success: keyboard and visible-button users can reach equivalent results.

## 9 · Contact visitor

```mermaid
flowchart LR
  A[Relevant project/about] --> B[/contact]
  B --> C[Validate labeled form]
  C --> D{Submission accepted?}
  D -- yes --> E[Accessible confirmation]
  D -- no --> F[Inline error; keep safe input]
```

Use clear required-field errors and no deceptive success. Success: visitor can submit or use an approved direct contact method.

## 10 · Administrator publishing

```mermaid
flowchart LR
  A[Access + role verification] --> B[Portfolio Studio dashboard]
  B --> C[Create/edit draft]
  C --> D[Validate and save revision]
  D --> E[Authenticated preview]
  E --> F{Ready?}
  F -- no --> C
  F -- yes --> G[Publish with audit]
  G --> H[Invalidate relevant public cache/index]
  H --> I[Published page and activity]
```

Access denied or service errors do not leak private draft data. Success: public content refresh and audit entry correspond to the publish action.
