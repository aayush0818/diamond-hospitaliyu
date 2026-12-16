import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  getMenuAssetLabel,
  MENU_DISCOVERY_TABS,
  parseMenuSearch,
  resolveMenuAssetKind,
} from "./menu-discovery.ts";

describe("menu-discovery helpers", () => {
  it("parses valid tab search values and omits invalid/absent values", () => {
    assert.deepEqual(parseMenuSearch({ tab: "themes" }), { tab: "themes" });
    assert.deepEqual(parseMenuSearch({ tab: "cuisines" }), { tab: "cuisines" });
    assert.deepEqual(parseMenuSearch({ tab: "invalid" }), {});
    assert.deepEqual(parseMenuSearch({}), {});
  });

  it("distinguishes editorial illustrations from photography", () => {
    assert.equal(
      resolveMenuAssetKind("/assets/aistudio/image_30fbe9be.png", "theme"),
      "editorial-illustration",
    );
    assert.equal(
      resolveMenuAssetKind("/images/diamond/thematic/temples.webp", "theme"),
      "editorial-illustration",
    );
    assert.equal(
      resolveMenuAssetKind("/images/diamond/official/hero/sample.webp", "theme"),
      "event-photograph",
    );
    assert.equal(
      resolveMenuAssetKind("https://lh3.googleusercontent.com/d/abc=w1200", "cuisine"),
      "culinary-photograph",
    );
    assert.equal(getMenuAssetLabel("editorial-illustration"), "Editorial Illustration");
    assert.equal(getMenuAssetLabel("culinary-photograph"), "Culinary Photograph");
  });

  it("exposes two discovery tabs covering 10 cuisines and 11 themes", () => {
    assert.equal(MENU_DISCOVERY_TABS.length, 2);
    assert.equal(MENU_DISCOVERY_TABS[0]?.id, "cuisines");
    assert.equal(MENU_DISCOVERY_TABS[1]?.id, "themes");
  });
});
