# Theme Persistence & Hydration Strategy

> **Project:** Living Portfolio  
> **Brand Identity:** Always Building  
> **Status:** Implementation-Ready Specification (Task 1.5)  
> **Parent Architecture:** [docs/design/experiences/THEME_ENGINE_SPECIFICATION.md](THEME_ENGINE_SPECIFICATION.md)  

---

## 1. The Core Engineering Challenge: Flash of Incorrect Theme (FOUC)

In server-rendered modern applications (Next.js App Router on Cloudflare Workers), client preferences stored exclusively in `localStorage` are invisible to the server during initial HTML generation.

If unhandled, the server delivers HTML configured for the default theme (Obsidian). When the client hydrates and reads `localStorage`, an abrupt visual flash occurs as the background, typography, and borders snap to the user's preferred theme (e.g. Canvas ivory). 

Conversely, naive server-side cookie approaches can fragment Cloudflare edge caching, forcing dynamic SSR invocations on every request and ballooning Worker CPU execution.

---

## 2. Technical Evaluation of Persistence Models

| Persistence Model | First-Paint Consistency | Cloudflare Edge Cacheability | React Hydration Safety | Server CPU Overhead | Privacy & Storage Reliability | Implementation Complexity |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Option 1: Pure LocalStorage** | High Risk of FOUC | **Optimal (100% Cacheable)** | Requires suppression | Zero (Static HTML) | Cleared on privacy mode | Moderate |
| **Option 2: Pure Cookie Server-Side** | Zero FOUC | **Severely Degraded (Varies by Cookie)**| Safe | **High (Dynamic SSR per request)** | Cookie restrictions / GDPR banner | High |
| **Option 3: Hybrid Inline Script + LocalStorage (Recommended)** | **Zero FOUC (Synchronous `<head>`)** | **Optimal (100% Cacheable)** | **100% Hydration Match** | **Zero (Completely Static Edge Cache)**| Exempt from tracking; private | Low / Clean |

---

## 3. Recommended Architecture: Synchronous Early Script Pattern

The Living Portfolio adopts **Option 3: Synchronous Inline Script Pattern**, which is the gold standard for high-performance static edge applications:

```mermaid
sequenceDiagram
    participant Cloudflare as Cloudflare Edge Cache
    participant Browser as Browser Parser
    participant Script as Synchronous <script> in <head>
    participant DOM as <html data-theme="...">
    participant Hydration as React 19 Hydration

    Cloudflare->>Browser: Return Static Cached HTML (Publicly Shared)
    Note over Browser: Parse HTML stream begins
    Browser->>Script: Execute blocking inline script (<2ms)
    Script->>Script: Try localStorage.getItem('lp_theme')
    alt Found valid theme (e.g. 'canvas')
        Script->>DOM: document.documentElement.setAttribute('data-theme', 'canvas')
    else Storage empty or disabled
        Script->>DOM: document.documentElement.setAttribute('data-theme', 'obsidian')
    end
    Note over Browser: First Paint executes with correct data-theme!
    Browser->>Hydration: React App hydrates seamlessly
    Note over Hydration: React observes existing data-theme; zero mismatch!
```

### The Inline Script Implementation Contract:

```html
<!-- Injected synchronously in Root Layout <head> before any CSS/body render -->
<script>
  (function() {
    try {
      var validThemes = ['obsidian', 'canvas', 'terminal', 'blueprint', 'focus'];
      var storedTheme = localStorage.getItem('lp_theme');
      var theme = validThemes.indexOf(storedTheme) !== -1 ? storedTheme : 'obsidian';
      document.documentElement.setAttribute('data-theme', theme);
    } catch (e) {
      document.documentElement.setAttribute('data-theme', 'obsidian');
    }
  })();
</script>
```

---

## 4. Edge Cases & Failure Recovery Matrix

| Scenario | System Behavior & Fallback Mechanism |
| :--- | :--- |
| **Browser Storage Disabled (Private / Incognito)** | `try...catch` traps `SecurityError`. Engine defaults gracefully to `'obsidian'`. Active session state is retained in memory. |
| **Corrupted or Invalid Theme String in Storage** | Whitelist validation (`validThemes.indexOf(stored) !== -1`) rejects invalid input (e.g. `'hacked'` or old v1 string) and falls back to `'obsidian'`. |
| **Theme Key Migrated or Renamed in Future Version** | Whitelist check immediately catches legacy IDs and transparently sets the updated canonical ID in storage. |
| **User Clears Storage Mid-Session** | Zustand in-memory state continues uninterrupted until page reload, at which point the default theme loads cleanly. |
| **Multi-Tab Synchronization** | The window `storage` event listener listens for `'lp_theme'` changes across tabs. If Tab 1 switches to `'terminal'`, Tab 2 synchronizes instantly without reload: |

```typescript
// Multi-Tab Synchronization Listener
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === 'lp_theme' && event.newValue) {
      if (isValidTheme(event.newValue)) {
        useThemeStore.getState().setTheme(event.newValue as ThemeId, false);
      }
    }
  });
}
```
