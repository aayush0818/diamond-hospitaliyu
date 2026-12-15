import test from "node:test";
import assert from "node:assert/strict";
import {
  buildResponsiveImageProps,
  getGalleryTileWidthForColumns,
  isGoogleDriveImageUrl,
  resizeDriveImageUrl,
} from "./responsive-image";

const SAMPLE_DRIVE = "https://lh3.googleusercontent.com/d/1AbCdEfGhIjKlMnOpQrStUvWxYz=w1080";
const SAMPLE_DRIVE_BARE = "https://lh3.googleusercontent.com/d/1AbCdEfGhIjKlMnOpQrStUvWxYz";

test("detects Google Drive lh3 URLs accurately", () => {
  assert.equal(isGoogleDriveImageUrl(SAMPLE_DRIVE), true);
  assert.equal(isGoogleDriveImageUrl(SAMPLE_DRIVE_BARE), true);
  assert.equal(isGoogleDriveImageUrl("/images/diamond/food-01.webp"), false);
  assert.equal(isGoogleDriveImageUrl("https://example.com/photo.jpg"), false);
});

test("rewrites Google Drive width parameter and clamps extremes", () => {
  assert.equal(
    resizeDriveImageUrl(SAMPLE_DRIVE, 480),
    "https://lh3.googleusercontent.com/d/1AbCdEfGhIjKlMnOpQrStUvWxYz=w480"
  );
  assert.equal(
    resizeDriveImageUrl(SAMPLE_DRIVE_BARE, 720),
    "https://lh3.googleusercontent.com/d/1AbCdEfGhIjKlMnOpQrStUvWxYz=w720"
  );
  assert.equal(
    resizeDriveImageUrl(SAMPLE_DRIVE, 40),
    "https://lh3.googleusercontent.com/d/1AbCdEfGhIjKlMnOpQrStUvWxYz=w160"
  );
  assert.equal(
    resizeDriveImageUrl(SAMPLE_DRIVE, 5000),
    "https://lh3.googleusercontent.com/d/1AbCdEfGhIjKlMnOpQrStUvWxYz=w2000"
  );
  assert.equal(resizeDriveImageUrl("/images/diamond/food-01.webp", 480), "/images/diamond/food-01.webp");
});

test("builds srcSet, sizes, and no-referrer policy for Drive images while leaving local assets clean", () => {
  const driveProps = buildResponsiveImageProps(SAMPLE_DRIVE, "ribbon");
  assert.equal(
    driveProps.src,
    "https://lh3.googleusercontent.com/d/1AbCdEfGhIjKlMnOpQrStUvWxYz=w640"
  );
  assert.ok(driveProps.srcSet?.includes("=w360 360w"));
  assert.ok(driveProps.srcSet?.includes("=w560 560w"));
  assert.ok(driveProps.srcSet?.includes("=w800 800w"));
  assert.ok(driveProps.sizes && driveProps.sizes.length > 0);
  assert.equal(driveProps.referrerPolicy, "no-referrer");
  assert.equal(driveProps.loading, "lazy");
  assert.equal(driveProps.decoding, "async");

  const localProps = buildResponsiveImageProps("/images/diamond/food-01.webp", "ribbon", {
    eager: true,
    fetchPriority: "high",
  });
  assert.deepEqual(localProps, {
    src: "/images/diamond/food-01.webp",
    loading: "eager",
    decoding: "async",
    fetchPriority: "high",
  });
});

test("selects appropriate tile resolution per gallery column density", () => {
  assert.equal(getGalleryTileWidthForColumns(2), 480);
  assert.equal(getGalleryTileWidthForColumns(3), 600);
  assert.equal(getGalleryTileWidthForColumns(5), 720);
});
