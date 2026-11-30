import { describe, expect, it } from "vitest";
import { getTerm } from ".";
import { getTermEn, hasEn, mergeEn, termsEn } from "./en";
import coachmark from "./terms-en/coachmark";
import nagging from "./terms-en/nagging";

describe("영어판 항목(T-20)", () => {
  it("영어 파일이 모두 한국어 항목과 짝이 맞는다", () => {
    expect(termsEn).toHaveLength(442); // 1단계 + 2~15묶음 = 전부(docs/research/i18n-batches.md)
    for (const t of termsEn) {
      const ko = getTerm(t.slug)!;
      // 구조 필드는 한국어 그대로, 글 필드는 영어
      expect([t.category, t.subcategory, t.nameEn, t.prompts.en]).toEqual([ko.category, ko.subcategory, ko.nameEn, ko.prompts.en]);
      expect(t.summary).not.toBe(ko.summary);
      expect(t.summary, t.slug).not.toMatch(/[가-힣]/);
    }
  });

  it("연결 slug·개수가 한국어와 다르면 거부한다", () => {
    expect(mergeEn([coachmark], [getTerm("coachmark")!])).toHaveLength(1);
    expect(() => mergeEn([{ ...coachmark, usage: coachmark.usage.slice(1) }], [getTerm("coachmark")!])).toThrow(/usage 개수/);
    const swapped = [...coachmark.confusables].reverse();
    expect(() => mergeEn([{ ...coachmark, confusables: swapped }], [getTerm("coachmark")!])).toThrow(/연결이 한국어와 다름/);
    expect(() => mergeEn([{ ...coachmark, slug: "nope" }], [getTerm("coachmark")!])).toThrow(/없는 항목/);
    expect(() => mergeEn([{ ...coachmark, libraryNotes: {} }], [getTerm("coachmark")!])).toThrow(/메모 번역 없음/);
    expect(() => mergeEn([{ ...coachmark, sourceTitles: { "https://example.com/x": "X" } }], [getTerm("coachmark")!])).toThrow(/없는 출처/);
    // 한글이 든 출처 제목은 영어 제목이 있어야 한다
    const ko = getTerm("nagging")!;
    expect(() => mergeEn([{ ...nagging, sourceTitles: undefined }], [ko])).toThrow(/출처 제목 번역 없음/);
    expect(mergeEn([nagging], [ko])[0].sources.map((x) => x.title).join(" ")).not.toMatch(/[가-힣]/);
  });

  it("영어판이 없는 항목은 없다고 답한다", () => {
    expect(getTermEn("coachmark")?.tagline).toBe(coachmark.tagline);
    expect(getTermEn("nope")).toBeUndefined();
    expect(hasEn("nope")).toBe(false);
  });
});
