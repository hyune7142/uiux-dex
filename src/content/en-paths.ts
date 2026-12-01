import { termPath, terms } from ".";
import { categoryPages, categoryPagesEn } from "./category-pages";
import { comparePairs, comparePairsEn, comparePath } from "./compare";
import { termsEn } from "./en";
import { koPath } from "@/lib/i18n";

/** 영어판이 있는 페이지의 한국어 주소(T-20). 언어 전환·사이트맵 언어 짝이 함께 쓴다. 바이브 코딩 안내는 영어판이 없다. */
export const enKoPaths = new Set([
  "/",
  ...categoryPagesEn.map((p) => koPath(p.path)),
  ...termsEn.map(termPath),
  "/compare",
  ...comparePairsEn.map((p) => comparePath(p)),
]);

/** 영어판이 없는 한국어 페이지에서 언어 전환이 갈 곳: 같은 큰 분류의 영어 분류 페이지(큰 분류 slug → 주소) */
export const enFallback = Object.fromEntries(categoryPagesEn.filter((p) => !p.sub).map((p) => [p.cat.slug, p.path]));

/** 영어판이 없는 한국어 주소. 언어 전환이 이것만 받는다(영어판이 있는 주소 1,400여 개를 모든 페이지 데이터에 싣지 않으려고). */
export const enMissing = [
  "/vibe-coding",
  ...["/", "/compare", ...terms.map(termPath), ...comparePairs.map((p) => comparePath(p)), ...categoryPages.map((p) => p.path)].filter(
    (p) => !enKoPaths.has(p),
  ),
];
