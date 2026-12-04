# Internal pages: structural rebuild (House, Menu, Events, Experience)

Homepage, hero video, colours and the current internal fonts (Newsreader + DM Sans) stay exactly as they are. Content comes only from the approved Content Bible; nothing is invented to fill space.

## Order of work (follows the brief's priority list)

1. **House structure and vertical timeline**
   - Sections in this order: Hero, About Diamond, Legacy, Founders, Four Ds, Community Work, Kutch, Plan Your Event.
   - About image lines up with the headline and copy on the grid.
   - Legacy stays vertical with only verified dates; the gold line draws downward as you scroll, and each date lights up when the line reaches it.
2. **Four Ds: light up each D in the centre of the logo**
   - The current medallion animation stays as it is. Inside the centre of the logo, the four D shapes come forward one at a time (Dish, Detail, Discipline, Delight). Each moves about 5–9 px towards the viewer, grows by up to 4% and catches a little more light, while the title and its approved description change.
   - The four D shapes come from the actual logo artwork, separated without being redrawn. If the traced logo can't separate them cleanly, I'll say so and ask for the vector logo.
3. **Founders and Community Work**
   - Founders become a name index with no empty photo boxes.
   - Community Work is a still, documentary-style list with no scroll animation.
   - Kutch is laid out clearly in date order.
4. **Menu**
   - Themed menus get a deliberate image layout.
   - Nine Cuisines become a grid with identical photo frames and aligned, readable titles.
5. **One Plate, Many Hands**
   - Planned as a scroll-scrubbed 3D scene: real plate, rigged realistic hands, prepared food, soft light, fixed camera, reversible on scroll.
   - **Blocker:** the project has no licensed photoreal hand, plate or food models. I'll set up the scene, controls and mobile version, then list exactly which models are missing. I won't present a cartoon stand-in as finished.
6. **Events: 53 pages plus two-level navigation**
   - `/events` overview with the exact heading and copy, and six large linked panels on a shared grid.
   - Six category pages with breadcrumbs, a hero and an aligned index of every sub-event with its full two-line description.
   - 46 sub-event pages, each on its own address. Each has a breadcrumb, a hero, the exact description, a feature section, previous/next/back links and a Plan Your Event button. They use one of three layouts (image-led, split or typographic), chosen by which photo is actually available.
   - Engagement appears under both Weddings and Private, each with its own page.
   - Destination has a category page only, with no invented sub-events.
   - Desktop Events menu: a dark two-panel dropdown with categories on the left and sub-events on the right. It opens in 150–200 ms and closes on Escape or a click outside. Phones get a nested menu with a back button.
   - Any sub-event with no approved description in the Content Bible is flagged to you, not written by me.
7. **The Experience**
   - Flow of the Event as a six-stage process with all content visible.
   - Seven differentiators, each with its own layout.
   - Five Senses and the Sixth Sense with complete paragraphs.
   - Mostly still, with subtle motion only.

## Checks before reporting
- Look at each page as it actually renders at 1440, 1280, 1024, 768, 390 and 360 px wide.
- Load all 53 Events pages directly, check every breadcrumb and previous/next link, and click through the dropdown on desktop and on phones.
- Scroll the Four Ds forwards and backwards.

## Technical notes
- Event data moves into one typed structure (category → sub-events with slug, title and description). One dynamic route `events_.$category.$sub.tsx` serves all sub-event pages, with `notFound()` for unknown slugs and its own head() per page. The header dropdown and mobile menu read from the same data.
- The Four Ds change only touches the centre meshes in `diamond-logo-3d.tsx`.
- Grid: 1280 px content width with 80 px margins on desktop, 32 px on tablet, 20 px on phones, 12 columns with 24 px gaps.
