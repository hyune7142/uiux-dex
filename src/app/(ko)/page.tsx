import type { Metadata } from "next";
import { Explorer } from "@/components/Explorer";
import { Intro } from "@/components/Intro";
import { categories, librarySearchNames, terms } from "@/content";
import { comparePairs } from "@/content/compare";
import { alternatesFor, baseOpenGraph, homeJsonLd, jsonLdString, ogImages, twitterCard } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

// 첫 화면(/)은 소개, 거르기·검색 주소(/?c=&s=&q=, 전체는 /?c=all)는 목록. 같은 페이지라 정규 주소는 모두 /
const img = ogImages("/", "UI · UX 용어 사전 — 만져 보고 AI에게 정확히 말하기 | UI · UX Dex", "opengraph-image.tsx");
export const metadata: Metadata = {
  alternates: alternatesFor("/", "ko", true),
  openGraph: { ...baseOpenGraph, type: "website", url: "/", ...img },
  twitter: { card: twitterCard, ...img },
};

export default function Home() {
  // 카드에 필요한 필드만 브라우저로 보낸다
  const cards = terms.map(({ slug, category, subcategory, nameKo, nameEn, aliases, summary }) => ({
    slug, category, subcategory, nameKo, nameEn, aliases, summary, libs: librarySearchNames(slug),
  }));
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(homeJsonLd(SITE_URL)) }} />
      <div className="mx-auto max-w-[1200px] px-4 pt-6 pb-2 sm:px-6 sm:pt-10">
        {/* 사이트 이름은 머리줄이 맡고, 첫 화면 제목은 무엇인지(검색어 'UI · UX 용어 사전')와 하는 일을 말한다 */}
        <h1 className="text-[30px] leading-9 font-bold tracking-tight">
          UI · UX 용어 사전 — <br className="sm:hidden" />
          헷갈리는 이름, 만져 보고 정확하게
        </h1>
        <p className="mt-2 max-w-2xl text-ink-muted">
          직접 만져 보고, 바이브 코딩 때 AI에게 말할 정확한 문장까지 가져가세요.
        </p>
      </div>
      <Explorer terms={cards} categories={categories} intro={<Intro />} pairs={comparePairs.length} />
    </main>
  );
}
