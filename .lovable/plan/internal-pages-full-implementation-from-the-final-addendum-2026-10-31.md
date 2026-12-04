# Internal pages: full implementation from the Final Addendum

The homepage stays exactly as it is. Everything below applies only to the internal pages.

## Content corrections (applied first, in shared content data)
- Four Ds: Dish, Detail, Discipline, Delight.
- Wedding functions (8): Mehendi, Haldi, Sangeet, Engagement, Wedding Ceremony, Reception, Vidaai, Post-Wedding Brunch.
- Sweets: Diamond Sweet Offerings, Artisan Sweets, Diamond Sweet Affair (festivals only, no invented products).
- Venues order: Empanelled Venues (Thane first), Other Venues, Destination Map. No invented hotel names or relationships; hotel logo section is removed from Venues.
- Contact form: exactly the nine listed fields; no Venue Status.
- Copy given in the brief is used word for word, with no em dashes. Anything not supplied shows a clean "pending" frame, never made-up text.

## Shared motion system (internal pages only)
- Page opening sequence from section 3 (hero image reveal, eyebrow, masked headline lines, intro, CTA).
- Heading line masks, paragraph fade-up, image reveal with 1.06 to 1.00 settle, scroll reveals, image hover zoom, using the brief's exact durations and easing.
- Reduced-motion: everything visible immediately, no pinning.
- One pinned scene per screen at most; all animations cleaned up on page change.

## Pages
1. **The House**: Hero, About Diamond, History timeline (scroll-drawn), Founders (Rajesh, Viral, Jimit Shah; photos pending), Four Ds pinned sequence, CSR, Kutch case study.
2. **Menu**: Hero, Thematic menus, Nine cuisines (existing Range list reused unchanged), One Plate Many Hands scroll sequence.
3. **Events**: landing page with six category entries, plus six detail pages: Weddings (8 functions), Corporate, Private, Community, Large Scale, Destination, sharing one layout.
4. **The Experience**: Hero, Flow of the Event pinned stages, What Makes Diamond Diamond, Five Senses + The Sixth interaction.
5. **Venues**: Hero, Empanelled Venues, Other Venues, Destination Map.
6. **Gallery**: category filters in the brief's order, curated grid, full-screen lightbox with keyboard, swipe and close.
7. **Diamond Sweets**: Hero and the three sections with their animation.
8. **Contact**: hero plus the nine-field form with validation, sending, success and error states (works on screen only until you give a destination for enquiries).
9. Navigation and CTA behaviour per section 12; mobile layouts per section 13.

## Verification
- Run the existing form-rule tests, updated for nine fields.
- Check every internal page and all six event pages on desktop and mobile: no errors, no sideways overflow, reduced motion works, homepage unchanged.

## Technical details
- New routes: `events.weddings`, `events.corporate`, `events.private`, `events.community`, `events.large-scale`, `events.destination` (using `events_.` un-nesting since `/events` is a full page).
- Shared `src/lib/content.ts` holds the corrected lists; `src/components/editorial.tsx` gains the choreography primitives; GSAP via the existing motion runtime, scoped to non-index routes.
