import { describe, expect, it } from "vitest";
import { buildPairs, comparePairs, getPair, linkedPairs, pairDescriptionSource, pairOf } from "./compare";
import { getTerm, terms } from ".";

const FIRST30 = [
  "toggle-vs-checkbox", "toast-vs-snackbar", "modal-vs-dialog", "spinner-vs-skeleton", "tooltip-vs-popover",
  "tabs-vs-segmented-control", "dropdown-vs-combobox", "radio-button-vs-checkbox", "button-vs-link", "slider-vs-stepper",
  "drawer-vs-bottom-sheet", "badge-vs-chip", "date-picker-vs-picker", "toast-vs-alert", "infinite-scroll-vs-pagination",
  "bento-grid-vs-card-grid", "comparison-table-vs-pricing-table", "header-vs-hero", "ease-in-vs-ease-out", "bounce-vs-spring",
  "crossfade-vs-fade-through", "shared-element-transition-vs-view-transition", "choice-overload-vs-hicks-law",
  "affordance-vs-signifier", "change-blindness-vs-inattentional-blindness", "anchoring-vs-framing-effect",
  "glassmorphism-vs-neumorphism", "flat-design-vs-skeuomorphism", "kerning-vs-letter-spacing", "elevation-vs-shadow",
];

describe("나란히 비교 데이터", () => {
  it("양방향 연결 쌍 전부가 비교 페이지이고, 차이 문장은 각 항목 원문 그대로, 주소 중복 없음", () => {
    // 양방향 연결 수를 따로 센다
    const links = new Set<string>();
    for (const t of terms)
      for (const c of t.confusables)
        if (c.slug && getTerm(c.slug)!.confusables.some((o) => o.slug === t.slug)) links.add([t.slug, c.slug].sort().join("|"));
    expect(comparePairs).toHaveLength(links.size);
    expect(comparePairs.length).toBeGreaterThanOrEqual(760);
    for (const p of comparePairs) {
      expect(p.slug).toBe(`${p.a.slug}-vs-${p.b.slug}`);
      expect(p.a.confusables.find((c) => c.slug === p.b.slug)?.diff).toBe(p.aDiff);
      expect(p.b.confusables.find((c) => c.slug === p.a.slug)?.diff).toBe(p.bDiff);
    }
    expect(new Set(comparePairs.map((p) => p.slug)).size).toBe(comparePairs.length);
  });

  it("이미 공개한 1차 30쌍의 주소·순서는 그대로", () => {
    expect(comparePairs.slice(0, 30).map((p) => p.slug)).toEqual(FIRST30);
  });

  it("나머지 쌍은 항목 목록에서 먼저 나오는 쪽이 a, 한쪽만 연결은 빠진다", () => {
    const idx = new Map(terms.map((t, i) => [t.slug, i]));
    for (const p of comparePairs.slice(30)) expect(idx.get(p.a.slug)!).toBeLessThan(idx.get(p.b.slug)!);
    const checkbox = { ...getTerm("checkbox")!, confusables: getTerm("checkbox")!.confusables.filter((c) => c.slug !== "toggle") };
    const oneWay = terms.map((t) => (t.slug === "checkbox" ? checkbox : t));
    expect(linkedPairs(oneWay).some(([x, y]) => [x, y].sort().join() === "checkbox,toggle")).toBe(false);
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
    expect(pairOf("toast", "hero")).toBeUndefined();
    expect(getPair("toast-vs-alert")?.b.slug).toBe("alert");
    const p = getPair("toggle-vs-checkbox")!;
    const desc = pairDescriptionSource(p);
    expect(desc.startsWith(p.aDiff.split(/(?<=[.!?])\s+/)[0])).toBe(true);
    expect(desc.endsWith(p.bDiff.split(/(?<=[.!?])\s+/)[0])).toBe(true);
  });
});
