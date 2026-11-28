import { describe, expect, it } from "vitest";
import { getTerm } from ".";
import { pairOf } from "./compare";
import { vibeGroups, vibePairs } from "./vibe-coding";

describe("바이브 코딩 안내 용어", () => {
  const slugs = vibeGroups.flatMap((g) => g.slugs);

  it("모든 slug가 사전에 있고 중복이 없다", () => {
    for (const s of slugs) expect(getTerm(s), s).toBeDefined();
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("묶음 5~7개, 용어 30~40개", () => {
    expect(vibeGroups.length).toBeGreaterThanOrEqual(5);
    expect(vibeGroups.length).toBeLessThanOrEqual(7);
    expect(slugs.length).toBeGreaterThanOrEqual(30);
    expect(slugs.length).toBeLessThanOrEqual(40);
  });

  it("헷갈리는 짝은 모두 나란히 비교 페이지가 있다", () => {
    for (const [a, b] of vibePairs) expect(pairOf(a, b), `${a}-${b}`).toBeDefined();
  });
});
