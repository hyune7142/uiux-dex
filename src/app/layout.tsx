import type { Metadata } from "next";
import Link from "next/link";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AUTHOR, SITE_URL } from "@/lib/site";
import { themeScript } from "@/lib/theme";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "UI Glossary — UI 용어 사전",
    template: "%s — UI Glossary",
  },
  description:
    "프론트엔드 개발자와 디자이너가 같은 말로 이야기하도록, 웹 UI 요소의 이름·뜻·쓰임을 직접 만져 보며 확인하는 UI 용어 사전.",
};

export default function RootLayout({ children, modal }: LayoutProps<"/">) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">
        {/* 상세 창이 열리면 이 영역 전체가 inert가 된다 */}
        <div id="page">
          <header className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-4 sm:px-6">
            <Link href="/" className="flex items-baseline gap-2 rounded-lg">
              <span className="text-lg font-bold tracking-tight">
                UI Glossary
              </span>
              <span className="text-sm font-medium text-ink-muted">
                UI 용어 사전
              </span>
            </Link>
            <ThemeToggle />
          </header>
          {children}
          <footer className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-3 gap-y-1 border-t border-line px-4 py-8 text-sm text-ink-muted sm:px-6">
            <span>Made by {AUTHOR.name}</span>
            <span aria-hidden="true">·</span>
            <a
              href={AUTHOR.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-ink"
            >
              포트폴리오
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={AUTHOR.github}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-ink"
            >
              GitHub
            </a>
          </footer>
        </div>
        {modal}
      </body>
    </html>
  );
}
