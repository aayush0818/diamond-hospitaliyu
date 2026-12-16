import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { splitSubEventDishes } from "./events-template-model";

describe("splitSubEventDishes", () => {
  it("slices a 6-dish list into 3 initial items and 3 disclosure overflow items", () => {
    const items = ["d1", "d2", "d3", "d4", "d5", "d6"];
    const result = splitSubEventDishes(items, 3);
    assert.deepEqual(result.initial, ["d1", "d2", "d3"]);
    assert.deepEqual(result.overflow, ["d4", "d5", "d6"]);
    assert.equal(result.hasOverflow, true);
  });

  it("handles lists shorter than or equal to initialCount without overflow", () => {
    const items = ["d1", "d2"];
    const result = splitSubEventDishes(items, 3);
    assert.deepEqual(result.initial, ["d1", "d2"]);
    assert.deepEqual(result.overflow, []);
    assert.equal(result.hasOverflow, false);
  });
});
