import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { terms, validate } from ".";
import { demos } from "@/demos";

const valid = terms[0];

describe("항목 데이터 검증", () => {
  it("모든 항목이 스키마를 통과한다", () => {
    expect(terms.length).toBeGreaterThanOrEqual(5);
  });

  it("필드가 빠지면 거부한다", () => {
    const broken: Partial<typeof valid> = { ...valid };
    delete broken.summary;
    expect(() => validate([broken])).toThrow();
  });

  it("모르는 필드를 거부한다 (오타 방지)", () => {
    expect(() => validate([{ ...valid, sumary: "x" }])).toThrow();
  });

  it("slug 형식이 틀리면 거부한다", () => {
    expect(() => validate([{ ...valid, slug: "Toggle VS" }])).toThrow();
  });

  it("http 출처를 거부한다", () => {
    expect(() => validate([{ ...valid, sources: [{ title: "x", url: "http://example.com" }] }])).toThrow();
  });

  it("없는 분류를 거부한다", () => {
    expect(() => validate([{ ...valid, subcategory: "nope" }])).toThrow(/없는 분류/);
  });

  it("slug 중복을 거부한다", () => {
    expect(() => validate([valid, valid])).toThrow(/중복/);
  });

  it("없는 항목으로의 연결을 거부한다", () => {
    const confusions = [{ term: "x", slug: "not-yet", diff: "y" }];
    expect(() => validate([{ ...valid, confusions }])).toThrow(/not-yet/);
  });

  it.each(terms.map((t) => t.slug))("%s: 조작 UI와 라이트·다크 미리보기가 있다", (slug) => {
    expect(demos[slug]).toBeDefined();
    for (const theme of ["light", "dark"]) {
      expect(existsSync(`public/previews/${slug}-${theme}.mp4`)).toBe(true);
      expect(existsSync(`public/previews/${slug}-${theme}.webp`)).toBe(true);
    }
  });
});
