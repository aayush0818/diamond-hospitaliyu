# Diamond Hospitality — homepage refinement master plan

## Direction

Refine the existing homepage rather than replacing its strongest ideas. The finished page will use the supplied screenshots as visual references only and preserve Diamond’s cinematic media, official logo, Philosophy expansion, Live Table composition, and Occasion card scale/stacking behavior.

The art direction will be editorial, warm, cinematic, and distinctly hospitality-led: precise 12-column alignment, tactile photography, controlled whitespace, thin rules, restrained motion, and no generic card-grid or “luxury template” treatment.

## Locked design system

- Use **Playfair Display** for every heading, large number, and the footer wordmark.
- Keep **Karla** as the single sans-serif for navigation, body copy, captions, labels, buttons, and review details.
- Replace the current palette exactly with warm ivory `#E8DCC8`, deep warm charcoal `#292621`, and muted champagne gold `#C89145`.
- Remove maroon/wine from the homepage and avoid pure black, metallic gradients, glow, rounded containers, and heavy shadows.
- Establish one 12-column desktop grid with approximately 48px outer margins; all header, metadata, headings, images, cards, reviews, CTA, and footer align to it.
- Use three deliberate type levels rather than making every section headline oversized.

## Homepage order and composition

### 01. Hero

- Preserve the existing full-bleed cinematic hero film/poster and restrained parallax.
- Rebalance the header around the genuinely centered official Diamond logo: three links left, three links right, and the event-planning link aligned within the same grid and separated by a fine rule.
- Replace the headline exactly with **“A Celebration, Well Served.”** in mixed case Playfair Display, responsively held around the requested 72–92px desktop range without awkward wrapping.
- Use the exact metadata **“SERVING FAMILIES SINCE 1981”** and **“DIAMOND HOSPITALITY.”**
- Build the lower three-part rail with Explore Diamond, the approved compact three-line paragraph, and a clearly labelled placeholder Google review panel. No fabricated rating count or reviews will be shown.
- Refine the entrance into a cinematic sequence: image settle, navigation, metadata, masked headline words, supporting copy, then CTA/review panel.

### 02. Our Philosophy

- Preserve the current 80% → full-width scroll expansion, image treatment, and restrained reveal choreography.
- Change the surrounding visual field to warm ivory while retaining enough dark image treatment for readable text.
- Keep **“Good food is only the beginning.”** and apply the unified typography and grid.

### 03. Range / Cuisine

- Retain the existing verified Diamond cuisine categories and generated editorial food imagery.
- Recompose the section as a horizontal culinary archive rather than a services grid: large edge-to-edge image plates, minimal labels, brief supporting phrases, subtle scale, and scroll-linked horizontal travel.
- Preserve tap/swipe access on mobile and avoid rounded cards or decorative UI.

### 04. Legacy

- Replace the homepage Scale/WebGL scene with the requested warm-charcoal Legacy narrative; the separate Diamond Cut page remains untouched.
- Use a continuous hand-drawn-feeling SVG line as the visual spine across approximately 180–230vh.
- Place exactly six supplied metrics organically around the line, three above and three below: **40+ years**, **1,000+ venues**, **10,00,000+ people fed**, **100+ occasions**, **50+ cities**, and **three generations**. Keep the content data-driven so figures can be corrected after final sign-off.
- Draw the line progressively with scroll; as it reaches each point, reveal and count the metric, fade its descriptor, and illuminate the point.
- On mobile, convert the same composition into a vertical drawing line with alternating metrics; reduced motion shows the completed line and all six figures.

### 05. The Live Table

- Preserve the current editorial heading, spacing, and image proportions.
- Expand it into a horizontal culinary gallery using the existing genuine-looking imagery plus carefully matched additional food imagery for the approved station sequence.
- Add vertical-scroll-driven horizontal travel on desktop and natural swipe on mobile, with only subtle crop, reveal, and hover scale motion.

### 06. The Occasion

- Keep the existing five categories, card dimensions, landscape image area, sticky visible stack, constant supplied background, and current scroll behavior.
- Remove every maroon treatment and restyle the same cards in warm charcoal/ivory with champagne rules.
- Refine typography, image crops, spacing, information hierarchy, and the 650–850ms image/text/number transitions without making earlier cards disappear.
- Preserve substantial card proportions on mobile.

### 07. Experience / Exquisite Curation

- Add a compact, unframed four-column band inspired by the supplied reference: Curated Menus, Legacy of Experience, Seamless Service, and Global Reach.
- Use small line icons, fine dividers, generous whitespace, concise Diamond-specific wording, and subtle icon-draw/headline/description reveals.
- Avoid cards, rounded boxes, shadows, and unsupported numerical claims.

### 08. About Diamond

- Replace the current metric-heavy About treatment with a 50/50 editorial composition.
- Left: label, **“Four decades. One way of doing things.”**, concise leadership/brand copy, and an Our Story link.
- Right: one strong existing hospitality image selected after visual review; no collage and no repeated statistics.
- Use a clean mask reveal, a very subtle image settle, and restrained vertical drift.

### 09. Venue & Destination

- Add the reference-led composition: copy and approved venue marks on the left, one grand architectural hospitality image inside a large soft curved mask on the right.
- Generate a warm, realistic editorial image of an Indian luxury hospitality venue; it will be presented as illustrative until Diamond supplies an approved associated venue photograph.
- Source the official monochrome marks named in the brief—Taj, Oberoi, ITC, Hyatt, Accor, Marriott, Sheraton, and Avani—without redrawing or modifying them. Present them quietly and avoid explicit partnership language.
- Reveal the image mask and logos progressively with subtle parallax, not a logo carousel.

### 10. Testimonials

- Follow the supplied editorial composition: **“WHAT OUR GUESTS SAY”** at left, a compact Google summary at top right, and oversized horizontal review panels extending beyond the viewport.
- Keep rating, review count, quotes, sources, and authors explicitly marked as placeholders until verified information is supplied.
- Retain Embla drag, slow autoplay, pause on hover/focus, multiple visible panels on desktop, and one swipeable panel on mobile; remove pagination dots and keep controls visually secondary.

### 11. CTA

- Replace the current dark cinematic closing scene with the requested quiet warm-ivory invitation.
- Use **“PLAN YOUR OCCASION”**, **“Let’s make something worth gathering for.”**, the approved supporting copy, and a bordered **“PLAN YOUR EVENT →”** action.
- Keep it compact and confident with generous whitespace and only a small arrow movement on hover.

### 12. Footer

- Recompose the existing footer around the supplied reference: thin top rule, four compact navigation groups, restrained spacing, and deep warm charcoal.
- Keep unavailable Connect items visually absent or clearly pending rather than inventing phone, email, WhatsApp, or social links.
- Finish with an oversized gold **DIAMOND** wordmark spanning nearly the viewport width and slightly cropped at the bottom.

## Motion system

- Extend the existing post-hydration GSAP/ScrollTrigger runtime rather than introducing a second animation framework.
- Standardize major headings on masked upward reveals, use small fade/rise only for labels, and avoid word animation on body copy.
- Standardize image entrance at scale 1.05 → 1 with clean masks; cap hover scale near 1.025 and keep parallax barely perceptible.
- Add dedicated, navigation-safe timelines for Range horizontal travel, Legacy line/metrics, Live Table travel, Venue reveal, and refined section entrances.
- Preserve existing working interactions where specified, clean up all timelines/listeners on navigation, refresh measurements after media loading, and respect reduced motion.

## Supporting implementation

- Build focused homepage components for Legacy, Experience, About, and Venue while retaining and refining the existing Range, Occasion, and testimonial components.
- Generate only the missing venue and culinary photography required by this brief; reference screenshots will never be embedded as site content.
- Keep existing route structure, approved copy, official logo, and content restrictions intact.
- Do not create real review, contact, partnership, or legal claims from placeholders.

## Verification

- Review the complete 12-part narrative at desktop, tablet, and mobile widths against the supplied references.
- Check the 12-column alignment, exact palette, unified Playfair/Karla typography, heading hierarchy, image crops, and absence of maroon/pure-black dominance.
- Exercise hero entrance/parallax, Philosophy expansion, Range travel/swipe, Legacy line and all six reveals, Live Table travel/swipe, Occasion stacking, Venue reveal, testimonial autoplay/pause/drag, CTA, navigation, and footer links.
- Verify reduced-motion fallbacks, reverse scrolling, route navigation cleanup, media loading, layout stability, accessible controls, and zero browser errors.
