import type { ReactNode } from "react";
import { categories, terms } from "@/content";
import { comparePairs } from "@/content/compare";
import { shellClass, type NavCat } from "./CategoryNav";
import { SiteNav } from "./SiteNav";

// 개수는 데이터에서 한 번 센다(항목 없는 분류는 빼는 규칙은 목록과 같다)
export const navCats: NavCat[] = categories
  .map((c) => ({
    slug: c.slug,
    nameKo: c.nameKo,
    count: terms.filter((t) => t.category === c.slug).length,
    subs: c.subcategories
      .map((s) => ({ slug: s.slug, nameKo: s.nameKo, count: terms.filter((t) => t.category === c.slug && t.subcategory === s.slug).length }))
      .filter((s) => s.count),
  }))
  .filter((c) => c.subs.length);

/** 목록 밖 페이지 틀: 넓은 화면에서 목록과 같은 자리·폭(208px)의 왼쪽 분류 나무 + 본문. */
export function NavShell({
  open = null,
  compareOn = false,
  here = null,
  children,
}: {
  open?: string | null;
  compareOn?: boolean;
  here?: { c: string; s: string | null } | null;
  children: ReactNode;
}) {
  return (
    <div className={shellClass}>
      <SiteNav cats={navCats} total={terms.length} pairs={comparePairs.length} open={open} compareOn={compareOn} here={here} />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
