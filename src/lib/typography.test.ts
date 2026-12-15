import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const stylesCss = fs.readFileSync(path.join(rootDir, "src/styles.css"), "utf8");
const rootTsx = fs.readFileSync(path.join(rootDir, "src/routes/__root.tsx"), "utf8");

test("global typography loads Cormorant Garamond (upright editorial weights) and Manrope via self-hosted fontsource with zero italics", () => {
  assert.ok(stylesCss.includes('@import "@fontsource/cormorant-garamond/300.css";'));
  assert.ok(stylesCss.includes('@import "@fontsource/cormorant-garamond/400.css";'));
  assert.ok(stylesCss.includes('@import "@fontsource/cormorant-garamond/500.css";'));
  assert.ok(stylesCss.includes('@import "@fontsource/cormorant-garamond/600.css";'));
  assert.ok(stylesCss.includes('@import "@fontsource-variable/manrope";'));
  assert.ok(stylesCss.includes('@import "@fontsource-variable/noto-serif-devanagari";'));
  assert.ok(stylesCss.includes('@import "@fontsource/rozha-one";'));
  assert.ok(stylesCss.includes('--font-display: "Cormorant Garamond"'));
  assert.ok(stylesCss.includes('--font-sans: "Manrope Variable", "Manrope"'));
  assert.ok(stylesCss.includes("--font-devanagari:"));
  assert.ok(stylesCss.includes("--font-rozha:"));
  assert.equal(stylesCss.includes("font-style: italic"), false);
  assert.equal(rootTsx.includes("fonts.googleapis.com"), false);
});

test("fluid clamp() typography tokens and typographic rules match the high-contrast editorial specification", () => {
  for (const token of [
    "--t-h1: clamp(",
    "--t-h2: clamp(",
    "--t-h3: clamp(",
    "--t-accordion: clamp(",
    "--t-lead: clamp(",
    "--t-body: clamp(",
    "--t-eyebrow: clamp(",
    "--t-nav: clamp(",
    "--t-caption: clamp(",
    "--t-button: clamp(",
  ]) {
    assert.ok(stylesCss.includes(token), `Missing fluid token ${token}`);
  }

  assert.match(
    stylesCss,
    /h1, \.display-xl, \.t-h1 \{[^}]*font-family: var\(--font-display\);[^}]*font-weight: 400;[^}]*line-height: 0\.98;/,
  );
  assert.match(
    stylesCss,
    /h2, \.display-lg, \.t-h2 \{[^}]*font-family: var\(--font-display\);[^}]*font-weight: 400;[^}]*line-height: 1\.04;/,
  );
  assert.match(stylesCss, /h3, \.t-h3 \{[^}]*font-family: var\(--font-display\);[^}]*font-weight: 500;/);
  assert.match(stylesCss, /\.t-accordion \{[^}]*font-family: var\(--font-display\);[^}]*font-weight: 500;/);
  assert.match(stylesCss, /body \{[^}]*font-family: var\(--font-sans\);[^}]*font-weight: 400;/);
  assert.match(stylesCss, /\.nav-link, \.t-nav \{[^}]*font-weight: 500;/);
  assert.match(stylesCss, /\.eyebrow, \.t-eyebrow \{[^}]*letter-spacing: 0\.16em;[^}]*text-transform: uppercase;/);
});
