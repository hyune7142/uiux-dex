import { terms } from ".";
import { termsEn } from "./en";
import type { Term } from "./schema";
import { localePath, type Locale } from "@/lib/i18n";

// 나란히 비교 페이지(/compare/<a>-vs-<b>). 내용은 두 항목의 기존 데이터만 쓴다 — 새 설명 문장을 만들지 않는다.
// 비교 쌍 = 서로의 confusables에 slug로 연결된 모든 쌍(데이터에서 자동).
// 1차 30쌍은 이미 공개된 주소라 a/b 순서를 고정한다. 나머지는 항목 목록(index.ts) 순서에서 먼저 나오는 항목이 a.
const fixed: [string, string][] = [
  ["toggle", "checkbox"],
  ["toast", "snackbar"],
  ["modal", "dialog"],
  ["spinner", "skeleton"],
  ["tooltip", "popover"],
  ["tabs", "segmented-control"],
  ["dropdown", "combobox"],
  ["radio-button", "checkbox"],
  ["button", "link"],
  ["slider", "stepper"],
  ["drawer", "bottom-sheet"],
  ["badge", "chip"],
  ["date-picker", "picker"],
  ["toast", "alert"],
  ["infinite-scroll", "pagination"],
  ["bento-grid", "card-grid"],
  ["comparison-table", "pricing-table"],
  ["header", "hero"],
  ["ease-in", "ease-out"],
  ["bounce", "spring"],
  ["crossfade", "fade-through"],
  ["shared-element-transition", "view-transition"],
  ["choice-overload", "hicks-law"],
  ["affordance", "signifier"],
  ["change-blindness", "inattentional-blindness"],
  ["anchoring", "framing-effect"],
  ["glassmorphism", "neumorphism"],
  ["flat-design", "skeuomorphism"],
  ["kerning", "letter-spacing"],
  ["elevation", "shadow"],
];

/** 양방향 연결 쌍 전부. 고정 쌍이 먼저(그 순서 그대로), 나머지는 항목 순서대로. */
export function linkedPairs(all: Term[], first: [string, string][] = []): [string, string][] {
  const bySlug = new Map(all.map((t) => [t.slug, t]));
  const key = (x: string, y: string) => [x, y].sort().join("|");
  const seen = new Set(first.map(([x, y]) => key(x, y)));
  const out = [...first];
  for (const t of all) {
    for (const c of t.confusables) {
      if (!c.slug || seen.has(key(t.slug, c.slug))) continue;
      if (!bySlug.get(c.slug)?.confusables.some((o) => o.slug === t.slug)) continue; // 한쪽만 연결이면 비교 없음
      seen.add(key(t.slug, c.slug));
      out.push([t.slug, c.slug]);
    }
  }
  return out;
}

export type ComparePair = {
  slug: string;
  a: Term;
  b: Term;
  /** a 항목이 b와의 차이를 설명한 문장 */
  aDiff: string;
  /** b 항목이 a와의 차이를 설명한 문장 */
  bDiff: string;
};

/** 두 항목이 있고 서로의 confusables에 연결돼 있어야 한다. 하나라도 틀리면 빌드가 멈춘다. */
export function buildPairs(items: [string, string][], all: Term[]): ComparePair[] {
  const bySlug = new Map(all.map((t) => [t.slug, t]));
  const seen = new Set<string>();
  return items.map(([as, bs]) => {
    const a = bySlug.get(as);
    const b = bySlug.get(bs);
    if (!a || !b) throw new Error(`비교: 없는 항목 ${!a ? as : bs}`);
    const aDiff = a.confusables.find((c) => c.slug === bs)?.diff;
    const bDiff = b.confusables.find((c) => c.slug === as)?.diff;
    if (!aDiff || !bDiff) throw new Error(`비교: ${as}↔${bs} 양방향 연결이 아님`);
    const key = [as, bs].sort().join("|");
    if (seen.has(key)) throw new Error(`비교: ${as}↔${bs} 중복`);
    seen.add(key);
    return { slug: `${as}-vs-${bs}`, a, b, aDiff, bDiff };
  });
}

export const comparePairs = buildPairs(linkedPairs(terms, fixed), terms);
/** 영어 비교 쌍(T-20): 두 항목 모두 영어판이 있는 쌍만, 한국어와 같은 주소 순서(a-vs-b)를 따른다 */
const enSlugs = new Set(termsEn.map((t) => t.slug));
export const comparePairsEn = buildPairs(
  comparePairs.filter((p) => enSlugs.has(p.a.slug) && enSlugs.has(p.b.slug)).map((p): [string, string] => [p.a.slug, p.b.slug]),
  termsEn,
);
export const pairsFor = (locale: Locale) => (locale === "en" ? comparePairsEn : comparePairs);

/** 대표 쌍 = 1차 고정 30쌍(comparePairs 맨 앞, 고정 순서) */
export const featuredPairs = comparePairs.slice(0, fixed.length);

export const getPair = (slug: string, locale: Locale = "ko") => pairsFor(locale).find((p) => p.slug === slug);

/** 두 항목(순서 무관)의 비교 페이지 */
export const pairOf = (x: string, y: string, locale: Locale = "ko") =>
  pairsFor(locale).find((p) => (p.a.slug === x && p.b.slug === y) || (p.a.slug === y && p.b.slug === x));

export const comparePath = (p: ComparePair, locale: Locale = "ko") => localePath(locale, `/compare/${p.slug}`);

/** 검색 설명: 양쪽 차이 문장의 첫 문장을 이어 붙인다(길이는 shortDescription이 자른다). */
export const pairDescriptionSource = (p: ComparePair) =>
  [p.aDiff, p.bDiff].map((d) => d.trim().split(/(?<=[.!?])\s+/)[0]).join(" ");
