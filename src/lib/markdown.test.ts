import { describe, expect, it } from "vitest";
import { terms } from "@/content";
import { getTermEn, termsEn } from "@/content/en";
import { llmsTxt, termMarkdown } from "./markdown";

describe("AI가 읽는 형태", () => {
  it("llms.txt에 모든 항목의 마크다운 주소가 있다", () => {
    const txt = llmsTxt("https://example.com");
    expect(txt.startsWith("# UI · UX Dex")).toBe(true);
    expect(txt).toContain("Made by Hyune91 — https://github.com/hyune7142/uiux-dex");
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

  // 영어판: 한글은 language-switcher의 prompts.en에 든 '한국어' 한 단어만 허용(e2e/i18n.spec.ts와 같은 예외)
  const noHangul = (x: string) => x.replaceAll("한국어", "").match(/[가-힣]/g);

  it("영어 llms.txt: 영어 분류 머리, /en/md 링크, 항목 수만큼 줄, 한글 없음", () => {
    const txt = llmsTxt("https://example.com", "en");
    expect(txt.startsWith("# UI · UX Dex (UI · UX Glossary)")).toBe(true);
    expect(txt).toContain("\n## Components\n");
    expect(txt).toContain("- [Toggle switch](https://example.com/en/md/toggle.md): ");
    expect(txt.match(/^- \[.+\]\(https:\/\/example\.com\/en\/md\/[a-z0-9-]+\.md\)/gm)).toHaveLength(termsEn.length);
    expect(txt).toContain("Libraries: shadcn/ui Switch");
    expect(txt).toContain("Same name, different meaning: shadcn/ui Toggle, Radix UI Toggle.");
    expect(noHangul(txt)).toBeNull();
  });

  it("영어 항목 마크다운: 머리, Say it to AI는 영어 한 문장, 라이브러리 영어 이름", () => {
    const md = termMarkdown(getTermEn("toggle")!, "https://example.com", "en");
    expect(md.startsWith("# Toggle switch\n\nCategory: Components > ")).toBe(true);
    expect(md).toContain("URL: https://example.com/en/components/toggle\n");
    const say = md.split("## Say it to AI\n- ")[1].split("\n")[0];
    expect(say).toBe(getTermEn("toggle")!.prompts.en);
    expect(md).not.toContain("Also called: \n");
    const chart = termMarkdown(getTermEn("chart-axis")!, "https://example.com", "en");
    expect(chart).toContain("axis option");
    expect(termMarkdown(getTermEn("alert")!, "https://example.com", "en")).toMatch(/The UI with this name is .+ \(https:\/\/example\.com\/en\/md\/callout\.md\)/);
  });

  it("영어 항목 마크다운 전수: 한글 없음, 별칭은 한글 없는 것만", () => {
    for (const t of termsEn) {
      const md = termMarkdown(t, "https://example.com", "en");
      expect(noHangul(md), t.slug).toBeNull();
    }
  });
});
