"use client";

import { usePathname } from "next/navigation";
import { koPath, localePath, type Locale } from "@/lib/i18n";

/**
 * 머리줄 언어 전환: 지금 보는 페이지의 다른 언어 주소로. 언어마다 루트 레이아웃이 달라 어차피 전체 이동이고,
 * 상세 창 가로채기를 피하려고 일반 <a>. 영어판이 없는 한국어 페이지는 fallback(영어 분류 페이지나 /en)으로 가며 그 사실을 적는다.
 * 브라우저 언어로 자동 이동하지 않는다(ADR 0003).
 */
export function LangSwitch({ locale, enMissing = [], fallback }: { locale: Locale; enMissing?: string[]; fallback?: Record<string, string> }) {
  const path = usePathname();
  const link = "rounded-lg px-2 py-1 text-sm font-semibold text-ink-muted hover:bg-plate hover:text-ink";
  if (locale === "en") {
    return (
      <a href={koPath(path)} hrefLang="ko" lang="ko" className={link}>
        한국어
      </a>
    );
  }
  if (!enMissing.includes(path)) {
    return (
      <a href={localePath("en", path)} hrefLang="en" lang="en" className={link}>
        English
      </a>
    );
  }
  // 영어판이 아직 없는 페이지: 같은 큰 분류의 영어 페이지(있으면) 또는 영어 첫 화면
  const to = fallback?.[path.split("/")[1]] ?? "/en";
  return (
    <a href={to} hrefLang="en" className={link} title="이 페이지는 아직 영어판이 없어요. 영어판이 있는 페이지로 가요">
      <span lang="en">English</span>
      <span className="ml-1 text-xs font-medium">(영어판 준비 중)</span>
    </a>
  );
}
