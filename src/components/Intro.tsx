import Link from "next/link";
import { Fragment } from "react";
import { categories, categoryPath } from "@/content";
import { termsFor } from "@/content/en";
import { browseHref } from "@/lib/browse";
import { localePath, type Locale } from "@/lib/i18n";
import { NewTabLink } from "./NewTabLink";

// 첫 화면(/) 소개. 서버 컴포넌트 — Explorer가 거르기·검색이 없을 때 목록 자리에 보여 준다.
// 거르기 링크는 Link가 아닌 <a>: Explorer가 눌림을 받아 주소만 바꾼다(Link면 Next.js 라우터가 먼저 가져간다).
// 대장님: 문구는 짧게(두 줄 넘는 설명 금지), 과장 없이. 개수는 데이터에서.

const blurbEn: Record<string, string> = {
  components: "The parts that make up a screen, such as buttons, input fields, menus and overlays",
  "layout-patterns": "Dividing and arranging sections, screen flows and screen types",
  motion: "Motion of appearing and changing, its timing and curves",
  "ux-principles": "Laws and biases that come from how people look and choose",
  style: "Words that set how a screen looks: visual styles such as glassmorphism, color, typography, spacing and design tokens",
};

const blurb: Record<string, string> = {
  components: "버튼·입력칸·메뉴·겹침 창처럼 화면을 이루는 부품",
  "layout-patterns": "구역 나누기와 배치, 화면 흐름과 화면 유형",
  motion: "나타나고 바뀌는 움직임, 그 시간과 곡선",
  "ux-principles": "사람이 보고 고르는 방식에서 나온 법칙과 편향",
  style: "글래스모피즘 같은 시각 스타일, 색·타이포그래피·간격·디자인 토큰처럼 화면의 생김새를 정하는 말",
};


const steps = [
  { title: "찾기", body: <>분류에서 고르거나 이름·영문·초성, 라이브러리 컴포넌트 이름(예: AlertDialog)으로 검색해요.</> },
  { title: "만져 보기", body: <>카드를 열어 직접 조작하고, 헷갈리는 용어와 비교해요.</> },
  {
    title: "AI에게 말하기",
    body: (
      <>
        ‘AI에게 이렇게 말하세요’ 문장을 복사하거나,{" "}
        <NewTabLink href="/llms.txt" className="font-semibold text-accent underline-offset-4 hover:underline">
          /llms.txt
        </NewTabLink>
        ·마크다운을 AI에 넘겨요.
      </>
    ),
  },
];

const stepsEn = [
  { title: "Find", body: <>Pick a category, or search by name or by a library component name (e.g. AlertDialog).</> },
  { title: "Touch it", body: <>Open a card, try it yourself, and compare it with terms it is often confused with.</> },
  { title: "Tell AI", body: <>Copy the ‘Say it to AI’ sentence and use it in your prompt.</> },
];

const card = "rounded-[20px] border border-line bg-surface";

export function Intro({ locale = "ko" }: { locale?: Locale }) {
  const en = locale === "en";
  const terms = termsFor(locale);
  const cats = categories
    .map((c) => ({ ...c, items: terms.filter((t) => t.category === c.slug) }))
    .filter((c) => c.items.length);
  return (
    <div className="pt-4">
      {en ? (
        <p className="max-w-2xl text-ink">
          So that designers, front-end developers and even the AI in your vibe coding speak the same language, this dictionary gathers the names and meanings of UI
          components, UX principles and style (color, typography, spacing). <span className="tabular-nums">{terms.length}</span> terms are translated into English so far; the
          Korean edition has more.
        </p>
      ) : (
        <p className="max-w-2xl text-ink">
          디자이너·프론트엔드 개발자, 바이브코딩 속 AI까지 같은 말로 이야기하도록, UI 컴포넌트·UX 원리·스타일(색·타이포그래피·간격) <span className="tabular-nums">{terms.length}</span>개의
          이름과 뜻을 모았어요.
        </p>
      )}

      <section aria-labelledby="intro-how" className="mt-10">
        <h2 id="intro-how" className="text-lg font-bold">
          {en ? "How to use it" : "이렇게 쓰세요"}
        </h2>
        <ol className="mt-3 grid gap-3 sm:grid-cols-3">
          {(en ? stepsEn : steps).map((x, i) => (
            <li key={x.title} className={`${card} p-5`}>
              <h3 className="flex items-baseline gap-2 text-[17px] leading-6 font-bold">
                <span className="text-sm font-semibold text-ink-muted tabular-nums">{i + 1}</span>
                {x.title}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">{x.body}</p>
            </li>
          ))}
        </ol>
        {/* 바이브 코딩 안내는 한국어 검색용이라 영어판이 없다(ADR 0003) */}
        {!en && (
          <Link href="/vibe-coding" className="mt-3 inline-flex text-sm font-semibold text-accent underline-offset-4 hover:underline">
            바이브 코딩에 자주 쓰는 UI 용어 모아 보기 →
          </Link>
        )}
      </section>

      <section aria-labelledby="intro-cats" className="mt-10">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="intro-cats" className="text-lg font-bold">
            {en ? "Categories" : "분류"} <span className="text-sm font-medium text-ink-muted tabular-nums">{cats.length}</span>
          </h2>
          <a href={browseHref({ c: null, s: null, q: "" }, locale)} className="text-sm font-semibold text-accent underline-offset-4 hover:underline">
            {en ? `See all ${terms.length} →` : `전체 ${terms.length}개 보기 →`}
          </a>
        </div>
        <ul className="mt-3 grid gap-4 sm:grid-cols-2">
          {cats.map((c) => {
            const subs = c.subcategories.filter((sub) => c.items.some((t) => t.subcategory === sub.slug));
            return (
              // 분류 수가 홀수면 마지막 카드가 두 칸을 채워 빈칸이 남지 않게
              <li key={c.slug} className={`${card} flex flex-col p-5 transition-colors has-[a[data-cat]:hover]:border-ink-muted sm:last:odd:col-span-2`}>
                {/* 카드 위쪽 = 이 화면 안 목록 거르기(/?c=), 아래 줄 = 분류 페이지로 가는 일반 링크(전체 이동, 상세 창 가로채기를 피한다) */}
                <a href={browseHref({ c: c.slug, s: null, q: "" }, locale)} data-cat={c.slug} className="block flex-1 rounded-lg">
                  <span className="flex items-baseline gap-2">
                    <span className="text-[17px] leading-6 font-bold">{en ? c.nameEn : c.nameKo}</span>
                    <span className="text-sm font-medium text-ink-muted tabular-nums">{c.items.length}</span>
                    {!en && <span className="ml-auto text-[13px] font-medium text-ink-muted">{c.nameEn}</span>}
                  </span>
                  <span className="mt-1 block text-[15px] text-ink">{(en ? blurbEn : blurb)[c.slug]}</span>
                </a>
                <p className="mt-2 text-[13px] leading-[18px] text-ink-muted">
                  {subs.map((sub, i) => (
                    <Fragment key={sub.slug}>
                      {i > 0 && " · "}
                      <a href={localePath(locale, categoryPath(c.slug, sub.slug))} className="hover:text-ink hover:underline underline-offset-4">
                        {en ? sub.nameEn : sub.nameKo}
                      </a>
                    </Fragment>
                  ))}
                </p>
                <a href={localePath(locale, categoryPath(c.slug))} className="mt-3 self-start text-sm font-semibold text-accent underline-offset-4 hover:underline">
                  {en ? `All ${c.nameEn} terms →` : `${c.nameKo} 용어 모아 보기 →`}
                </a>
              </li>
            );
          })}
        </ul>
      </section>

    </div>
  );
}
