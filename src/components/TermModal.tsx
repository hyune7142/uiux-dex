"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, ViewTransition, type ReactNode } from "react";

/**
 * 목록에서 연 상세 창. 주소는 /<분류>/<항목>이고 닫으면 뒤로 가기와 같다.
 * 카드와 같은 이름의 ViewTransition으로 카드가 앞으로 나오며 확대된다.
 */
export function TermModal({ slug, children }: { slug: string; children: ReactNode }) {
  const router = useRouter();
  const panel = useRef<HTMLDivElement>(null);

  // 뒤로 가기는 React 전환이 아니라 화면 전환이 없다 → 닫기만 직접 감싸 창이 카드 자리로 줄어들게 한다.
  // 브라우저 뒤로 가기 버튼은 그대로 즉시 닫힌다.
  const close = useCallback(() => {
    const el = panel.current;
    if (!el || !document.startViewTransition) return router.back();
    el.style.viewTransitionName = "term-close";
    let card: HTMLElement | null = null;
    const vt = document.startViewTransition(async () => {
      el.style.viewTransitionName = "";
      router.back();
      // 창이 숨겨질 때까지 기다린다 (전환 중에는 requestAnimationFrame이 멈추므로 setTimeout)
      for (let i = 0; i < 60 && el.isConnected && el.offsetParent; i++) await new Promise((r) => setTimeout(r, 16));
      // 다른 항목 창으로 돌아가는 경우(헷갈리는 UI 링크로 이어 연 경우)는 카드로 줄이지 않는다
      if (location.pathname === "/") card = document.querySelector<HTMLElement>(`a[data-term="${slug}"]`);
      if (card) card.style.viewTransitionName = "term-close";
    });
    vt.finished.finally(() => card?.style.removeProperty("view-transition-name"));
  }, [router, slug]);

  useEffect(() => {
    const page = document.getElementById("page");
    page?.setAttribute("inert", "");
    document.documentElement.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("h2")?.focus();

    const onKey = (e: KeyboardEvent) => {
      // 조작 UI 안의 <dialog>에서 누른 Esc는 그 창만 닫는다
      if (e.key === "Escape" && !(e.target as Element).closest?.("dialog")) close();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      page?.removeAttribute("inert");
      document.documentElement.style.overflow = "";
      // 카드는 전환 중 다시 그려지므로 요소 대신 항목으로 찾아 초점을 돌려준다
      document.querySelector<HTMLElement>(`a[data-term="${slug}"]`)?.focus();
    };
  }, [close, slug]);

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/45 px-3 py-6 sm:px-6 sm:py-12"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <ViewTransition name={`term-${slug}`} share="term-morph" default="none">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`title-${slug}`}
          ref={panel}
          className="relative mx-auto max-w-3xl rounded-[20px] bg-surface px-5 pt-6 pb-10 shadow-2xl sm:px-10 sm:pt-10"
        >
          <button
            type="button"
            onClick={close}
            aria-label="닫기"
            className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-plate text-ink hover:bg-line"
          >
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
          {children}
        </div>
      </ViewTransition>
    </div>
  );
}
