import type { ReactNode } from "react";
import { categories, terms } from "@/content";
import { comparePairs } from "@/content/compare";
import type { NavCat } from "./CategoryNav";
import { SiteNav } from "./SiteNav";

// 개수는 데이터에서 한 번 센다(항목 없는 분류는 빼는 규칙은 목록과 같다)
const cats: NavCat[] = categories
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
export function NavShell({ open = null, compareOn = false, children }: { open?: string | null; compareOn?: boolean; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-[1200px] px-4 pb-24 sm:px-6 lg:grid lg:grid-cols-[208px_minmax(0,1fr)] lg:gap-10">
      <SiteNav cats={cats} total={terms.length} pairs={comparePairs.length} open={open} compareOn={compareOn} />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
