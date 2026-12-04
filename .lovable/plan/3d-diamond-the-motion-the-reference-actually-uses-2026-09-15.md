# 3D diamond + the motion the reference actually uses

I re-audited amritpalace.com properly this time — the live HTML, its stylesheet and every animation script it loads. Here is what it genuinely does, what we are missing, and what replaces the gift card.

## What the reference does (verified, not guessed)

- Smooth scrolling (Lenis) — we have it.
- Letter-by-letter fade-in on headings when they scroll into view, and the same letter fade replayed on hover over buttons — we have it.
- **The "3D gift card" is a looping animation inside a card that follows the pointer** as you move across it — that whole block is what we are replacing.
- **About page signature move: the small image in the hero grows into a full-screen image**, driven by scroll position, using GSAP's Flip technique — we do not have this.
- **Pinned sticky sections**, including one that sticks to the full viewport while content passes it — we only partly have this.
- A **draggable slide-and-paginate carousel** for the catering cards.
- Review marquee — we have it.
- Scroll-driven image scale/parallax on the drinks and full-size sections — we have it.
- Small hover physics on buttons: the frame grows a little and the whole button scales up ~2%; links fade to the gold accent.

## 1. The 3D diamond (replaces the gift card block)

A real rotating diamond in the section where they put the gift card.

- Faceted brilliant-cut diamond in glassy, gold-lit material against the deep ink background.
- Turns slowly on its own and **tilts toward the pointer as it moves across the card** — the same pointer-follow feel as the reference, but in actual 3D.
- Drag to spin it, release and it eases back to its idle turn; it also nudges forward slightly while that section is scrolling past.
- Copy beside it keeps "share the experience" but written around the brand mark instead of gift cards.
- Phones and reduced-motion visitors get a still, lit diamond image so nothing stutters.

## 2. The missing animations

- **Hero image grows to full screen** — on About, the small story image in the hero expands smoothly into a full-bleed image as you scroll, exactly as the reference does. Same move reused for the Home "rooted in experience" image.
- **Pinned scenes** — the spirit-of-dining scene and the catering service list hold in place while their content advances, then release.
- **Sticky stacked cards** — the four catering service formats stack and overlap while scrolling instead of listing past.
- **Draggable carousel with pagination** — the review and service carousels get drag, a progress indicator, and a "drag" cursor hint.
- **Button micro-hovers** — matching the reference: the button frame expands and the button lifts and scales slightly; links fade to gold.
- **Header that recolours per section** — the fixed header flips between ivory and ink based on the section under it, so it is never lost against the background.
- **Horizontal dish strip** — a row of signature dishes on Home that travels sideways while the page scrolls down.
- **Counting numbers** — years, guests served and events catered tick up when they enter view.
- **Hover image preview** — hovering a dish row floats a small photo of that dish near the cursor.
- **Marquee reacts to scroll speed** — it accelerates and flips direction with the scroll instead of running at a fixed pace.

## Technical notes

- 3D: `three`, `@react-three/fiber@^9`, `@react-three/drei@^10` (React 19 majors), mounted client-side only. Procedural brilliant-cut geometry from `BufferGeometry` with flat shading, `MeshPhysicalMaterial` (transmission, IOR ~2.4, slight dispersion tint), local `Environment`/`Lightformer` lighting — no CDN HDR presets. `dpr` capped at 1.5, no post-processing, `frameloop="demand"` when idle, `<Suspense>` inside the Canvas.
- Motion: extend the existing GSAP + ScrollTrigger + Lenis runtime in `src/components/motion.tsx`; add the `Flip` plugin for the image-to-fullscreen move (`Flip.getState` on the hero thumbnail → `Flip.from` to the full-bleed target on a scrubbed ScrollTrigger, rebuilt on resize), ScrollTrigger `pin`/`scrub` timelines for pinned scenes, `quickTo` for pointer-follow, and `ScrollTrigger.observe` for marquee velocity. All of it still registered after hydration and skipped entirely under `prefers-reduced-motion`.
- New components: `Diamond3D`, `ScrollFlipImage`, `StickyStack`, `HorizontalStrip`, `CountUp`, `HoverImage`, plus carousel drag/pagination on the existing Embla setup.
- Verified with Playwright at desktop and mobile widths and a reduced-motion pass, checking console for hydration and WebGL errors.
