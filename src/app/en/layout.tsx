import type { Metadata } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "../globals.css";
import { SiteChrome } from "@/components/SiteChrome";
import { baseOpenGraphEn, SITE_DESCRIPTION_EN } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { listScript } from "@/lib/browse";
import { themeScript } from "@/lib/theme";

// 영어판 루트 레이아웃(T-20, ADR 0003): html lang="en". 한국어 ((ko)/layout.tsx)와 루트가 달라 언어를 바꾸면 전체 이동이 된다.
// 영어 목록은 상세 창 가로채기를 쓰지 않는다(카드는 영어 상세 페이지로 이동).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "UI & UX Glossary: Try Each Term, Then Tell AI Exactly What You Mean — UI · UX Dex",
    template: "%s — UI · UX Dex",
  },
  description: SITE_DESCRIPTION_EN,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  openGraph: { ...baseOpenGraphEn, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function EnLayout({ children }: LayoutProps<"/en">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: listScript }} />
        {/* 이 사이트를 설명하는 영어 llms.txt (llmstxt.org 권장 rel="describedby") */}
        <link rel="describedby" href="/en/llms.txt" />
      </head>
      <body className="min-h-dvh">
        <SiteChrome locale="en">{children}</SiteChrome>
      </body>
    </html>
  );
}
