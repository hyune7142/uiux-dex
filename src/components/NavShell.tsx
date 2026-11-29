import type { ReactNode } from "react";
import { categories } from "@/content";
import { termsFor } from "@/content/en";
import { pairsFor } from "@/content/compare";
import type { Locale } from "@/lib/i18n";
import { shellClass, type NavCat } from "./CategoryNav";
import { SiteNav } from "./SiteNav";

// 개수는 데이터에서 한 번 센다(항목 없는 분류는 빼는 규칙은 목록과 같다). 영어는 번역된 항목만 센다.
export const navCatsFor = (locale: Locale): NavCat[] => {
  const all = termsFor(locale);
  const en = locale === "en";
  return categories
    .map((c) => ({
      slug: c.slug,
      name: en ? c.nameEn : c.nameKo,
      count: all.filter((t) => t.category === c.slug).length,
      subs: c.subcategories
        .map((s) => ({ slug: s.slug, name: en ? s.nameEn : s.nameKo, count: all.filter((t) => t.category === c.slug && t.subcategory === s.slug).length }))
        .filter((s) => s.count),
    }))
    .filter((c) => c.subs.length);
};
export const navCats = navCatsFor("ko");

/** 목록 밖 페이지 틀: 넓은 화면에서 목록과 같은 자리·폭(208px)의 왼쪽 분류 나무 + 본문. */
export function NavShell({
  open = null,
  compareOn = false,
  here = null,
  locale = "ko",
  children,
}: {
  open?: string | null;
  compareOn?: boolean;
  here?: { c: string; s: string | null } | null;
  locale?: Locale;
  children: ReactNode;
}) {
  return (
    <div className={shellClass}>
      <SiteNav
        cats={navCatsFor(locale)}
        total={termsFor(locale).length}
        pairs={pairsFor(locale).length}
        open={open}
        compareOn={compareOn}
        here={here}
        locale={locale}
      />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
