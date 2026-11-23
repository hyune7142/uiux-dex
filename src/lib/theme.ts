"use client";

import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

// <head>에서 그리기 전에 실행 — 저장한 선택, 없으면 시스템 설정 (깜빡임 방지)
export const themeScript = `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

/** 지금 적용된 모드. 서버 렌더 중에는 null. */
export function useTheme(): Theme | null {
  return useSyncExternalStore(
    subscribe,
    () => (document.documentElement.dataset.theme as Theme) ?? null,
    () => null,
  );
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // 저장소가 막힌 브라우저: 이번 방문에만 적용
  }
}
