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
