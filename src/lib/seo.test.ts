import { describe, expect, it } from "vitest";
import robots, { robotsTxt } from "@/lib/robots";
import sitemap, { sitemapXml } from "@/lib/sitemap";
import { getTerm, terms } from "@/content";
import { categoryPages } from "@/content/category-pages";
import { comparePairs, getPair } from "@/content/compare";
import { enKoPaths } from "@/content/en-paths";
import { getTermEn } from "@/content/en";
import { alternatesFor, ogImages, collectionJsonLd, compareJsonLd, homeJsonLd, jsonLdString, shortDescription, termJsonLd } from "./seo";
import { SITE_URL } from "./site";

describe("검색·AI 노출", () => {
  it("sitemap: 첫 화면 + 분류 페이지 + 바이브 코딩 안내 + 항목 전부 + 비교 목록·전체 쌍, 거르기 주소·마크다운 없음, 주소 중복 없음", () => {
    const urls = sitemap().map((e) => e.url);
    // 한국어 1400 + 영어(번역된 페이지만, T-20)
    expect(urls).toHaveLength(terms.length + 2 + comparePairs.length + categoryPages.length + 1 + enKoPaths.size);
    expect(urls).toContain(`${SITE_URL}/ux-principles`);
    expect(urls).toContain(`${SITE_URL}/ux-principles/cognitive-bias`);
    expect(urls).toContain(`${SITE_URL}/vibe-coding`);
    expect(urls[0]).toBe(`${SITE_URL}/`);
    expect(urls).toContain(`${SITE_URL}/components/toggle`);
    expect(urls).toContain(`${SITE_URL}/compare`);
    expect(urls).toContain(`${SITE_URL}/compare/toast-vs-snackbar`);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.some((u) => u.includes("?") || u.includes("/md/"))).toBe(false);
  });

  it("sitemap 영어(T-20): 번역된 페이지만, 짝이 있으면 양쪽에 ko·en·x-default", () => {
    const map = sitemap();
    const urls = map.map((e) => e.url);
    expect(urls).toContain(`${SITE_URL}/en`);
    expect(urls).toContain(`${SITE_URL}/en/components/toggle`);
    expect(urls).toContain(`${SITE_URL}/en/compare/toggle-vs-checkbox`);
    expect(urls).not.toContain(`${SITE_URL}/en/vibe-coding`);
    const langs = { ko: `${SITE_URL}/components/toggle`, en: `${SITE_URL}/en/components/toggle`, "x-default": `${SITE_URL}/components/toggle` };
    expect(map.find((e) => e.url === langs.ko)?.alternates?.languages).toEqual(langs);
    expect(map.find((e) => e.url === langs.en)?.alternates?.languages).toEqual(langs);
    // 영어 짝이 없는 페이지에는 언어 짝을 달지 않는다(항목은 이제 모두 영어판이 있어 바이브 코딩 안내로 본다)
    expect(map.find((e) => e.url === `${SITE_URL}/vibe-coding`)?.alternates).toBeUndefined();
  });

  it("언어 짝·정규 주소(T-20): 짝이 있을 때만 hreflang, 영어 정규 주소는 자기 주소", () => {
    expect(alternatesFor("/components/toggle", "ko", true)).toEqual({
      canonical: "/components/toggle",
      languages: { ko: "/components/toggle", en: "/en/components/toggle", "x-default": "/components/toggle" },
    });
    expect(alternatesFor("/components/toggle", "en", true).canonical).toBe("/en/components/toggle");
    expect(alternatesFor("/components/cascader", "ko", false)).toEqual({ canonical: "/components/cascader" });
    expect(alternatesFor("/", "en", true).canonical).toBe("/en");
  });

  it("영어 JSON-LD(T-20): inLanguage en, 영어 이름·영어 주소", () => {
    const home = homeJsonLd("https://x.com", "en")["@graph"];
    expect(home.map((g) => g.inLanguage)).toEqual(["en", "en"]);
    expect(home[0].url).toBe("https://x.com/en");
    const t = termJsonLd(getTermEn("toggle")!, "https://x.com", "en")["@graph"];
    expect(t[0]).toMatchObject({ name: getTermEn("toggle")!.nameEn, url: "https://x.com/en/components/toggle" });
    expect(t[0].alternateName).toContain("토글");
    expect(JSON.stringify(t)).toContain('"inLanguage":"en"');
    expect(homeJsonLd("https://x.com")["@graph"][0].inLanguage).toBe("ko");
  });

  it("한국어 공유 그림: 경로 그대로 + 버전 꼬리(그림 파일 내용 해시) + type·크기·대체 글", () => {
    const [img] = ogImages("/components/toggle", "카드", "[category]/[slug]/opengraph-image.tsx").images;
    expect(img).toMatchObject({ type: "image/png", width: 1200, height: 630, alt: "카드" });
    expect(img.url).toMatch(/^\/components\/toggle\/opengraph-image\?[0-9a-f]{16}$/);
    // 같은 그림 파일이면 같은 꼬리, 다른 파일이면 다른 꼬리
    expect(ogImages("/motion/fade-in", "x", "[category]/[slug]/opengraph-image.tsx").images[0].url.split("?")[1]).toBe(img.url.split("?")[1]);
    expect(ogImages("/", "x", "opengraph-image.tsx").images[0].url).toMatch(/^\/opengraph-image\?[0-9a-f]{16}$/);
    expect(ogImages("/", "x", "opengraph-image.tsx").images[0].url.split("?")[1]).not.toBe(img.url.split("?")[1]);
  });

  it("robots: 모두·AI 검색 수집기 허용, 학습용 수집기 차단, sitemap 주소 안내", () => {
    const r = robots();
    const rules = [r.rules].flat();
    const allowed = rules.filter((x) => x.allow === "/" && !x.disallow).flatMap((x) => [x.userAgent].flat());
    const blocked = rules.filter((x) => x.disallow === "/").flatMap((x) => [x.userAgent].flat());
    for (const bot of ["*", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Claude-SearchBot", "Claude-User"]) {
      expect(allowed).toContain(bot);
    }
    for (const bot of ["GPTBot", "ClaudeBot", "Google-Extended", "CCBot"]) {
      expect(blocked).toContain(bot);
      expect(allowed).not.toContain(bot);
    }
    expect(r.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
  });

  it("sitemap.xml·robots.txt 글: 주소 수와 언어 짝, 특수문자 이스케이프, Sitemap 줄", () => {
    const xml = sitemapXml();
    expect(xml.match(/<loc>/g)).toHaveLength(sitemap().length);
    expect(xml).toContain('<xhtml:link rel="alternate" hreflang="en" href="' + SITE_URL + '/en/components/toggle" />');
    expect(xml).not.toMatch(/&(?!amp;|lt;|gt;)/);
    const txt = robotsTxt();
    expect(txt).toMatch(/^User-Agent: \*\nAllow: \/\n\nUser-Agent: OAI-SearchBot\n/);
    expect(txt).toContain("User-Agent: GPTBot\nUser-Agent: ClaudeBot\n");
    expect(txt).toMatch(/User-Agent: meta-externalagent\nDisallow: \/\n/);
    expect(txt).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
  });

  it("JSON-LD 문자열은 </script>로 끝나지 않고 그대로 되읽힌다", () => {
    const data = { name: "</script><script>alert(1)</script>" };
    const s = jsonLdString(data);
    expect(s).not.toContain("<");
    expect(JSON.parse(s)).toEqual(data);
  });

  it("첫 화면: WebSite(검색 주소)와 DefinedTermSet", () => {
    const [site, set] = homeJsonLd("https://example.com")["@graph"];
    expect(site).toMatchObject({ "@type": "WebSite", name: "UI · UX Dex", url: "https://example.com/" });
    expect(site.potentialAction?.target.urlTemplate).toBe("https://example.com/?q={search_term_string}");
    expect(site.potentialAction?.["query-input"]).toBe("required name=search_term_string");
    expect(set).toMatchObject({ "@type": "DefinedTermSet", "@id": "https://example.com/#terms" });
  });

  it("상세: DefinedTerm과 홈 › 큰 분류 › 작은 분류 › 항목 이동 경로(분류 페이지 주소)", () => {
    const t = getTerm("toggle")!;
    const [term, crumbs] = termJsonLd(t, "https://example.com")["@graph"];
    expect(term).toMatchObject({
      "@type": "DefinedTerm",
      name: t.nameKo,
      description: t.summary,
      url: "https://example.com/components/toggle",
      inDefinedTermSet: { "@id": "https://example.com/#terms" },
    });
    expect(term.alternateName?.[0]).toBe(t.nameEn);
    expect(term.alternateName).not.toContain(t.nameKo);
    expect(term.alternateName!.length).toBeLessThanOrEqual(5);
    expect(crumbs.itemListElement?.map((i) => i.position)).toEqual([1, 2, 3, 4]);
    expect(crumbs.itemListElement?.[1]).toMatchObject({ name: "컴포넌트", item: "https://example.com/components" });
    expect(crumbs.itemListElement?.[2]).toMatchObject({ name: "입력", item: "https://example.com/components/input" });
    expect(crumbs.itemListElement?.[3]).toEqual({ "@type": "ListItem", position: 4, name: t.nameKo });
  });

  it("상세 설명: 모든 항목이 160자 이하, 비어 있지 않고, 문장 중간에서 끊지 않으면 summary의 앞부분 그대로", () => {
    for (const t of terms) {
      const d = shortDescription(t.summary);
      expect(d.length, t.slug).toBeGreaterThan(0);
      expect(d.length, t.slug).toBeLessThanOrEqual(160);
      if (!d.endsWith("…")) expect(t.summary.startsWith(d), t.slug).toBe(true);
    }
  });

  it("별칭: 대소문자만 다른 중복은 하나로", () => {
    for (const t of terms) {
      const names = (termJsonLd(t, "https://example.com")["@graph"][0] as { alternateName: string[] }).alternateName;
      expect(new Set(names.map((n) => n.toLowerCase())).size, t.slug).toBe(names.length);
    }
  });

  it("모음 페이지: CollectionPage(항목 목록)와 이동 경로, 마지막 칸은 item 없음", () => {
    const [page, crumbs] = collectionJsonLd(
      {
        path: "/ux-principles/cognitive-bias",
        name: "인지 편향 종류",
        description: "설명",
        crumbs: [{ name: "UX 원리", path: "/ux-principles" }, { name: "인지 편향", path: "/ux-principles/cognitive-bias" }],
        items: [{ name: "앵커링", path: "/ux-principles/anchoring" }],
      },
      "https://example.com",
    )["@graph"];
    expect(page).toMatchObject({ "@type": "CollectionPage", url: "https://example.com/ux-principles/cognitive-bias", isPartOf: { "@id": "https://example.com/#terms" } });
    expect(page.mainEntity).toMatchObject({ numberOfItems: 1, itemListElement: [{ position: 1, name: "앵커링", url: "https://example.com/ux-principles/anchoring" }] });
    expect(crumbs.itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "UI · UX Dex", item: "https://example.com/" },
      { "@type": "ListItem", position: 2, name: "UX 원리", item: "https://example.com/ux-principles" },
      { "@type": "ListItem", position: 3, name: "인지 편향" },
    ]);
  });

  it("나란히 비교 쌍: WebPage(두 항목 about = 상세의 DefinedTerm @id)와 홈 › 나란히 비교 › 쌍", () => {
    const p = getPair("toast-vs-snackbar")!;
    const [page, crumbs] = compareJsonLd(p, "설명", "https://example.com")["@graph"];
    expect(page).toMatchObject({
      "@type": "WebPage",
      "@id": "https://example.com/compare/toast-vs-snackbar",
      name: "토스트 vs 스낵바 차이",
      description: "설명",
      url: "https://example.com/compare/toast-vs-snackbar",
      isPartOf: { "@type": "DefinedTermSet", "@id": "https://example.com/#terms" },
    });
    expect(page.about).toEqual([
      { "@type": "DefinedTerm", "@id": "https://example.com/components/toast", name: "토스트" },
      { "@type": "DefinedTerm", "@id": "https://example.com/components/snackbar", name: "스낵바" },
    ]);
    // 상세 페이지의 DefinedTerm과 같은 @id
    expect(page.about?.[0]["@id"]).toBe(termJsonLd(getTerm("toast")!, "https://example.com")["@graph"][0]["@id"]);
    expect(crumbs.itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "UI · UX Dex", item: "https://example.com/" },
      { "@type": "ListItem", position: 2, name: "나란히 비교", item: "https://example.com/compare" },
      { "@type": "ListItem", position: 3, name: "토스트 vs 스낵바" },
    ]);
  });
});
