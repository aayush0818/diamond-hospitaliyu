# Match Amrit Palace: type, content depth, and full motion pass

## What's wrong today

Three real problems, confirmed by comparing the reference site with ours:

1. **Fonts don't match.** The reference uses a sharp high-contrast display serif plus a geometric sans. We're using Cormorant Garamond and Manrope — lighter, softer, and much less striking.
2. **Big headings break mid-word.** Our headline effect splits text letter by letter, so lines can wrap in the middle of a word. That's the breakage you're seeing.
3. **Pages are thin.** The reference homepage runs through roughly a dozen distinct scenes; ours has seven, each with only a sentence or two. The other four pages are even lighter.

The motion itself is closer than it looks — the reference runs smooth scrolling, a header that recolours per section, a sliding review carousel, a running marquee, and hover/scale transitions. Ours has most of the pieces but they're applied thinly and inconsistently.

## Typography

Swap both typefaces to the closest freely licensable matches to the reference:

- **Headings:** a high-contrast display serif in place of the reference's licensed one (the original can't legally be reused). I'll test candidates against the reference screenshot and pick the nearest.
- **Body:** Satoshi, the exact sans the reference uses, which is free to load.
- Keep a hand-script accent for small flourishes, as the reference does.
- Rework heading sizes, weights, line heights, and letter-spacing to match the reference's proportions — currently ours are looser and lighter.

## Fix the broken words

Rebuild the headline reveal so text splits into words first, then letters inside each word. Words stay whole at every screen size, and long headings get explicit line breaks the way the reference does.

## Content build-out

Every page gets real depth, written for Diamond Hospitality (not copied wording), matching the reference's section-by-section structure:

**Home** — opening scene with side captions and intro paragraph; a review-rating badge; a spirit-of-dining statement; a signature-plates grid of eight dishes with descriptions and prices; a featured dish scene; a catering split-headline scene; a drinks list of six with a paired image pair; a gift-card scene; a "rooted in experience" story scene with a full-bleed image; a guest-reviews carousel; the marquee; closing invitation; a full footer with hours, two locations, and links.

**Menu** — full multi-section menu with starters, mains, breads, sides, drinks, and desserts, each dish with a description and price.

**Catering** — hero, intro statement, four numbered service formats with descriptions, an "all services" scene, most-requested favourites, and reviews.

**About** — numbered chapters: our journey (three full paragraphs), the space, a founder quote with attribution, four culinary-philosophy principles, and a closing scene.

**Contact** — headline, email and phone blocks for two locations, opening hours, a fuller inquiry form with success and error states, and a privacy note.

All business facts (addresses, hours, phone numbers, prices, reviews) will be clearly invented placeholders until you supply the real ones.

## Full motion pass

- **Smooth scrolling** across every page, native on touch.
- **Header** that changes colour as it crosses each section, hides on scroll down, returns on scroll up, with a synchronized mobile panel.
- **Headline reveals** word-safe, letter-staggered, triggered once as each heading enters.
- **Scroll-linked image motion**: slow scale and vertical drift inside clipped frames, per scene.
- **Section entrances**: staggered lists, menu rows, service numbers, and captions each enter in sequence rather than as one block.
- **Carousel** for guest reviews and event favourites — draggable, 3 up on desktop, 2 on tablet, 1 on mobile, 800ms slide.
- **Marquee** tuned to the page's pace.
- **Hover states** on every link, button, image card, and menu row.
- **Reduced-motion mode** kept complete: everything visible, nothing moves.

## Technical details

- Load Satoshi from Fontshare and the display serif from Google Fonts via link tags in the root route head; register both as theme tokens in `src/styles.css`.
- Rebuild `src/components/motion.tsx`: word-wrapped split-text primitive, scroll reveal, staggered group, parallax media, scale scene, and a section-aware header observer.
- Add a reusable carousel built on the already-installed Embla.
- Extract shared section components (dish row, service number block, review card, stat badge, scene wrapper) so all five routes share one motion and layout language.
- Generate additional imagery as new scenes require it; keep all images local.
- Update per-route metadata to reflect the expanded content.

## Verification

Compare our pages against the reference at several scroll positions on desktop and mobile, checking heading wrapping, reveal timing, header colour changes, carousel dragging, mobile menu, and reduced-motion behaviour.

## One thing to confirm

I'm keeping the name **Diamond Hospitality** and our own original photography and wording — matching the reference's typography, layout, motion, and content depth, but not copying its brand, photos, or text. Tell me if you'd rather go further than that.
