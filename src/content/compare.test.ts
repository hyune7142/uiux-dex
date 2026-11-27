import { describe, expect, it } from "vitest";
import { buildPairs, comparePairs, getPair, pairDescriptionSource, pairOf } from "./compare";
import { getTerm, terms } from ".";

describe("나란히 비교 데이터", () => {
  it("30쌍 모두 있는 항목이고 서로 연결돼 있으며, 차이 문장은 각 항목 원문 그대로다", () => {
    expect(comparePairs).toHaveLength(30);
    for (const p of comparePairs) {
      expect(p.slug).toBe(`${p.a.slug}-vs-${p.b.slug}`);
      expect(p.a.confusables.find((c) => c.slug === p.b.slug)?.diff).toBe(p.aDiff);
      expect(p.b.confusables.find((c) => c.slug === p.a.slug)?.diff).toBe(p.bDiff);
    }
    expect(comparePairs[0].slug).toBe("toggle-vs-checkbox");
    expect(new Set(comparePairs.map((p) => p.slug)).size).toBe(30);
  });

  it("없는 항목·한쪽만 연결·중복 쌍은 거부한다", () => {
    expect(() => buildPairs([["toggle", "nope"]], terms)).toThrow(/없는 항목/);
    // 한쪽 연결만 남긴 체크박스
    const checkbox = { ...getTerm("checkbox")!, confusables: getTerm("checkbox")!.confusables.filter((c) => c.slug !== "toggle") };
    const oneWay = terms.map((t) => (t.slug === "checkbox" ? checkbox : t));
    expect(() => buildPairs([["toggle", "checkbox"]], oneWay)).toThrow(/양방향/);
    expect(() => buildPairs([["toggle", "checkbox"], ["checkbox", "toggle"]], terms)).toThrow(/중복/);
  });

  it("쌍 찾기는 순서와 무관하고, 설명은 양쪽 첫 문장을 잇는다", () => {
    expect(pairOf("snackbar", "toast")?.slug).toBe("toast-vs-snackbar");
    expect(pairOf("toast", "dialog")).toBeUndefined();
    expect(getPair("toast-vs-alert")?.b.slug).toBe("alert");
    const p = getPair("toggle-vs-checkbox")!;
    const desc = pairDescriptionSource(p);
    expect(desc.startsWith(p.aDiff.split(/(?<=[.!?])\s+/)[0])).toBe(true);
    expect(desc.endsWith(p.bDiff.split(/(?<=[.!?])\s+/)[0])).toBe(true);
  });
});
