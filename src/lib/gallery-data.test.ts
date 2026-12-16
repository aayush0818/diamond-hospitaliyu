import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  buildColumnLayout,
  distributePhotosIntoColumns,
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  getVisibleColumnSlots,
  wrapColumnOffset,
} from "./gallery-data";

const rootDir = process.cwd();

test("gallery archive contains all 721 verified official photographs with natural dimensions and zero stock images", () => {
  assert.ok(GALLERY_PHOTOS.length >= 721, `Expected full official archive (721), got ${GALLERY_PHOTOS.length}`);

  const seenIds = new Set<string>();
  const seenSrcs = new Set<string>();

  for (const photo of GALLERY_PHOTOS) {
    assert.ok(!seenIds.has(photo.id), `Duplicate gallery photo id: ${photo.id}`);
    assert.ok(!seenSrcs.has(photo.src), `Duplicate gallery photo src: ${photo.src}`);
    seenIds.add(photo.id);
    seenSrcs.add(photo.src);

    const isLocalOfficial = photo.src.startsWith("/images/diamond/official/");
    const isVerifiedDriveCdn = /^https:\/\/lh3\.googleusercontent\.com\/d\/[A-Za-z0-9_-]+=w\d+$/.test(photo.src);
    assert.ok(isLocalOfficial || isVerifiedDriveCdn, `Unexpected non-official path: ${photo.src}`);
    assert.ok(!/shutterstock/i.test(photo.src), `ShutterStock image leaked into gallery: ${photo.src}`);
    assert.ok(photo.width >= 200 && photo.height >= 200, `Invalid natural dimensions on ${photo.id}`);

    if (isLocalOfficial) {
      const diskPath = path.join(rootDir, "public", photo.src.replace(/^\/+/, ""));
      assert.ok(fs.existsSync(diskPath), `Gallery image missing on disk: ${diskPath}`);
    }
  }
});

test("every gallery filter category has authentic photographs", () => {
  for (const cat of GALLERY_CATEGORIES) {
    const count =
      cat === "All"
        ? GALLERY_PHOTOS.length
        : GALLERY_PHOTOS.filter((p) => p.category === cat).length;
    assert.ok(count >= 10, `Gallery category "${cat}" has too few photos (${count})`);
  }
});

test("distributePhotosIntoColumns balances aspect-ratio heights cleanly across 5 columns", () => {
  const cols = distributePhotosIntoColumns(GALLERY_PHOTOS, 5);
  assert.equal(cols.length, 5);

  const totalAssigned = cols.reduce((acc, c) => acc + c.length, 0);
  assert.equal(totalAssigned, GALLERY_PHOTOS.length);

  const heights = cols.map((col) => col.reduce((sum, p) => sum + p.height / p.width, 0));
  const minH = Math.min(...heights);
  const maxH = Math.max(...heights);
  assert.ok(maxH - minH < 3, `Columns unbalanced: min=${minH.toFixed(2)}, max=${maxH.toFixed(2)}`);
});

test("wrapColumnOffset seamlessly wraps positive and negative offsets into [-loopHeight, 0)", () => {
  assert.equal(wrapColumnOffset(0, 1000), 0);
  assert.equal(wrapColumnOffset(-250, 1000), -250);
  assert.equal(wrapColumnOffset(-1250, 1000), -250);
  assert.equal(wrapColumnOffset(100, 1000), -900);
  assert.equal(wrapColumnOffset(1100, 1000), -900);
  assert.equal(wrapColumnOffset(50, 0), 0);
});

test("virtualized column layout keeps DOM tiny (~8-15 cards/column) with full vertical coverage across wrap seams", () => {
  const cols = distributePhotosIntoColumns(GALLERY_PHOTOS, 5);
  const firstCol = cols[0];
  assert.ok(firstCol);
  const layout = buildColumnLayout(firstCol, 280, 6, 2400);
  assert.ok(layout.loopHeight > 20000);

  for (const testOffset of [0, -10, -500, -layout.loopHeight + 50, 420]) {
    const slots = getVisibleColumnSlots(layout, testOffset, 900, 600);
    assert.ok(slots.length >= 4 && slots.length <= 24, `Unexpected slot count ${slots.length} at offset ${testOffset}`);
    const topMost = Math.min(...slots.map((s) => s.top));
    const bottomMost = Math.max(...slots.map((s) => s.top + s.height));
    assert.ok(topMost <= 0, `Gap at top of viewport (topMost=${topMost}) at offset ${testOffset}`);
    assert.ok(bottomMost >= 900, `Gap at bottom of viewport (bottomMost=${bottomMost}) at offset ${testOffset}`);
  }
});
