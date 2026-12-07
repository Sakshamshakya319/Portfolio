# Apple Welcome Experience Research

> **Research date:** 2026-11-29 · **Purpose:** Learn interaction principles; do not reproduce Apple assets or sequence.

## Evidence and interpretation

Apple's public setup guides establish that iPhone and iPad setup begins with a Hello screen in multiple languages, followed by user-directed setup. The same guide documents VoiceOver and Zoom activation from that initial screen. The guide does **not** specify a fixed animation length, a universal lettering animation, or that all iPhone and iPad software versions behave identically. Those details are intentionally not inferred from the setup guide.

Apple's Mac setup guide describes Setup Assistant as a sequence of steps for language, migration, accessibility, network, account, and settings, then a welcome message when setup is complete. It is a guided utility flow, not evidence that every Mac uses the same opening animation as iPhone/iPad.

Apple's macOS Monterey-era guide describes a separate **Hello screen saver** that writes “hello” in 34 languages in a fresh animation, with a font inspired by the original Mac. A screen saver is distinct from first-boot Setup Assistant. Contemporary reporting on iOS 15 described a multilingual welcome animation on first launch after upgrade; treat this as version-specific secondary reporting, not a universal current behavior.

## Source observations

| Source / version context | Verified observation | Design principle we may apply | Limits |
| --- | --- | --- | --- |
| [Apple: Set up iPhone or iPad](https://support.apple.com/en-us/105132), support page consulted 2026-11-29 | The powered-on device shows “Hello” in many languages; instructions follow. VoiceOver and Zoom can be enabled at this point. | Welcome should establish tone while making access and control available from the start. | Page is shared across device generations and does not give a motion specification. |
| [Apple: Set up MacBook Air](https://support.apple.com/guide/macbook-air/set-up-your-mac-apd831707cb3/mac), current online guide consulted 2026-11-29 | Setup Assistant guides through language, data migration, accessibility, network and account settings; a final welcome message indicates readiness. | Progressive disclosure makes a complex setup manageable. | Not equivalent to a portfolio splash or the iPhone Hello screen. |
| [Apple: New features on iMac, macOS Monterey guide](https://support.apple.com/guide/imac/new-features-on-your-imac-apd07d671600/2021/mac/12) | Hello screen saver writes “hello” in 34 languages using a fresh animation and a font inspired by the original Mac. | Typography and cultural breadth can make a simple greeting memorable. | This is a screen saver description, not the initial-setup timeline. |
| [9to5Mac: iOS 15 first-launch Hello report](https://9to5mac.com/2021/06/07/your-iphone-now-says-hello-on-first-launch-of-ios-15/), 2021 | Reports a Hello-style multilingual animation associated with first launch of iOS 15. | A return visit can be treated differently from first use. | Secondary, version-specific reporting; it does not establish current behavior across devices. |
| [Apple: iPad setup and accessibility guide](https://support.apple.com/en-euro/guide/ipad/ipad995bb83d/27/ipados/27), versioned guide consulted 2026-11-29 | Describes device setup and an accessibility shortcut for VoiceOver. | Accessibility entry should be available before a decorative experience begins. | Setup UI varies by hardware and OS; this guide is not a visual capture of all versions. |

## Research conclusions

1. Treat device family and OS version separately; do not describe “Apple Hello” as one invariant sequence.
2. The strongest transferable ideas are a restrained welcome, legible progressive disclosure, language-aware presentation, and access to controls before users commit.
3. Accessibility controls and user agency are part of the opening, not afterthoughts.
4. We cannot verify a single Apple animation duration or exact stroke-tracing behavior from the cited official sources. The portfolio timeline below is original and is not based on an asserted Apple timing.

## Original application

Use an illuminated origin point and geometric construction rather than lettering that imitates Apple's Hello script. Keep the primary words in the portfolio's own typography system. Let the visitor skip immediately; use English copy by default and provide static meaning even when the scene is absent. Any multilingual words remain optional and require native-speaker review before production.

**Limitations:** The public sources are setup guides and product documentation, not a complete archive of first-run recordings. This document distinguishes documented behavior from interpretation and leaves undocumented implementation details unclaimed.
