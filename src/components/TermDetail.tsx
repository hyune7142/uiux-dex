import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { categoryOf, categoryPath, getTerm, subcategoryOf, termPath } from "@/content";
import { comparePath, pairOf } from "@/content/compare";
import { termFor } from "@/content/en";
import { showPreview } from "@/content/previews";
import type { Term } from "@/content/schema";
import { demos } from "@/demos";
import { dict } from "@/lib/dict";
import { localePath, type Locale } from "@/lib/i18n";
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
  locale = "ko",
}: {
  term: Term;
  variant: "page" | "modal";
  locale?: Locale;
}) {
  const en = locale === "en";
  const d = dict(locale).term;
  const nm = (x: { nameKo: string; nameEn: string }) => (en ? x.nameEn : x.nameKo);
  const lp = (path: string) => localePath(locale, path);
  const Title = variant === "page" ? "h1" : "h2";
  const H = variant === "page" ? "h2" : "h3";
  const Demo = demos[t.slug];

  return (
    <article className="leading-[26px]">
      <p className="text-sm font-medium text-ink-muted">
        {variant === "page" ? (
          // 전체 페이지에서만 분류 페이지로 가는 길(창 안에서는 닫기가 돌아가는 길). 분류 페이지는 상세 창 가로채기를 피해 일반 <a>
          <>
            <a href={lp(categoryPath(t.category))} className="hover:text-ink hover:underline underline-offset-4">
              {nm(categoryOf(t))}
            </a>{" "}
            ›{" "}
            <a href={lp(categoryPath(t.category, t.subcategory))} className="hover:text-ink hover:underline underline-offset-4">
              {nm(subcategoryOf(t))}
            </a>
          </>
        ) : (
          <>
            {nm(categoryOf(t))} › {nm(subcategoryOf(t))}
          </>
        )}
      </p>
      <Title
        id={`title-${t.slug}`}
        tabIndex={-1}
        className="mt-1 text-[28px] leading-[34px] font-bold tracking-tight outline-none"
      >
        {nm(t)}
      </Title>
      {!en && <p className="mt-1 font-medium text-ink-muted">{t.nameEn}</p>}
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
        <div tabIndex={0} role="region" aria-label={d.table(nm(t))} className="mt-5 overflow-x-auto rounded-xl border border-line">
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

      <Section id={`${t.slug}-try`} title={d.try} H={H}>
        <div className="rounded-[14px] bg-plate p-4 sm:p-6">
          <Demo locale={locale} />
        </div>
      </Section>

      <Section id={`${t.slug}-usage`} title={d.usage} H={H}>
        <ul className={bullets}>
          {t.usage.map((u) => (
            <li key={u}>{u}</li>
          ))}
        </ul>
      </Section>

      <Section id={`${t.slug}-confusables`} title={d.confusables} H={H}>
        <ul className="space-y-3">
          {t.confusables.map((c) => {
            const other = c.slug ? termFor(locale, c.slug) : undefined;
            const pair = other && pairOf(t.slug, other.slug, locale);
            if (!other) {
              // 사전에 없는 이름(term), 또는 영어판이 아직 없는 항목(영어 이름만, 링크 없이)
              return (
                <li
                  key={c.term ?? c.slug}
                  className="rounded-xl border border-line px-4 py-3"
                >
                  <p className="font-bold">
                    {c.term ?? getTerm(c.slug!)!.nameEn}{" "}
                    <span className="text-sm font-medium text-ink-muted">
                      {c.term ? d.soon : "· English page coming soon"}
                    </span>
                  </p>
                  <p className="mt-1 text-ink-muted">{c.diff}</p>
                </li>
              );
            }
            return (
              <li
                key={other.slug}
                className={`grid gap-4 rounded-[20px] border border-line p-3 sm:p-4 ${showPreview(other.slug, locale) ? "sm:grid-cols-[minmax(0,220px)_1fr]" : ""}`}
              >
                {showPreview(other.slug, locale) && <PreviewVideo slug={other.slug} />}
                <div>
                  <p className="text-[13px] font-medium text-ink-muted">
                    {nm(subcategoryOf(other))}
                  </p>
                  <p className="text-[17px] font-bold">
                    {nm(other)}{" "}
                    {!en && (
                      <span className="text-sm font-medium text-ink-muted">
                        {other.nameEn}
                      </span>
                    )}
                  </p>
                  <p className="mt-2">
                    <span className="font-semibold">{d.diff}</span>
                    {c.diff}
                  </p>
                  <dl className="mt-3 space-y-1 rounded-xl bg-plate px-3 py-2 text-sm">
                    {[t, other].map((x) => (
                      <div key={x.slug} className="flex gap-3">
                        <dt className={`${en ? "w-28" : "w-16"} shrink-0 font-bold`}>{nm(x)}</dt>
                        <dd>{x.tagline}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link
                    href={lp(termPath(other))}
                    className="mt-3 inline-flex text-sm font-semibold text-accent underline-offset-4 hover:underline"
                  >
                    {d.more(nm(other))}
                  </Link>
                  {pair && (
                    // 일반 <a>(전체 이동): next/link로 가면 상세 창 가로채기((.)[category]/[slug])가 /compare/<쌍>을 잡아 404 창이 뜬다
                    <a
                      href={comparePath(pair, locale)}
                      aria-label={d.compareAria(nm(pair.a), nm(pair.b))}
                      className="mt-3 ml-4 inline-flex text-sm font-semibold text-accent underline-offset-4 hover:underline"
                    >
                      {d.compare}
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id={`${t.slug}-prompts`} title={d.prompts} H={H}>
        <ul className="space-y-3">
          {/* 영어판은 영어 문장만(한국어판 prompts.ko 자리에 prompts.en) */}
          {(en
            ? [{ lang: "English", text: t.prompts.en }]
            : [
                { lang: "한국어", text: t.prompts.ko },
                { lang: "English", text: t.prompts.en },
              ]
          ).map((p) => (
            <li
              key={p.lang}
              className="rounded-xl border border-line bg-surface px-4 py-3"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-bold text-ink-muted">
                  {p.lang}
                </span>
                <CopyButton text={p.text} label={d.sentence(p.lang)} locale={locale} />
              </div>
              <p className="mt-2" lang={p.lang === "English" ? "en" : "ko"}>
                {p.text}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-5 font-bold">{d.wrong}</p>
        <ul className="mt-2 space-y-2">
          {t.prompts.wrong.map((w) => {
            // 영어판은 영어판이 있는 항목만 잇는다
            const to = w.slug ? termFor(locale, w.slug) : undefined;
            return (
              <li key={w.text}>
                <span className="font-semibold">“{w.text}”</span>
                <span className="text-ink-muted"> — {w.why}</span>
                {to && (
                  <Link
                    href={lp(termPath(to))}
                    className="ml-1 text-sm font-semibold text-accent underline-offset-4 hover:underline"
                  >
                    {d.see(nm(to))}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </Section>

      <LibraryNames term={t} H={H} locale={locale} />

      {/* 핵심 구조 요점은 개발자용 세부라 기본은 접어 둔다(대장님 지시) */}
      <section aria-labelledby={`${t.slug}-anatomy`} className="mt-10">
        <details className="group rounded-xl border border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 [&::-webkit-details-marker]:hidden">
            <H
              id={`${t.slug}-anatomy`}
              className="text-lg leading-[26px] font-bold"
            >
              {d.anatomy}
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
                [d.markup, t.anatomy.markup],
                [d.aria, t.anatomy.aria],
                [d.keyboard, t.anatomy.keyboard],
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

      <Section id={`${t.slug}-sources`} title={d.sources} H={H}>
        <ul className={bullets}>
          {t.sources.map((s) => (
            <li key={s.url}>
              <NewTabLink href={s.url} locale={locale} className="text-accent underline underline-offset-4">
                {s.title}
              </NewTabLink>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-ink-muted">
          {d.md}{" "}
          <NewTabLink href={`/md/${t.slug}.md`} locale={locale} className="text-accent underline underline-offset-4">
            {d.mdLink}
          </NewTabLink>
        </p>
      </Section>
    </article>
  );
}
