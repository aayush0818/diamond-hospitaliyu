# Diamond Hospitality — homepage master rebuild

Rebuild the homepage around Diamond’s real story and the exact rhythm in the master brief. Preserve the established cream, black, burgundy and muted-gold visual language, serif/sans typography pairing, editorial spacing, photography scale, smooth scrolling and existing image transitions.

The uploaded Diamond Hospitality artwork becomes the official header, mobile menu and footer logo. It will be stored through the project asset flow. Because the supplied file is a raster logo rather than editable facet artwork, the future six-part Diamond Facet animation remains separate until vector artwork is available.

## Header and navigation

- Desktop navigation is balanced around the centred Diamond mark:
  ```text
  THE HOUSE   THE TABLE   THE OCCASION      [DIAMOND MARK]
  THE EXPERIENCE   GALLERY   BEYOND         [LET'S PLAN YOUR EVENT →]
  ```
  It will be composed as one clear horizontal system around the mark, adapting at narrower desktop widths without collisions.
- No Home link; the mark returns home.
- Mobile keeps a compact mark and opens the full chapter menu.
- Remove the restaurant-style Menu/Catering/About navigation and every invented address, phone number, opening hour and “Since 2014” reference.

## Homepage sequence

### 01. Hero — cinematic physical handoff
- Full-screen dark food/event photograph, with a controlled glimpse of Philosophy visible below.
- Labels: “SERVING YOUR TABLE SINCE 1981” and “DIAMOND HOSPITALITY”.
- Headline: **MADE FOR THE OCCASION.**
- Use the supplied supporting paragraph, “EXPLORE DIAMOND →”, and “SCROLL ↓”.
- Load sequence: photograph reveal → labels → mark settles → headline rises → copy → CTA.
- Scroll sequence: hero grows from roughly 90% to 100%, headline and labels drift down, photograph slowly zooms, and Philosophy takes over.

### 02. Philosophy — the quietest scene
- Full-bleed food-preparation video treatment with a dark veil; use an existing relevant image with subtle cinematic motion until real video is supplied.
- Centred copy: **GOOD FOOD IS ONLY THE BEGINNING.** and the exact short philosophy text.
- Only line reveal, slight background scale, and a soft transition into cream.

### 03. The Range — anchored image, responsive list
- Fixed large image left; nine scrolling/interactive categories right.
- Headline: **ONE TABLE. A LOT OF PLACES TO GO.**
- Use the supplied category names and descriptions verbatim.
- Hover/focus changes the large anchored image using a blur + crop transition. No floating cursor preview.
- Current item gets one restrained gold line/shift; touch users change the image by tapping.

### 04. The Live Table — restrained symmetry
- Cream section with **SOME FOOD DESERVES A FRONT ROW SEAT.**
- Three equal media panels: Chaat, Asian Wok, Dessert.
- Until footage is supplied, use appropriate stills with a very slow crop/zoom that reads as a deliberate placeholder, not fake video.
- Simultaneous 97% → 100% reveal; labels rise softly; only a slight media zoom on hover.
- Add the live-station list beneath.

### 05. Scale — signature cinematic sequence
- A dedicated pinned scene, driven by the number sequence:
  `30 → 300 → 3,000 → 10,000 → 30,000 → 45,000 → 1,00,000+`.
- Stages: A Table → A Gathering → A Venue → An Operation → A City-Sized Undertaking → A Different Kind of Hospitality.
- Tables, plates, people, staff and kitchen stations progressively multiply as lightweight visual marks; they resolve into a dense point field at the final stage.
- Scene darkens and intensifies as scale grows, then settles almost completely dark.
- End line and CTA: “The larger the gathering…” / “HOW WE HANDLE IT →”.
- No sound in this pass; autoplay sound would undermine accessibility and browser expectations.
- Use the figures from the supplied brief for now, while keeping the `1,00,000+` claim easy to remove if verification changes.

### 06. The Occasion — second major motion scene
- Full-height event imagery with a stable left statement and six naturally scrolling cards on the right.
- Use the supplied Weddings, Corporate, Private, Community, Large Scale and Destination copy.
- Background parallax runs approximately 20–25% slower than content.
- Overlay deepens from roughly 30% to 90% through the sequence.
- As each card crosses the viewport centre, the background crossfades slowly to that occasion’s image.
- Cards themselves do not perform entrance tricks; the responding background creates the drama.

### 07. About Diamond — calm generational story
- Cream, symmetrical composition.
- Headline builds in three scroll beats: **FOUR DECADES. / THREE GENERATIONS. / ONE STANDARD.**
- Use the supplied founder and leadership copy naming Rajesh Shah, Viral Shah and Jimit Shah.
- Four facts reveal sequentially without cards: 40+ Years, Pure Vegetarian, Multi-Cuisine, 1,00,000+.

### 08. Testimonials — measured carousel
- Heading: **THE TABLE AFTER THE LAST GUEST.**
- Cream, hairline-bordered slides with large serif testimonials.
- Smooth 5–7 second autoplay, pause on hover/focus, understated arrows and `01 / 06` counter.
- Do not show star ratings, aggregate scores, names or quotations unless verified material exists. Use clearly labelled editorial placeholders until real testimonials are supplied.

### 09. Final CTA — film-like close
- Dark, minimal section with very slow event-image motion.
- **LET’S PLAN YOUR EVENT.** with the supplied supporting line and “START A CONVERSATION →”.
- No invented phone or email beneath it.

### 10. Footer — monumental and factual
- Large gold uploaded wordmark on charcoal.
- Explore, Plan, Connect and Legal columns as specified.
- Keep unavailable contact links visually absent rather than inventing details.
- Bottom line: `© 2026 Diamond Hospitality` and `Mumbai, India`.

## Supporting pages and links

Create the mixed-depth destination structure needed by the new homepage and navigation so every CTA works:

```text
/house
/table
/table/food-map
/table/diamond-cut
/menu
/occasion
/experience
/gallery
/beyond
/contact
```

In this phase, these receive structurally complete chapter pages with route-specific metadata and concise blueprint-aligned copy; the homepage gets the full production treatment. `/menu` remains dish display, while menu development is a chapter within `/experience`. Existing `/about` and `/catering` redirect to `/house` and `/occasion`.

## Motion architecture

- Extend the existing post-hydration GSAP/ScrollTrigger runtime rather than registering plugins at module scope.
- Add focused reusable pieces: `HeroHandoff`, `RangeSwitcher`, `ScaleBuild`, `OccasionScene`, `GenerationalHeadline`, and the refined testimonial carousel.
- Keep existing marquee, sticky image/text and image-reveal primitives only where the brief calls for them.
- Explicitly refresh measurements after route navigation.
- Reduced-motion mode keeps every section fully readable, replaces pin/scrub sequences with stepped static layouts, and never hides content.
- Mobile removes expensive pinning where necessary, preserves the narrative order, and uses tap controls for Range.

## Assets and content guardrails

- Use the uploaded logo directly for brand presentation; do not redraw or approximate its ornate seal.
- Reuse the strongest existing event/food imagery where it accurately matches the scene. Generate a cohesive replacement set only for missing Range, Live Table and Occasion subjects.
- Alcohol/cocktails, USD pricing, US locations, fake hours, fake phones, fake ratings and previous sample reviews are removed everywhere.
- “Serving Your Table Since 1981” and “40+ years” replace the previous invented founding date.
- Real video, contact details, social links and testimonials remain explicitly pending; the interface will not fabricate them.

## Verification

- Check every route and CTA in desktop and mobile Chromium.
- Exercise the hero handoff, Range hover/tap, full Scale sequence, Occasion background changes, carousel autoplay/pause/arrows, and redirects.
- Run a reduced-motion pass and check for hydration, layout overlap, WebGL and console errors.
- Confirm every content route has unique title, description, Open Graph title/description, `og:type`, and Twitter card metadata.
