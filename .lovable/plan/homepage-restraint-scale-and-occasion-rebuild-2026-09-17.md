# Homepage restraint, Scale, and Occasion rebuild

## Typography and hero

- Reduce the homepage display scale as a system, not with isolated fixes: hero, Range, Live Table, About, Testimonials, Occasion, and final CTA will use a controlled editorial hierarchy with comfortable line lengths and no viewport-dominating headings.
- Keep body copy and labels clearly readable; retain the existing serif/sans pairing and current cream, charcoal, burgundy, and muted-gold palette.
- Simplify the hero composition while preserving the approved wording:
  - keep the two small top labels;
  - keep `MADE FOR THE OCCASION.` as the only dominant statement, at a materially smaller size;
  - move the paragraph and two links into one quiet bottom rail;
  - increase negative space around the headline and remove the stacked, boxed-in feeling.
- Keep the full-bleed video and restrained video zoom; no extra entrance effects or additional copy.

## Scale — complete replacement

Replace the existing faint particle field and oversized number treatment with a legible, cinematic top-down hospitality build.

- Begin with one precisely drawn round table and place settings, composed from fine luminous strokes and small solid marks rather than a cloud of dots.
- As scroll advances, the scene reorganises through the approved seven counts: tables duplicate into ordered clusters, aisles appear, service routes move through the plan, kitchen zones establish at the perimeter, and the final stage resolves into a dense event floor.
- Use depth, camera travel, focus, controlled gold light, and restrained burgundy accents to make each stage visibly different while remaining elegant and architectural.
- Keep the count and stage label compact in a fixed editorial rail; they support the scene rather than overpower it.
- Make transitions continuous and deterministic, with no random spinning, scattered points, or tech-demo appearance.
- End on the approved line and CTA after the final field settles.
- Mobile and reduced-motion users receive designed stepped plan views with the same stages and no expensive pinning.

## Occasion — constant background and true visible stack

- Use the supplied outdoor reception image as the sole, constant background for the entire section. Remove all card-driven background swaps.
- Keep the left title and CTA fixed and reduce their size to match the revised hierarchy.
- Rebuild the right side as five substantial landscape editorial cards with a consistent image area, number, title, and concise copy.
- Each incoming card rises into one shared stack position. Earlier cards remain visibly layered above it through exposed top headers, small vertical offsets, and restrained depth changes; they never become fully hidden or nearly black.
- The active card remains fully readable while earlier cards keep enough image/header detail to make the accumulated stack obvious.
- Use measured scroll progress for arrival, settle, and depth. Remove the current large empty gaps, opacity collapse, aggressive darkening, and per-card background transition.
- On mobile, use a simpler sticky stack with exposed card headers and stable dimensions so cards never overlap incoherently.

## Supporting polish

- Rebalance vertical spacing after the smaller type pass so sections still feel substantial rather than sparse.
- Keep Range and Live Table structurally unchanged, only correcting their heading proportions to the new editorial scale.
- Preserve approved copy, supplied imagery, official logo placement, and all existing content restrictions.

## Technical details

- Replace the current Scale particle implementation with a purpose-built React Three Fiber scene using deterministic instanced geometry and scroll-linked camera/stage interpolation.
- Simplify the Occasion GSAP logic to animate card position, scale, and depth only; remove image crossfade handling entirely.
- Keep all motion post-hydration, navigation-safe, cleaned up on route changes, and compatible with reduced motion.

## Verification

- Check the full homepage at desktop and mobile sizes for balanced type, clean wrapping, and adequate negative space.
- Scroll every Scale stage in both directions and confirm each spatial transformation is visually distinct and readable.
- Scroll all five Occasion cards and confirm the background never changes, previous cards remain visibly stacked at the top, and no card disappears.
- Verify reduced-motion layouts, hero video framing, links, overlaps, console errors, and rendering performance.
