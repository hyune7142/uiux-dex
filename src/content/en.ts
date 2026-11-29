import { getTerm, librariesOf, terms } from ".";
import type { Locale } from "@/lib/i18n";
import { termEnSchema, type Term } from "./schema";
import coachmark from "./terms-en/coachmark";
import modal from "./terms-en/modal";
import tooltip from "./terms-en/tooltip";
import toast from "./terms-en/toast";
import snackbar from "./terms-en/snackbar";
import spinner from "./terms-en/spinner";
import skeleton from "./terms-en/skeleton";
import dropdown from "./terms-en/dropdown";
import toggle from "./terms-en/toggle";
import checkbox from "./terms-en/checkbox";
import radioButton from "./terms-en/radio-button";
import tabs from "./terms-en/tabs";
import carousel from "./terms-en/carousel";
import accordion from "./terms-en/accordion";
import floatingActionButton from "./terms-en/floating-action-button";
import navigationBar from "./terms-en/navigation-bar";
import hamburgerMenu from "./terms-en/hamburger-menu";
import pagination from "./terms-en/pagination";
import hero from "./terms-en/hero";
import bentoGrid from "./terms-en/bento-grid";
import typingEffect from "./terms-en/typing-effect";
import fadeIn from "./terms-en/fade-in";
import easeIn from "./terms-en/ease-in";
import parallax from "./terms-en/parallax";
import fittsLaw from "./terms-en/fitts-law";
import hicksLaw from "./terms-en/hicks-law";
import jakobsLaw from "./terms-en/jakobs-law";
import gestaltPrinciples from "./terms-en/gestalt-principles";
import glassmorphism from "./terms-en/glassmorphism";
import colorHarmony from "./terms-en/color-harmony";

// 영어판 항목(T-20, docs/adr/0003-i18n.md). 파일이 있는 항목만 영어 상세·목록·사이트맵에 나온다.
// 번역 묶음 목록·상태는 docs/research/i18n-batches.md.
const raw: unknown[] = [
  coachmark,
  modal,
  tooltip,
  toast,
  snackbar,
  spinner,
  skeleton,
  dropdown,
  toggle,
  checkbox,
  radioButton,
  tabs,
  carousel,
  accordion,
  floatingActionButton,
  navigationBar,
  hamburgerMenu,
  pagination,
  hero,
  bentoGrid,
  typingEffect,
  fadeIn,
  easeIn,
  parallax,
  fittsLaw,
  hicksLaw,
  jakobsLaw,
  gestaltPrinciples,
  glassmorphism,
  colorHarmony,
];

const same = (a: unknown[], b: unknown[], what: string, slug: string) => {
  if (a.length !== b.length) throw new Error(`${slug}(영어): ${what} 개수가 한국어와 다름 (${b.length} → ${a.length})`);
};

/**
 * 영어 글을 한국어 항목에 덮어 한 항목(Term 모양)으로 만든다. 글 필드만 영어, 구조 필드는 한국어 파일 값.
 * 빠뜨림·더함을 막으려고 배열 개수·연결 slug·순서가 한국어와 같아야 한다. 하나라도 틀리면 빌드가 멈춘다.
 */
export function mergeEn(items: unknown[], all: Term[]): Term[] {
  const bySlug = new Map(all.map((t) => [t.slug, t]));
  const seen = new Set<string>();
  return items.map((x) => {
    const en = termEnSchema.parse(x);
    const ko = bySlug.get(en.slug);
    if (!ko) throw new Error(`영어판: 없는 항목 ${en.slug}`);
    if (seen.has(en.slug)) throw new Error(`영어판: 중복 ${en.slug}`);
    seen.add(en.slug);
    const s = en.slug;
    same(en.usage, ko.usage, "usage", s);
    same(en.confusables, ko.confusables, "confusables", s);
    same(en.wrong, ko.prompts.wrong, "prompts.wrong", s);
    for (const k of ["markup", "aria", "keyboard"] as const) same(en.anatomy[k], ko.anatomy[k], `anatomy.${k}`, s);
    if (!!en.kinds !== !!ko.kinds) throw new Error(`${s}(영어): kinds 유무가 한국어와 다름`);
    if (en.kinds && ko.kinds) same(en.kinds.children, ko.kinds.children, "kinds", s);
    if (!!en.table !== !!ko.table) throw new Error(`${s}(영어): table 유무가 한국어와 다름`);
    if (en.table && ko.table) {
      same(en.table.head, ko.table.head, "table.head", s);
      same(en.table.rows, ko.table.rows, "table.rows", s);
      en.table.rows.forEach((r, i) => same(r, ko.table!.rows[i], `table.rows[${i}]`, s));
    }
    en.confusables.forEach((c, i) => {
      const k = ko.confusables[i];
      if (c.slug !== k.slug || !!c.term !== !!k.term) throw new Error(`${s}(영어): confusables[${i}] 연결이 한국어와 다름`);
    });
    en.wrong.forEach((w, i) => {
      if (w.slug !== ko.prompts.wrong[i].slug) throw new Error(`${s}(영어): wrong[${i}] slug가 한국어와 다름`);
    });
    // 메모가 있는 라이브러리 줄은 영어 메모도 있어야 하고, 없는 줄의 메모는 거부한다(오타 방지)
    const noted = librariesOf(s).filter((r) => r.note).map((r) => `${r.lib}:${r.name}`);
    const given = Object.keys(en.libraryNotes ?? {});
    for (const k of noted) if (!given.includes(k)) throw new Error(`${s}(영어): 라이브러리 메모 번역 없음 ${k}`);
    for (const k of given) if (!noted.includes(k)) throw new Error(`${s}(영어): 없는 라이브러리 메모 ${k}`);

    return {
      ...ko,
      tagline: en.tagline,
      summary: en.summary,
      kinds: en.kinds,
      table: en.table,
      usage: en.usage,
      confusables: en.confusables,
      prompts: { ...ko.prompts, wrong: en.wrong },
      anatomy: en.anatomy,
    };
  });
}

/** 영어판이 있는 항목(한국어 목록 순서). */
const merged = new Map(mergeEn(raw, terms).map((t) => [t.slug, t]));
export const termsEn: Term[] = terms.filter((t) => merged.has(t.slug)).map((t) => merged.get(t.slug)!);

export const getTermEn = (slug: string) => merged.get(slug);
export const hasEn = (slug: string) => merged.has(slug);

// 영어 라이브러리 메모: 항목 slug → { "<lib>:<name>": 메모 } (형식·짝은 mergeEn이 위에서 검사했다)
const notes = new Map(raw.map((x) => termEnSchema.parse(x)).map((e) => [e.slug, e.libraryNotes ?? {}]));
/** 영어 라이브러리 메모(없으면 undefined) */
export const libraryNoteEn = (slug: string, key: string) => notes.get(slug)?.[key];

/** 그 언어로 보이는 항목 전체(한국어는 442개 전부, 영어는 번역된 것만). */
export const termsFor = (locale: Locale) => (locale === "en" ? termsEn : terms);
export const termFor = (locale: Locale, slug: string) => (locale === "en" ? getTermEn(slug) : getTerm(slug));
