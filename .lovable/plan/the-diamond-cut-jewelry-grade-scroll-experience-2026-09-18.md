# The Diamond Cut — jewelry-grade scroll experience

## Direction

Replace the current generic `/table/diamond-cut` chapter page with a dedicated cinematic story. The diamond remains intact, centered, and premium throughout; six changes in orientation and light reveal the six facets of Diamond Hospitality.

The uploaded diamond image is a visual-quality reference only. The uploaded video is an interaction reference only. Neither reference will be embedded in the finished page.

## 1. Real diamond asset and rendering

- Remove the existing procedural cylinder-and-cone diamond from this experience.
- Source and verify a compact, redistributable CC0 round-brilliant GLB with dense triangular crown and pavilion faceting. Validate its geometry, license, file size, and appearance before wiring it into the page.
- Normalize the imported model without altering the shared source scene, preserving its true round-brilliant proportions.
- Replace the model’s material with a jewelry-focused refractive treatment: neutral ice-white body, high IOR, transmission, Fresnel-weighted reflections, sharp cool highlights, subtle internal color separation, and no gold tint on the stone.
- Light it with a local studio environment made from cool white and silver-blue area reflections. Add one restrained moving light sweep for the continuous glint; no neon bloom, gold mandala treatment, or mood-ring color shifts.
- Keep rendering bounded: capped pixel density, compact model, no unnecessary shadows, and rendering paused while offscreen.
- If no suitable CC0 model survives visual review, use the approved fallback rather than fake it: produce a transparent pre-rendered WebM/frame sequence and scrub it with the same page choreography. Do not return to procedural low-poly geometry.

## 2. Page structure

- Open with a quiet dark introduction: `THE DIAMOND CUT`, a short statement explaining that every occasion is shaped by six connected facets, and a restrained scroll cue.
- Follow with one long scroll chapter containing a viewport-height sticky stage. The diamond stays center-stage while six full-viewport copy sections pass it.
- On wide screens, place copy alternately beside and partially behind the diamond while preserving clear reading space. On smaller screens, keep the gem in a stable upper stage and the copy below it without nested pinning.
- Close with the diamond at rest and fully clear, followed by:
  - `FOOD · PEOPLE · PLACE · SCALE · SERVICE · MOMENT`
  - `Together they make DIAMOND.`
- Keep the existing site header, footer, route URL, and required route metadata.

## 3. Six facet chapters

Use the supplied order and wording without adding unsupported claims:

1. **FOOD** — What goes on the table: cuisine, menus, live stations, desserts.
2. **PEOPLE** — Chefs, service teams, captains, planners, operations.
3. **PLACE** — The venue: intimate spaces to hotels, destinations, large grounds.
4. **SCALE** — Small gatherings to massive events: infrastructure, staff, logistics.
5. **SERVICE** — Setup, timing, presentation, guest service, execution.
6. **MOMENT** — The wedding, celebration, occasion, milestone itself.

Each chapter gets a compact number, title, one concise explanation, and a fine rule/callout tied visually to the highlighted facet region. Accent color belongs to the callout, chapter background, or typography—not the gem.

## 4. Scroll choreography

- Drive one continuous normalized progress value across the six viewport chapters.
- Give every chapter a deliberate camera and stone target: rotation, tilt, framing, and slight zoom. Interpolate continuously with frame-rate-independent damping so movement remains slow and cinematic in both scroll directions.
- Add a very slow idle rotation independent of scroll, subtle enough that the scroll-directed orientation still leads.
- As each chapter reaches the viewport center:
  - settle the diamond toward that chapter’s orientation;
  - bring one surface facet cluster into the key light;
  - introduce a restrained internal highlight/callout glow near that cluster;
  - fade the previous copy out and the new copy in with overlapping, eased timing.
- Keep the diamond whole. No opening, exploding, detachable facets, snapping, or literal door motion.
- The final chapter eases into the closing orientation, removes the individual facet emphasis, and restores full neutral clarity.

## 5. Facet spotlight system

- Identify six stable model-space facet regions after inspecting the GLB geometry.
- Add lightweight highlight overlays or shader masks that follow those regions as the stone rotates.
- Only one cluster is emphasized at a time. Highlights remain translucent and physically integrated, not painted opaque polygons.
- Use a thin DOM callout line anchored from the active chapter toward the corresponding screen-space region; hide or simplify the line when it would cross copy or the gem.
- Preserve the stone’s cool white/silver appearance while using restrained vermilion and olive only in surrounding labels, rules, and background transitions.

## 6. Fallbacks and accessibility

- Reduced motion: show a high-quality still diamond with the six chapters in a readable stepped layout; no sticky scrub, idle spin, or glint loop.
- Phones and weak/no-WebGL devices: use the same polished still fallback by default unless the real-time scene proves stable within the mobile performance budget.
- While the model loads, show the reference-quality still treatment and a visible lit stage rather than a blank canvas.
- Keep all text as accessible HTML, preserve semantic heading order, and make the experience fully legible without WebGL.

## Technical details

- Build a dedicated client-only Diamond Cut scene with React Three Fiber and `useGLTF`; keep `<Suspense>` inside the Canvas.
- Extend the existing post-hydration GSAP/ScrollTrigger runtime with a route-specific progress controller and copy transitions. Refresh measurements after model/media load and route navigation; clean up all triggers and listeners on navigation.
- Use Three.js material hooks or a focused custom shader only for Fresnel/dispersion and the active-facet mask. Avoid a heavy post-processing stack; a restrained CSS/DOM glint or one lightweight shader pass is preferred.
- Keep semantic design tokens for page styling and preserve the established Playfair Display/Satoshi hierarchy at restrained sizes.
- Retire or isolate the old procedural `DiamondScene` so this page cannot accidentally render the cartoon-like version.

## Verification

- Inspect the sourced model at full size before integration: dozens of facets, correct brilliant silhouette, no visible topology errors, and verified CC0 license.
- Scroll all six chapters forward and backward on desktop; confirm continuous orientation changes, one active facet emphasis, synchronized copy, stable sticky positioning, and the final resting frame.
- Verify mobile and reduced-motion layouts remain readable and visually polished without expensive animation.
- Test model loading, fallback behavior, resizing, direct navigation, and client-side navigation.
- Capture desktop and mobile screenshots and check for blank canvas, hydration warnings, media failures, text collisions, weak contrast, and console errors.
