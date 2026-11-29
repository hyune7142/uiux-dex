import { expect, test, type Page } from "@playwright/test";

// 분류 페이지(/<큰 분류>, /<큰 분류>/<작은 분류>)와 바이브 코딩 안내(/vibe-coding)

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  (page as Page & { errors?: string[] }).errors = errors;
});
test.afterEach(async ({ page }) => {
  expect((page as Page & { errors?: string[] }).errors).toEqual([]);
});

const dialog = (page: Page) => page.getByRole("dialog");
const items = (page: Page) => page.locator('section[aria-labelledby^="sub-"] li > a');
const h1 = (page: Page) => page.getByRole("heading", { level: 1 });
const ld = async (page: Page) =>
  JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!)["@graph"] as Record<string, unknown>[];

/** og:image·twitter:image가 있고 그 그림이 200·PNG 1200×630, 대체 글이 맞다 */
async function expectOgImage(page: Page, imagePath: string, alt: RegExp) {
  const head = page.locator("head");
  const og = (await head.locator('meta[property="og:image"]').getAttribute("content"))!;
  expect(new URL(og).pathname).toBe(imagePath);
  await expect(head.locator('meta[name="twitter:image"]')).toHaveCount(1);
  await expect(head.locator('meta[property="og:image:alt"]')).toHaveAttribute("content", alt);
  const res = await page.request.get(new URL(og).pathname);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toBe("image/png");
  const png = await res.body();
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
}

const pages: [path: string, navName: RegExp | null, h1: RegExp][] = [
  ["/components", /^컴포넌트/, /^UI 컴포넌트 용어 (\d+)개 — 버튼·입력·겹침 창·차트$/],
  ["/layout-patterns", /^레이아웃·패턴/, /^레이아웃·패턴 용어 (\d+)개 — .+$/],
  ["/motion", /^모션/, /^모션 용어 (\d+)개 — .+$/],
  ["/ux-principles", /^UX 원리/, /^UX 원리 용어 (\d+)개 — 인지 편향·UX 법칙·게슈탈트 원리$/],
  ["/style", /^스타일·비주얼/, /^UI 스타일 용어 (\d+)개 — .+$/],
  ["/ux-principles/cognitive-bias", null, /^인지 편향 종류 (\d+)가지$/],
  ["/ux-principles/gestalt", null, /^게슈탈트 원리 (\d+)가지$/],
  ["/components/overlay", null, /^겹침 창 종류 \(모달·팝업·툴팁\) (\d+)가지$/],
  ["/motion/easing", null, /^이징 종류 (\d+)가지$/],
  ["/style/typography", null, /^타이포그래피 용어 (\d+)가지$/],
];

for (const [path, navName, heading] of pages) {
  test(`분류 페이지 ${path}: 200, h1 개수 = 항목 수, 자기 주소 canonical, CollectionPage·BreadcrumbList`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(h1(page)).toHaveText(heading);
    const n = Number((await h1(page).textContent())!.match(heading)![1]);
    await expect(items(page)).toHaveCount(n);
    if (navName) {
      // 왼쪽 메뉴(데이터에서 센 수)와 같다
      const navCount = await page.getByRole("navigation", { name: "분류" }).getByRole("button", { name: navName }).textContent();
      expect(Number(navCount!.match(/\d+/)![0])).toBe(n);
    }
    await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`^https?://[^/]+${path}$`));
    await expect(page).toHaveTitle(/ — UI · UX Dex$/);
    await expect(page.locator('head meta[name="description"]')).toHaveAttribute("content", /.{20,}/);
    await expect(page.locator('head meta[property="og:url"]')).toHaveAttribute("content", new RegExp(`${path}$`));
    await expectOgImage(page, `${path}/opengraph-image`, path.split("/").length === 3 ? /분류 카드$/ : /^UI · UX Dex 분류 카드$/);
    const graph = await ld(page);
    expect(graph.map((g) => g["@type"])).toEqual(["CollectionPage", "BreadcrumbList"]);
    expect((graph[0].mainEntity as { numberOfItems: number }).numberOfItems).toBe(n);
    const crumbs = (graph[1].itemListElement as { item?: string }[]);
    expect(crumbs).toHaveLength(path.split("/").length);
    expect(crumbs.at(-1)!.item).toBeUndefined();
    // 화면 경로 글자: 홈 › … › 현재(링크 아님)
    await expect(page.getByRole("navigation", { name: "경로" }).getByRole("link").first()).toHaveText("홈");
  });
}

test("작은 분류 페이지 title은 '… N가지 뜻과 예시', 큰 분류 페이지에는 작은 분류 링크", async ({ page }) => {
  await page.goto("/ux-principles/cognitive-bias");
  await expect(page).toHaveTitle(/^인지 편향 종류 \d+가지 뜻과 예시 — UI · UX Dex$/);
  await page.goto("/ux-principles");
  const subs = page.getByRole("navigation", { name: "UX 원리 작은 분류" }).getByRole("link");
  await expect(subs).toHaveCount(8);
  await expect(subs.filter({ hasText: "게슈탈트 원리" })).toHaveAttribute("href", "/ux-principles/gestalt");
});

test("첫 화면 분류 카드의 링크 → 분류 페이지 전체 이동(창 아님), 카드 위쪽은 기존대로 목록 거르기", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  await page.getByRole("link", { name: "UX 원리 용어 모아 보기 →" }).click();
  await expect(page).toHaveURL("/ux-principles");
  await expect(h1(page)).toHaveText(/^UX 원리 용어/);
  await expect(dialog(page)).toHaveCount(0);

  await page.goto("/");
  await page.getByRole("region", { name: /^분류/ }).getByRole("link", { name: "인지 편향", exact: true }).click();
  await expect(page).toHaveURL("/ux-principles/cognitive-bias");
  await expect(h1(page)).toHaveText(/^인지 편향 종류/);
  await expect(dialog(page)).toHaveCount(0);

  // 분류 페이지 안에서 다른 작은 분류로 가도 전체 페이지
  await page.getByRole("navigation", { name: "UX 원리 작은 분류" }).getByRole("link", { name: /^UX 법칙/ }).click();
  await expect(page).toHaveURL("/ux-principles/ux-law");
  await expect(h1(page)).toHaveText(/^UX 법칙 \d+가지$/);
  await expect(dialog(page)).toHaveCount(0);

  // 거르기는 그대로
  await page.goto("/");
  await page.locator('a[data-cat="motion"]').click();
  await expect(page).toHaveURL("/?c=motion");
});

test("상세 전체 페이지 경로 글자 → 분류 페이지(창 아님), 분류 페이지에서 항목을 누르면 상세 창", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/components/toast");
  await page.locator("article").getByRole("link", { name: "피드백", exact: true }).click();
  await expect(page).toHaveURL("/components/feedback");
  await expect(h1(page)).toHaveText(/^피드백 UI 종류 \d+가지$/);
  await expect(dialog(page)).toHaveCount(0);
  await items(page).filter({ hasText: "스낵바" }).click();
  await expect(page).toHaveURL("/components/snackbar");
  await expect(dialog(page)).toBeVisible();
});

test("없는 분류는 404", async ({ request }) => {
  for (const path of ["/nope", "/components/nope", "/nope/input", "/motion/input"]) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});

test("/vibe-coding: 200, h1, 상황별 묶음, 링크가 모두 살아 있다", async ({ page, request }) => {
  const res = await page.goto("/vibe-coding");
  expect(res?.status()).toBe(200);
  await expect(h1(page)).toHaveText("바이브 코딩 UI 용어 — AI에게 화면을 정확히 말하는 법");
  await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute("href", /^https?:\/\/[^/]+\/vibe-coding$/);
  const graph = await ld(page);
  expect(graph.map((g) => g["@type"])).toEqual(["CollectionPage", "BreadcrumbList"]);
  const n = (graph[0].mainEntity as { numberOfItems: number }).numberOfItems;
  expect(n).toBeGreaterThanOrEqual(30);
  expect(n).toBeLessThanOrEqual(40);
  await expect(page.getByRole("link", { name: /자세히 보기 →$/ })).toHaveCount(n);
  await expectOgImage(page, "/vibe-coding/opengraph-image", /바이브 코딩/);
  const hrefs = new Set(await page.locator("main a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href")!)));
  for (const href of hrefs) expect((await request.get(href)).status(), href).toBe(200);
  // 첫 화면에서 들어오는 길
  await page.goto("/");
  await page.getByRole("link", { name: "바이브 코딩에 자주 쓰는 UI 용어 모아 보기 →" }).click();
  await expect(page).toHaveURL("/vibe-coding");
  await expect(h1(page)).toHaveText(/^바이브 코딩 UI 용어/);
});

test("sitemap에 분류 페이지와 /vibe-coding", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  expect(locs).toContain("/vibe-coding");
  expect(locs).toContain("/ux-principles");
  expect(locs).toContain("/ux-principles/cognitive-bias");
  expect(locs.filter((p) => /^\/(components|layout-patterns|motion|ux-principles|style)$/.test(p))).toHaveLength(5);
});

test("/compare 목록에도 공유 그림", async ({ page }) => {
  await page.goto("/compare");
  await expectOgImage(page, "/compare/opengraph-image", /나란히 비교/);
});

test.describe("목록 밖 페이지의 왼쪽 메뉴 → 분류 페이지", () => {
  const nav = (page: Page) => page.getByRole("navigation", { name: "분류", exact: true });
  test.beforeEach(async ({ page }) => page.setViewportSize({ width: 1280, height: 900 }));

  test("분류 페이지: 지금 분류만 현재 위치(page), 같은 이름 링크는 모두 한 목적지", async ({ page }) => {
    await page.goto("/ux-principles/cognitive-bias");
    await expect(nav(page).locator("[aria-current]")).toHaveText([/^인지 편향\s*\d+$/]);
    await expect(nav(page).locator("[aria-current]")).toHaveAttribute("aria-current", "page");
    const hrefs = await page.getByRole("link", { name: /^인지 편향(\s*\d+)?$/ }).evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    expect(hrefs.length).toBeGreaterThanOrEqual(2); // 왼쪽 메뉴·작은 분류 칩
    expect(new Set(hrefs)).toEqual(new Set(["/ux-principles/cognitive-bias"]));
    expect(await page.getByRole("link", { name: "UX 원리", exact: true }).getAttribute("href")).toBe("/ux-principles"); // 경로 글자

    await page.goto("/ux-principles");
    await expect(nav(page).getByRole("button", { name: /^UX 원리/ })).toHaveAttribute("aria-current", "page");
    await expect(nav(page).locator("[aria-current]")).toHaveCount(1);
  });

  test("상세 전체·비교·바이브 코딩 페이지에서 메뉴의 큰·작은 분류 → 분류 페이지(창 없음), '전체'는 목록", async ({ page }) => {
    await page.goto("/components/toast");
    await nav(page).getByRole("link", { name: /^피드백 \d+$/ }).click();
    await expect(page).toHaveURL("/components/feedback");
    await expect(dialog(page)).toHaveCount(0);
    await page.goto("/compare/toast-vs-snackbar");
    await nav(page).getByRole("button", { name: /^모션/ }).click();
    await expect(page).toHaveURL("/motion");
    await expect(h1(page)).toHaveText(/^모션 용어/);
    await page.goto("/vibe-coding");
    await nav(page).getByRole("link", { name: /^전체/ }).click();
    await expect(page).toHaveURL("/?c=all");
    // 첫 화면 메뉴는 기존대로 거르기
    await page.goto("/");
    await nav(page).getByRole("button", { name: /^모션/ }).click();
    await expect(page).toHaveURL("/?c=motion");
  });
});

test("첫 화면 거르기 주소는 모두 첫 화면(/)이 정규 주소(첫 화면은 완전 정적)", async ({ page }) => {
  for (const url of ["/?c=ux-principles", "/?c=components&s=overlay", "/?c=all"]) {
    await page.goto(url);
    await expect(page.locator('head link[rel="canonical"]'), url).toHaveAttribute("href", /^https?:\/\/[^/]+\/?$/);
  }
});

test("/md/<항목>.md는 HTML 상세를 정규 주소로 알린다(Link 헤더)", async ({ request }) => {
  const res = await request.get("/md/toggle.md");
  expect(res.headers()["link"]).toMatch(/^<https?:\/\/[^/]+\/components\/toggle>; rel="canonical"$/);
});
