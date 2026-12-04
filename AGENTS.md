<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->
- Internal pages use src/components/internal.tsx (CSS opening choreography + sticky scroll-progress scenes, desktop-only, disabled for reduced motion); homepage never imports it, so the locked homepage stays untouched.
- Typography is one global token system in src/styles.css (unlayered so it overrides Tailwind size utilities); never add page-specific type scales.
- Heavy browser-only scenes (Three.js logo, MapLibre map) live in their own modules loaded via `lazy()` inside `<ClientOnly>`, keeping them out of SSR.
- House facts and scroll mapping live in a tested browser-safe story module; the logo scene isolates the traced central paths with polygon intersections rather than moving whole quadrants, preserving stationary outer artwork.
- Founder profiles use nullable portrait, biography and LinkedIn fields in the House story module, so missing approved assets never become fabricated content or links.
