# Diamond Hospitality — Evidence-led design research and master implementation prompt

Prepared 16 December 2026. Deliverable: research and an implementation brief, not an executed redesign.

## 1. What was actually researched

I opened Aman, Soneva, DDD Hotel, The Drake, Fluid Glass and Exo Ape in headless Chromium at 390 × 844 and 1280 × 1800. I collected screenshots, rendered typography, image-frame dimensions, navigation structure and document measurements. I also inspected the actual Diamond Hospitality source, measured ten routes at both sizes, tested its mobile menu, visited an individual wedding occasion and checked contact prefill. A separate source audit examined all internal page families and shared templates.

This is not a claim that every reference interaction was fully verified. External loading and animation made several references only partially observable:

- **The Drake:** photography, compact mobile navigation and page typography were observable. Its opening has Menu, Book and a location selector immediately available.
- **Aman:** navigation, parchment surface, type and Reserve action were observable; several remote photographs did not finish loading during capture. Blank media is not its intended art direction.
- **DDD Hotel:** its mobile loading state progressed to an architectural photographic opening with a curved mask and an immediately available Reservation control. Typography is often split into characters, so parent font sizes do not reliably describe its large visual logo or all animated text. The desktop ready-state interaction did not complete; no complete desktop visual audit is claimed.
- **Fluid Glass:** content, imagery dimensions and menu structure were inspectable, but a persistent visual transition prevented a reliable final opening screenshot. Its small measured h1 parent size is NOT a recommendation for Diamond display typography.
- **Soneva:** source-visible text, font families and warm surface were inspectable, but its opening remained in a loading/transition state even after cookie acceptance. Its first captured document height was not a usable measure of total content.
- **Exo Ape:** its page body remained visually hidden in this browser session; no complete visual review is claimed. Its published Fluid Glass case study was read separately.

Reference snapshots are observations of those sessions, not guarantees about every device or the sites' entire systems. An Awwwards listing establishes an award/listing and featured elements, not exact ratios or universal mobile design rules.

### Sources

- Aman official site: https://www.aman.com/
- Aman resort directory: https://www.aman.com/hotels-and-resorts
- Soneva official site: https://soneva.com/
- DDD Hotel: https://dddhotel.jp/en/
- The Drake: https://www.thedrake.ca/
- The Drake Awwwards Site of the Day, 2 September 2025: https://www.awwwards.com/sites/the-drake-hotel
- DDD Hotel Awwwards Site of the Day, 24 February 2020: https://www.awwwards.com/sites/ddd-hotel
- Fluid Glass: https://www.fluid.glass/
- Fluid Glass case study: https://www.exoape.com/work/fluid-glass
- Fluid Glass Awwwards Site of the Day, 30 March 2026: https://www.awwwards.com/sites/fluid-glass
- St. Regis Venice historical award reference, not a live site audit: https://www.awwwards.com/sites/the-st-regis-venice-hotel
- Core Web Vitals: https://web.dev/articles/vitals
- Threshold definitions: https://web.dev/articles/defining-core-web-vitals-thresholds
- Accessible carousel motion: https://www.w3.org/WAI/tutorials/carousels/animations/
- Pause/stop/hide: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide
- Minimum target size: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html

## 2. What the references teach — and what not to copy

### Aman: restraint without hiding utility

Observed canvas: rgb(243, 238, 231), a warm parchment. Display/content serif families include Lyon; UI includes Whitney. A prominent seasonal title measured approximately 31.1px / 45.1px line height at 1280px and 24.1px / 35.0px at 390px. The mobile content width was about 341px, giving roughly 24.5px gutters. The mobile Reserve control was 50px high.

Useful lesson: a luxury brand can communicate calmly with moderate typography, precise spacing and an obvious reservation path. Diamond does not need enormous headings in every section.

Do not copy: Aman's restrained headline sizes wholesale; Cormorant has different proportions. Its mobile page measured about 13,105px in the captured session, so it does NOT prove that luxury equals short pages. It is a tone/utility reference, not the mobile length benchmark.

### The Drake: make the next action unmistakable

Observed mobile opening: photography dominates, with a bordered rectangular navigation assembly containing brand, Menu, Book and location choice. Menu and Book controls measured 44px high. Main display typography uses Sequel Sans: approximately 60.7px / 60.7px on desktop and 42.3px / 42.3px on mobile; secondary place headings about 28.5px desktop and 26.1px mobile. The reference mobile page measured about 9,585px.

Useful lesson: strong identity and practical navigation can coexist. Diamond's equivalent is a clearly visible enquiry path, not a Gallery shortcut receiving priority over planning.

Do not copy: The Drake's sans-serif identity, nightlife aesthetic, copy or menu. It includes non-vegetarian offerings and alcohol; those are not content references for Diamond. Its long page also should not become a length target.

### DDD Hotel: one distinctive gesture, not twenty effects

Observed opening: architectural room photography, a distinctive curved photographic mask, quiet serif typography and a contrasting rectangular Reservation action. The award page specifically highlights its full-screen menu and navigation transitions.

Useful lesson: one memorable compositional gesture can carry a brand. For Diamond, use architectural rectangle/frame choreography and an excellent image-selection system instead of borrowing the curve, which conflicts with the requested rectangular discipline.

Do not copy: prolonged loading, curved geometry, or artful navigation that makes event enquiries harder.

### Fluid Glass / Exo Ape: edit catalogs into a persuasive story

The published case study explicitly describes trading dense catalogs for architectural storytelling, expansive negative space, technical typography, high-contrast layouts and a clearer path to a showroom visit. The award page documents mask wipes, menu, process and product-detail elements.

Useful lesson: the hierarchy must make the visitor feel the craft and understand the next step. This supports shorter initially visible catalogs and a coherent inquiry path—not arbitrarily deleting 75% of all useful information.

Do not copy: automatic bottom-menu expansion or other surprise behavior without testing its usefulness. Treat the exact motion durations and Diamond ratios below as proposed specifications, not measurements stolen from this reference.

### Soneva: emotional consistency, not a zero-text website

Inspectible families: Moulin display serif and Scto Grotesk sans; canvas rgb(244, 241, 233). Source-visible content repeatedly uses the “what matters” idea and includes substantial narrative paragraphs.

Useful lesson: consistency of emotional vocabulary, warm photography and a clear story can matter more than sheer animation density.

Do not claim: every luxury winner uses only six-word headlines or no paragraphs. That earlier claim was incorrect.

## 3. Actual Diamond audit: supplied specification versus implementation

The owner's specification is a direction to implement, not evidence that it already exists.

| Area | Verified current state | Implication |
|---|---|---|
| Fonts and palette | Cormorant Garamond, Manrope, ivory/linen/ink/gold are present in `src/styles.css`. | Preserve identity; do not rebrand. |
| Paper texture | `body::after` noise at 0.024 opacity exists. | No additional decorative grain is needed. |
| Photo grade | `.editorial-photo` filter exists; not every photo is necessarily using it. | Audit application and image selection, not just create another class. |
| Radius | Base `--radius` is 0.625rem, despite the brief calling for 0px. | Correct internal semantic variants; do not silently alter homepage or specialist spherical graphics. |
| Mobile gutters | Current `.editorial-grid` uses 20px per side, not 18px. | Agree on an internal grid; preserve homepage by default. |
| Mobile display | Current h1 minimum is 45.6px, not 37.6px; h2 minimum 34.4px. | Avoid wrapping into tall narrow headline stacks. |
| Header | 74px on mobile, not 56px; menu target measured 36 × 44px. | Reduce height only in internal opt-in layout and widen the tap area. |
| Mobile features | No `MobileEditorialDeck`, `MobileStickyStack`, `MobileSegmentTabs` or concierge bar found. | They are new proposals, not existing features to “activate.” |
| Mobile navigation | Full-screen menu exists; tested opening and Escape closure. | Focus containment and restoration still need dedicated checks. |
| Menu structure | Themes precede cuisines in current route; mobile renders long collections. | Reorganize discovery, not just restyle cards. |
| CSR | Current community section has dark relief and light gatherings/organisations; no single pinned dossier. | Option B is still a proposed redesign. |
| Sweets | Current route has three sweet expressions, a confection gallery and a separate Sweet Affair feature. | The supplied seasonal-only inventory does not describe the whole current page. |
| Contact | Local delayed confirmation remains; a server submission helper exists but is not wired to the form. | Do not claim enquiries are delivered. |
| Motion | GSAP/Lenis imports existed without installed packages before this research. | Technical restoration was required to inspect the app. |

### Mobile measurements

390 × 844 CSS pixels, reduced motion, default expanded/selected states, including footer. These are baseline snapshots after headings became visible; lazy images and later layout changes can affect final totals. Word counts include currently rendered main text and navigation/footer; they are not exact editorial body-copy counts.

| Page | Document height | Approximate viewport equivalents | Rendered words |
|---|---:|---:|---:|
| Homepage, protected reference only | 12,457px | 14.8 | 871 |
| The House | 16,586px | 19.7 | 1,179 |
| Menu | 12,322px | 14.6 | 521 |
| Events | 9,230px | 10.9 | 541 |
| Weddings | 9,304px | 11.0 | 666 |
| Experience | 9,255px | 11.0 | 899 |
| Venues | 15,540px | 18.4 | 1,236 |
| Sweets | 7,072px | 8.4 | 267 |
| Gallery | 844px | 1.0, custom wall | 112 |
| Contact | 2,789px | 3.3 | 139 |

Separately, `/events/weddings/engagement` measured approximately 12,390px in a normal-motion mobile session, around 14.7 viewport equivalents. This is a single occasion sample, not a count for all sub-events.

**The important finding:** Menu is nearly fifteen screens despite only about 521 rendered words. Sweets is over eight screens with roughly 267. Therefore “delete text” alone cannot solve the fatigue: repeated image blocks, collection stacks, generous repeated spacing and long presentation mechanics are also responsible.

### Largest mobile contributions

- House legacy: about 5,744px; family about 1,958px; Four Ds about 1,686px, before the remaining community material and closing.
- Menu thematic collection: about 3,509px; cuisine collection about 5,339px.
- Venues empanelled entries: about 5,213px; hotels about 2,766px; other locations about 2,785px; partnership explanations about 1,363px.
- Events six-choice section: about 3,287px. Weddings occasion section: about 3,845px.
- Experience senses section: about 3,463px, in addition to process and differentiators.

### Other findings requiring attention

Many images were not loaded at the initial capture, especially below the fold. This is not proof they are broken. Some visible openings were missing photography in those captures; verify their individual requests and response status before choosing replacement media. Do not report every lazy image as a failed asset.

A desktop reduced-motion Events visit emitted a hydration mismatch involving initial animation styles. This was observed, not fully fixed during research. Reduced motion and first-render consistency need specific implementation tests.

The contact event prefill worked in the tested journey: `?event=weddings` selected “Wedding.” No enquiry was submitted or email sent.

## 4. Recommended direction

**One house, several editorial chapters.** Keep the same palette, typography, spacing logic, image grade, controls and enquiry language. Give each page a different purpose, not a different brand:

- House: documentary archive.
- Menu: visual discovery.
- Events: choose an occasion.
- Sub-event: concise occasion brief.
- Experience: evidence of preparation and service.
- Venues: compare and select a setting.
- Sweets: gifting collection.
- Gallery: controlled visual browsing.
- Contact: start a real conversation.

Consistency does not mean every page needs the same full-screen dark photograph, giant heading, proof bar, FAQ and closing animation. Nor does “clean” mean every section should be a swipe carousel. Build a small family of layouts and use each where it fits.

---

# COPY-READY MASTER IMPLEMENTATION PROMPT

You are redesigning the INTERNAL pages of the existing Diamond Hospitality website. Work from actual source and rendered pages, not the owner's pasted inventory as if it were implemented. Preserve the existing React/TanStack routing and existing approved business content. This is a refinement of an Indian luxury hospitality brand, not a generic hotel template or a new brand.

## A. Non-negotiable scope and protections

1. Do NOT change the homepage: `src/routes/index.tsx`, homepage-only components, homepage copy/data, its loader, its desktop/mobile layout, its image selections, or its motion choreography.
2. Shared CSS, header, footer and motion changes must be opt-in for internal pages. Do not make global h1/h2/radius changes that indirectly redesign `/`.
3. Before edits, capture homepage desktop/mobile normal-motion and reduced-motion baselines, plus first visit and repeat visit states. Compare equivalent states after changes.
4. Internal scope: `/house`, `/menu`, `/events`, six category routes, all data-defined sub-event routes, `/diamond-experience`, `/venues`, `/sweets`, `/gallery`, `/contact`. Preserve existing secondary routes and redirects.
5. Preserve 100% pure vegetarian positioning. Keep Jain and Satvik requirements explicit and distinct. Do not infer eggless, rennet-free, gelatin-free, alcohol-free or cross-contact guarantees from photographs or general vegetarian wording.
6. Do not invent founders' portraits, historic photographs, client logos, testimonials, venue partnerships, capacities, dates, prices, awards, kitchen guarantees or service promises.
7. Preserve qualification on reported CSR numbers, published capacities and previous portfolio locations. A hotel used for catering is not automatically an empanelled venue or owned property.
8. Do not change stored data, permissions, enquiry delivery or schema as part of a visual pass. If production enquiry wiring is requested separately, implement and test it as a separate functional task.

## B. Art direction: architectural editorial hospitality

Keep warm limestone/ivory, linen, deep olive-obsidian and restrained brass. Maintain Cormorant Garamond display and Manrope body/UI; retain intentional Devanagari accents. No rounded pills, glossy gradients, floating decorative badges, generic icon cards or ornamental borders around every photograph.

Create an INTERNAL semantic surface mapping so default UI controls match the brand instead of the untouched generic white/blue-gray semantic values. Map background/card/popover to parchment surfaces, foreground to ink, primary according to light/dark context and focus ring to a tested visible accent. Keep semantic tokens, not repeated hard-coded colors.

Retain existing brand OKLCH tokens as authoritative. Hex descriptions in the brief are approximate illustrations, not replacement values. Use antique gold for small light-surface text only after testing contrast; champagne gold is not automatically accessible on ivory.

Use 1px low-contrast divider lines for organisation, not every edge. Sharp rectangular geometry by default. Preserve only legitimate exceptions: brand loader mask, round dish objects and geographic pins. Do not round buttons to make them look “modern.”

Limit surface changes to meaningful chapter boundaries. Never switch dark/light solely because the next component had a different default theme. CSR must be one continuous ivory dossier in Option B. Group process and principles into coherent spreads.

## C. Internal typography and spacing specifications

These are proposed Diamond design values, NOT claimed measurements of award-winning sites:

- Internal h1: `clamp(2.35rem, 1.7rem + 3.5vw, 5.25rem)`, weight 400, line height approximately 1.02 mobile / 0.98 desktop, tracking -0.024em.
- Internal h2: `clamp(1.85rem, 1.35rem + 2.3vw, 3.65rem)`, line height 1.08 mobile / 1.04 desktop.
- Internal h3: `clamp(1.4rem, 1.2rem + 0.8vw, 2.25rem)`, weight 500, line height 1.1.
- Body: 15–16.5px, line height 1.55–1.65. Form inputs at least 16px on mobile. Support text 14.5–16px. Never solve density by making paragraphs 11px.
- Eyebrows/captions: approximately 11–12.5px, restrained tracking; do not use heavily tracked uppercase for long explanations.
- Max prose measure: about 42–54ch in editorial sections; shorter when beside a portrait.
- Mobile gutters: 18–20px; use 20px consistently unless a documented composition needs full bleed. Tablet 28–32px; desktop minimum 40px; max internal content width 1440px.
- Section spacing: usually 48–64px mobile and 80–112px desktop; compact rows 16–24px. Do not give every subheading its own 80px gap.
- Internal mobile header target: 56px plus safe-area handling where applicable. Desktop retain a balanced logo/nav hierarchy, around current 94px unless a measured regression requires adjustment.
- Use fluid wrapping; authored desktop line breaks must not force four short lines on a 320px phone. Review actual line endings at 320, 375, 390 and 430px.

## D. Photo art direction and media system

Build an approved media manifest with: asset ID/source, rights/provenance if known, actual subject, real photo versus illustration, crop ratio, focal point, alt text and intended page role. Do not relabel generic atmosphere as evidence of a specific historic event or venue.

Use a small deliberate ratio vocabulary:

- Wide scene: 16:10 or 3:2 desktop.
- Portrait story/food: 4:5 where the original can support the crop.
- Venue comparison: 4:3 for comparable interiors/exteriors.
- Mobile story preview: 4:3 or 3:2 when shorter scanning matters; do not force 4:5 on every food image.
- Lightbox: original uncropped proportions, contained rather than forcibly cropped.

A mobile 4:5 card around 318px wide already gives an image nearly 398px high. Add heading, copy and controls and it can consume most of a phone screen. Use portrait images sparingly, not as a universal cure for fatigue.

Select per-page imagery by purpose: House archival/family; Menu cuisine/preparation; Events actual occasion; Experience team/process; Venues architecture; Sweets actual products. Avoid using candlelit decor to stand in for every topic.

Apply the existing mild film grade consistently, but don't try to fix radically different lighting with excessive sepia. Keep food colours credible. Set focal points separately for mobile/desktop where needed; never crop hands, plates or important venue architecture accidentally. Prevent adjacent duplicate photos and repeated hero/closing use unless deliberate.

Reserve dimensions before media arrives. First visible meaningful image gets high priority; below-fold images load lazily. Verify every visible image after scrolling it into view. Distinguish pending lazy loading from an actual failed response. Do not create placeholders where approved media exists.

## E. Copy: reduce repetition, preserve useful information

Do not apply a blind percentage cut. Classify content into (1) identity, (2) choice, (3) practical detail, (4) evidence and (5) repetition.

- Opening: one title, one 18–30-word proposition, one primary action; optional short metadata.
- Section intro: one title, normally no more than 20–35 supporting words.
- Selection item: title plus 8–18 useful words; detailed information available on demand or the linked page.
- Paragraphs: normally one per initial editorial panel, not three saying the same thing.
- FAQs: approximately four useful questions visible initially, additional approved questions available without forced scrolling.
- Practical comparison information must remain visible at the point of choosing. Do not bury capacity, location or dietary requirements behind poetic language.
- Use clear labels such as Explore menus, View venue, Plan your event. Avoid generic prestige wording that obscures meaning.

Draft copy examples below are editorial proposals, not approved factual claims:

House: “Built on food. Kept by family.”
Menu: “Pure vegetarian. Open to the world.”
Events: “A different table for every occasion.”
Experience: “The care behind the celebration.”
Venues: “Find the setting for your gathering.”
Sweets: “Made to give. Made to remember.”
Contact: “Tell us what you’re planning.”

Retain existing stronger approved lines where appropriate. Do not replace real specifics with generic luxury poetry.

## F. Three internal opening compositions, one identity

1. **Documentary opening:** House; restrained title and archive/approved family frame, or clean typography when authentic imagery is absent.
2. **Photographic editorial opening:** Menu, Events, Experience, Venues; shared grid/typography/CTA rules but varying image scale and placement. Not every page needs 100svh.
3. **Object/functional opening:** Sweets uses product-led composition; Contact begins with the enquiry purpose and usable form, not a compulsory full-screen campaign image.

Mobile internal opening target usually 65–80svh where photography matters, with next chapter beginning to appear; shorter for Contact. Short screens must allow content to determine height. Maintain title/CTA readability without heavy overlays hiding the photography. Test text contrast over the brightest frame of video, not one favourable still.

## G. Navigation and enquiry access

Internal mobile header: crest/home, accessible Menu, and a clear Plan action when space permits. Don't privilege Gallery over the business's main action. Menu and other primary hit areas should be at least 44 × 44px; 44px is our ergonomic target, not a misstatement of the WCAG AA 24px minimum with exceptions.

Use an accessible dialog for the full-screen index: initial focus, focus containment, Escape closure, focus restoration, inert background and scroll locking that restores correctly. Collapsible Events categories must expose expanded state. No important links available only on hover.

An internal-only bottom concierge bar may be used where it materially helps discovery:

- 52–56px control area plus safe-area inset.
- One primary Plan your event action; optional contextual secondary action.
- Hide on Contact, while a menu/lightbox is open, when it would overlap Gallery controls and when the software keyboard would obscure fields.
- Reserve corresponding content clearance, including footer and focus scroll offsets.
- Do not add fictitious Call/WhatsApp destinations.
- At a 667px phone height, 56px header + 54px footer controls already occupy about 16.5% BEFORE extra safe-area space. Do not promise a universal 13% chrome budget. Prefer a single action or adaptive visibility on short screens.

## H. Mobile patterns: choose, don't endlessly stack

Create new internal components only where helpful; do not pretend these already exist:

**Editorial selection deck:** one selected photo/story with a persistent compact index and explicit previous/next. Native horizontal scrolling or the existing carousel library is acceptable; vertical page scrolling must work naturally over it. No autoplay by default. Include accessible counts and labels. Do not make swipe the only input.

**Segmented chapter selection:** accessible tabs when content is truly a single interchangeable panel; filter buttons with pressed state when filtering a collection. Support arrow/Home/End where using tabs, associate panels, maintain focus and reveal the active label. No pill shapes. Scroll selected labels into view without stealing document scroll.

**Disclosure:** for secondary history, directories and practical detail. Use real buttons with expanded/controls state, preserve readable content without JavaScript, and respect reduced motion. Do not collapse the main value proposition.

**Sticky story:** optional for a small number of visual scenes. Avoid it for long copy, primary navigation or all six occasion cards. Sticky does NOT reduce total document height by itself; parent scroll distance still exists. Use content-led limits and a normal-flow fallback on short screens/reduced motion.

Do not claim a 84vw card leaves precisely 16vw peek when gutters and gaps also consume width. Specify geometry from the actual container: at 390px, 20px leading gutter + roughly 306px card + 12px gap leaves about 52px of next content. Tune and measure; tablet widths need their own values.

## I. Page-by-page restructuring

### House — family archive

Current key files: `src/routes/house.tsx`, `house-legacy.tsx`, `house-four-ds.tsx`, `house-community.tsx`, `src/lib/house-story.ts`.

Sequence: documentary opening → immediate short origin → selected legacy milestones → family names/roles → Four Ds → CSR dossier → one closing action.

- Remove mandatory pinned word-by-word reading for the origin. The introduction must be readable immediately.
- Initially show 4–5 selected approved milestones; allow opening the full chronology. Retain all milestones and dates.
- Use compact documentary captions. Don't fabricate archive images to fill gaps.
- Remove public “portrait pending”, “biography awaiting approval” and “LinkedIn pending” messages. Show names and approved roles cleanly; omit missing portraits/links.
- Four Ds: one selectable emblem/panel on mobile with Dish, Detail, Diversity, Devotion controls, concise text and accessible full-detail disclosure. Avoid four repeated tall spreads.
- CSR Option B: one continuous ivory dossier. Desktop sticky left chapter index approximately 4–5/12 columns, right content 7–8/12; sticky starts below header and ends with section. Three chapters: Relief; Sacred/Samaj gatherings; Organisations. On mobile use a chapter selector and one readable chapter panel, not a pinned sidebar or a duplicated summary ledger with unverified numbers.
- Preserve documented dates and explicitly reported counts. Organisations become a clean directory, not nine promotional cards.

### Menu — two ways to discover

Files: `src/routes/menu.tsx`, `menu/MenuHero.tsx`, `ThematicMenusSection.tsx`, `CuisineCollectionSection.tsx`, `OnePlateSection.tsx`, menu data/media.

Sequence: concise culinary opening → Themes/Cuisines choice → selected exploration → short craft story → one menu enquiry.

- Keep all eleven themes and ten cuisines reachable, but no longer all as tall mobile blocks.
- Two clearly named discovery modes, with an index and selected detail. Support deep-link state if useful and preserve browser Back behavior.
- Desktop may retain an editorial grid; mobile should not be ten full image/copy sections.
- In theme imagery distinguish illustration from real event photography.
- Detail modal/lightbox needs title, close, previous/next, focus restoration and useful content, not another entire microsite.
- One Plate becomes a compact optional craft interaction; no 280svh mandatory journey. One selected stage with a direct next action on mobile.
- All recipe names and descriptions remain pure vegetarian. Dedicated Jain/Satvik kitchen statements require approved business evidence.

### Events — make six destinations obvious

Files: `events/EventsLandingView.tsx`, `EventEditorialComponents.tsx`, category navigation/data.

Sequence: title/proposition → six category choices → concise kitchen standard or evidence → practical questions → one closing action.

- Shorten the category-choice section; it currently occupies nearly four mobile viewports alone.
- Choose a compact two-column visual index or a persistent six-choice selector with one preview. Do not use six full-height sticky cards to solve a length complaint.
- Desktop preview responds to keyboard focus as well as pointer.
- Remove duplicated culinary philosophy, proof paragraphs and repeated closing invitations where they repeat Menu/Experience.

### Event categories — shared controls, different priorities

Five current categories share nearly the same component sequence. Keep a stable family, but differentiate useful hierarchy:

- Weddings: ceremony sequence and family traditions.
- Corporate: format, timing and service planning.
- Private: intimacy and hosting style.
- Community: traditions, dietary requirements and coordination.
- Large Scale: preparation, circulation and approved operational evidence.
- Destinations: setting, travel and multi-day planning dependencies.

Each: opening → compact occasion index + selected preview → relevant culinary direction → useful practical questions → enquiry. Use one phrase of occasion-specific context rather than a long paragraph per card. Preserve direct links to every sub-event, including when inactive.

### Sub-events — five chapters, not nine oversized bands

Files: `events/EventUnifiedTemplate.tsx`, `src/lib/events-template-model.ts`, sub-event media and data.

1. Opening: title, concise occasion proposition, primary image and enquiry carrying the selected event.
2. Three relevant planning considerations; no repeated generic philosophy.
3. Curated culinary direction: 3 initially visible dishes or a short deck, with all approved dishes reachable.
4. One atmosphere/documentary spread, avoiding repeated hero imagery.
5. Practical FAQ, one closing enquiry and sibling links.

Merge context/highlights; remove redundant typewriter interlude, mid-page consultation billboard and duplicate proof band. Keep verified proof compact and sourced from approved data. Do not replace 27 meaningful pages with simple noun-swapped copy.

### Experience — show service craft

Files: experience route, Flow, Differentiators, Senses, SixthSense and associated media/data.

Sequence: opening → six-stage process → concise supporting evidence → sensory conclusion → one enquiry.

- Keep six-stage selection; title and explanation immediately readable.
- Prefer actual briefing, preparation, kitchens, hands and service photographs where approved. A lantern table isn't evidence of a planning meeting.
- Integrate seven differentiators into relevant process stages instead of seven additional long blocks.
- Reduce five separate sensory bands to a compact selectable or composed spread. Retain Sixth Sense/अंतर्बोध as one clear finale, not another prolonged screen.
- No portrait 1560px SVG added solely to make the page “mobile animated”; it still creates a long scroll. Use a compact process map/index and one detail panel.

### Venues — comparison first

Files: venues route, Empanelled, Hotels, Partnerships, OtherLocations, Destinations, map and data.

Sequence: opening → four-venue comparison + selected detail → hotels → other locations → optional destination map → enquiry.

- Show location, setting and qualified published capacity together at the point of selection.
- One selected venue detail on mobile rather than four complete monographs. Preserve all four venue entries and four approved photos per venue.
- Photo navigation with explicit count, arrows and lightbox; don't force 16 full-size images into the page.
- Turn five partnership advantages into a compact factual explanation/disclosure.
- Hotels and historical locations need clear relationship labels adjacent to the list. Avoid logos suggesting formal endorsement without approval.
- Other location groups use compact disclosure or filters; maintain all approved names.
- Mobile map opt-in: lightweight city selection first, load interactive map only when requested. Preserve normal page scrolling and accessible city links. Do not introduce WebGL on the initial phone load.
- Venue enquiry context is a preference, not a reservation or availability guarantee.

### Sweets — three offerings, one coherent product story

Files: sweets route and official product media.

Sequence: object-led opening → three-expression selector → selected collection/photo story → single seasonal Sweet Affair feature → gifting enquiry.

- Consolidate duplicate Sweet Affair appearances and repeated box/platter imagery.
- Resolve mismatches between product titles, captions and alt text using approved product details.
- Preserve seasonal qualification; do not imply year-round availability or a new edition is open for booking without evidence.
- No invented price, order minimum, delivery territory, shelf life or ingredient origin.
- Mobile uses one product emphasis at a time, not three long introductory cards followed by four tall dish cards.

### Gallery — control is the luxury

Files: gallery route and gallery-data.

Native scrolling and stable two-column masonry should be the default mobile experience. Preserve natural image ratios, lightbox, filtering and the complete archive.

Desktop may retain kinetic browsing as an optional mode, not a compulsory input system. Add visible Pause/Play or Enable/Disable motion, no auto-restart after a visitor stops it. Reduced motion gets normal browsing with all photos, not a truncated set.

Add meaningful page/browse context; group filters without colliding with a bottom enquiry action. Maintain focus when filtering/loading more. Do not intercept keyboard scrolling while focus is in controls. Lightbox: contain original image, Escape, next/previous, focus trap/restoration, swipe plus buttons. No “zero-scroll” promise at the expense of discoverability.

### Contact — concise, truthful and useful

Files: contact route, enquiry schema and existing submission helper.

Keep event/venue/occasion context and entered values. Lead with the enquiry purpose and form, not a compulsory half-screen image on mobile. Remove public pending office-contact placeholders.

Do not change the current required field rules without business approval. Label and explain fields clearly; 16px inputs, proper autocomplete/inputmode and date handling. Required/optional states visible. Render an error summary and focus the first invalid field after React has rendered errors.

For this visual scope, keep delivery status honest. Do not show “enquiry sent” for local confirmation. The existing server helper is not evidence the form uses it. Any future production wiring must be a separately tested change, with success only after confirmed acceptance.

## J. Motion specification

Motion should orient the visitor, reveal craft and acknowledge touch—not delay reading.

- Shared arrival easing: `[0.19, 1, 0.22, 1]`; no bouncy spring on display text.
- Desktop opening: image scale approximately 1.04 → 1 over 0.8–1.1s; headline line arrival 0.6–0.85s; stagger 0.06–0.09s. Useful content available while animation plays.
- Mobile opening: 0.45–0.65s maximum emphasis; vertical text travel 8–16px or one restrained mask. No letter-by-letter paragraphs.
- Section entrance: 0.45–0.7s, travel 12–20px, once. Use one parent choreography; avoid GSAP and Framer owning the same transform.
- Selected image transition: crossfade/short rectangular mask 0.3–0.5s; text stable enough to read.
- Disclosure: 0.2–0.3s, no large content jump; reduced motion instant.
- Touch acknowledgement: opacity or scale around 0.99 over 0.12–0.18s, never shrink text excessively.
- Desktop parallax: subtle, generally within 3–5% of the frame. Avoid mobile full-page parallax, scroll-jacking or multiple pinned processes.
- No mandatory loader on internal navigation. Preserve homepage loader unchanged.
- No rotating important CTA copy. If ambient movement lasts beyond five seconds alongside content, provide a visible pause/stop mechanism and honour reduced motion.
- Native touch scroll; keep smooth scrolling desktop-only if existing behavior is reliable, with proper Gallery disable/restore. Cancel triggers/listeners/RAF on route teardown; do not accumulate them.
- Initial server/client markup must match. Derive browser motion preferences after hydration or use stable initial markup with CSS reduced-motion handling; explicitly test the observed mismatch.

## K. Performance, quality and acceptance

Proposed default mobile page-height goals at 390 × 844, all secondary disclosures closed, all visible images loaded, including footer:

- House: roughly 7–10 viewport equivalents, rather than current ~20.
- Menu: 6–8, rather than ~15.
- Venues: 7–9, rather than ~18.
- Events/category: 5–8, rather than ~11.
- Sub-event: 6–8, rather than sample ~15.
- Experience: 6–8, rather than ~11.
- Sweets: 4–6, rather than ~8.
- Contact: form-led, no ornamental length goal.

These are editorial goals, not instructions to delete information, clip pages or make text tiny. Expanded history, galleries and directories may legitimately be longer. Verify all content remains reachable.

Test widths 320, 375, 390, 430, 768, 1024 and 1440; short 667px and tall 844px phones; landscape; 200% zoom; keyboard; reduced motion; direct route load; client navigation; Back/Forward; image failure; slow-network simulation.

Acceptance:

- No page-level horizontal overflow, clipped titles or content hidden behind fixed UI.
- No swipe-only controls, hover-only information or focus traps without escape.
- Accessible contrasts: normal text 4.5:1, large text 3:1; visible focus and control boundaries checked.
- All data-defined occasion routes and all approved content accessible.
- No duplicate/fabricated photography or unsupported claims.
- Gallery usable without custom scroll capture.
- Forms preserve input and honestly state delivery state.
- Homepage equivalent-state visual/behavior regression checks unchanged.
- Run project's own tests, add small tests for any new business/selection rules, read latest platform build result; do not weaken strict type options to hide errors.
- Performance targets: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at the 75th percentile of real visits. Lab emulation can guide optimisation but does not establish real-user percentiles.
- Defer maps/3D/noncritical media, reserve image sizes and avoid initializing hidden desktop/mobile animations simultaneously.

Implementation order:

1. Baseline and media/claims audit; document protected homepage.
2. Internal-only typography/surface/spacing primitives and accessible navigation.
3. House, Menu and Venues information architecture—the largest fatigue contributors.
4. Events and sub-event templates; preserve every route and prefill.
5. Experience and Sweets consolidation.
6. Gallery native browse and optional motion.
7. Contact presentation and truthful states; no unapproved delivery changes.
8. Crop/motion pass, device/accessibility/performance checks and homepage regression review.

Deliver changed files, before/after mobile heights in equivalent states, representative desktop/mobile screenshots, checks actually performed and unresolved approval dependencies. Never state “Awwwards-ready” or promise an award: demonstrate better clarity, imagery, control, speed and coherent identity instead.

# End of master prompt
