import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getTerm, terms, validate } from ".";
import { demos } from "@/demos";

// 다른 항목에 기대지 않도록 연결을 이름으로만 바꾼 항목을 기준으로 형식 오류를 시험한다
const valid = { ...getTerm("hero")!, confusables: [{ term: "임시", diff: "차이" }] };
const toggle = getTerm("toggle")!;
const checkbox = getTerm("checkbox")!;

describe("항목 데이터 검증", () => {
  it("모든 항목이 스키마를 통과한다", () => {
    expect(terms.length).toBe(434); // T-18: 묶음 1 차트 종류 13 + 묶음 2 16
    expect(validate([valid])).toHaveLength(1);
  });

  it("필드가 빠지면 거부한다", () => {
    const broken: Partial<typeof valid> = { ...valid };
    delete broken.tagline;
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

  it("비교표 칸 수가 머리줄과 다르면 거부한다", () => {
    expect(() => validate([{ ...valid, table: { head: ["a", "b"], rows: [["x"]] } }])).toThrow(/칸 수/);
  });

  it("slug 중복을 거부한다", () => {
    expect(() => validate([valid, valid])).toThrow(/중복/);
  });

  it("헷갈리는 UI는 slug와 이름 중 하나만 쓴다", () => {
    expect(() => validate([{ ...valid, confusables: [{ diff: "y" }] }])).toThrow();
    expect(() => validate([{ ...valid, confusables: [{ slug: "toggle", term: "토글", diff: "y" }] }])).toThrow();
  });

  it("없는 항목으로의 연결을 거부한다", () => {
    expect(() => validate([toggle])).toThrow(/checkbox/);
  });

  it("모든 slug 연결이 양방향이다", () => {
    for (const t of terms)
      for (const c of t.confusables)
        if (c.slug) expect(getTerm(c.slug)!.confusables.some((o) => o.slug === t.slug), `${t.slug}↔${c.slug}`).toBe(true);
  });

  it("되돌아가는 연결이 없으면 거부한다 (양방향)", () => {
    const oneWay = { ...checkbox, confusables: checkbox.confusables.filter((c) => c.slug !== "toggle") };
    expect(() => validate([toggle, oneWay])).toThrow(/되돌아가는 연결/);
  });

  it("잘못 말한 예가 없는 항목을 가리키면 거부한다", () => {
    const wrong = [{ text: "x", why: "y", slug: "not-yet" }];
    expect(() => validate([{ ...valid, prompts: { ...valid.prompts, wrong } }])).toThrow(/not-yet/);
  });

  it.each(terms.map((t) => t.slug))("%s: 조작 UI와 라이트·다크 미리보기가 있다", (slug) => {
    expect(demos[slug]).toBeDefined();
    for (const theme of ["light", "dark"]) {
      expect(existsSync(`public/previews/${slug}-${theme}.mp4`)).toBe(true);
      expect(existsSync(`public/previews/${slug}-${theme}.webp`)).toBe(true);
    }
  });
});
