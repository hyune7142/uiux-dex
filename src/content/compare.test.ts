import { describe, expect, it } from "vitest";
import { buildPairs, comparePairs, comparePairsEn, getPair, linkedPairs, pairOf } from "./compare";
import { pairDescription } from "@/lib/seo";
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

  it("쌍 찾기는 순서와 무관하고, 설명은 a 쪽 차이 문장 하나다(같은 뜻 두 번 말하지 않기)", () => {
    expect(pairOf("snackbar", "toast")?.slug).toBe("toast-vs-snackbar");
    expect(pairOf("toast", "hero")).toBeUndefined();
    expect(getPair("toast-vs-alert")?.b.slug).toBe("alert");
    const p = getPair("toggle-vs-checkbox")!;
    const desc = pairDescription(p);
    expect(desc).toBe(p.aDiff);
    expect(desc).not.toContain(p.bDiff.split(/(?<=[.!?])\s+/)[0]);
  });

  it("검색 설명에는 두 이름(h1과 같은 이름)이 다 들어간다 — 차이 문장에 없으면 앞에 'A vs B: '", () => {
    expect(pairDescription(getPair("modal-vs-popover")!)).toMatch(/^모달 vs 팝오버: /);
    const words = (n: string) => n.replace(/\s*\([^)]*\)/g, "").toLowerCase().split(/[\s/]+/);
    for (const [ps, locale] of [[comparePairs, "ko"], [comparePairsEn, "en"]] as const) {
      for (const p of ps) {
        const d = pairDescription(p, locale).toLowerCase();
        expect(d.length, p.slug).toBeLessThanOrEqual(160);
        for (const t of [p.a, p.b]) expect(words(locale === "en" ? t.nameEn : t.nameKo).some((w) => d.replace(/\s+/g, "").includes(w)), `${locale} ${p.slug}`).toBe(true);
      }
    }
  });
});
