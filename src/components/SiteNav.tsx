"use client";

import { browseHref } from "@/lib/browse";
import { CategoryNav, type NavCat } from "./CategoryNav";

/**
 * 목록 밖 페이지(상세 전체 페이지·나란히 비교)의 왼쪽 분류 나무. 누르면 그 목록 주소로 페이지째 이동한다 —
 * 목록 주소 표시(data-list)는 첫 HTML을 그리기 전에만 달리므로(lib/browse.ts) 라우터 이동 대신 전체 이동.
 * 분류는 현재 위치로 표시하지 않는다(목록이 아니므로).
 */
export function SiteNav({ cats, total, pairs, open, compareOn }: { cats: NavCat[]; total: number; pairs: number; open: string | null; compareOn: boolean }) {
  const go = (c: string) => location.assign(browseHref({ c, s: null, q: "" }));
  return (
    <CategoryNav
      cats={cats}
      total={total}
      pairs={pairs}
      homeOn={false}
      compareOn={compareOn}
      allOn={false}
      catOn={() => false}
      subOn={() => false}
      isOpen={(c) => c === open}
      onCategory={go}
      link={(to, _current, className, children) => (
        <a href={browseHref({ ...to, q: "" })} className={className}>
          {children}
        </a>
      )}
    />
  );
}
