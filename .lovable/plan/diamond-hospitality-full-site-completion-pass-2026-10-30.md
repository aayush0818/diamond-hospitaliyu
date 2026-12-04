# Diamond Hospitality — Full Site Completion Pass

Follows the uploaded brief. Decisions you made: new fonts but the current colours stay, the new hero headline with 45+ years, the brief's page names replace the old ones, and the contact form works only in the browser for now.

## 1. Design system
- Switch the fonts to Bodoni Moda for display text and Manrope for body text, navigation, labels and buttons. Apply the brief's type scale and a separate mobile scale.
- Keep the current ivory / charcoal / gold colours.
- Use the shared motion curves and timings: masked line reveals, clip-mask image reveals, and reduced-motion support.

## 2. Homepage
- **Hero:** headline "CATERING FOR THE OCCASIONS THAT MATTER.", the buttons EXPLORE DIAMOND and PLAN YOUR EVENT, and a "45+ YEARS / OF CATERING & HOSPITALITY" banner. No paragraph. The photo settles as the lines reveal one by one.
- **About Us:** stronger editorial layout. The image is revealed left to right while scaling from 1.07 to 1, with light parallax (up to 18px). The homepage keeps exactly one introduction; I'll remove any duplicate history from the homepage and move it to The House.
- **Statistics strip:** a compact band with the approved figures, counting up over about 1.4s. No pinning. Two columns on mobile.
- **Signature Offerings:** a full rebuild following the brief:
  - a stepped architectural intro
  - a sticky dark "SIGNATURE OFFERINGS" bar
  - six large panels that expand and collapse as you scroll (68/32 split, image on the right)
  - exact offering copy
  - a stacked version on mobile
  - If no approved intro paragraph exists, I'll leave it out rather than write one.
- **Loader:** keep the once-per-session branded sequence and update it to the new type. It never blocks the page.
- Range, Live Table and Occasion stay as they are.

## 3. Pages (each with its own layout)
- **The House:** hero, history timeline, family and founders, the Four Ds, social responsibility, Kutch case study.
- **Menu:** hero, menu themes, cuisine categories, One Plate Many Hands.
- **Events** (replaces Occasion): hero, event chapters, weddings.
- **The Diamond Experience / Differentiation** (replaces Experience): event flow, seven differentiation points, Five Senses + Sixth Sense.
- **Venues:** a hotel and venue showcase built with the existing logos.
- **Gallery:** an editorial grid with category filters and an accessible lightbox.
- **Diamond Sweets** (new): hero and mithai sections.
- **Contact:** the nine approved fields with validation, plus loading, success and error states. Submissions won't be sent anywhere until you choose where they should go. The page will say this, and there will be no invented phone number or email.
- Old addresses (/occasion, /experience, /beyond) forward to the new pages.

## 4. Global
- Navigation covers all pages and shows the current page. The mobile overlay locks scrolling, closes with Escape, and closes after you pick a page.
- Subtle page transitions; the loader doesn't replay.
- Footer links updated.

## Content integrity
I'll use only the brief's text and the existing approved text. Wherever the brief needs content that doesn't exist yet (photos, figures, history details), I'll mark it as pending instead of inventing it.

## Technical notes
- Keep the existing GSAP/ScrollTrigger setup. The brief's Framer Motion and React Router are not used in this stack.
- Fonts load through link tags in the page head.
- Each page gets its own title and description.

## Verification
I'll test with a real browser at desktop and mobile sizes and with reduced motion on:
- the Signature Offerings scroll sequence
- counters ending on the exact figures
- gallery filters and lightbox
- contact form validation and its states
- mobile menu and redirects
- no horizontal overflow and no console errors
