"use client";

import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { morph, type MorphParts } from "@/lib/morph";

const REDUCE = "(prefers-reduced-motion: reduce)";
const cardOf = (slug: string) => document.querySelector<HTMLElement>(`a[data-term="${slug}"]`);

// 창끼리 넘어갈 때(헷갈리는 UI 링크, 그 뒤로 가기)는 카드에서 커지지 않고 내용만 바꾼다
let lastHiddenAt = 0;
// 닫는 고스트가 도는 중이면 카드 표시·초점은 고스트가 끝날 때 돌려준다
let ghosting = false;

const partsOf = (panel: HTMLElement, backdrop: HTMLElement): MorphParts => ({
  root: panel.querySelector("[data-clip]")!,
  backdrop,
  shadow: panel.querySelector("[data-shadow]")!,
  content: panel.querySelector("[data-content]")!,
});

/** 창의 복제(고스트)를 카드 자리로 줄인다. 진짜 창은 Next.js가 곧바로 숨겨도 고스트가 이어 보여 준다. */
function ghostClose(slug: string, el: HTMLElement | null, bd: HTMLElement | null) {
  if (!el || !bd || ghosting || !el.offsetParent) return;
  const r = el.getBoundingClientRect();
  const ghost = document.createElement("div");
  ghost.className = "fixed inset-0 z-[60] pointer-events-none";
  ghost.setAttribute("aria-hidden", "true");
  ghost.inert = true;
  const bdClone = bd.cloneNode(true) as HTMLElement;
  const clone = el.cloneNode(true) as HTMLElement;
  clone.removeAttribute("role");
  clone.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
  clone.querySelectorAll("[data-term]").forEach((n) => n.removeAttribute("data-term"));
  Object.assign(clone.style, { position: "fixed", top: `${r.top}px`, left: `${r.left}px`, width: `${r.width}px`, height: `${r.height}px`, margin: "0" });
  ghost.append(bdClone, clone);
  document.body.append(ghost);
  ghosting = true;
  const card = cardOf(slug);
  morph(partsOf(clone, bdClone), card, "close", matchMedia(REDUCE).matches).then(() => {
    ghost.remove();
    ghosting = false;
    if (card) {
      card.style.visibility = "";
      card.focus();
    }
  });
}

/**
 * 목록에서 연 상세 창. 주소는 /<분류>/<항목>이고 닫기는 모두 뒤로 가기다.
 * 열 때: 실제 카드 자리에서 판이 커져 창이 된다. 닫을 때(닫기·Esc·바깥·브라우저 뒤로 가기):
 * 뒤로 가기 직전에 창의 복제(고스트)를 만들어 카드 자리로 줄인다 — Next.js가 창을 바로 숨겨도 이어진다.
 */
export function TermModal({ slug, children }: { slug: string; children: ReactNode }) {
  const router = useRouter();
  const panel = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  // 목록에서 열었으면 닫을 때 카드로 줄이고, 다른 창에서 넘어왔으면 뒤로 가기만 한다(이전 창이 이어받음)
  const fromList = useRef(true);
  const close = () => {
    if (fromList.current) ghostClose(slug, panel.current, backdrop.current);
    router.back();
  };

  // 그리기 전에 시작해야 첫 프레임이 카드 모양이다
  useLayoutEffect(() => {
    const card = cardOf(slug);
    const swap = performance.now() - lastHiddenAt < 150;
    fromList.current = !swap;
    if (card) card.style.visibility = "hidden";
    if (!swap && panel.current && backdrop.current) {
      morph(partsOf(panel.current, backdrop.current), card, "open", matchMedia(REDUCE).matches);
    } else {
      panel.current?.querySelector("[data-content]")?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160 });
    }
  }, [slug]);

  useEffect(() => {
    const page = document.getElementById("page");
    page?.setAttribute("inert", "");
    document.documentElement.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("h2")?.focus();

    const onKey = (e: KeyboardEvent) => {
      // 조작 UI 안의 <dialog>·열린 팝오버의 Esc는 그것만 닫는다
      // 조작 UI가 이미 처리한 Esc(메뉴·콤보박스 닫기 등)는 건너뛴다
      if (e.key !== "Escape" || e.defaultPrevented || (e.target as Element).closest?.("dialog") || document.querySelector(":popover-open")) return;
      close();
    };

    // 브라우저 뒤로 가기: Next.js가 창을 숨기기 전에 오는 navigate 이벤트에서 고스트를 만든다(없으면 popstate)
    const toList = (url: string) => new URL(url, location.href).pathname === "/";
    const onNavigate = (e: Event) => {
      const n = e as Event & { navigationType?: string; destination?: { url: string } };
      if (n.navigationType === "traverse" && n.destination && toList(n.destination.url)) ghostClose(slug, panel.current, backdrop.current);
    };
    const onPop = () => toList(location.href) && ghostClose(slug, panel.current, backdrop.current);
    const nav = (window as Window & { navigation?: EventTarget }).navigation;

    document.addEventListener("keydown", onKey);
    nav?.addEventListener("navigate", onNavigate);
    addEventListener("popstate", onPop, true);
    return () => {
      document.removeEventListener("keydown", onKey);
      nav?.removeEventListener("navigate", onNavigate);
      removeEventListener("popstate", onPop, true);
      page?.removeAttribute("inert");
      document.documentElement.style.overflow = "";
      lastHiddenAt = performance.now();
      if (ghosting) return;
      const card = cardOf(slug);
      if (card) {
        card.style.visibility = "";
        if (location.pathname === "/") card.focus();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- close는 매번 새로 만들어도 같은 일을 한다
  }, [router, slug]);

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto px-3 py-6 sm:px-6 sm:py-12"
      onClick={(e) => !panel.current?.contains(e.target as Node) && close()}
    >
      <div ref={backdrop} aria-hidden="true" className="fixed inset-0 bg-black/45" />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`title-${slug}`}
        className="relative mx-auto max-w-3xl"
      >
        <div data-shadow aria-hidden="true" className="absolute inset-0 rounded-[20px] shadow-2xl" />
        <div data-clip className="relative">
          <div aria-hidden="true" className="absolute inset-0 rounded-[20px] bg-surface" />
          <div data-content className="relative px-5 pt-6 pb-10 sm:px-10 sm:pt-10">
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
        </div>
      </div>
    </div>
  );
}
