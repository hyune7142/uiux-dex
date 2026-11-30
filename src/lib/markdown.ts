import { categories, categoryOf, getTerm, librariesOf, subcategoryOf, termPath } from "@/content";
import { libraryNoteEn, termFor, termsFor } from "@/content/en";
import { LIB_CHECKED, LIBS, VERDICTS } from "@/content/libraries";
import { dict } from "./dict";
import { localePath, type Locale } from "./i18n";
import { AUTHOR } from "./site";
import type { Term } from "@/content/schema";

const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");

/** 그 언어의 라이브러리 대응(영어: 이름 nameEn ?? name, 메모는 영어판 — 영어 상세 화면 LibraryNames와 같은 값). */
const refsFor = (slug: string, locale: Locale) =>
  librariesOf(slug).map((r) => (locale === "en" ? { ...r, name: r.nameEn ?? r.name, note: r.note && libraryNoteEn(slug, `${r.lib}:${r.name}`) } : r));

/** 라이브러리 이름 대조 단락 (대응이 없으면 빈 글). */
function librariesMarkdown(t: Term, origin: string, locale: Locale) {
  const en = locale === "en";
  const d = dict(locale).libs;
  const refs = refsFor(t.slug, locale);
  if (!refs.length) return "";
  // 웹 대응은 있는데 shadcn/ui 대응이 없으면 '없음'을 밝혀, AI가 없는 shadcn 컴포넌트를 지어내지 않게 한다
  const noShadcn = refs.some((r) => LIBS[r.lib].group === "web" && r.verdict !== "homonym") && !refs.some((r) => r.lib === "shadcn" && r.verdict !== "homonym");
  return `
## ${en ? `In libraries (official docs, checked ${LIB_CHECKED})` : `라이브러리에서는 (공식 문서 기준, ${LIB_CHECKED} 확인)`}
${noShadcn ? `- ${en ? d.noShadcn(LIB_CHECKED) : `shadcn/ui: 이 UI의 공식 컴포넌트 없음 (${LIB_CHECKED} 확인)`}\n` : ""}${list(
  refs.map((r) => {
    const head = `${LIBS[r.lib].name}: \`${r.name}\` — ${en ? d.verdicts[r.verdict] : VERDICTS[r.verdict]}`;
    const see = r.see ? termFor(locale, r.see) : undefined;
    // 메모가 이미 문장 부호로 끝나면 마침표를 또 붙이지 않는다
    const tail = [r.note, see && (en ? `The UI with this name is ${see.nameEn} (${origin}/en/md/${see.slug}.md)` : `이 이름의 UI는 ${see.nameKo} (${origin}/md/${see.slug}.md)`)]
      .filter(Boolean)
      .map((x, i, a) => (i < a.length - 1 && !/[.!?]$/.test(x as string) ? `${x}.` : x))
      .join(" ");
    return `${r.verdict === "homonym" ? (en ? "Caution " : "주의 ") : ""}${head}${tail ? `. ${tail}` : ""} <${r.url}>`;
  }),
)}
`;
}

/** llms.txt 한 줄 뒤에 붙는 라이브러리 이름 (뜻 다름은 주의로). */
function librariesLine(t: Term, locale: Locale) {
  const refs = refsFor(t.slug, locale);
  if (!refs.length) return "";
  const names = (rs: typeof refs) => rs.map((r) => `${LIBS[r.lib].name} ${r.name}`).join(", ");
  const ok = refs.filter((r) => r.verdict !== "homonym");
  const bad = refs.filter((r) => r.verdict === "homonym");
  if (locale === "en") return `${ok.length ? ` Libraries: ${names(ok)}.` : ""}${bad.length ? ` Same name, different meaning: ${names(bad)}.` : ""}`;
  return `${ok.length ? ` 라이브러리: ${names(ok)}.` : ""}${bad.length ? ` 이름 같고 뜻 다름 주의: ${names(bad)}.` : ""}`;
}

/** AI 도구가 읽는 항목 하나의 마크다운. */
export function termMarkdown(t: Term, origin: string, locale: Locale = "ko") {
  if (locale === "en") return termMarkdownEn(t, origin);
  return `# ${t.nameKo} (${t.nameEn})

분류: ${categoryOf(t).nameKo} > ${subcategoryOf(t).nameKo} (${categoryOf(t).nameEn} > ${subcategoryOf(t).nameEn})
주소: ${origin}${termPath(t)}
다른 이름: ${t.aliases.join(", ")}

${t.tagline}. ${t.summary}
${t.kinds ? `\n${t.kinds.parent}\n${list(t.kinds.children.map((k) => `${k.name}: ${k.note}`))}\n` : ""}${table(t)}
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
${librariesMarkdown(t, origin, "ko")}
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

const table = (t: Term) =>
  t.table ? `\n| ${t.table.head.join(" | ")} |\n|${t.table.head.map(() => "---").join("|")}|\n${t.table.rows.map((r) => `| ${r.join(" | ")} |`).join("\n")}\n` : "";

/** 영어판 항목 마크다운 (t는 영어판 항목 — getTermEn). 영어 문서에 한글이 새지 않게 별칭은 한글 없는 것만, 한국어 문장은 뺀다. */
function termMarkdownEn(t: Term, origin: string) {
  const aliases = t.aliases.filter((a) => !/[가-힣]/.test(a));
  return `# ${t.nameEn}

Category: ${categoryOf(t).nameEn} > ${subcategoryOf(t).nameEn}
URL: ${origin}${localePath("en", termPath(t))}
${aliases.length ? `Also called: ${aliases.join(", ")}\n` : ""}
${t.tagline}. ${t.summary}
${t.kinds ? `\n${t.kinds.parent}\n${list(t.kinds.children.map((k) => `${k.name}: ${k.note}`))}\n` : ""}${table(t)}
## Use for
${list(t.usage)}

## Easily confused with
${list(
  t.confusables.map((c) => {
    const other = c.slug ? termFor("en", c.slug) : undefined;
    return other ? `${other.nameEn} (${origin}/en/md/${other.slug}.md): ${c.diff}` : `${c.term}: ${c.diff}`;
  }),
)}

## Say it to AI
- ${t.prompts.en}

Prompts that go wrong:
${list(t.prompts.wrong.map((w) => `"${w.text}" — ${w.why}${w.slug ? ` (what you get instead: ${termFor("en", w.slug)?.nameEn})` : ""}`))}
${librariesMarkdown(t, origin, "en")}
## Key structure
### Markup
${list(t.anatomy.markup)}

### ARIA attributes
${list(t.anatomy.aria)}

### Keyboard
${list(t.anatomy.keyboard)}

## Sources
${list(t.sources.map((s) => `[${s.title}](${s.url})`))}
`;
}

/** 사이트 전체 안내 (https://llmstxt.org 형식). */
export function llmsTxt(origin: string, locale: Locale = "ko") {
  const en = locale === "en";
  const sections = categories
    .map((c) => {
      const items = termsFor(locale).filter((t) => t.category === c.slug);
      if (!items.length) return "";
      return `## ${en ? c.nameEn : `${c.nameKo} (${c.nameEn})`}\n\n${items
        .map((t) =>
          en
            ? `- [${t.nameEn}](${origin}/en/md/${t.slug}.md): ${t.summary}${librariesLine(t, locale)}`
            : `- [${t.nameKo} (${t.nameEn})](${origin}/md/${t.slug}.md): ${t.summary}${librariesLine(t, locale)}`,
        )
        .join("\n")}\n`;
    })
    .filter(Boolean)
    .join("\n");
  if (en)
    return `# UI · UX Dex (UI · UX Glossary)

> A glossary for designers, front-end developers and people who build screens with AI by vibe coding. It collects the exact names of web UI elements, what they are for, similar terms that get confused, sentences for telling AI to build them, key accessibility structure, and the names used in major UI libraries (shadcn/ui, Radix, MUI, Ant Design, SwiftUI, Jetpack Compose). Each entry can be read at the Markdown address below.

Made by ${AUTHOR.name} — ${AUTHOR.github}

${sections}`;
  return `# UI · UX Dex (UI · UX 용어 사전)

> 디자이너·프론트엔드 개발자·바이브코딩을 위한 사전. 웹 UI 요소의 정확한 이름(한글·영문), 용도, 헷갈리는 비슷한 용어, AI에게 구현을 시킬 때 쓰는 문장, 핵심 접근성 구조, 주요 UI 라이브러리(shadcn/ui·Radix·MUI·Ant Design·SwiftUI·Jetpack Compose)에서 부르는 이름을 모은 사전. 각 항목은 아래 마크다운 주소에서 읽을 수 있다.

Made by ${AUTHOR.name} — ${AUTHOR.github}

${sections}`;
}
