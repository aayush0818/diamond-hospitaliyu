import { describe, expect, it } from "vitest";
import { beginning, matunga, expansion, familyNames, houseTimeline, founderProfiles, fourDActive, centralDDepth, centralDPaths } from "./house-story";
import { fourDs, kutchChapters } from "./pages-content";

describe("approved House facts and scroll mapping", () => {
  it("keeps the supplied continuous chronology including the full Kutch date", () => {
    expect(houseTimeline.map(entry => entry.date)).toEqual(["1981", "1985", "1988", "1992", "1996", "26 January 2001", "2005", "2009", "2010 onwards", "2012", "2015", "2016", "TODAY"]);
  });
  it("distinguishes the four proposed narrative milestones from historical milestones", () => {
    expect(houseTimeline.filter(entry => entry.narrative).map(entry => entry.date)).toEqual(["1985", "1988", "1996", "2005"]);
  });
  it("emphasises only the beginning and Kutch milestone", () => {
    expect(houseTimeline.filter(entry => entry.emphasis).map(entry => entry.date)).toEqual(["1981", "26 January 2001"]);
  });
  it("uses the supplied individual designations without inventing personal assets", () => {
    expect(founderProfiles.map(({ name, designation }) => [name, designation])).toEqual([["Rajesh Shah", "Founder"], ["Viral Shah", "Leadership"], ["Jimit Shah", "Leadership"]]);
    expect(founderProfiles.map(({ portrait, biography, linkedin }) => [portrait, biography, linkedin])).toEqual([[null, null, null], [null, null, null], [null, null, null]]);
  });
  it("keeps the beginning in 1981 and the Matunga growth undated", () => {
    expect(beginning.date).toBe("1981");
    expect("date" in matunga).toBe(false);
  });
  it("keeps all six supplied expansion dates and venue identities", () => {
    expect(expansion.map(({ date, venue }) => [date, venue])).toEqual([
      ["1992", "Mahakavi Kalidas Natyamandir"], ["2009", "Jupiter Banquet"], ["From 2010", null],
      ["2012", "Asian Banquet"], ["2015", "Thane Club"], ["2016", "Samarambh Lawn and Banquets"],
    ]);
  });
  it("uses only the three supplied family names", () => {
    expect(familyNames).toEqual(["Rajesh Shah", "Viral Shah", "Jimit Shah"]);
  });
  it("maps the four brand values to forward and reverse scroll positions", () => {
    expect(fourDs.map(d => d.name)).toEqual(["Dish", "Detail", "Diversity", "Devotion"]);
    expect([0, .35, .6, .85, 1, .6, .35, 0].map(fourDActive)).toEqual([0, 1, 2, 3, 3, 2, 1, 0]);
  });
  it("moves only the active central D, not an arbitrary quadrant", () => {
    expect(centralDPaths).toEqual({ top: 13, joinedSidesAndBottom: 14, stationaryCentre: 15 });
    for (let active = 0; active < 4; active++) {
      expect([0, 1, 2, 3].map(i => centralDDepth(i, active))).toEqual([0, 1, 2, 3].map(i => i === active ? .16 : 0));
    }
    expect(centralDDepth(-1, 2)).toBe(0);
  });
  it("retains all six Kutch stages", () => {
    expect(kutchChapters).toEqual(["The earthquake", "The need for food", "The people involved", "Preparation", "Movement of meals", "Communities being served"]);
  });
});