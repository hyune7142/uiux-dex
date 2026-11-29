import { categoryOf, categoryPath, subcategoryOf, termPath } from "@/content";
import type { ComparePair } from "@/content/compare";
import type { Term } from "@/content/schema";

export const SITE_NAME = "UI · UX Dex";
export const SITE_DESCRIPTION =
  "버튼·모달 같은 UI 컴포넌트, 레이아웃·모션·UX 법칙, 글래스모피즘·색·타이포그래피·간격·디자인 토큰 같은 스타일까지. 디자이너, 프론트엔드 개발자, 바이브코딩으로 AI에게 화면을 시키는 사람이 정확한 이름으로 말하도록 직접 만져 보며 익히는 UI · UX 용어 사전.";

// 사이트 공통 Open Graph 값. 하위 페이지가 openGraph를 정하면 통째로 덮이므로(얕은 병합) 펼쳐 쓴다.
export const baseOpenGraph = { siteName: SITE_NAME, locale: "ko_KR" } as const;

/** JSON-LD를 <script> 안에 넣을 문자열로. `<`를 바꿔 </script>로 태그가 끝나지 않게 한다(Next.js JSON-LD 안내). */
export const jsonLdString = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");

const termSetId = (origin: string) => `${origin}/#terms`;

/** 검색 결과·공유 카드용 짧은 설명: summary를 문장 단위로 160자 안에서 채운다(첫 문장이 160자를 넘으면 자르고 말줄임).
 *  대장님: 설명은 짧고 간결하게. 검증: 상세 설명 235/300개가 160자를 넘었다(T-11 검증). */
export function shortDescription(summary: string, max = 160) {
  // 문장 끝(. ! ?) 뒤 공백에서만 나눈다 — "GOV.UK"처럼 공백 없는 점은 문장 끝이 아니다
  const sentences = summary.trim().split(/(?<=[.!?])\s+/);
  let out = "";
  for (const x of sentences) {
    const next = out ? `${out} ${x}` : x;
    if (next.length > max) break;
    out = next;
  }
  if (out) return out;
  return `${sentences[0].slice(0, max - 1).trimEnd()}…`;
}

/** 첫 화면: 사이트(검색 주소 포함)와 이 사전 전체(용어 모음). */
export function homeJsonLd(origin: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: SITE_NAME,
        alternateName: "UI · UX 용어 사전",
        url: `${origin}/`,
        inLanguage: "ko",
        // 첫 화면은 /?q=검색어 로 들어오면 바로 걸러 보여 준다
        potentialAction: {
          "@type": "SearchAction",
          target: { "@type": "EntryPoint", urlTemplate: `${origin}/?q={search_term_string}` },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "DefinedTermSet",
        "@id": termSetId(origin),
        name: "UI · UX 용어 사전",
        description: SITE_DESCRIPTION,
        url: `${origin}/`,
        inLanguage: "ko",
      },
    ],
  };
}

/** 항목 상세: 용어 하나와 홈 › 큰 분류 › 작은 분류 › 항목 경로. */
export function termJsonLd(t: Term, origin: string) {
  const url = `${origin}${termPath(t)}`;
  const cat = categoryOf(t);
  // 영문 이름 + 별칭 앞쪽 몇 개(이름과 같은 것은 뺀다)
  // 대소문자만 다른 별칭은 하나로(첫 표기 유지)
  const seen = new Set<string>([t.nameKo.toLowerCase()]);
  const alternateName = [t.nameEn, ...t.aliases]
    .filter((n) => !seen.has(n.toLowerCase()) && (seen.add(n.toLowerCase()), true))
    .slice(0, 5);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DefinedTerm",
        "@id": url,
        name: t.nameKo,
        alternateName,
        description: shortDescription(t.summary),
        url,
        inDefinedTermSet: { "@type": "DefinedTermSet", "@id": termSetId(origin), name: "UI · UX 용어 사전", url: `${origin}/` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${origin}/` },
          { "@type": "ListItem", position: 2, name: cat.nameKo, item: `${origin}${categoryPath(cat.slug)}` },
          { "@type": "ListItem", position: 3, name: subcategoryOf(t).nameKo, item: `${origin}${categoryPath(cat.slug, t.subcategory)}` },
          // 마지막 칸은 item을 생략하면 이 페이지 주소로 본다(Google 이동 경로 문서)
          { "@type": "ListItem", position: 4, name: t.nameKo },
        ],
      },
    ],
  };
}

/** 모음 페이지(분류 페이지·바이브 코딩 안내): CollectionPage(항목 목록)와 홈 › … › 이 페이지 경로. crumbs의 마지막이 이 페이지. */
export function collectionJsonLd(
  p: { path: string; name: string; description: string; crumbs: { name: string; path: string }[]; items: { name: string; path: string }[] },
  origin: string,
) {
  const url = `${origin}${p.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url,
        name: p.name,
        description: p.description,
        url,
        inLanguage: "ko",
        isPartOf: { "@type": "DefinedTermSet", "@id": termSetId(origin), name: "UI · UX 용어 사전", url: `${origin}/` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: p.items.length,
          itemListElement: p.items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, url: `${origin}${x.path}` })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${origin}/` },
          ...p.crumbs.map((c, i) =>
            i === p.crumbs.length - 1
              ? { "@type": "ListItem", position: i + 2, name: c.name }
              : { "@type": "ListItem", position: i + 2, name: c.name, item: `${origin}${c.path}` },
          ),
        ],
      },
    ],
  };
}

/** 나란히 비교 한 쌍: WebPage(두 항목을 about으로, 항목 상세의 DefinedTerm @id와 같은 주소)와 홈 › 나란히 비교 › 쌍 경로. */
export function compareJsonLd(p: ComparePair, description: string, origin: string) {
  const url = `${origin}/compare/${p.slug}`;
  const name = `${p.a.nameKo} vs ${p.b.nameKo}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        name: `${name} 차이`,
        description,
        url,
        inLanguage: "ko",
        about: [p.a, p.b].map((t) => ({ "@type": "DefinedTerm", "@id": `${origin}${termPath(t)}`, name: t.nameKo })),
        isPartOf: { "@type": "DefinedTermSet", "@id": termSetId(origin), name: "UI · UX 용어 사전", url: `${origin}/` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${origin}/` },
          { "@type": "ListItem", position: 2, name: "나란히 비교", item: `${origin}/compare` },
          { "@type": "ListItem", position: 3, name },
        ],
      },
    ],
  };
}
