import { describe, expect, it } from "vitest";
import { pickable } from "@/content/materials";
import { FOOTPRINT, houseShapes, roofArea } from "@/lib/roof-geometry";

describe("roof pitch study", () => {
  it("matches the geometry of a sloped plane", () => {
    expect(roofArea(0)).toBe(FOOTPRINT);
    expect(roofArea(12)).toBeCloseTo(FOOTPRINT * Math.SQRT2);
    expect(roofArea(9)).toBeCloseTo(FOOTPRINT * 1.25); // a 3-4-5 triangle
  });

  it("draws every part at every pitch the slider offers", () => {
    for (let rise = 2; rise <= 12; rise++) for (const shape of Object.values(houseShapes(rise))) expect(shape).toMatch(/^M[-\d. LMZ]+$/);
  });
});

it("offers four materials with complete traits", () => {
  expect(pickable).toHaveLength(4);
  for (const { weight, upkeep, suits } of pickable) expect([weight, upkeep, suits].every(Boolean)).toBe(true);
});
