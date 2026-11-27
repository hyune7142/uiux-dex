import { describe, expect, it } from "vitest";
import { terms } from "@/content";
import { llmsTxt, termMarkdown } from "./markdown";

describe("AI가 읽는 형태", () => {
  it("llms.txt에 모든 항목의 마크다운 주소가 있다", () => {
    const txt = llmsTxt("https://example.com");
    expect(txt.startsWith("# UI · UX Dex")).toBe(true);
    expect(txt).toContain("Made by Hyune91 — https://github.com/hyune7142");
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

  it("라이브러리 이름을 마크다운과 llms.txt에 넣고, 뜻이 다른 이름은 주의로 적는다 (T-14)", () => {
    const md = termMarkdown(terms.find((t) => t.slug === "alert")!, "https://example.com");
    expect(md).toContain("## 라이브러리에서는 (공식 문서 기준, 2026-11-27 확인)");
    expect(md).toContain("- shadcn/ui: `AlertDialog` — 같음");
    expect(md).toContain("- 주의 shadcn/ui: `Alert` — 이름 같고 뜻 다름");
    expect(md).toContain("이 이름의 UI는 콜아웃 (https://example.com/md/callout.md)");
    expect(md).toContain("우리 알럿(답해야 닫히는 경고 창)은 AlertDialog. 이 이름의 UI는 콜아웃"); // 마침표 한 번
    expect(md).not.toMatch(/\.\./);
    expect(termMarkdown(terms.find((t) => t.slug === "hero")!, "https://example.com")).not.toContain("## 라이브러리에서는");
    expect(md).toContain("<https://ui.shadcn.com/docs/components/radix/alert-dialog>"); // 문서 주소는 md에 남긴다(화면에서만 뺌)
    expect(md).not.toContain("공식 컴포넌트 없음");
    const chip = termMarkdown(terms.find((t) => t.slug === "chip")!, "https://example.com");
    expect(chip).toContain("## 라이브러리에서는 (공식 문서 기준, 2026-11-27 확인)\n- shadcn/ui: 이 UI의 공식 컴포넌트 없음 (2026-11-27 확인)\n- MUI: `Chip`");
    const txt = llmsTxt("https://example.com");
    expect(txt).toContain("라이브러리: shadcn/ui Switch");
    expect(txt).toContain("이름 같고 뜻 다름 주의: shadcn/ui Toggle, Radix UI Toggle.");
  });
});
