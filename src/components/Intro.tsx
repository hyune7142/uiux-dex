import Link from "next/link";
import { categories, getTerm, termPath, terms } from "@/content";
import { browseHref } from "@/lib/browse";
import { NewTabLink } from "./NewTabLink";

// 첫 화면(/) 소개. 서버 컴포넌트 — Explorer가 거르기·검색이 없을 때 목록 자리에 보여 준다.
// 거르기 링크는 Link가 아닌 <a>: Explorer가 눌림을 받아 주소만 바꾼다(Link면 Next.js 라우터가 먼저 가져간다).
// 대장님: 문구는 짧게(두 줄 넘는 설명 금지), 과장 없이. 개수는 데이터에서.

const blurb: Record<string, string> = {
  components: "버튼·입력칸·메뉴·겹침 창처럼 화면을 이루는 부품",
  "layout-patterns": "구역 나누기와 배치, 화면 흐름과 화면 유형",
  motion: "나타나고 바뀌는 움직임, 그 시간과 곡선",
  "ux-principles": "사람이 보고 고르는 방식에서 나온 법칙과 편향",
  style: "글래스모피즘 같은 시각 스타일, 색·타이포그래피·간격·디자인 토큰처럼 화면의 생김새를 정하는 말",
};

// 서로 헷갈리기 쉬운 실제 항목 짝(없는 slug면 빌드 때 getTerm이 undefined라 실패한다)
const pairs = [
  ["toggle", "checkbox"],
  ["toast", "snackbar"],
  ["modal", "dialog"],
  ["spinner", "skeleton"],
  ["ease-in", "ease-out"],
  ["fitts-law", "hicks-law"],
].map((p) => p.map((slug) => getTerm(slug)!));

const steps = [
  { title: "찾기", body: <>분류에서 고르거나 이름·영문·초성으로 검색해요.</> },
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

const card = "rounded-[20px] border border-line bg-surface";

export function Intro() {
  const cats = categories
    .map((c) => ({ ...c, items: terms.filter((t) => t.category === c.slug) }))
    .filter((c) => c.items.length);
  return (
    <div className="pt-4">
      <p className="max-w-2xl text-ink">
        디자이너·프론트엔드 개발자, 바이브코딩 속 AI까지 같은 말로 이야기하도록, UI 컴포넌트·UX 원리·스타일(색·타이포그래피·간격) <span className="tabular-nums">{terms.length}</span>개의
        이름과 뜻을 모았어요.
      </p>

      <section aria-labelledby="intro-how" className="mt-10">
        <h2 id="intro-how" className="text-lg font-bold">
          이렇게 쓰세요
        </h2>
        <ol className="mt-3 grid gap-3 sm:grid-cols-3">
          {steps.map((x, i) => (
            <li key={x.title} className={`${card} p-5`}>
              <h3 className="flex items-baseline gap-2 text-[17px] leading-6 font-bold">
                <span className="text-sm font-semibold text-ink-muted tabular-nums">{i + 1}</span>
                {x.title}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">{x.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="intro-cats" className="mt-10">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="intro-cats" className="text-lg font-bold">
            분류 <span className="text-sm font-medium text-ink-muted tabular-nums">{cats.length}</span>
          </h2>
          <a href={browseHref({ c: null, s: null, q: "" })} className="text-sm font-semibold text-accent underline-offset-4 hover:underline">
            전체 {terms.length}개 보기 →
          </a>
        </div>
        <ul className="mt-3 grid gap-4 sm:grid-cols-2">
          {cats.map((c) => {
            const subs = c.subcategories.filter((sub) => c.items.some((t) => t.subcategory === sub.slug));
            return (
              // 분류 수가 홀수면 마지막 카드가 두 칸을 채워 빈칸이 남지 않게
              <li key={c.slug} className="sm:last:odd:col-span-2">
                <a
                  href={browseHref({ c: c.slug, s: null, q: "" })}
                  data-cat={c.slug}
                  className={`${card} block h-full p-5 transition-colors hover:border-ink-muted`}
                >
                  <span className="flex items-baseline gap-2">
                    <span className="text-[17px] leading-6 font-bold">{c.nameKo}</span>
                    <span className="text-sm font-medium text-ink-muted tabular-nums">{c.items.length}</span>
                    <span className="ml-auto text-[13px] font-medium text-ink-muted">{c.nameEn}</span>
                  </span>
                  <span className="mt-1 block text-[15px] text-ink">{blurb[c.slug]}</span>
                  <span className="mt-2 block text-[13px] leading-[18px] text-ink-muted">
                    {subs
                      .slice(0, 4)
                      .map((sub) => sub.nameKo)
                      .join(" · ")}
                    {subs.length > 4 && ` 외 ${subs.length - 4}개`}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="intro-pairs" className="mt-10">
        <h2 id="intro-pairs" className="text-lg font-bold">
          헷갈리는 짝
        </h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {pairs.map(([a, b]) => (
            <li key={a.slug} className={`${card} flex items-center gap-2 px-5 py-4 text-[15px]`}>
              <Link href={termPath(a)} data-term={a.slug} className="rounded font-semibold text-accent underline-offset-4 hover:underline">
                {a.nameKo}
              </Link>
              <span className="text-[13px] text-ink-muted">vs</span>
              <Link href={termPath(b)} data-term={b.slug} className="rounded font-semibold text-accent underline-offset-4 hover:underline">
                {b.nameKo}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
