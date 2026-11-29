import type { Metadata } from "next";
import { Explorer } from "@/components/Explorer";
import { Intro } from "@/components/Intro";
import { categories, librarySearchNames } from "@/content";
import { comparePairsEn } from "@/content/compare";
import { termsEn } from "@/content/en";
import { alternatesFor, baseOpenGraphEn, homeJsonLd, jsonLdString } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

// 영어 첫 화면(/en). 한국어 첫 화면과 같은 탐색기 — 번역된 항목만 나온다(ADR 0003). 정적 생성.
export const metadata: Metadata = {
  alternates: alternatesFor("/", "en", true),
  openGraph: { ...baseOpenGraphEn, type: "website", url: "/en" },
};

export default function EnHome() {
  // 카드에 필요한 필드만 브라우저로 보낸다. 검색은 영어 이름·별칭(한국어 별칭 포함)·영어 요약에서
  const cards = termsEn.map(({ slug, category, subcategory, nameKo, nameEn, aliases, summary }) => ({
    slug, category, subcategory, nameKo, nameEn, aliases, summary, libs: librarySearchNames(slug),
  }));
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(homeJsonLd(SITE_URL, "en")) }} />
      <div className="mx-auto max-w-[1200px] px-4 pt-6 pb-2 sm:px-6 sm:pt-10">
        <h1 className="text-[30px] leading-9 font-bold tracking-tight">
          UI &amp; UX Glossary — <br className="sm:hidden" />
          try each term, then tell AI exactly what you mean
        </h1>
        <p className="mt-2 max-w-2xl text-ink-muted">Play with a working example of each term, and copy the sentence to use when you vibe code.</p>
      </div>
      <Explorer terms={cards} categories={categories} intro={<Intro locale="en" />} pairs={comparePairsEn.length} locale="en" />
    </main>
  );
}
