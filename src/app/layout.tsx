import type { Metadata } from "next";
import Link from "next/link";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import { NewTabLink } from "@/components/NewTabLink";
import { ThemeToggle } from "@/components/ThemeToggle";
import { baseOpenGraph, SITE_DESCRIPTION } from "@/lib/seo";
import { AUTHOR, SITE_URL } from "@/lib/site";
import { listScript } from "@/lib/browse";
import { themeScript } from "@/lib/theme";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "UI · UX 용어 사전 — 만져 보고 AI에게 정확히 말하기 | UI · UX Dex",
    template: "%s — UI · UX Dex",
  },
  description: SITE_DESCRIPTION,
  // 검색 결과·AI 개요에서 글 인용 길이·큰 그림 미리보기를 제한 없이 허용(없는 페이지의 noindex는 Next.js가 따로 넣는다)
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  // 제목·설명은 위 값을 이어받고, X(트위터) 카드는 openGraph 값과 공유 이미지를 이어받는다
  openGraph: { ...baseOpenGraph, type: "website" },
  twitter: { card: "summary_large_image" },
  // 검색엔진 소유 확인: 값은 배포 환경 변수로만 준다(빌드 때 읽음). 없으면 태그를 넣지 않는다.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: Object.fromEntries(
      [
        ["naver-site-verification", process.env.NAVER_SITE_VERIFICATION],
        ["msvalidate.01", process.env.BING_SITE_VERIFICATION],
      ].filter((e): e is [string, string] => !!e[1]),
    ),
  },
};

export default function RootLayout({ children, modal }: LayoutProps<"/">) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: listScript }} />
        {/* 이 사이트를 설명하는 llms.txt (llmstxt.org 권장 rel="describedby") */}
        <link rel="describedby" href="/llms.txt" />
      </head>
      <body className="min-h-dvh">
        {/* 상세 창이 열리면 이 영역 전체가 inert가 된다 */}
        <div id="page">
          {/* 머리줄은 브랜드만(한글 이름은 첫 화면 제목이 맡는다), 아래 선으로 본문과 나눈다 */}
          <header className="border-b border-line bg-surface">
            <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">
              <Link href="/" className="rounded-lg text-lg font-bold tracking-tight">
                UI · UX Dex
              </Link>
              <ThemeToggle />
            </div>
          </header>
          {children}
          <footer className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 border-t border-line px-4 py-8 text-sm text-ink-muted sm:px-6">
            <span>Made by {AUTHOR.name}</span>
            <NewTabLink
              href={AUTHOR.github}
              className="inline-flex items-center gap-1.5 rounded-lg hover:text-ink"
            >
              {/* 깃허브 공식 마크(Octicons mark-github) */}
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
              GitHub
            </NewTabLink>
          </footer>
        </div>
        {modal}
      </body>
    </html>
  );
}
