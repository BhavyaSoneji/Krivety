# Animation sources

All components below are free/open-source and installed as source code in this repository. No paid memberships or licence keys are used.

| Component | Source | Location |
|---|---|---|
| SplitText | React Bits (free) — `SplitText-TS-TW`, adapted for fallback visibility | `src/components/ui/SplitText.tsx` |
| Animation engine | Motion (`motion/react`) | dependency |
| Scroll text/timelines | GSAP 3.13 + ScrollTrigger + SplitText + `@gsap/react` | dependency |
| Smooth scroll | Lenis, synced to ScrollTrigger | dependency |

Motion ownership: GSAP for text splitting and scroll timelines, Motion for reveal/interaction, Lenis as the only smooth scroller. Tooltips and blurred card reveals were removed in the redesign; labels are shown directly on the page.
