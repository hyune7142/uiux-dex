import type { MetadataRoute } from "next";
import { termPath, terms } from "@/content";
import { categoryPages } from "@/content/category-pages";
import { comparePairs, comparePath } from "@/content/compare";
import { enKoPaths as enKo } from "@/content/en-paths";
import { localePath } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

// 정규 주소만 넣는다: 첫 화면 + 분류 페이지 + 바이브 코딩 안내 + 항목 상세 + 나란히 비교(목록·쌍). 거르기 주소(?c=)는 첫 화면과 같은 페이지라 빼고,
// /md·/llms.txt는 같은 내용의 AI용 사본이라 뺀다.
// lastModified는 항목별 실제 수정 시각을 모르므로 넣지 않는다(Google은 정확할 때만 쓰고, 빌드 시각은 정확하지 않다).
// 영어 주소(T-20)는 번역된 페이지만 넣고, 짝이 있는 주소에는 양쪽 모두 언어 짝(ko·en·x-default)을 단다.

const entry = (ko: string, locale: "ko" | "en" = "ko"): MetadataRoute.Sitemap[number] => {
  const url = (p: string) => `${SITE_URL}${p}`;
  return {
    url: url(localePath(locale, ko)),
    ...(enKo.has(ko) && { alternates: { languages: { ko: url(ko), en: url(localePath("en", ko)), "x-default": url(ko) } } }),
  };
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry("/"),
    ...categoryPages.map((p) => entry(p.path)),
    { url: `${SITE_URL}/vibe-coding` },
    ...terms.map((t) => entry(termPath(t))),
    entry("/compare"),
    ...comparePairs.map((p) => entry(comparePath(p))),
    // 영어(번역된 것만)
    ...[...enKo].map((ko) => entry(ko, "en")),
  ];
}


const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// 메타 파일 규칙(sitemap.ts)은 응답에 max-age=0 헤더를 붙여 버셀이 오래 보관하지 못한다. 그래서 llms.txt처럼 라우트 핸들러로 직접 XML을 만든다.
export function sitemapXml(): string {
  const rows = sitemap().map((e) => {
    const alt = Object.entries(e.alternates?.languages ?? {}).map(([l, h]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${esc(String(h))}" />`);
    return ["<url>", `<loc>${esc(e.url)}</loc>`, ...alt, "</url>"].join("\n");
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${rows.join("\n")}\n</urlset>\n`;
}
