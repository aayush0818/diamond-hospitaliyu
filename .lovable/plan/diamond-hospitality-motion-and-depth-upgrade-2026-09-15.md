# Diamond Hospitality motion and depth upgrade

## Goal
Rework the existing five-page site so its movement, pacing, and visual depth closely follow the Amrit Palace reference while preserving Diamond Hospitality’s current colors, fonts, routes, and original imagery/content.

The current mismatch is confirmed: only the opening title and marquee animate today, while the reference choreographs nearly every heading, image, section transition, navigation state, and interactive control.

## Motion system
- Add the same underlying motion approach used by the reference: Lenis-style smooth desktop scrolling, GSAP timelines, ScrollTrigger, and split-character text animation.
- Match the reference scroll feel: approximately 1.2-second exponential easing on desktop, native scrolling on touch devices.
- Replace block-level fades with character-by-character reveals:
  - characters fade in over roughly 0.25 seconds each;
  - stagger spreads across roughly 0.8 seconds;
  - reveal begins when the element reaches about 70% of the viewport;
  - each reveal runs once.
- Sequence opening content instead of revealing it as one block: title lines, side captions, supporting copy, rule, and menu link enter in a controlled order.
- Add masked word/line reveals where the reference uses clipped typography, especially for large section titles.
- Recreate the reference’s letter replay on key CTA hover, plus restrained image-scale and link-line interactions.
- Preserve a complete reduced-motion mode with all content immediately visible and no smooth-scroll override.

## Scroll and navigation behavior
- Convert the header from a static overlay into the reference-style fixed header:
  - transparent over the opening image;
  - hides upward as the first screen leaves;
  - returns as a dark translucent bar with subtle blur and border where needed;
  - transition around 450ms.
- Rebuild the mobile menu as a full-height editorial panel sliding from the right, with staggered navigation labels and a synchronized menu/close icon.
- Keep touch scrolling native and simplify expensive effects on smaller screens.

## Page depth and section choreography
- Recompose the homepage into longer cinematic scenes rather than flat stacked bands:
  1. full-height opening image with layered title and captions;
  2. full-height visual statement that scales from about 95% to 100% as it enters;
  3. extended menu scene with image and copy moving at different rates;
  4. catering headline composition with oversized split typography and side captions;
  5. drinks scene with cropped images, layered text, and staggered entry;
  6. immersive full-width closing image with foreground copy;
  7. testimonial/menu carousel with an 800ms slide transition;
  8. closing invitation and footer.
- Introduce real depth through foreground/background separation, clipped image frames, section overlap, slow image scaling, subtle vertical parallax, and changing image crops—not decorative shadows or generic cards.
- Vary section proportions and spacing so consecutive areas no longer repeat the same 50/50 layout.
- Give Menu, Catering, About, and Contact the same shared reveal language, fixed-header behavior, section transitions, and closing cadence without making every page structurally identical.
- Keep the existing wording and four original images unless a scene needs an additional crop; no Amrit Palace branding, photography, or written content will be copied.

## Interaction details to match
- Trigger major text at `top 70%` and run once.
- Use the reference’s premium deceleration curves for image/button transforms.
- Add scroll-linked image scale and vertical movement only inside clipped containers.
- Keep the event/menu carousel draggable with 3 items on desktop, 2 on tablet, and 1 on mobile; transition duration around 800ms.
- Tune the marquee to feel integrated with scroll direction and page pacing rather than running as an isolated decoration.
- Prevent layout shifts by reserving stable section, image, and carousel dimensions.

## Technical approach
- Add client-safe motion primitives for split text, scroll reveals, parallax media, and staggered groups, then reuse them across all routes.
- Initialize browser-only motion after hydration so server rendering remains stable.
- Clean up every animation context, listener, observer, and split-text instance during route changes.
- Keep design colors in the existing semantic tokens and retain the current Cormorant Garamond/Manrope typography.

## Validation
- Compare the Diamond homepage and reference side by side at several scroll positions on desktop and mobile.
- Verify opening sequence, header transition, every major section reveal, hover animation, mobile menu, carousel dragging, and route navigation.
- Check for text clipping, overlap, scroll jank, hydration errors, missing content, and layout movement.
- Verify reduced-motion behavior and confirm all five pages remain readable and usable without animation.
