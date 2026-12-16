# Animation sources

All components below are free/open-source and installed as source code in this repository. No paid memberships or licence keys are used.

| Component | Source | Location |
|---|---|---|
| SplitText | React Bits (free) — `SplitText-TS-TW`, adapted for fallback visibility | `src/components/ui/SplitText.tsx` |
| Animation engine | Motion (`motion/react`) | dependency |
| Scroll text/timelines | GSAP 3.13 + ScrollTrigger + SplitText + `@gsap/react` | dependency |
| Smooth scroll | Lenis, synced to ScrollTrigger | dependency |

Motion ownership: GSAP for the scroll-linked collection stack, Motion for carousel and interface transitions, Lenis as the only smooth scroller. The historical SplitText component remains in the repository but is not used by the redesigned pages.

The ECO series collection thumbnail (`ecommerce_catalog/images/eco-series-editorial.png`) was generated with OpenAI image generation using KRIVETY ECO product photographs as references. It is editorial imagery, not a product listing photograph.

The Kia series collection thumbnail (`ecommerce_catalog/images/kia-series-editorial.png`) was generated with OpenAI image generation using KRIVETY Kia product photographs as references. It is editorial imagery, not a product listing photograph.
