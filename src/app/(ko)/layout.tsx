import type { Metadata } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "../globals.css";
import { SiteChrome } from "@/components/SiteChrome";
import { baseOpenGraph, SITE_DESCRIPTION } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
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
        <SiteChrome locale="ko">{children}</SiteChrome>
        {modal}
      </body>
    </html>
  );
}
