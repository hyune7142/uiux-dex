import { expect, test, type Page } from "@playwright/test";

/** head의 검색·공유 태그와 JSON-LD(파싱 가능)를 확인하고 JSON-LD @graph를 돌려준다 */
async function expectSeoHead(page: Page, canonicalPath: string) {
  const head = page.locator("head");
  await expect(head.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`^https?://[^/]+${canonicalPath}$`));
  await expect(head.locator('link[rel="describedby"]')).toHaveAttribute("href", "/llms.txt");
  for (const p of ["og:title", "og:description", "og:url", "og:image", "og:site_name", "og:locale", "og:type"]) {
    await expect(head.locator(`meta[property="${p}"]`)).toHaveCount(1);
  }
  await expect(head.locator('meta[property="og:locale"]')).toHaveAttribute("content", "ko_KR");
  await expect(head.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
  await expect(head.locator('meta[name="twitter:image"]')).toHaveCount(1);
  // 파일 기반 그림과 같은 모양: 버전 꼬리(?내용 해시)·type·크기, X 카드도 같은 그림(T-20 이후 한국어 그림은 페이지가 직접 잇는다)
  const og = await head.locator('meta[property="og:image"]').getAttribute("content");
  expect(og).toMatch(/\/opengraph-image\?[0-9a-f]{16}$/);
  await expect(head.locator('meta[name="twitter:image"]')).toHaveAttribute("content", og!);
  for (const [k, v] of [["og:image:type", "image/png"], ["og:image:width", "1200"], ["og:image:height", "630"]]) {
    await expect(head.locator(`meta[property="${k}"]`)).toHaveAttribute("content", v);
  }
  for (const [k, v] of [["twitter:image:type", "image/png"], ["twitter:image:width", "1200"], ["twitter:image:height", "630"]]) {
    await expect(head.locator(`meta[name="${k}"]`)).toHaveAttribute("content", v);
  }
  await expect(head.locator('meta[name="twitter:image:alt"]')).toHaveAttribute("content", (await head.locator('meta[property="og:image:alt"]').getAttribute("content"))!);
  const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(ld).toHaveLength(1);
  return JSON.parse(ld[0])["@graph"] as { "@type": string }[];
}

test("첫 화면 head: 거르기 주소여도 정규 주소는 /, WebSite·DefinedTermSet", async ({ page }) => {
  await page.goto("/?c=components&q=%ED%86%A0");
  const graph = await expectSeoHead(page, "/?");
  expect(graph.map((g) => g["@type"])).toEqual(["WebSite", "DefinedTermSet"]);
});

test("상세 head: 자기 주소가 정규, 마크다운 사본, DefinedTerm·BreadcrumbList", async ({ page }) => {
  await page.goto("/components/toggle");
  const graph = await expectSeoHead(page, "/components/toggle");
  expect(graph.map((g) => g["@type"])).toEqual(["DefinedTerm", "BreadcrumbList"]);
  await expect(page.locator('head link[rel="alternate"][type="text/markdown"]')).toHaveAttribute("href", /\/md\/toggle\.md$/);
  await expect(page.locator('head meta[property="og:image"]')).toHaveAttribute("content", /\/components\/toggle\/opengraph-image/);
  // 본문 첫 문단은 정의 문장, 마크다운 원문 링크가 있다
  await expect(page.locator("article > p").nth(2)).toHaveText(/^한 가지 기능을 켜고 끄는 스위치/);
  await expect(page.getByRole("link", { name: "마크다운으로 보기" })).toHaveAttribute("href", "/md/toggle.md");
});

test("robots.txt·sitemap.xml·공유 이미지(1200×630)", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toMatch(/Sitemap: .+\/sitemap\.xml/);

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect((await sitemap.text()).match(/<loc>/g)?.length).toBeGreaterThanOrEqual(301);

  for (const path of ["/opengraph-image", "/components/toggle/opengraph-image"]) {
    const res = await request.get(path);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toBe("image/png");
    const png = await res.body();
    // PNG IHDR: 16바이트부터 너비, 20바이트부터 높이
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
  }
});

test("나란히 비교 JSON-LD: 목록은 CollectionPage(대표 쌍)·이동 경로, 쌍은 WebPage(두 항목 about)·이동 경로", async ({ page }) => {
  await page.goto("/compare");
  const list = await expectSeoHead(page, "/compare");
  expect(list.map((g) => g["@type"])).toEqual(["CollectionPage", "BreadcrumbList"]);
  const items = (list[0] as unknown as { mainEntity: { itemListElement: { url: string }[] } }).mainEntity.itemListElement;
  expect(items.length).toBe(30);
  expect(new URL(items[0].url).pathname).toBe("/compare/toggle-vs-checkbox");

  for (const [slug, a, b] of [["toast-vs-snackbar", "/components/toast", "/components/snackbar"], ["anchoring-vs-framing-effect", "/ux-principles/anchoring", "/ux-principles/framing-effect"]]) {
    await page.goto(`/compare/${slug}`);
    const graph = await expectSeoHead(page, `/compare/${slug}`);
    expect(graph.map((g) => g["@type"])).toEqual(["WebPage", "BreadcrumbList"]);
    const about = (graph[0] as unknown as { about: { "@id": string }[] }).about.map((x) => new URL(x["@id"]).pathname);
    expect(about).toEqual([a, b]);
    expect((graph[1] as unknown as { itemListElement: unknown[] }).itemListElement).toHaveLength(3);
  }
});

test("robots 메타: 대표 페이지는 색인·인용 길이·큰 그림 제한 없음, 없는 페이지는 noindex", async ({ page }) => {
  for (const path of ["/", "/components/toggle", "/ux-principles", "/ux-principles/cognitive-bias", "/compare", "/compare/toast-vs-snackbar", "/vibe-coding"]) {
    await page.goto(path);
    await expect(page.locator('head meta[name="robots"]'), path).toHaveAttribute("content", "index, follow");
    await expect(page.locator('head meta[name="googlebot"]'), path).toHaveAttribute(
      "content",
      "index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1",
    );
  }
  (page as Page & { errors?: string[] }).errors = []; // 404 응답의 콘솔 오류는 따지지 않는다
  page.removeAllListeners("console");
  const res = await page.goto("/components/nope");
  expect(res?.status()).toBe(404);
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(1);
});
