import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const stylesCss = fs.readFileSync(path.join(rootDir, "src/styles.css"), "utf8");
const rootTsx = fs.readFileSync(path.join(rootDir, "src/routes/__root.tsx"), "utf8");

test("global typography loads Cormorant Garamond (Regular & Italic) and Plus Jakarta Sans locally and via Google Fonts", () => {
  assert.ok(stylesCss.includes('@import "@fontsource/cormorant-garamond/400.css";'));
  assert.ok(stylesCss.includes('@import "@fontsource/cormorant-garamond/400-italic.css";'));
  assert.ok(stylesCss.includes('@import "@fontsource-variable/plus-jakarta-sans";'));
  assert.ok(stylesCss.includes('--font-display: "Cormorant Garamond"'));
  assert.ok(stylesCss.includes('--font-sans: "Plus Jakarta Sans Variable", "Plus Jakarta Sans"'));
  assert.ok(rootTsx.includes("family=Cormorant+Garamond"));
  assert.ok(rootTsx.includes("family=Plus+Jakarta+Sans"));
});

test("catering typography hierarchy enforces exact roles, weights, sizes, line-heights, and letter-spacing", () => {
  // Hero & Section Headings (H1, H2): Cormorant Garamond 400, 48px-72px, line-height 1.1, italic emphasis enabled
  assert.ok(stylesCss.includes("--t-h1: 48px;"));
  assert.ok(stylesCss.includes("--t-h1: 72px;"));
  assert.ok(stylesCss.includes("--t-h2: 48px;"));
  assert.ok(stylesCss.includes("--t-h2: 56px;"));
  assert.match(stylesCss, /h1, \.display-xl, \.t-h1 \{[^}]*font-family: var\(--font-display\);[^}]*font-weight: 400;[^}]*line-height: 1\.1;/);
  assert.match(stylesCss, /h2, \.display-lg, \.t-h2 \{[^}]*font-family: var\(--font-display\);[^}]*font-weight: 400;[^}]*line-height: 1\.1;/);
  assert.match(stylesCss, /h1 em, h2 em, \.display-xl em, \.display-lg em, \.t-h1 em, \.t-h2 em \{[^}]*font-style: italic;/);

  // Subheadings & Menu Categories (H3, H4): Plus Jakarta Sans 600, all-caps, 12px-14px, +16% to +18% letter-spacing
  assert.ok(stylesCss.includes("--t-h3: 13px;"));
  assert.ok(stylesCss.includes("--t-h3: 14px;"));
  assert.ok(stylesCss.includes("--t-h4: 12px;"));
  assert.ok(stylesCss.includes("--t-h4: 13px;"));
  assert.match(stylesCss, /h3, \.t-h3 \{[^}]*font-family: var\(--font-sans\);[^}]*font-weight: 600;[^}]*letter-spacing: 0\.18em;[^}]*text-transform: uppercase;/);
  assert.match(stylesCss, /h4, \.t-h4 \{[^}]*font-family: var\(--font-sans\);[^}]*font-weight: 600;[^}]*letter-spacing: 0\.16em;[^}]*text-transform: uppercase;/);

  // Body Copy & Dish Descriptions: Plus Jakarta Sans 400, 16px-18px, line-height 1.6
  assert.ok(stylesCss.includes("--t-body: 16px;"));
  assert.ok(stylesCss.includes("--t-body: 18px;"));
  assert.match(stylesCss, /body \{[^}]*font-family: var\(--font-sans\);[^}]*font-weight: 400;[^}]*line-height: 1\.6;/);

  // Buttons, Prices & Dietary Tags: Plus Jakarta Sans 500, 13px-14px
  assert.ok(stylesCss.includes("--t-button: 13px;"));
  assert.ok(stylesCss.includes("--t-button: 14px;"));
  assert.match(stylesCss, /button, \.t-button \{[^}]*font-family: var\(--font-sans\);[^}]*font-size: var\(--t-button\);[^}]*font-weight: 500;/);
  assert.match(stylesCss, /\.t-tag, \.t-price \{[^}]*font-family: var\(--font-sans\);[^}]*font-size: var\(--t-tag\);[^}]*font-weight: 500;/);
});
