import Link from "next/link";
import { CopyButton } from "@/components/CopyButton";
import { NavShell } from "@/components/NavShell";
import { PreviewVideo } from "@/components/PreviewVideo";
import { bullets } from "@/components/TermDetail";
import { categoryOf, categoryPath, termPath } from "@/content";
import { type ComparePair, pairDescriptionSource } from "@/content/compare";
import { showPreview } from "@/content/previews";
import type { Term } from "@/content/schema";
import { dict } from "@/lib/dict";
import { localePath, type Locale } from "@/lib/i18n";
import { compareJsonLd, jsonLdString, shortDescription } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

/** 나란히 비교 한 쌍(/compare/<쌍>, 영어 /en/compare/<쌍>). 내용은 두 항목의 기존 데이터만. */
export function ComparePairView({ pair: p, locale = "ko" }: { pair: ComparePair; locale?: Locale }) {
  const en = locale === "en";
  const d = dict(locale).compare;
  const nm = (t: Term) => (en ? t.nameEn : t.nameKo);
  const lp = (path: string) => localePath(locale, path);
  const sides = [p.a, p.b];
  // /en/compare는 두 단계 주소라 Next.js 링크면 한국어 상세 창 가로채기가 잡는다 — 영어는 일반 <a>
  const ListLink = en ? "a" : Link;
  // 영어판은 영어 문장(prompts.en), 한국어판은 한국어 문장
  const prompt = (t: Term) => (en ? { lang: "English", text: t.prompts.en } : { lang: "한국어", text: t.prompts.ko });
  return (
    <main>
      <NavShell compareOn locale={locale}>
        <div className="mx-auto max-w-5xl pt-4">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: jsonLdString(compareJsonLd(p, shortDescription(pairDescriptionSource(p)), SITE_URL, locale)) }}
          />
          <ListLink href={lp("/compare")} className="text-sm font-semibold text-accent underline-offset-4 hover:underline">
            {d.back}
          </ListLink>
          <article className="mt-4 rounded-[20px] bg-surface px-5 pt-6 pb-10 leading-[26px] sm:px-10 sm:pt-10">
            <p className="text-sm font-medium text-ink-muted">
              {/* 분류 페이지는 일반 <a>(전체 이동) */}
              <a href={lp(categoryPath(p.a.category))} className="hover:text-ink hover:underline underline-offset-4">
                {en ? categoryOf(p.a).nameEn : categoryOf(p.a).nameKo}
              </a>{" "}
              ›{" "}
              <ListLink href={lp("/compare")} className="hover:text-ink hover:underline underline-offset-4">
                {d.title}
              </ListLink>
            </p>
            <h1 className="mt-1 text-[28px] leading-[34px] font-bold tracking-tight">
              {d.vs(nm(p.a), nm(p.b))}
            </h1>

            <section aria-labelledby="glance" className="mt-10">
              <h2 id="glance" className="text-lg leading-[26px] font-bold">
                {d.glance}
              </h2>
              <ul className="mt-3 space-y-3">
                {[
                  { from: p.a, diff: p.aDiff },
                  { from: p.b, diff: p.bDiff },
                ].map(({ from, diff }) => (
                  <li key={from.slug} className="rounded-xl border border-line px-4 py-3">
                    <p className="text-sm font-bold text-ink-muted">{d.whose(nm(from))}</p>
                    <p className="mt-1">{diff}</p>
                  </li>
                ))}
              </ul>
            </section>

            <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-8">
              {sides.map((t) => (
                <section key={t.slug} aria-labelledby={`side-${t.slug}`} className="min-w-0">
                  {showPreview(t.slug, locale) && <PreviewVideo slug={t.slug} />}
                  <h2 id={`side-${t.slug}`} className="mt-4 text-lg leading-[26px] font-bold">
                    {nm(t)}
                  </h2>
                  {!en && <p className="font-medium text-ink-muted">{t.nameEn}</p>}
                  <p className="mt-3 font-semibold">{t.tagline}</p>
                  <p className="mt-2">{t.summary}</p>

                  <h3 className="mt-6 font-bold">{d.when}</h3>
                  <ul className={`mt-2 ${bullets}`}>
                    {t.usage.map((u) => (
                      <li key={u}>{u}</li>
                    ))}
                  </ul>

                  <h3 className="mt-6 font-bold">{dict(locale).term.prompts}</h3>
                  <div className="mt-2 rounded-xl border border-line bg-surface px-4 py-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-bold text-ink-muted">{prompt(t).lang}</span>
                      <CopyButton text={prompt(t).text} label={`${nm(t)} ${dict(locale).term.sentence(prompt(t).lang)}`} locale={locale} />
                    </div>
                    <p className="mt-2">{prompt(t).text}</p>
                  </div>

                  <Link
                    href={lp(termPath(t))}
                    className="mt-4 inline-flex text-sm font-semibold text-accent underline-offset-4 hover:underline"
                  >
                    {dict(locale).term.more(nm(t))}
                  </Link>
                </section>
              ))}
            </div>
          </article>
        </div>
      </NavShell>
    </main>
  );
}
