import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getEmpanelledComparisonRows } from "./venues-comparison";
import { EMPANELLED_VENUES } from "./venues-data";

describe("getEmpanelledComparisonRows", () => {
  it("returns one verified comparison row per empanelled venue", () => {
    const rows = getEmpanelledComparisonRows();
    assert.equal(rows.length, EMPANELLED_VENUES.length);
    assert.equal(rows.length, 4);
    for (const row of rows) {
      assert.ok(row.name.length > 0);
      assert.ok(row.area.length > 0);
      assert.ok(row.settingSummary.length > 0);
      assert.ok(row.capacitySummary.length > 0);
    }
  });

  it("preserves exact published capacity figures without rounding or invention", () => {
    const rows = getEmpanelledComparisonRows();
    const asian = rows.find((r) => r.id === "asian-banquets");
    const samarambh = rows.find((r) => r.id === "samarambh-lawn");
    const adara = rows.find((r) => r.id === "adara-banquets");
    const welcome = rows.find((r) => r.id === "welcome-lawns");

    assert.equal(asian?.capacitySummary, "100–1,200 guests");
    assert.equal(samarambh?.capacitySummary, "Up to 1,300 (Grand Lawn)");
    assert.equal(adara?.capacitySummary, "Confirmed on enquiry");
    assert.equal(welcome?.capacitySummary, "Confirmed on enquiry");
  });
});
