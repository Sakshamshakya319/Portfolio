# Progressive Enhancement

Server-rendered portfolio content and ordinary links are the baseline. JavaScript enhances theme selection, modal navigation, query filtering, palette, forms, and opted-in demos. Do not claim the enhancements work when JavaScript is disabled; ensure essential portfolio information and contact route remain readable.

| Failure/preference | Behavior |
|---|---|
| JS unavailable/error | Server content, route links, static motif, non-enhanced navigation where possible |
| WebGL unavailable/context loss | Static SVG/CSS/image + explanation; restore route and content |
| Storage unavailable | Default theme/preferences in memory; no blocking/repeated prompt |
| Font fails | System fallbacks with compatible line wrapping |
| Image fails | Alt/caption and reserved dimensions; content remains |
| Network limited | Text/metadata first; defer optional media and demo |
| Demo fails | Explain, offer static output/source link, preserve controls/context |
| Search request fails | Local route commands and browse links remain usable |
| Animation driver fails | Content appears immediately without waiting |

No runtime capability decision or responsive layout change triggers D1/Worker requests. Preserve Cloudflare cacheability; do not add paid rendering/transform dependencies or R2.
