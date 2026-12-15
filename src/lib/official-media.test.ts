import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

interface OfficialAssetRecord {
  id: string;
  batch: number;
  originalFilename: string;
  originalPath?: string;
  driveSource?: {
    fileId: string;
    folderPath: string;
  };
  optimisedPath: string;
  dimensions: { width: number; height: number };
  orientation: "landscape" | "portrait";
  category: string;
  depicts: string;
  themeOrEvent: string;
  primaryPlacement: string;
  additionalPlacements: string[];
  replacesAiImage: string[];
  confirmationStatus: string;
}

interface OfficialManifest {
  schemaVersion: string;
  batches: Array<{
    batchNumber: number;
    uploadedFilesCount: number;
    uniquePhotosCount: number;
    excludedStockFolder?: string;
    duplicatesDetected: Array<{
      duplicateFile: string;
      matchesOriginal: string;
      md5: string;
    }>;
  }>;
  officialAssets: OfficialAssetRecord[];
  siteWideInventory: {
    alreadyAuthenticPreserved: unknown[];
    remainingAiOrIllustrativeAwaitingFutureBatches: unknown[];
  };
}

const rootDir = process.cwd();
const manifestPath = path.join(rootDir, "public/images/diamond/official/manifest.json");

test("official image manifest tracks Batches 1 to 10 (124 curated + 597 archive official assets), excludes stock photos, and verifies every file", () => {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as OfficialManifest;
  assert.equal(manifest.batches.length, 10);
  assert.equal(manifest.batches[0]?.uploadedFilesCount, 10);
  assert.equal(manifest.batches[0]?.uniquePhotosCount, 9);
  assert.equal(manifest.batches[0]?.duplicatesDetected.length, 1);

  assert.equal(manifest.batches[1]?.uploadedFilesCount, 10);
  assert.equal(manifest.batches[1]?.uniquePhotosCount, 7);
  assert.equal(manifest.batches[1]?.duplicatesDetected.length, 3);

  assert.equal(manifest.batches[2]?.uploadedFilesCount, 11);
  assert.equal(manifest.batches[2]?.uniquePhotosCount, 11);
  assert.equal(manifest.batches[2]?.duplicatesDetected.length, 0);

  assert.equal(manifest.batches[3]?.uploadedFilesCount, 12);
  assert.equal(manifest.batches[3]?.uniquePhotosCount, 10);
  assert.equal(manifest.batches[3]?.duplicatesDetected.length, 2);

  assert.equal(manifest.batches[4]?.uploadedFilesCount, 29);
  assert.equal(manifest.batches[4]?.uniquePhotosCount, 29);
  assert.equal(manifest.batches[4]?.duplicatesDetected.length, 0);
  assert.ok(manifest.batches[4]?.excludedStockFolder?.includes("ShutterStock"));

  assert.ok((manifest.batches[5]?.uniquePhotosCount ?? 0) >= 590);
  assert.ok(manifest.batches[5]?.excludedStockFolder?.includes("ShutterStock"));

  assert.equal(manifest.batches[6]?.uploadedFilesCount, 15);
  assert.equal(manifest.batches[6]?.uniquePhotosCount, 15);
  assert.equal(manifest.batches[6]?.duplicatesDetected.length, 0);

  assert.equal(manifest.batches[7]?.uploadedFilesCount, 13);
  assert.equal(manifest.batches[7]?.uniquePhotosCount, 13);
  assert.equal(manifest.batches[7]?.duplicatesDetected.length, 0);

  assert.equal(manifest.batches[8]?.uploadedFilesCount, 15);
  assert.equal(manifest.batches[8]?.uniquePhotosCount, 15);
  assert.equal(manifest.batches[8]?.duplicatesDetected.length, 0);

  assert.equal(manifest.batches[9]?.uploadedFilesCount, 15);
  assert.equal(manifest.batches[9]?.uniquePhotosCount, 15);
  assert.equal(manifest.batches[9]?.duplicatesDetected.length, 0);

  assert.equal(manifest.officialAssets.length, 124);

  // Confirm every duplicate original file across upload batches is preserved untouched on disk
  for (const batch of manifest.batches) {
    for (const dup of batch.duplicatesDetected) {
      assert.ok(
        fs.existsSync(path.join(rootDir, dup.duplicateFile)),
        `Original duplicate missing: ${dup.duplicateFile}`,
      );
      assert.ok(
        fs.existsSync(path.join(rootDir, dup.matchesOriginal)),
        `Matched original missing: ${dup.matchesOriginal}`,
      );
    }
  }

  for (const asset of manifest.officialAssets) {
    if (asset.batch <= 4 || asset.batch >= 7) {
      assert.ok(asset.originalPath, `Batch ${asset.batch} asset missing originalPath: ${asset.id}`);
      const origDisk = path.join(rootDir, asset.originalPath.replace(/^\/+/, ""));
      assert.ok(fs.existsSync(origDisk), `Original upload missing: ${origDisk}`);
    } else {
      assert.ok(asset.driveSource?.fileId, `Batch 5 asset missing driveSource.fileId: ${asset.id}`);
      assert.ok(
        asset.driveSource?.folderPath && !/shutterstock/i.test(asset.driveSource.folderPath),
        `Batch 5 asset must never originate from ShutterStock: ${asset.id}`,
      );
    }

    const optDisk = path.join(rootDir, "public", asset.optimisedPath.replace(/^\/+/, ""));
    assert.ok(fs.existsSync(optDisk), `Optimised WebP missing: ${optDisk}`);
    const stat = fs.statSync(optDisk);
    assert.ok(stat.size > 20_000, `Optimised WebP unexpectedly small (${stat.size}B): ${optDisk}`);
    assert.ok(asset.optimisedPath.endsWith(".webp"));
    assert.ok(asset.depicts.length > 20);
    assert.ok(asset.primaryPlacement.length > 10);
  }
});

test("every official WebP path referenced in app source exists in the manifest and on disk, and all 124 assets are actively placed", () => {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as OfficialManifest;
  const manifestPaths = new Set(manifest.officialAssets.map((a) => a.optimisedPath));

  const filesToInspect = [
    "src/lib/content.ts",
    "src/lib/menu-media.ts",
    "src/lib/event-images.ts",
    "src/lib/experience-media.ts",
    "src/lib/venues-media.ts",
    "src/lib/gallery-data.ts",
    "src/routes/index.tsx",
    "src/routes/sweets.tsx",
    "src/routes/contact.tsx",
    "src/routes/table.tsx",
  ];

  const usedOfficialPaths = new Set<string>();
  const pathRegex = /\/images\/diamond\/official\/[a-z0-9\-/]+\.webp/g;

  for (const rel of filesToInspect) {
    const content = fs.readFileSync(path.join(rootDir, rel), "utf8");
    const matches = content.match(pathRegex) ?? [];
    assert.ok(
      matches.length > 0 || content.includes("DRIVE_PHOTOS"),
      `Expected official Diamond WebP or Drive media paths in ${rel}`,
    );
    for (const match of matches) {
      if (!match.startsWith("/images/diamond/official/archive/")) {
        assert.ok(manifestPaths.has(match), `Path in ${rel} missing from manifest: ${match}`);
      }
      assert.ok(
        fs.existsSync(path.join(rootDir, "public", match.replace(/^\/+/, ""))),
        `Referenced asset missing on disk: ${match}`,
      );
      usedOfficialPaths.add(match);
    }
  }

  // Every single one of the 66 unique Batch 1-5 photographs must be actively placed on the site
  for (const asset of manifest.officialAssets) {
    assert.ok(
      usedOfficialPaths.has(asset.optimisedPath),
      `Official asset ${asset.id} (${asset.optimisedPath}) is not referenced anywhere in the app`,
    );
  }
});

test("replaced AI placeholders are no longer imported across Homepage, Menu, Sweets, Experience, Events, and Gallery", () => {
  const forbiddenChecks: Array<{ file: string; forbidden: string[] }> = [
    {
      file: "src/lib/content.ts",
      forbidden: [
        "range-indian-classics.jpg",
        "range-regional-kitchens.jpg",
        "range-asian-wok.jpg",
        "range-italian.jpg",
        "range-mediterranean.jpg",
        "range-street-food.jpg",
        "range-modern-indian.jpg",
        "range-jain-satvik.jpg",
        "range-desserts.jpg",
      ],
    },
    {
      file: "src/lib/menu-media.ts",
      forbidden: [
        "diamond-hall.jpg",
        "diamond-hero.jpg",
        "diamond-featured.jpg",
        "diamond-menu.jpg",
        "diamond-philosophy-upload.jpg",
        "theme_",
        "cuisine_",
        "plate_stage_",
        "range-",
        "live-chaat.jpg",
        "live-dessert.jpg",
      ],
    },
    {
      file: "src/lib/event-images.ts",
      forbidden: [
        "diamond-hall.jpg",
        "diamond-hero.jpg",
        "diamond-wedding.jpg",
        "diamond-gift.jpg",
        "diamond-menu.jpg",
        "diamond-featured.jpg",
        "diamond-drinks.jpg",
        "diamond-drinks-2.jpg",
        "diamond-gem.jpg",
        "diamond-philosophy-upload.jpg",
        "venue-destination.jpg",
        "live-chaat.jpg",
        "live-dessert.jpg",
        "range-",
        "plate_stage_",
        "theme_",
        "cuisine_",
      ],
    },
    {
      file: "src/lib/experience-media.ts",
      forbidden: [
        "diamond-hall.jpg",
        "diamond-hero.jpg",
        "diamond-menu.jpg",
        "diamond-philosophy-upload.jpg",
        "exp_",
        "range-",
        "live-chaat.jpg",
        "live-dessert.jpg",
        "diamond-drinks",
      ],
    },
    {
      file: "src/lib/venues-media.ts",
      forbidden: ["diamond-wedding.jpg"],
    },
    {
      file: "src/routes/index.tsx",
      forbidden: [
        "diamond-hall.jpg",
        "diamond-hero.jpg",
        "diamond-wedding.jpg",
        "venue-destination.jpg",
        "diamond-menu.jpg",
        "diamond-featured.jpg",
        "range-",
        "live-chaat.jpg",
        "live-dessert.jpg",
      ],
    },
    {
      file: "src/routes/gallery.tsx",
      forbidden: [
        "diamond-hall.jpg",
        "diamond-hero.jpg",
        "diamond-wedding.jpg",
        "diamond-gift.jpg",
        "venue-destination.jpg",
        "diamond-featured.jpg",
        "live-chaat.jpg",
        "live-dessert.jpg",
        "range-",
      ],
    },
    {
      file: "src/routes/table.tsx",
      forbidden: ["diamond-menu.jpg"],
    },
    {
      file: "src/routes/sweets.tsx",
      forbidden: ["diamond-gift.jpg", "range-desserts.jpg", "AwaitingFrame"],
    },
    {
      file: "src/routes/contact.tsx",
      forbidden: ["diamond-wedding.jpg"],
    },
  ];

  for (const { file, forbidden } of forbiddenChecks) {
    const content = fs.readFileSync(path.join(rootDir, file), "utf8");
    for (const token of forbidden) {
      assert.ok(!content.includes(token), `AI placeholder ${token} still referenced in ${file}`);
    }
  }
});
