import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { categoryOf, categoryPath, subcategoryOf, termPath } from "@/content";
import type { ComparePair } from "@/content/compare";
import type { Term } from "@/content/schema";
import { localePath, type Locale } from "./i18n";

export const SITE_NAME = "UI · UX Dex";
export const SITE_DESCRIPTION =
  "버튼·모달 같은 UI 컴포넌트, 레이아웃·모션·UX 법칙, 글래스모피즘·색·타이포그래피·간격·디자인 토큰 같은 스타일까지. 디자이너, 프론트엔드 개발자, 바이브코딩으로 AI에게 화면을 시키는 사람이 정확한 이름으로 말하도록 직접 만져 보며 익히는 UI · UX 용어 사전.";

export const SITE_DESCRIPTION_EN =
  "A UI/UX glossary you can touch: UI components such as buttons and modals, layout, motion and UX laws, and style such as glassmorphism, color, typography, spacing and design tokens. For designers, front-end developers and people who build screens with AI by vibe coding, so they can name things precisely.";

// 사이트 공통 Open Graph 값. 하위 페이지가 openGraph를 정하면 통째로 덮이므로(얕은 병합) 펼쳐 쓴다.
export const baseOpenGraph = { siteName: SITE_NAME, locale: "ko_KR" } as const;
export const baseOpenGraphEn = { siteName: SITE_NAME, locale: "en_US", alternateLocale: "ko_KR" } as const;
export const openGraphFor = (locale: Locale) => (locale === "en" ? baseOpenGraphEn : baseOpenGraph);

/**
 * 정규 주소 + 언어 짝(hreflang). ko: 한국어 주소(지금 주소). 영어판이 있을 때만 ko·en·x-default(=한국어)를 단다(T-20).
 * 영어 페이지의 정규 주소는 자기 영어 주소.
 */
export function alternatesFor(ko: string, locale: Locale, hasEn: boolean) {
  const en = localePath("en", ko);
  return {
    canonical: locale === "en" ? en : ko,
    ...(hasEn && { languages: { ko, en, "x-default": ko } }),
  };
}

/** 한국어 공유 그림 파일(src/app 기준). 주소 모양마다 하나 */
export type OgRoute =
  | "opengraph-image.tsx"
  | "[category]/opengraph-image.tsx"
  | "[category]/[slug]/opengraph-image.tsx"
  | "compare/opengraph-image.tsx"
  | "compare/[pair]/opengraph-image.tsx"
  | "vibe-coding/opengraph-image.tsx";

// 버전 꼬리(?해시): Next.js가 파일 기반 그림에 붙이는 것처럼 그림 내용이 바뀌면 바뀐다 — 그림 파일 + 공용 카드 틀(lib/og.tsx)의 내용 해시.
// 빌드 때 모듈을 읽으며 한 번씩만 계산한다. 값은 Next.js(터보팩) 해시와 같지 않다(같은 원리일 뿐).
const versions = new Map<OgRoute, string>();
const version = (route: OgRoute) => {
  if (!versions.has(route)) {
    const read = (f: string) => readFileSync(join(process.cwd(), "src", f));
    versions.set(route, createHash("sha256").update(read(`app/${route}`)).update(read("lib/og.tsx")).digest("hex").slice(0, 16));
  }
  return versions.get(route)!;
};

/**
 * 한국어 페이지의 공유 그림. 그림 파일(opengraph-image.tsx)은 주소를 그대로 지키려고 (ko) 그룹 밖 같은 경로에 둔다 —
 * 그룹 안에 두면 Next.js가 주소에 해시를 붙인다(opengraph-image-xxxxxx). 그래서 페이지가 직접 잇는다(ADR 0003).
 * openGraph와 twitter 양쪽에 펼쳐 쓴다(파일 기반일 때 Next.js가 넣던 type·크기·대체 글·버전 꼬리를 그대로).
 */
export const ogImages = (path: string, alt: string, route: OgRoute) => ({
  images: [{ url: `${path === "/" ? "" : path}/opengraph-image?${version(route)}`, type: "image/png", width: 1200, height: 630, alt }],
});
export const twitterCard = "summary_large_image" as const;

const SET_NAME = { ko: "UI · UX 용어 사전", en: "UI & UX Glossary" } as const;

/** JSON-LD를 <script> 안에 넣을 문자열로. `<`를 바꿔 </script>로 태그가 끝나지 않게 한다(Next.js JSON-LD 안내). */
export const jsonLdString = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");

const termSetId = (origin: string, locale: Locale = "ko") => `${origin}${localePath(locale, "/")}${locale === "en" ? "/" : ""}#terms`;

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

// 이름이 글에 나오는지: 괄호 부분을 빼고 대소문자·띄어쓰기 무시, 이름 전체나 이름의 낱말 하나(3자 이상, 한글 2자 이상)
const mentions = (text: string, name: string) => {
  const t = text.toLowerCase().replace(/\s+/g, "");
  const n = name.replace(/\s*\([^)]*\)/g, "").toLowerCase();
  return t.includes(n.replace(/\s+/g, "")) || n.split(/[\s/]+/).some((w) => w.length >= (/[가-힣]/.test(w) ? 2 : 3) && t.includes(w));
};

/**
 * 비교 쌍 검색 설명: a 항목의 차이 문장(b 쪽까지 이으면 같은 뜻을 두 번 말해 쓰지 않는다).
 * 잘린 설명에 두 이름(h1과 같은 이름)이 다 없으면 앞에 "A vs B: "를 붙인다.
 */
export function pairDescription(p: ComparePair, locale: Locale = "ko") {
  const [a, b] = locale === "en" ? [p.a.nameEn, p.b.nameEn] : [p.a.nameKo, p.b.nameKo];
  const d = shortDescription(p.aDiff);
  return mentions(d, a) && mentions(d, b) ? d : shortDescription(`${a} vs ${b}: ${p.aDiff.trim()}`);
}

/** 첫 화면: 사이트(검색 주소 포함)와 이 사전 전체(용어 모음). */
export function homeJsonLd(origin: string, locale: Locale = "ko") {
  const home = locale === "en" ? `${origin}/en` : `${origin}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: SITE_NAME,
        alternateName: SET_NAME[locale],
        url: home,
        inLanguage: locale,
        // 첫 화면은 /?q=검색어(영어 /en?q=) 로 들어오면 바로 걸러 보여 준다
        potentialAction: {
          "@type": "SearchAction",
          target: { "@type": "EntryPoint", urlTemplate: `${home}?q={search_term_string}` },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "DefinedTermSet",
        "@id": termSetId(origin, locale),
        name: SET_NAME[locale],
        description: locale === "en" ? SITE_DESCRIPTION_EN : SITE_DESCRIPTION,
        url: home,
        inLanguage: locale,
      },
    ],
  };
}

const setRef = (origin: string, locale: Locale) => ({
  "@type": "DefinedTermSet",
  "@id": termSetId(origin, locale),
  name: SET_NAME[locale],
  url: locale === "en" ? `${origin}/en` : `${origin}/`,
  inLanguage: locale,
});
const homeCrumb = (origin: string, locale: Locale) => ({
  "@type": "ListItem",
  position: 1,
  name: SITE_NAME,
  item: locale === "en" ? `${origin}/en` : `${origin}/`,
});

/** 항목 상세: 용어 하나와 홈 › 큰 분류 › 작은 분류 › 항목 경로. */
export function termJsonLd(t: Term, origin: string, locale: Locale = "ko") {
  const en = locale === "en";
  const url = `${origin}${localePath(locale, termPath(t))}`;
  const cat = categoryOf(t);
  const name = en ? t.nameEn : t.nameKo;
  // 다른 언어 이름 + 별칭 앞쪽 몇 개(이름과 같은 것은 뺀다)
  // 대소문자만 다른 별칭은 하나로(첫 표기 유지)
  const seen = new Set<string>([name.toLowerCase()]);
  const alternateName = [en ? t.nameKo : t.nameEn, ...t.aliases]
    .filter((n) => !seen.has(n.toLowerCase()) && (seen.add(n.toLowerCase()), true))
    .slice(0, 5);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DefinedTerm",
        "@id": url,
        name,
        alternateName,
        description: shortDescription(t.summary),
        url,
        inDefinedTermSet: en ? setRef(origin, locale) : { "@type": "DefinedTermSet", "@id": termSetId(origin), name: "UI · UX 용어 사전", url: `${origin}/` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          homeCrumb(origin, locale),
          { "@type": "ListItem", position: 2, name: en ? cat.nameEn : cat.nameKo, item: `${origin}${localePath(locale, categoryPath(cat.slug))}` },
          { "@type": "ListItem", position: 3, name: en ? subcategoryOf(t).nameEn : subcategoryOf(t).nameKo, item: `${origin}${localePath(locale, categoryPath(cat.slug, t.subcategory))}` },
          // 마지막 칸은 item을 생략하면 이 페이지 주소로 본다(Google 이동 경로 문서)
          { "@type": "ListItem", position: 4, name },
        ],
      },
    ],
  };
}

/** 모음 페이지(분류 페이지·바이브 코딩 안내): CollectionPage(항목 목록)와 홈 › … › 이 페이지 경로. crumbs의 마지막이 이 페이지. */
export function collectionJsonLd(
  p: { path: string; name: string; description: string; crumbs: { name: string; path: string }[]; items: { name: string; path: string }[] },
  origin: string,
  locale: Locale = "ko",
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
        inLanguage: locale,
        isPartOf: locale === "en" ? setRef(origin, locale) : { "@type": "DefinedTermSet", "@id": termSetId(origin), name: "UI · UX 용어 사전", url: `${origin}/` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: p.items.length,
          itemListElement: p.items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, url: `${origin}${x.path}` })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          homeCrumb(origin, locale),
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
export function compareJsonLd(p: ComparePair, description: string, origin: string, locale: Locale = "ko") {
  const en = locale === "en";
  const url = `${origin}${localePath(locale, `/compare/${p.slug}`)}`;
  const nm = (t: Term) => (en ? t.nameEn : t.nameKo);
  const name = `${nm(p.a)} vs ${nm(p.b)}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        name: en ? `${name}: The Difference` : `${name} 차이`,
        description,
        url,
        inLanguage: locale,
        about: [p.a, p.b].map((t) => ({ "@type": "DefinedTerm", "@id": `${origin}${localePath(locale, termPath(t))}`, name: nm(t) })),
        isPartOf: en ? setRef(origin, locale) : { "@type": "DefinedTermSet", "@id": termSetId(origin), name: "UI · UX 용어 사전", url: `${origin}/` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          homeCrumb(origin, locale),
          { "@type": "ListItem", position: 2, name: en ? "Side by side" : "나란히 비교", item: `${origin}${localePath(locale, "/compare")}` },
          { "@type": "ListItem", position: 3, name },
        ],
      },
    ],
  };
}
