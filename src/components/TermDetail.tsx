import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { categoryOf, getTerm, subcategoryOf, termPath } from "@/content";
import { comparePath, pairOf } from "@/content/compare";
import { browseHref } from "@/lib/browse";
import type { Term } from "@/content/schema";
import { demos } from "@/demos";
import { CopyButton } from "./CopyButton";
import { LibraryNames } from "./LibraryNames";
import { NewTabLink } from "./NewTabLink";
import { PreviewVideo } from "./PreviewVideo";

/** "<button>", role="switch", aria-checked 같은 코드 조각을 코드 글꼴로 보여 준다. */
function withCode(s: string) {
  return s
    .split(/(<[^>]+>|\b(?:role|aria-[a-z]+)(?:="[^"]*")?)/)
    .map((part, i) =>
      i % 2 ? (
        <code
          key={i}
          className="rounded-md bg-plate px-1.5 py-0.5 font-mono text-[0.9em]"
        >
          {part}
        </code>
      ) : (
        <Fragment key={i}>{part}</Fragment>
      ),
    );
}

function Section({
  id,
  title,
  H,
  children,
}: {
  id: string;
  title: string;
  H: "h2" | "h3";
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-10">
      <H id={id} className="text-lg leading-[26px] font-bold">
        {title}
      </H>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export const bullets = "list-disc space-y-2 pl-5 marker:text-ink-muted";

/** 상세 내용. 전체 페이지(page)는 h1부터, 겹침 창(modal)은 목록의 h1 아래라 h2부터 시작한다. */
export function TermDetail({
  term: t,
  variant,
}: {
  term: Term;
  variant: "page" | "modal";
}) {
  const Title = variant === "page" ? "h1" : "h2";
  const H = variant === "page" ? "h2" : "h3";
  const Demo = demos[t.slug];

  return (
    <article className="leading-[26px]">
      <p className="text-sm font-medium text-ink-muted">
        {variant === "page" ? (
          // 전체 페이지에서만 목록으로 돌아가는 길(창 안에서는 닫기가 돌아가는 길). 목록 표시는 첫 HTML에서 정해져 일반 <a>
          <>
            <a href={browseHref({ c: t.category, s: null, q: "" })} className="hover:text-ink hover:underline underline-offset-4">
              {categoryOf(t).nameKo}
            </a>{" "}
            ›{" "}
            <a href={browseHref({ c: t.category, s: t.subcategory, q: "" })} className="hover:text-ink hover:underline underline-offset-4">
              {subcategoryOf(t).nameKo}
            </a>
          </>
        ) : (
          <>
            {categoryOf(t).nameKo} › {subcategoryOf(t).nameKo}
          </>
        )}
      </p>
      <Title
        id={`title-${t.slug}`}
        tabIndex={-1}
        className="mt-1 text-[28px] leading-[34px] font-bold tracking-tight outline-none"
      >
        {t.nameKo}
      </Title>
      <p className="mt-1 font-medium text-ink-muted">{t.nameEn}</p>
      <p className="mt-4 text-[17px]">{t.summary}</p>

      {t.kinds && (
        <figure className="mt-5 rounded-xl border border-line p-4">
          <figcaption className="font-bold">{t.kinds.parent}</figcaption>
          <ul className="mt-3 grid gap-2 border-l-2 border-line pl-4 sm:grid-cols-2">
            {t.kinds.children.map((k) => (
              <li key={k.name} className="rounded-lg bg-plate px-3 py-2">
                <p className="font-semibold">⊂ {k.name}</p>
                <p className="text-sm text-ink-muted">{k.note}</p>
              </li>
            ))}
          </ul>
        </figure>
      )}

      {t.table && (
        <div tabIndex={0} role="region" aria-label={`${t.nameKo} 표`} className="mt-5 overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="bg-plate">
              <tr>
                {t.table.head.map((h) => (
                  <th key={h} scope="col" className="px-3 py-2 font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.table.rows.map(([label, ...cells]) => (
                <tr key={label} className="border-t border-line">
                  <th scope="row" className="px-3 py-2 font-semibold whitespace-nowrap">
                    {label}
                  </th>
                  {cells.map((c, i) => (
                    <td key={i} className="px-3 py-2">
                      {withCode(c)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Section id={`${t.slug}-try`} title="직접 해 보기" H={H}>
        <div className="rounded-[14px] bg-plate p-4 sm:p-6">
          <Demo />
        </div>
      </Section>

      <Section id={`${t.slug}-usage`} title="언제 쓰나요" H={H}>
        <ul className={bullets}>
          {t.usage.map((u) => (
            <li key={u}>{u}</li>
          ))}
        </ul>
      </Section>

      <Section id={`${t.slug}-confusables`} title="헷갈릴 수 있는 UI" H={H}>
        <ul className="space-y-3">
          {t.confusables.map((c) => {
            const other = c.slug ? getTerm(c.slug) : undefined;
            const pair = other && pairOf(t.slug, other.slug);
            if (!other) {
              return (
                <li
                  key={c.term}
                  className="rounded-xl border border-line px-4 py-3"
                >
                  <p className="font-bold">
                    {c.term}{" "}
                    <span className="text-sm font-medium text-ink-muted">
                      · 사전에 곧 추가돼요
                    </span>
                  </p>
                  <p className="mt-1 text-ink-muted">{c.diff}</p>
                </li>
              );
            }
            return (
              <li
                key={other.slug}
                className="grid gap-4 rounded-[20px] border border-line p-3 sm:grid-cols-[minmax(0,220px)_1fr] sm:p-4"
              >
                <PreviewVideo slug={other.slug} />
                <div>
                  <p className="text-[13px] font-medium text-ink-muted">
                    {subcategoryOf(other).nameKo}
                  </p>
                  <p className="text-[17px] font-bold">
                    {other.nameKo}{" "}
                    <span className="text-sm font-medium text-ink-muted">
                      {other.nameEn}
                    </span>
                  </p>
                  <p className="mt-2">
                    <span className="font-semibold">이것과 다른 점 </span>
                    {c.diff}
                  </p>
                  <dl className="mt-3 space-y-1 rounded-xl bg-plate px-3 py-2 text-sm">
                    {[t, other].map((x) => (
                      <div key={x.slug} className="flex gap-3">
                        <dt className="w-16 shrink-0 font-bold">{x.nameKo}</dt>
                        <dd>{x.tagline}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link
                    href={termPath(other)}
                    className="mt-3 inline-flex text-sm font-semibold text-accent underline-offset-4 hover:underline"
                  >
                    {other.nameKo} 자세히 보기 →
                  </Link>
                  {pair && (
                    // 일반 <a>(전체 이동): next/link로 가면 상세 창 가로채기((.)[category]/[slug])가 /compare/<쌍>을 잡아 404 창이 뜬다
                    <a
                      href={comparePath(pair)}
                      aria-label={`${pair.a.nameKo} vs ${pair.b.nameKo} 나란히 비교 →`}
                      className="mt-3 ml-4 inline-flex text-sm font-semibold text-accent underline-offset-4 hover:underline"
                    >
                      나란히 비교 →
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id={`${t.slug}-prompts`} title="AI에게 이렇게 말하세요" H={H}>
        <ul className="space-y-3">
          {[
            { lang: "한국어", text: t.prompts.ko },
            { lang: "English", text: t.prompts.en },
          ].map((p) => (
            <li
              key={p.lang}
              className="rounded-xl border border-line bg-surface px-4 py-3"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-bold text-ink-muted">
                  {p.lang}
                </span>
                <CopyButton text={p.text} label={`${p.lang} 문장`} />
              </div>
              <p className="mt-2" lang={p.lang === "English" ? "en" : "ko"}>
                {p.text}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-5 font-bold">이렇게 말하면 엉뚱한 게 나와요</p>
        <ul className="mt-2 space-y-2">
          {t.prompts.wrong.map((w) => (
            <li key={w.text}>
              <span className="font-semibold">“{w.text}”</span>
              <span className="text-ink-muted"> — {w.why}</span>
              {w.slug && (
                <Link
                  href={termPath(getTerm(w.slug)!)}
                  className="ml-1 text-sm font-semibold text-accent underline-offset-4 hover:underline"
                >
                  {getTerm(w.slug)!.nameKo} 보기
                </Link>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <LibraryNames term={t} H={H} />

      {/* 핵심 구조 요점은 개발자용 세부라 기본은 접어 둔다(대장님 지시) */}
      <section aria-labelledby={`${t.slug}-anatomy`} className="mt-10">
        <details className="group rounded-xl border border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 [&::-webkit-details-marker]:hidden">
            <H
              id={`${t.slug}-anatomy`}
              className="text-lg leading-[26px] font-bold"
            >
              핵심 구조 요점
            </H>
            <span
              aria-hidden="true"
              className="text-ink-muted transition-transform group-open:rotate-180 motion-reduce:transition-none"
            >
              ▾
            </span>
          </summary>
          <div className="px-5 pb-5">
            <dl className="space-y-4">
              {[
                ["태그", t.anatomy.markup],
                ["접근성 속성", t.anatomy.aria],
                ["키보드", t.anatomy.keyboard],
              ].map(([name, items]) => (
                <div key={name as string}>
                  <dt className="font-bold">{name}</dt>
                  <dd className="mt-1">
                    <ul className={bullets}>
                      {(items as string[]).map((s) => (
                        <li key={s}>{withCode(s)}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </details>
      </section>

      <Section id={`${t.slug}-sources`} title="출처" H={H}>
        <ul className={bullets}>
          {t.sources.map((s) => (
            <li key={s.url}>
              <NewTabLink href={s.url} className="text-accent underline underline-offset-4">
                {s.title}
              </NewTabLink>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-ink-muted">
          AI 도구용 원문:{" "}
          <NewTabLink href={`/md/${t.slug}.md`} className="text-accent underline underline-offset-4">
            마크다운으로 보기
          </NewTabLink>
        </p>
      </Section>
    </article>
  );
}
