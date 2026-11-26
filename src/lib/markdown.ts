import { categories, categoryOf, getTerm, subcategoryOf, termPath, terms } from "@/content";
import { AUTHOR } from "./site";
import type { Term } from "@/content/schema";

const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");

/** AI 도구가 읽는 항목 하나의 마크다운. */
export function termMarkdown(t: Term, origin: string) {
  return `# ${t.nameKo} (${t.nameEn})

분류: ${categoryOf(t).nameKo} > ${subcategoryOf(t).nameKo} (${categoryOf(t).nameEn} > ${subcategoryOf(t).nameEn})
주소: ${origin}${termPath(t)}
다른 이름: ${t.aliases.join(", ")}

${t.tagline}. ${t.summary}
${t.kinds ? `\n${t.kinds.parent}\n${list(t.kinds.children.map((k) => `${k.name}: ${k.note}`))}\n` : ""}${
  t.table
    ? `\n| ${t.table.head.join(" | ")} |\n|${t.table.head.map(() => "---").join("|")}|\n${t.table.rows.map((r) => `| ${r.join(" | ")} |`).join("\n")}\n`
    : ""
}
## 용도
${list(t.usage)}

## 헷갈릴 수 있는 UI
${list(
  t.confusables.map((c) => {
    const other = c.slug ? getTerm(c.slug) : undefined;
    return other ? `${other.nameKo} (${other.nameEn}, ${origin}/md/${other.slug}.md): ${c.diff}` : `${c.term}: ${c.diff}`;
  }),
)}

## AI에게 이렇게 말하세요
- 한국어: ${t.prompts.ko}
- English: ${t.prompts.en}

이렇게 말하면 엉뚱한 게 나와요:
${list(t.prompts.wrong.map((w) => `"${w.text}" — ${w.why}${w.slug ? ` (대신 나오는 것: ${getTerm(w.slug)?.nameKo})` : ""}`))}

## 핵심 구조 요점
### 태그
${list(t.anatomy.markup)}

### 접근성 속성
${list(t.anatomy.aria)}

### 키보드
${list(t.anatomy.keyboard)}

## 출처
${list(t.sources.map((s) => `[${s.title}](${s.url})`))}
`;
}

/** 사이트 전체 안내 (https://llmstxt.org 형식). */
export function llmsTxt(origin: string) {
  const sections = categories
    .map((c) => {
      const items = terms.filter((t) => t.category === c.slug);
      if (!items.length) return "";
      return `## ${c.nameKo} (${c.nameEn})\n\n${items
        .map((t) => `- [${t.nameKo} (${t.nameEn})](${origin}/md/${t.slug}.md): ${t.summary}`)
        .join("\n")}\n`;
    })
    .filter(Boolean)
    .join("\n");
  return `# UI · UX Dex (UI · UX 용어 사전)

> 디자이너·프론트엔드 개발자·바이브코딩을 위한 사전. 웹 UI 요소의 정확한 이름(한글·영문), 용도, 헷갈리는 비슷한 용어, AI에게 구현을 시킬 때 쓰는 문장, 핵심 접근성 구조를 모은 사전. 각 항목은 아래 마크다운 주소에서 읽을 수 있다.

Made by ${AUTHOR.name} — ${AUTHOR.github}

${sections}`;
}
