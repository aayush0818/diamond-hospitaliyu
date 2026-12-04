# Diamond Hospitality — About Us, Statistics Strip, Signature Offerings, Loader

Four focused refinements from the pasted brief. Everything else on the homepage stays untouched.

## 1. About Us — replaces the Philosophy section

- Remove the pinned philosophy panel (`data-philosophy-expand`) and build a two-column editorial section in its slot:
  - Left (~54%): the photograph as a clean rectangle. Placeholder = the existing hospitality photo already in that position (`diamond-philosophy-upload.jpg`) with alt text marking it as "family photograph pending" until the real photo is supplied. Swapping the real photo in later must be a one-line change.
  - Right (~46%): label `ABOUT US`, heading `BUILT AROUND THE TABLE.`, then the two supplied paragraphs verbatim, at a comfortable reading width with breathing room.
- Entrance (one-time GSAP trigger, no layout shift, content never `display:none`):
  - Image clip mask opens bottom-to-top while the image settles scale 1.06 → 1.00 (~1,100ms).
  - Label rises ~10px; heading lines rise through overflow-hidden wrappers, ~100ms stagger; paragraphs rise 12px, second 140ms after the first. Whole sequence ~1.45s with overlapping phases.
- Small image parallax (≤20px) on desktop only, no pinning, paused when far from viewport.
- Mobile: stacked (image above text), shortened reveal (~700ms), readable type, no parallax, no horizontal movement.
- Reduced motion: final layout shown immediately.
- Section eyebrow numbering ("02 / …") renumbered to keep the homepage sequence coherent.

## 2. Statistics strip — replaces the Legacy sequence

- Remove `LegacyStory` from the homepage (gold line + circular metrics sequence) and drop its pinned scroll timeline from the motion runtime.
- In the same position, a slim horizontal strip with the six approved metrics exactly as they exist today: 40+ Years of experience, 1,000+ Venues, 10,00,000+ People fed, 100+ Occasions, 50+ Cities, 3 Generations.
- Ivory background, dark text, thin vertical dividers, generous padding — an editorial band, not a dashboard; no pinning, no tall spacer.
- Count-up on `IntersectionObserver` (~20% visibility): 1,400ms ease-out per value, 100ms stagger, ends at the exact approved values with the approved comma formatting and stable `+` suffixes.
- Entrance: numbers rise 8px and fade in, labels follow, strip fully settled within ~1.6s.
- Mobile: compact two-column grid with hairline dividers, same counting behavior.
- Reduced motion: final values displayed without counting.

## 3. Signature Offerings — replaces the Experience band

- New interactive editorial list in the same slot; heading `MORE THAN WHAT IS ON THE PLATE.` and the six offerings verbatim (Catering, Venue Booking, Tie-Ups with 5-Star Hotels, Artisan Mithai, Tailored Menu, Destination).
- Desktop: left 62–68% six numbered rows with thin separators; right 32–38% one fixed image frame showing the active offering's photo. Active row gets the deep-brown surface treatment with ivory text; inactive rows stay compact. Long titles wrap cleanly, index/title columns stay aligned.
- State model: persistent `selected` index (Catering on entry) + temporary hover preview; hovering previews, clicking selects persistently, pointer-leave restores the selection, no timers. Keyboard focusable rows with visible focus and exposed selected state.
- Transition choreography (≤600ms total): outgoing description exits up ~4px (0–180ms), row background/text colour eases (0–350ms), image crossfades in the fixed frame with a 1.035 → 1.00 settle (80–550ms), incoming description rises 8px (160–480ms).
- Scroll entrance under ~1.2s: label, masked heading lines, then list and image frame together. No pinning.
- Offerings images from existing assets: Catering = banquet spread (`diamond-menu.jpg`), Venue Booking = banquet hall (`diamond-hall.jpg`), Tie-Ups = formal hotel dining (verify `diamond-wedding.jpg` during build), Artisan Mithai = sweets table (`range-desserts.jpg`), Tailored Menu = plated dish (`diamond-featured.jpg`), Destination = palace venue (`venue-destination.jpg`). Any mismatch gets flagged, not silently reused.
- Mobile: vertical accordion — number + title, description, full-width image beneath, one expanded at a time, tap only, 250–400ms transitions.
- Reduced motion: image switches immediately.

## 4. Diamond loader — first-visit brand sequence

- Full-viewport overlay on the homepage's first genuine load of a session: warm ivory surface, Diamond wordmark (existing logo asset), one approved hospitality photograph revealed through a vertical oval/softly-rounded mask, then the overlay clears into the already-ready hero.
- Timing per brief (brand 150–650ms, image 250–950ms, settle, exit 1,100–1,550ms) — but shortened whenever the hero is ready sooner; no artificial minimum, no progress bar or spinner.
- Lifecycle: once per browsing session (session flag), never on client-side route changes or back-navigation; waits only for the hero visual with a strict timeout; any image/error failure reveals the site immediately; no focus trapping; header never appears above it during the sequence.
- Reduced motion: brief brand hold, then a simple reveal.

## Technical notes

- All motion in the existing GSAP/ScrollTrigger runtime with `gsap.context()` cleanup; shared easing/motion constants across the three sections; no new dependencies.
- Homepage order otherwise unchanged; existing hero, Range, Live Table, Occasion, About Diamond, Venue, Testimonials, CTA, Footer untouched.
- Clean up now-unused imports (LegacyStory, philosophy markup) and mark the family-photo placeholder clearly for later replacement.

## Verification

- Playwright at desktop, mobile and reduced-motion: About copy verbatim with the reveal sequence; strip counts end at exact approved values with no pinning; all six offerings selectable, hover-restore and keyboard behaviour, one active at a time, image frame never jumps; loader shows once, never blocks, reveals the hero; no console errors, broken assets or horizontal overflow.
