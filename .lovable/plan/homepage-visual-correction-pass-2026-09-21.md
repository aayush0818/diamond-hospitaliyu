# Homepage visual correction pass

## Goal

Correct the current homepage to match the supplied references more closely while preserving the approved page order, cinematic media, exact palette, and the Occasion section unchanged.

## Typography and header

- Increase desktop navigation and event-link sizing from the currently tiny 9px treatment to a comfortably readable premium label size, with adjusted spacing so the full navigation still fits around the centred official Diamond mark.
- Increase small labels, supporting copy, card copy, and controls across the homepage where they are currently undersized.
- Keep the current Playfair Display/Karla pairing, but make the existing **WHAT OUR GUESTS SAY** treatment the heading standard: upright Playfair, strong editorial scale, deliberate line breaks, and no decorative italics.
- Remove the italic styling from Philosophy and centre its eyebrow, heading, and paragraph over the image.

## Hero correction

- Preserve the existing full-screen film, official header logo, overlays, and restrained motion.
- Recompose the hero to follow the first supplied reference: **A Celebration, Well Served.** centred in the viewport, with **SERVING FAMILIES SINCE 1981** on its left and **DIAMOND HOSPITALITY** on its right at the same vertical level.
- Keep the bottom rail for Explore Diamond and supporting copy.
- Rebuild the Google summary as a substantial bottom-right panel matching the reference’s hierarchy: stars and Google mark on top, large score area below, and clear status copy. Unverified figures remain visibly pending rather than fabricated.
- Retune the entrance sequence for the centred composition and verify that the text remains readable over every hero-video frame.

## Range restoration

- Remove the new horizontal Range archive completely.
- Restore the exact earlier RangeSwitcher composition and behaviour found in project history: fixed large image on the left, nine cuisine rows on the right, hover/focus/tap selection, and the existing soft blur/crop image transition.
- Preserve its previous wording, images, proportions, and interaction rather than redesigning it again.

## Legacy rebuild

- Recompose Legacy around the second supplied reference: an immersive food image field, a fine flowing gold line, and six white circular metric nodes arranged organically around the path.
- Retain Diamond’s existing six metric labels and values; use the reference for layout and visual behaviour only.
- Build one smooth scroll-linked sequence in which the line draws continuously, each circle settles into place, its icon draws, and its number/text reveals as the line reaches it.
- Give circles varied but controlled sizes, preserve legibility over the photography, and provide a vertical alternating version on mobile plus a complete static reduced-motion state.

## Live Table timing

- Preserve the current Live Table design, imagery, labels, and horizontal gallery.
- Delay the pinning/horizontal travel until the heading, introduction, and first dish names are fully visible; only then convert vertical scroll into horizontal movement.
- Keep natural horizontal swipe on touch devices.

## Experience band

- Leave Occasion entirely unchanged.
- Change the following four-column band to a deep muted antique-gold surface with high-contrast charcoal/ivory typography and fine dividers.
- Replace generic line icons with a more crafted hospitality-specific set using restrained custom line marks.
- Keep **Curated Menus** and **Legacy of Experience**; replace **Seamless Service** with **Artisan Mithai & Gourmet Sweets**, and **Global Reach** with **Tie-ups with 5-Star Hotels**.
- Use a subtle line-draw and staggered reveal rather than generic icon animation.

## About, Venue, CTA, and footer

- Rework About into a more expressive editorial composition: preserve the copy and leadership names, improve the text hierarchy, and turn the image from a plain rectangle into an architectural masked form with a coordinated image/text reveal and gentle drift.
- Give Venue & Destination its own dark warm background to break the run of light sections.
- Use the supplied transparent hotel marks as the visual logo set, normalized to a consistent monochrome treatment and arranged in calm rows inspired by the attached reference. Do not use the screenshot collage itself.
- Keep the Venue image and reveal, adapting its mask and text colours to the darker section.
- Change the CTA to a dark contrasting section while preserving its approved copy and action.
- Correct the footer’s oversized **DIAMOND** wordmark so it is optically centred, evenly spans the grid, and crops intentionally without drifting to one side.

## Motion and implementation details

- Extend the existing GSAP/ScrollTrigger runtime; do not add another animation system.
- Adjust pin start/end calculations for Live Table, rebuild the Legacy timeline, and preserve navigation cleanup and measurement refreshes.
- Import the supplied hotel logo files through the project asset flow and use only the individual transparent marks suitable for the design.
- Maintain full static readability for reduced motion and avoid expensive pinning on mobile.

## Verification

- Compare the hero, Legacy, and hotel-logo area directly against the supplied references at desktop size.
- Check desktop, tablet, and mobile for readable navigation/body sizes, centred hero metadata, heading consistency, Philosophy centring, About image shape, dark section rhythm, and footer centring.
- Exercise Range hover/focus/tap, the complete Legacy draw, the corrected Live Table handoff, hotel logo reveal, CTA, header behaviour, and every footer link.
- Confirm Occasion is visually and behaviourally unchanged, reduced-motion remains readable, there is no horizontal overflow, and the browser reports no errors.
