"use client";

import { useEffect } from "react";
import { dict } from "@/lib/dict";
import type { Locale } from "@/lib/i18n";
import { setTheme, useTheme } from "@/lib/theme";

export function ThemeToggle({ locale = "ko" }: { locale?: Locale }) {
  const theme = useTheme();
  const d = dict(locale).theme;

  // 직접 고른 적이 없으면 시스템 설정이 바뀔 때 따라간다
  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const follow = () => {
      try {
        if (localStorage.getItem("theme")) return;
      } catch {}
      document.documentElement.dataset.theme = mq.matches ? "dark" : "light";
    };
    mq.addEventListener("change", follow);
    return () => mq.removeEventListener("change", follow);
  }, []);

  const dark = theme === "dark";
  return (
    <button
      type="button"
      aria-label={d.label}
      title={dark ? d.toLight : d.toDark}
      aria-pressed={theme ? dark : undefined}
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="grid size-10 place-items-center rounded-full text-ink-muted hover:bg-plate hover:text-ink"
    >
      {/* 라이트에서는 달(누르면 어둡게), 다크에서는 해. 첫 그림부터 맞도록 data-theme으로 고른다 */}
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="dark:hidden">
        <path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z" />
      </svg>
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="hidden dark:block">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
    </button>
  );
}
