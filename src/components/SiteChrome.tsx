import Link from "next/link";
import type { ReactNode } from "react";
import { enFallback, enKoPaths } from "@/content/en-paths";
import type { Locale } from "@/lib/i18n";
import { AUTHOR } from "@/lib/site";
import { LangSwitch } from "./LangSwitch";
import { NewTabLink } from "./NewTabLink";
import { ThemeToggle } from "./ThemeToggle";

const enPaths = [...enKoPaths];

/** 두 루트 레이아웃(한국어 (ko), 영어 en)이 함께 쓰는 머리줄·바닥글. 상세 창이 열리면 #page 전체가 inert가 된다. */
export function SiteChrome({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <div id="page">
      {/* 머리줄은 브랜드만(한글 이름은 첫 화면 제목이 맡는다), 아래 선으로 본문과 나눈다 */}
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">
          <Link href={locale === "en" ? "/en" : "/"} className="rounded-lg text-lg font-bold tracking-tight">
            UI · UX Dex
          </Link>
          <div className="flex items-center gap-1">
            <LangSwitch locale={locale} enPaths={enPaths} fallback={enFallback} />
            <ThemeToggle locale={locale} />
          </div>
        </div>
      </header>
      {children}
      <footer className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 border-t border-line px-4 py-8 text-sm text-ink-muted sm:px-6">
        <span>Made by {AUTHOR.name}</span>
        <NewTabLink href={AUTHOR.github} locale={locale} className="inline-flex items-center gap-1.5 rounded-lg hover:text-ink">
          {/* 깃허브 공식 마크(Octicons mark-github) */}
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
          </svg>
          GitHub
        </NewTabLink>
      </footer>
    </div>
  );
}
