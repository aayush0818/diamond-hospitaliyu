# Internal pages: design correction and rebuild

The homepage stays exactly as it is. Everything below applies only to the internal pages.

## 1. Typography
- Build a temporary specimen page at `/type-specimen` showing the six required sample lines, founder names, numbers, paragraphs, nav and form labels, and dates. Compare Option B (Newsreader 500/600 + DM Sans) with the open-source fallback at 1440, 1024 and 390 px, and capture screenshots.
- Canela and Larken are commercial fonts with no web licence in the project, so the internal pages will use **Newsreader Variable (medium weights) + DM Sans**. Remove Bodoni Moda and Manrope from the internal pages. Apply the brief's hierarchy table (sizes, line heights, letter spacing) as dedicated type classes. Delete the specimen page once the choice is confirmed.

## 2. The House
- Rebuild the sections in the brief's order: Hero, About, a vertical Legacy timeline (centre spine that draws as you scroll, dated entries alternating sides, exact entries), a new Founders composition (three named portrait frames that wait for real photos), a simple Community Work grid, and Kutch.
- **Four Ds:** remove the four-triangle drawing. Trace the official logo PNG into vector paths and keep its real geometry. Extrude it in Three.js with bevels, an antique-brass material, soft studio light and shadows. As you scroll, the logo's real segments separate, Dish → Detail → Discipline → Delight show in turn, then the logo reassembles. Phones and reduced-motion get a still logo with a stacked list.

## 3. Menu
- Thematic menus stay. Nine Cuisines becomes a strictly aligned 3×3 grid with a consistent image ratio, number, name and line of copy. Hovering raises the image slightly and adds a gold rule.
- **One Plate, Many Hands:** build the scroll-driven Three.js stage (camera, studio lighting, contact shadows, six sequences tied to scroll progress, low-power fallback). The brief forbids cartoon substitutes, and the project has no photoreal plate, dish or rigged-hand models. Until licensed models are supplied, the stage shows labelled "model pending" frames, and I will list the exact models needed (ceramic plate GLB, PBR dish GLB, rigged hand GLB).

## 4. The Experience
Each section gets its own layout:
- Flow of the Event becomes a six-stage process map. A connector line draws as you scroll and the active stage is highlighted.
- What Makes Diamond Diamond becomes an editorial spread with an asymmetric feature and a numbered list.
- Five Senses + The Sixth becomes a sensory mosaic where hovering or tapping a tile expands it.

## 5. Venues
- Replace the hand-drawn India outline with a MapLibre GL map. The map uses Natural Earth GeoJSON, which is public domain and allowed for commercial use, not Survey of India data. It gets a pale warm style, muted state lines and accurately placed destinations. Clicking an item in the list flies the map to that place and highlights its marker. Flag for Diamond: international boundary depictions in India have legal display requirements, and Diamond should approve the boundary dataset before launch.

## 6. Other pages
Events, Gallery, Sweets and Contact switch to the new type system and the brief's alignment rules. Their content stays the same.

## Technical notes
- New dependencies: `@fontsource-variable/newsreader`, `@fontsource-variable/dm-sans` and `maplibre-gl`. `three`, `@react-three/fiber` and `drei` are already installed.
- Three.js and MapLibre scenes load lazily, only in the browser, so the server render stays safe. Each scene is cleaned up on navigation, and only one pinned scene is allowed per screen.
- Logo tracing uses potrace on the existing logo asset.
- Verification: Playwright screenshots at 1440/1024/390 on every internal page, scroll forward and back through the House, Menu and Experience scenes, a reduced-motion pass, the existing enquiry tests, and a confirmation that the homepage files are unchanged.

## Still pending from Diamond
- Photoreal 3D models
- Founder and family photos
- Approval of the map boundary data
- Where enquiries should be sent
