import Link from "next/link";
import type { ReactNode } from "react";
import type { Browse } from "@/lib/browse";
import { dict } from "@/lib/dict";
import { localePath, type Locale } from "@/lib/i18n";

// name: 그 언어의 분류 이름
export type NavCat = { slug: string; name: string; count: number; subs: { slug: string; name: string; count: number }[] };
export type To = Pick<Browse, "c" | "s">;

/** 왼쪽 분류 나무(208px) + 본문 틀. 목록·비교 목록·목록 밖 페이지 공용 */
export const shellClass = "mx-auto max-w-[1200px] px-4 pb-24 sm:px-6 lg:grid lg:grid-cols-[208px_minmax(0,1fr)] lg:gap-10";

export const navRow = (active: boolean, sub = false) =>
  `flex min-h-9 items-center justify-between gap-3 rounded-xl px-3 py-1.5 text-sm ${sub ? "ml-3" : "font-semibold"} ${
    active ? "bg-accent-soft text-accent" : `${sub ? "text-ink-muted" : "text-ink"} hover:bg-plate hover:text-ink`
  }`;

/** 좁은 화면 거르기 칩(목록·비교 목록 공용) */
export const chipClass = (active: boolean, small = false) =>
  `inline-flex shrink-0 items-center gap-1.5 rounded-full border whitespace-nowrap font-medium ${
    small ? "h-8 px-3 text-[13px]" : "h-9 px-4 text-sm"
  } ${active ? "border-accent bg-accent-soft text-accent" : "border-line bg-surface text-ink hover:border-ink-muted"}`;

export const num = (n: number) => <span className="tabular-nums">{n}</span>;
const icon = (children: ReactNode) => (
  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" className="shrink-0 text-accent">
    {children}
  </svg>
);

/**
 * 넓은 화면 왼쪽 분류 나무. 목록(Explorer)은 주소만 바꾸는 링크·단추를, 목록 밖 페이지(SiteNav)는 페이지 이동을 넘긴다.
 * 현재 위치 표시(aria-current)는 부르는 쪽이 정한다.
 */
export function CategoryNav({
  cats,
  total,
  pairs,
  homeOn,
  compareOn,
  allOn,
  catOn,
  subOn,
  isOpen,
  onCategory,
  link,
  currentToken = "true",
  locale = "ko",
}: {
  cats: NavCat[];
  total: number;
  pairs: number;
  homeOn: boolean;
  compareOn: boolean;
  allOn: boolean;
  catOn: (c: string) => boolean;
  subOn: (c: string, s: string) => boolean;
  isOpen: (c: string) => boolean;
  onCategory: (c: string) => void;
  link: (to: To, current: boolean, className: string, children: ReactNode) => ReactNode;
  /** 큰 분류 줄의 현재 위치 값: 목록은 거르기 상태라 "true", 분류 페이지는 "page" */
  currentToken?: "true" | "page";
  locale?: Locale;
}) {
  const d = dict(locale);
  // /en/compare는 두 단계 주소라 Next.js 링크면 한국어 상세 창 가로채기((ko)/@modal/(.)[category]/[slug])가 잡는다 — 영어는 일반 <a>
  const CompareLink = locale === "en" ? "a" : Link;
  return (
    <nav aria-label={d.nav.label} className="scroll-slim sticky top-0 hidden max-h-dvh self-start overflow-y-auto py-3 pr-1 lg:block">
      <ul className="space-y-1 pb-6">
        {/* 홈 = 첫 화면 소개(/). 머리줄 로고와 같은 링크 — 거르기·검색어를 모두 비운다(대장님 지시). 목록에서 누르면 Explorer의 클릭 가로채기가 처리 */}
        <li>
          <Link href={localePath(locale, "/")} aria-current={homeOn ? "true" : undefined} className={navRow(homeOn)}>
            <span className="flex flex-1 items-center gap-2">
              {icon(<path d="M2.5 7.5 8 3l5.5 4.5V13h-3.5V9.5h-4V13H2.5z" />)}
              {d.home}
            </span>
          </Link>
        </li>
        {/* 홈(첫 화면)과 분류(목록 거르기)는 하는 일이 달라 선으로 나눈다(대장님 지시) */}
        <li aria-hidden="true" className="mx-3 !my-2 border-t border-line" />
        <li>
          {link(
            { c: null, s: null },
            allOn,
            navRow(allOn),
            <span className="flex flex-1 items-center gap-2">
              {/* 전체 = 모든 분류 모음. 홈·분류 줄처럼 왼쪽 아이콘으로 글자 시작을 맞춘다 */}
              {icon(
                <>
                  <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" />
                  <rect x="9" y="2.5" width="4.5" height="4.5" rx="1" />
                  <rect x="2.5" y="9" width="4.5" height="4.5" rx="1" />
                  <rect x="9" y="9" width="4.5" height="4.5" rx="1" />
                </>,
              )}
              <span className="flex-1">{d.nav.all}</span> {num(total)}
            </span>,
          )}
        </li>
        {/* 큰 분류 줄 = 펼치기 + 그 분류 거르기(무엇을 할지는 onCategory가 정한다) */}
        {cats.map((x) => (
          <NavCatRow key={x.slug} cat={x} open={isOpen(x.slug)} on={catOn(x.slug)} currentToken={currentToken} onClick={() => onCategory(x.slug)} subOn={(sub) => subOn(x.slug, sub)} link={link} />
        ))}
        {/* 나란히 비교 = 보조 페이지라 맨 끝, 선으로 분류 나무와 나눈다(대장님 지시). /compare는 한 단계 주소라 상세 창 가로채기에 걸리지 않는다 */}
        <li aria-hidden="true" className="mx-3 !my-2 border-t border-line" />
        <li>
          <CompareLink href={localePath(locale, "/compare")} aria-current={compareOn ? "page" : undefined} className={navRow(compareOn)}>
            <span className="flex flex-1 items-center gap-2">
              {icon(
                <>
                  <rect x="2" y="3" width="5" height="10" rx="1" />
                  <rect x="9" y="3" width="5" height="10" rx="1" />
                </>,
              )}
              <span className="flex-1">{d.nav.compare}</span> {num(pairs)}
            </span>
          </CompareLink>
        </li>
      </ul>
      <span id="nav-hint" hidden>
        {d.nav.hint}
      </span>
    </nav>
  );
}

/** 큰 분류 줄(펼치기 단추) + 작은 분류 링크들. */
function NavCatRow({
  cat: x,
  open,
  on,
  onClick,
  subOn,
  link,
  currentToken,
}: {
  cat: NavCat;
  open: boolean;
  on: boolean;
  onClick: () => void;
  subOn: (s: string) => boolean;
  link: (to: To, current: boolean, className: string, children: ReactNode) => ReactNode;
  currentToken: "true" | "page";
}) {
  return (
    <li>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`nav-${x.slug}`}
        aria-current={on ? currentToken : undefined}
        aria-describedby="nav-hint"
        onClick={onClick}
        className={`flex min-h-9 w-full items-center gap-2 rounded-xl px-3 py-1.5 text-left text-sm font-semibold ${on ? "bg-accent-soft text-accent" : "text-ink hover:bg-plate"}`}
      >
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 text-accent transition-transform motion-reduce:transition-none ${open ? "rotate-90" : ""}`}>
          <path d="M6 3.5 10.5 8 6 12.5" />
        </svg>
        <span className="flex-1">{x.name}</span>
        {num(x.count)}
      </button>
      <ul id={`nav-${x.slug}`} hidden={!open} className="mt-0.5 mb-2 ml-3 space-y-0.5">
        {x.subs.map((sub) => {
          const on = subOn(sub.slug);
          return <li key={sub.slug}>{link({ c: x.slug, s: sub.slug }, on, navRow(on, true), <>{sub.name} {num(sub.count)}</>)}</li>;
        })}
      </ul>
    </li>
  );
}
