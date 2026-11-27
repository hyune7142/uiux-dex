import { terms } from ".";
import type { Term } from "./schema";

// 나란히 비교 페이지(/compare/<a>-vs-<b>). 내용은 두 항목의 기존 데이터만 쓴다 — 새 설명 문장을 만들지 않는다.
// 서로의 confusables에 이미 연결된 쌍만 넣는다. 순서 = 목록 순서, 왼쪽이 a.
const list: [string, string][] = [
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

export const comparePairs = buildPairs(list, terms);

export const getPair = (slug: string) => comparePairs.find((p) => p.slug === slug);

/** 두 항목(순서 무관)의 비교 페이지 */
export const pairOf = (x: string, y: string) =>
  comparePairs.find((p) => (p.a.slug === x && p.b.slug === y) || (p.a.slug === y && p.b.slug === x));

export const comparePath = (p: ComparePair) => `/compare/${p.slug}`;

/** 검색 설명: 양쪽 차이 문장의 첫 문장을 이어 붙인다(길이는 shortDescription이 자른다). */
export const pairDescriptionSource = (p: ComparePair) =>
  [p.aDiff, p.bDiff].map((d) => d.trim().split(/(?<=[.!?])\s+/)[0]).join(" ");
