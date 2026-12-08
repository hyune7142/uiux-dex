import type { Metadata } from "next";
import { HoverLink } from "@/components/HoverLink";
import { Crumbs } from "@/components/CategoryView";
import { CopyButton } from "@/components/CopyButton";
import { NavShell } from "@/components/NavShell";
import { NewTabLink } from "@/components/NewTabLink";
import { getTerm, termPath, terms } from "@/content";
import { comparePath, pairOf } from "@/content/compare";
import { vibeGroups, vibePairs } from "@/content/vibe-coding";
import { browseHref } from "@/lib/browse";
import { baseOpenGraph, collectionJsonLd, jsonLdString, ogImages, twitterCard } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

const PATH = "/vibe-coding";
const groups = vibeGroups.map((g) => ({ ...g, items: g.slugs.map((s) => getTerm(s)!) }));
const items = groups.flatMap((g) => g.items);
const pairs = vibePairs.map(([a, b]) => pairOf(a, b)!);
const H1 = "바이브 코딩 UI 용어 — AI에게 화면을 정확히 말하는 법";
const DESCRIPTION = `바이브코딩으로 AI에게 화면을 시킬 때 자주 쓰는 UI 용어 ${items.length}개를 ${groups.map((g) => g.title).join(", ")}으로 묶고, 용어마다 AI에게 그대로 말할 수 있는 문장을 붙였어요.`;

const img = ogImages(PATH, "UI · UX Dex 바이브 코딩 UI 용어 카드", "vibe-coding/opengraph-image.tsx");
export const metadata: Metadata = {
  title: `바이브 코딩 UI 용어 ${items.length}개: AI에게 화면을 정확히 말하는 법`,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { ...baseOpenGraph, type: "article", url: PATH, ...img },
  twitter: { card: twitterCard, ...img },
};

const textLink = "font-semibold text-accent underline-offset-4 hover:underline";

export default function VibeCodingPage() {
  const crumbs = [{ name: "바이브 코딩 UI 용어", path: PATH }];
  return (
    <main>
      <NavShell>
        <div className="mx-auto max-w-5xl pt-4">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: jsonLdString(
                collectionJsonLd({ path: PATH, name: H1, description: DESCRIPTION, crumbs, items: items.map((t) => ({ name: t.nameKo, path: termPath(t) })) }, SITE_URL),
              ),
            }}
          />
          <Crumbs items={crumbs} />
          <h1 className="mt-2 text-[30px] leading-9 font-bold tracking-tight">{H1}</h1>
          <div className="mt-3 max-w-2xl space-y-2 text-ink">
            <p>
              AI에게 화면을 만들어 달라고 할 때 “그 위에 뜨는 거”처럼 말하면, 모달을 원했는데 팝오버나 토스트가 나오기도 해요. UI마다 정해진 이름이 있고,
              그 이름으로 말해야 AI가 무엇을 만들지 헷갈리지 않아요.
            </p>
            <p>
              바이브코딩에서 자주 쓰는 UI 용어 <span className="tabular-nums">{items.length}</span>개를 상황별로 묶고, 용어마다 이 사전의 ‘AI에게 이렇게
              말하세요’ 문장을 붙였어요. 그대로 복사해 쓰거나 내 화면에 맞게 고쳐 쓰세요.
            </p>
          </div>

          {groups.map((g, gi) => (
            <section key={g.title} aria-labelledby={`vibe-${gi}`} className="mt-10">
              <h2 id={`vibe-${gi}`} className="flex items-baseline gap-2 text-lg font-bold">
                {g.title} <span className="text-sm font-medium text-ink-muted tabular-nums">{g.items.length}</span>
              </h2>
              <ul className="mt-3 grid gap-4 md:grid-cols-2">
                {g.items.map((t) => (
                  <li key={t.slug} className="flex flex-col rounded-[20px] border border-line bg-surface p-4">
                    <h3 className="text-[17px] leading-6 font-bold">{t.nameKo}</h3>
                    <p className="text-sm font-medium text-ink-muted">{t.nameEn}</p>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <span className="text-sm font-bold text-ink-muted">AI에게 이렇게 말하세요</span>
                      <CopyButton text={t.prompts.ko} label={`${t.nameKo} 한국어 문장`} />
                    </div>
                    <p className="mt-2 flex-1 text-[15px] leading-[22px]">{t.prompts.ko}</p>
                    <HoverLink href={termPath(t)} className={`mt-3 self-start text-sm ${textLink}`}>
                      {t.nameKo} 자세히 보기 →
                    </HoverLink>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section aria-labelledby="vibe-pairs" className="mt-10">
            <h2 id="vibe-pairs" className="text-lg font-bold">
              헷갈리는 짝
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {pairs.map((p) => (
                <li key={p.slug}>
                  {/* 일반 <a>(전체 이동): next/link면 상세 창 가로채기((.)[category]/[slug])가 /compare/<쌍>을 잡는다 */}
                  <a href={comparePath(p)} className="inline-flex h-9 items-center rounded-full border border-line bg-surface px-4 text-sm font-medium text-ink hover:border-ink-muted">
                    {p.a.nameKo} vs {p.b.nameKo}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="vibe-more" className="mt-10">
            <h2 id="vibe-more" className="text-lg font-bold">
              더 찾아보기
            </h2>
            <ul className="mt-3 space-y-2">
              <li>
                {/* 목록 주소는 일반 <a>: 목록 표시(data-list)는 첫 HTML에서만 정해진다(lib/browse.ts) */}
                <a href={browseHref({ c: null, s: null, q: "" })} className={textLink}>
                  전체 사전 <span className="tabular-nums">{terms.length}</span>개 보기 →
                </a>
              </li>
              <li>
                AI 도구에는 사전 전체를 담은{" "}
                <NewTabLink href="/llms.txt" className={textLink}>
                  /llms.txt
                </NewTabLink>
                를 넘겨도 돼요.
              </li>
            </ul>
          </section>
        </div>
      </NavShell>
    </main>
  );
}
