# Font Licenses, Hosting & Loading Strategy

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.4)  
> **Parent Architecture:** [docs/design/system/TYPOGRAPHY_SYSTEM.md](TYPOGRAPHY_SYSTEM.md)  

---

## 1. Zero-Runtime External Requests & Edge Performance

The Living Portfolio strictly adheres to an **Autonomous Edge Architecture**. 

- **No Google Fonts API Calls:** Zero runtime HTTP requests to `fonts.googleapis.com` or `fonts.gstatic.com`.
- **Privacy & GDPR Compliance:** Self-hosting font files from the same origin eliminates cross-origin tracking, third-party cookies, and external DNS lookups.
- **Edge Cache Optimization:** Font files are served directly from Cloudflare Workers edge nodes via immutable caching (`Cache-Control: public, max-age=31536000, immutable`).
- **Cumulative Layout Shift (CLS):** Prevented through precise `@font-face` metric overrides (`size-adjust`, `ascent-override`, `descent-override`), guaranteeing $\text{CLS} < 0.05$.

---

## 2. Font Licensing Verification & Legal Matrix

Every font selected for the Living Portfolio is verified to be 100% open-source, commercially permissible, and royalty-free for self-hosted web delivery:

| Font Family | Author / Foundry | License | Commercial Web Hosting | Distribution Rights | Modification Rights |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Space Grotesk** | Florian Karsten | SIL Open Font License 1.1 (OFL) | Permitted | Permitted with OFL text | Permitted under reserved font name rules |
| **Inter** | Rasmus Andersson | SIL Open Font License 1.1 (OFL) | Permitted | Permitted with OFL text | Permitted |
| **Newsreader** | Production Type | SIL Open Font License 1.1 (OFL) | Permitted | Permitted with OFL text | Permitted |
| **JetBrains Mono** | JetBrains | Apache License 2.0 | Permitted | Permitted with Apache notice | Permitted |

*Note: In compliance with license terms, full license texts will be placed alongside font binaries in `public/fonts/licenses/` when assets are added in Task 1.5.*

---

## 3. Directory Structure & Asset Specifications

In Task 1.5, font assets will be organized in modern **WOFF2** (Web Open Font Format 2) container format, providing superior Brotli compression ($\approx 30-50\%$ smaller than WOFF):

```
public/
└── fonts/
    ├── space-grotesk/
    │   ├── space-grotesk-latin.woff2          (~28 KB, variable weight 300-700)
    │   └── space-grotesk-latin-ext.woff2      (~14 KB)
    ├── inter/
    │   ├── inter-latin.woff2                  (~34 KB, variable weight 100-900, slant)
    │   └── inter-latin-ext.woff2              (~18 KB)
    ├── newsreader/
    │   ├── newsreader-opsz-latin.woff2        (~38 KB, variable opsz 6-72, weight 200-800)
    │   ├── newsreader-italic-latin.woff2      (~36 KB, variable opsz 6-72, italic)
    │   └── newsreader-latin-ext.woff2         (~20 KB)
    ├── jetbrains-mono/
    │   ├── jetbrains-mono-latin.woff2         (~32 KB, variable weight 100-800)
    │   └── jetbrains-mono-italic-latin.woff2  (~30 KB)
    └── licenses/
        ├── OFL-SpaceGrotesk.txt
        ├── OFL-Inter.txt
        ├── OFL-Newsreader.txt
        └── Apache-JetBrainsMono.txt
```

---

## 4. CSS `@font-face` Declarations & Loading Policy

### Variable Font Axes Specifications:
- `Space Grotesk`: Variable Weight axis (`wght` 300 to 700).
- `Inter`: Variable Weight axis (`wght` 100 to 900), Slant (`slnt` -10 to 0).
- `Newsreader`: Variable Weight axis (`wght` 200 to 800), Optical Size axis (`opsz` 6 to 72), Italic (`ital` 0 to 1).
- `JetBrains Mono`: Variable Weight axis (`wght` 100 to 800), Italic (`ital` 0 to 1).

### Specification for CSS `@font-face`:

```css
/* Space Grotesk Variable */
@font-face {
  font-family: 'Space Grotesk';
  font-style: normal;
  font-weight: 300 700;
  font-display: swap;
  src: url('/fonts/space-grotesk/space-grotesk-latin.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}

/* Inter Variable */
@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
  src: url('/fonts/inter/inter-latin.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}

/* Newsreader Variable (Roman & Optical Sizing) */
@font-face {
  font-family: 'Newsreader';
  font-style: normal;
  font-weight: 200 800;
  font-display: swap;
  src: url('/fonts/newsreader/newsreader-opsz-latin.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}

/* JetBrains Mono Variable */
@font-face {
  font-family: 'JetBrains Mono';
  font-style: normal;
  font-weight: 100 800;
  font-display: swap;
  src: url('/fonts/jetbrains-mono/jetbrains-mono-latin.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
```

---

## 5. Zero-CLS Metric Overrides & Preload Strategy

When custom fonts swap in via `font-display: swap`, system fallbacks often have mismatched glyph bounding boxes, triggering text reflows and Cumulative Layout Shift (CLS).

To achieve $\text{CLS} = 0.00$, the design system defines fallback `@font-face` rules with calculated metric adjustments:

```css
/* Inter Fallback Font Metrics Override */
@font-face {
  font-family: 'Inter-Fallback';
  src: local('Arial');
  ascent-override: 90.44%;
  descent-override: 22.56%;
  line-gap-override: 0.00%;
  size-adjust: 107.56%;
}

/* Newsreader Fallback Font Metrics Override */
@font-face {
  font-family: 'Newsreader-Fallback';
  src: local('Georgia');
  ascent-override: 84.12%;
  descent-override: 21.05%;
  line-gap-override: 0.00%;
  size-adjust: 102.30%;
}
```

### Next.js HTML `<link rel="preload">` Architecture:
Critical above-the-fold display and body fonts (`space-grotesk-latin.woff2` and `inter-latin.woff2`) are preloaded in the root HTML `<head>` with `crossOrigin="anonymous"`:
```html
<link
  rel="preload"
  href="/fonts/space-grotesk/space-grotesk-latin.woff2"
  as="font"
  type="font/woff2"
  crossorigin="anonymous"
/>
<link
  rel="preload"
  href="/fonts/inter/inter-latin.woff2"
  as="font"
  type="font/woff2"
  crossorigin="anonymous"
/>
```
Secondary fonts (`newsreader` and `jetbrains-mono`) are loaded on-demand when visiting journal articles or lab experiment routes, preserving lean initial bundle weight ($< 65\text{ KB}$ initial font payload).
