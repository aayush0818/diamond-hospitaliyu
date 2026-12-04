# Homepage Media and Motion Refinement

## Asset mapping

- **Hero:** use the uploaded MP4, trimmed to its first 20 seconds. It will autoplay muted, loop, play inline, and fill the entire desktop and mobile hero with `object-cover`; no borders or letterboxing will appear. The crop will keep the strongest central action visible despite the portrait source.
- **Philosophy:** use `image-2.png` as the section image.
- **Occasion background:** use `image-3.png` as the persistent full-section background.
- **Occasion cards:**
  - Weddings — `image-4.png`
  - Corporate — `image-5.png`
  - Private — `image-6.png`
  - Community — `image-7.png`
  - Large Scale — `image-8.png`
- Remove **Destination** from the homepage Occasion sequence and from the Occasion page.
- Store all supplied media through the project asset flow rather than committing large binaries.

## Homepage refinements

### Hero
- Replace the still image with the 20-second video segment.
- Preserve the approved hero copy and header structure exactly.
- Keep the current elegant text entrance and scroll handoff, but drive the subtle zoom on the video layer.
- Add a still poster for loading and reduced-motion users so the first screen never flashes blank.

### Philosophy
- Recompose this as a restrained image-led section, not a full-screen block.
- The image enters at approximately 80% of the available width/height with visible surrounding dark space.
- As the section reaches the viewport, scroll progress smoothly expands the image from 80% to full bleed while the overlay and centred copy remain calm and readable.
- Keep only the approved line reveal and a very slight image scale; no extra decorative effects.
- Reduced motion shows a stable, readable full-width composition without the expansion.

### Range photography
- Audit every category against its label and remove mismatched or visibly reused imagery.
- Create a coherent set of nine realistic, editorial catering photographs: Indian Classics; Regional Kitchens with Gujarati, Maharashtrian and Sindhi cues; Asian Wok; Italian; Mediterranean; Indian Street Food; Modern Indian; Jain & Satvik; Desserts.
- Keep all scenes vegetarian, event-service appropriate, naturally lit, and free from invented logos, text, alcohol, meat, distorted utensils, impossible food, or generic AI styling.
- Use consistent colour grading, camera quality, serving ware, and composition so the set feels photographed for one luxury hospitality brand.
- Preserve the premium split layout and anchored blur/crop transition; only replace incorrect media and refine the transition timing.

### Scale — cinematic particle rebuild
- Replace the current visible ring/table geometry with a polished full-bleed WebGL particle composition.
- Begin with a small, precise constellation suggesting one place setting; particles then reorganise through the approved counts into increasingly complex table clusters, guest flows, service paths, kitchen zones, and finally a dense event-scale field.
- Make each stage a true morph rather than simply enlarging one object. Use seeded positions so transitions are smooth and deterministic.
- Coordinate camera depth, focus, density, gold intensity, burgundy undertones, and environmental darkness with scroll progress. Keep the number and label secondary to the visual.
- Use soft trails and restrained glow, not obvious dots, wireframes, gimmicky icons, or a “tech demo” look.
- Retain all approved count stages and the verification note for `1,00,000+`.
- On mobile and reduced motion, render elegant stepped still states rather than expensive continuous WebGL.

### Occasion — refined photographic card stack
- Keep the left eyebrow, heading, and CTA fixed while the right-hand story advances.
- Build five substantial photographic cards from the supplied images. Each new card rises naturally, settles over the previous card, and remains in the stack; underlying cards recede slightly in scale, depth, and brightness without disappearing.
- Use measured overlaps, restrained shadows/hairlines, stable card dimensions, and no entrance gimmicks.
- Crossfade the persistent `image-3.png` background treatment with each active card’s corresponding image, using slow eased transitions and progressive darkening so the text remains legible.
- Remove inline top-position hacks and drive stacking from measured scroll progress so cards do not jump or overlap incoherently across viewport sizes.
- On mobile, keep the same narrative with simpler sticky cards and no nested pinning.

## Supporting-page consistency

- Update `/occasion` to the same five categories and supplied photography; remove Destination there as well.
- Keep all approved copy, leadership details, contact restrictions, palette, restrained typography, and official logo handling unchanged.
- Do not alter unrelated homepage sections.

## Technical details

- Extend the existing post-hydration GSAP/ScrollTrigger runtime for the Philosophy expansion and Occasion choreography.
- Rebuild the existing React Three Fiber Scale scene with morphable buffer geometry, GPU-friendly point rendering, deterministic stage targets, and scroll-linked interpolation.
- Keep plugin setup navigation-safe and refresh measurements after route changes and media loading.
- Respect the one-pinned-sequence-per-screen rule, and clean up all timelines, listeners, and WebGL work on navigation.

## Verification

- Check desktop and mobile framing for the portrait hero video; confirm no borders appear and text remains readable throughout the loop.
- Verify the video loops at 20 seconds, remains muted, and has a working poster/fallback.
- Exercise the Philosophy 80%→100% expansion in both scroll directions.
- Review all nine Range images individually for category accuracy, visual continuity, and visible generation defects.
- Scroll through every Scale stage and confirm smooth morphs, legible labels, stable performance, and graceful reduced-motion/mobile fallbacks.
- Verify all five Occasion cards stack in order, activate the correct imagery, and remain coherent on desktop and mobile.
- Recheck `/` and `/occasion` for console errors, broken media, overlaps, and accessibility issues.
