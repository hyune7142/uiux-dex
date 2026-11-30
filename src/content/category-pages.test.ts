import { describe, expect, it } from "vitest";
import { categories, terms } from ".";
import { buildCategoryPages, categoryPages, getCategoryPage } from "./category-pages";

describe("분류 페이지", () => {
  it("큰 분류 5개 + 작은 분류 37개, 주소 중복 없음", () => {
    expect(categoryPages.filter((p) => !p.sub)).toHaveLength(5);
    expect(categoryPages.filter((p) => p.sub)).toHaveLength(37);
    expect(new Set(categoryPages.map((p) => p.path)).size).toBe(categoryPages.length);
  });

  it("작은 분류 slug는 같은 큰 분류의 항목 slug와 겹치지 않는다(/<c>/<x> 주소를 함께 쓴다)", () => {
    for (const c of categories) {
      for (const s of c.subcategories) {
        expect(terms.some((t) => t.category === c.slug && t.slug === s.slug), `${c.slug}/${s.slug}`).toBe(false);
      }
    }
  });

  it("개수는 데이터에서: h1·title·소개의 숫자 = 항목 수", () => {
    const p = getCategoryPage("ux-principles", "cognitive-bias")!;
    const n = terms.filter((t) => t.subcategory === "cognitive-bias").length;
    expect(p.path).toBe("/ux-principles/cognitive-bias");
    expect(p.items).toHaveLength(n);
    expect(p.h1).toBe(`인지 편향 종류 ${n}가지`);
    expect(p.title).toBe(`인지 편향 종류 ${n}가지 뜻과 예시`);
    expect(p.intro).toContain(`${n}개 용어`);
    const big = getCategoryPage("ux-principles")!;
    expect(big.items).toHaveLength(terms.filter((t) => t.category === "ux-principles").length);
    expect(big.h1).toBe(`UX 원리 용어 ${big.items.length}개 — 인지 편향·UX 법칙·게슈탈트 원리`);
  });

  it("없는 분류는 페이지가 없다", () => {
    expect(getCategoryPage("nope")).toBeUndefined();
    expect(getCategoryPage("components", "nope")).toBeUndefined();
    expect(getCategoryPage("components", "toggle")).toBeUndefined();
  });

  it("영어: 번역된 항목이 없는 분류는 페이지를 만들지 않는다(가짜 목록 — 지금은 미번역 항목이 없다)", () => {
    const partial = buildCategoryPages(categories, terms.filter((t) => t.subcategory !== "chart-parts"), "en");
    expect(partial.some((p) => p.sub?.slug === "chart-parts")).toBe(false);
    expect(partial.some((p) => p.cat.slug === "components" && !p.sub)).toBe(true);
    expect(buildCategoryPages(categories, [], "en")).toEqual([]);
  });

  it("문구가 빠진 분류가 생기면 멈춘다", () => {
    const extra = [{ ...categories[0], subcategories: [...categories[0].subcategories, { slug: "new-sub", nameKo: "새", nameEn: "New" }] }];
    const t = { ...terms[0], subcategory: "new-sub" };
    expect(() => buildCategoryPages(extra, [...terms.filter((x) => x.category === categories[0].slug), t])).toThrow(/문구 없음/);
  });
});
