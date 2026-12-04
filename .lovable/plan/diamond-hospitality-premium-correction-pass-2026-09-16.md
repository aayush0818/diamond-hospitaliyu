# Diamond Hospitality — premium correction pass

Restore the restrained, editorial luxury of the earlier design while keeping the approved content structure. This is a correction pass, not another stylistic reinvention: preserve the cream, charcoal, burgundy and muted-gold system, restore balanced typography, and replace generic scroll effects with deliberate, scene-specific motion.

## Non-negotiable corrections

- Remove the Diamond logo from the hero. The logo belongs in the header and footer only.
- Restore the approved hero copy exactly, including both labels, headline, paragraph, Explore link and Scroll marker.
- Replace oversized display typography with a controlled editorial scale: prominent but never viewport-filling by default, with intentional line breaks and comfortable reading widths.
- Restore the earlier premium serif/sans relationship rather than introducing another font direction. Remove the exaggerated all-caps treatment where it makes the page feel generic.
- Preserve the strongest earlier Range composition and proportions instead of redesigning it again.
- Do not compensate by making type too small; body text, navigation and labels remain clearly readable.

## Header

Rebuild the desktop header as the requested two-tier composition around the centred official mark:

```text
THE HOUSE      THE TABLE      THE OCCASION
                    [MARK]
THE EXPERIENCE   GALLERY   BEYOND      [LET'S PLAN YOUR EVENT →]
```

Use disciplined spacing, fine rules and a compact height. Keep the mark as the visual centre, remove the generic single-line navigation treatment, and preserve a purposeful mobile menu.

## 01. Hero

- Keep the cinematic photograph and remove the large central logo.
- Use the exact supplied text:
  - `SERVING YOUR TABLE SINCE 1981`
  - `DIAMOND HOSPITALITY`
  - `MADE FOR THE OCCASION.`
  - the full approved paragraph
  - `EXPLORE DIAMOND →` and `SCROLL ↓`
- Compose the text with moderate editorial scale and clear hierarchy instead of one enormous headline.
- Build a refined opening sequence: controlled image mask, labels, headline, paragraph and controls; no bouncy or template-like entrances.
- Keep the 90% → 100% scroll handoff and photographic zoom, with a smooth takeover by Philosophy.

## 02. Philosophy

- Rebuild as the quietest scene: full-bleed preparation imagery, dark veil, generous negative space and centred copy.
- Use only a precise line reveal, barely perceptible image breathing and a soft transition into cream.
- Remove decorative motion and oversized type. The scene should feel cinematic and expensive, not theatrical.

## 03. The Range

- Restore the premium anchored-image/list composition and its earlier visual proportions.
- Keep the large left image fixed while the nine categories move on the right.
- Retain blur + crop image transitions, but refine timing and easing so the image change feels optical rather than like a slideshow.
- Use restrained typography, hairlines and one gold active indicator. No extra cards, badges or visual clutter.

## 04. The Live Table

- Recompose the section with a quieter title block and three rigorously symmetrical media panels.
- Give the imagery more presence and reduce competing text.
- Use one simultaneous masked reveal, extremely slow image movement and restrained label motion.
- Keep the live-station list as a precise editorial footer, not a loose text line.

## 05. Scale — replace the dot counter

Replace the current giant number plus random dots with a purpose-built visual sequence.

- Use a full-bleed Three.js scene coordinated by GSAP/ScrollTrigger.
- Build an abstract hospitality system from elegant geometric marks representing tables, place settings, people, staff routes and kitchen/service zones.
- Each approved number advances a genuine spatial stage: intimate table → gathering → venue → operation → city-scale undertaking → dense final field.
- Camera movement, lighting, density, grouping and scene colour evolve continuously; numbers support the visual rather than dominating it.
- Keep the final line and CTA visible at the conclusion.
- Provide a designed 2D stepped version for mobile and reduced-motion users instead of an empty or degraded scene.

## 06. The Occasion — true stacking cards

Rebuild this section to match the requested card behaviour:

- Keep a full-viewport event background with the left statement fixed.
- The right side contains six substantial editorial cards, each with image, title and copy.
- As the user scrolls, one card arrives, settles, and remains while the next card stacks over it; previous cards recede subtly without disappearing.
- The active card drives the full-screen background crossfade and progressive darkening.
- Use GSAP sticky stacking with measured depth, overlap and easing—not a plain list of words.
- On mobile, preserve the stack narrative with simpler sticky cards and no performance-heavy background effect.

## 07–10. Supporting sections

- Rebalance About, Testimonials, Final CTA and Footer to the same controlled type scale and spacing system.
- Keep the approved leadership copy and clearly marked unverified figure.
- Keep testimonials explicitly labelled placeholders, but style them as a refined editorial carousel rather than oversized empty slides.
- Keep the final CTA visually strong without filling the screen with typography.
- Preserve the official uploaded logo unchanged in the footer.

## Motion quality and implementation

- Use GSAP/ScrollTrigger for choreography and Three.js/WebGL only where it materially improves Scale.
- Use React state only for interaction; do not add Framer Motion simply to duplicate GSAP.
- Give each movement one signature behaviour rather than applying the same reveal everywhere.
- Use custom easing, scrub smoothing, clip masks, depth and spatial continuity inspired by premium Webflow motion work without copying the reference site mechanically.
- Keep plugin setup post-hydration and navigation-safe, refresh measurements after route changes, and never nest pinned sequences.
- Respect reduced motion and keep all content visible without animation.

## Verification

- Compare the corrected homepage against the current captured screen at desktop and mobile sizes.
- Check that no headline, navigation item or body copy breaks awkwardly or overwhelms its section.
- Exercise the complete hero handoff, Range transitions, Live Table reveal, every Scale stage, all six stacked Occasion cards, carousel controls and mobile menu.
- Test reduced motion and verify no blank WebGL canvas, overlaps, hydration errors, console errors or broken links.
- Recheck exact approved copy and ensure no invented contact details, testimonials, prices or claims are introduced.
