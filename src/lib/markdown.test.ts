import { describe, expect, it } from "vitest";
import { terms } from "@/content";
import { llmsTxt, termMarkdown } from "./markdown";

describe("AI가 읽는 형태", () => {
  it("llms.txt에 모든 항목의 마크다운 주소가 있다", () => {
    const txt = llmsTxt("https://example.com");
    expect(txt.startsWith("# UI Glossary")).toBe(true);
    expect(txt).toContain("Made by 이정현 (JeongHyeon) — https://jeonghyeonportfolio.vercel.app");
    for (const t of terms) expect(txt).toContain(`https://example.com/md/${t.slug}.md`);
  });

  it("항목 마크다운에 핵심 단락과 출처가 있다", () => {
    const t = terms[0];
    const md = termMarkdown(t, "https://example.com");
    for (const h of ["## 용도", "## 헷갈릴 수 있는 UI", "## AI에게 이렇게 말하세요", "## 핵심 구조 요점", "## 출처"]) {
      expect(md).toContain(h);
    }
    expect(md).toContain(t.prompts.en);
    expect(md).toContain(t.sources[0].url);
  });

  it("종류 도식과 비교표가 있는 항목은 마크다운에도 넣는다", () => {
    const md = termMarkdown(terms.find((t) => t.slug === "dialog")!, "https://example.com");
    expect(md).toContain("모달리스(비모달) 다이얼로그:");
    expect(md).toContain("| 구분 | 모달 다이얼로그 | 모달리스 다이얼로그 |");
  });
});
