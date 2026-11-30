import { readdirSync, readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

// 영어판(T-20, docs/adr/0003-i18n.md): /en 아래 정적 페이지, 번역된 항목만. 한국어 주소는 그대로.

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  (page as Page & { errors?: string[] }).errors = errors;
});
test.afterEach(async ({ page }) => {
  expect((page as Page & { errors?: string[] }).errors).toEqual([]);
});

// 번역된 항목: terms-en 파일 목록, 분류는 한국어 파일에서
const translated = readdirSync("src/content/terms-en").map((f) => {
  const slug = f.replace(/\.ts$/, "");
  const ko = readFileSync(`src/content/terms/${slug}.ts`, "utf8");
  return { slug, category: ko.match(/category: "([a-z-]+)"/)![1], nameEn: ko.match(/nameEn: "([^"]+)"/)![1] };
});
const HANGUL = /[가-힣]/;

async function expectLangHead(page: Page, ko: string, en: string, self: "ko" | "en") {
  const head = page.locator("head");
  await expect(page.locator("html")).toHaveAttribute("lang", self);
  // 첫 화면 주소는 끝 / 없이 나온다(기존 seo.spec과 같음)
  const re = (path: string) => new RegExp(`^https?://[^/]+${path === "/" ? "/?" : path}$`);
  for (const [lang, path] of [["ko", ko], ["en", en], ["x-default", ko]]) {
    await expect(head.locator(`link[rel="alternate"][hreflang="${lang}"]`)).toHaveAttribute("href", re(path));
  }
  await expect(head.locator('link[rel="canonical"]')).toHaveAttribute("href", re(self === "en" ? en : ko));
  await expect(head.locator('meta[property="og:locale"]')).toHaveAttribute("content", self === "en" ? "en_US" : "ko_KR");
}

const ld = async (page: Page) =>
  JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent())!)["@graph"] as Record<string, unknown>[];

test("/en 첫 화면: 200, lang=en, 정규 주소·언어 짝, inLanguage en, 영어 제목·번역된 카드만", async ({ page }) => {
  const res = await page.goto("/en");
  expect(res?.status()).toBe(200);
  await expectLangHead(page, "/", "/en", "en");
  const graph = await ld(page);
  expect(graph.map((g) => g.inLanguage)).toEqual(["en", "en"]);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("UI & UX Glossary — try each term, then tell AI exactly what you mean");
  await expect(page).toHaveTitle("UI & UX Glossary: Try Each Term, Then Tell AI Exactly What You Mean — UI · UX Dex");
  await expect(page.locator("main")).not.toContainText(HANGUL);
  // 공유 그림(영어 글자)
  const og = (await page.locator('head meta[property="og:image"]').getAttribute("content"))!;
  expect(new URL(og).pathname).toBe("/en/opengraph-image");
  expect((await page.request.get("/en/opengraph-image")).headers()["content-type"]).toBe("image/png");
  // 전체 목록 = 번역된 항목 수, 카드는 /en 상세로
  await page.goto("/en?c=all");
  const cards = page.locator("a[data-term]");
  await expect(cards).toHaveCount(translated.length);
  for (const href of await cards.evaluateAll((as) => as.map((a) => a.getAttribute("href")))) expect(href).toMatch(/^\/en\/[a-z-]+\/[a-z0-9-]+$/);
});

test("/en 검색: 영어 이름·한국어 별칭 모두 찾고, 거르기 주소는 /en?…", async ({ page }) => {
  await page.goto("/en");
  const box = page.getByRole("searchbox", { name: "Search terms" });
  await box.fill("coach");
  await expect(page).toHaveURL("/en?q=coach");
  await expect(page.locator("a[data-term]")).toHaveCount(1);
  await expect(page.locator('a[data-term="coachmark"]')).toBeVisible();
  await box.fill("토글");
  await expect(page.locator('a[data-term="toggle"]')).toBeVisible();
  await page.locator('a[data-term="toggle"]').click();
  await expect(page).toHaveURL("/en/components/toggle");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Toggle switch");
});

test("/en 분류 페이지: 200, lang=en, 자기 주소 정규·언어 짝, h1 개수 = 카드 수, 카드는 영어 상세로", async ({ page }) => {
  for (const path of ["/components", "/components/overlay", "/ux-principles"]) {
    const res = await page.goto(`/en${path}`);
    expect(res?.status(), path).toBe(200);
    await expectLangHead(page, path, `/en${path}`, "en");
    const n = Number((await page.getByRole("heading", { level: 1 }).textContent())!.match(/\((\d+)\)/)![1]);
    await expect(page.locator('section[aria-labelledby^="sub-"] li > a')).toHaveCount(n);
    await expect(page.locator("main")).not.toContainText(HANGUL);
  }
  // 번역된 항목이 없는 작은 분류는 영어 페이지가 없다
  expect((await page.request.get("/en/components/chart-parts")).status()).toBe(404);
});

for (const t of translated) {
  test(`/en 상세 ${t.slug}: 200, lang=en, 영어 이름 h1, 정규·언어 짝, 본문·조작 UI에 한글 없음`, async ({ page }) => {
    const ko = `/${t.category}/${t.slug}`;
    const res = await page.goto(`/en${ko}`);
    expect(res?.status()).toBe(200);
    await expectLangHead(page, ko, `/en${ko}`, "en");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(t.nameEn);
    // language-switcher의 영어 AI 문장은 '언어 이름은 그 언어로' 예시라 '한국어'를 그대로 쓴다
    if (t.slug === "language-switcher") expect((await page.locator("main").innerText()).replaceAll("'한국어'", "")).not.toMatch(HANGUL);
    else await expect(page.locator("main")).not.toContainText(HANGUL);
    await expect(page.getByRole("heading", { name: "Say it to AI" })).toBeVisible();
    const graph = await ld(page);
    expect(graph[0]).toMatchObject({ "@type": "DefinedTerm", name: t.nameEn });
    expect((graph[0].inDefinedTermSet as { inLanguage: string }).inLanguage).toBe("en");
  });
}

test("영어판이 없는 주소는 404(미번역 항목·바이브 코딩 안내·없는 분류)", async ({ request }) => {
  for (const path of ["/en/components/cascader", "/en/vibe-coding", "/en/nope", "/en/components/nope", "/en/compare/cascader-vs-tree-select"]) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
  // 한국어는 그대로 있다
  expect((await request.get("/components/cascader")).status()).toBe(200);
});

test("영어 나란히 비교: 두 항목 모두 영어판인 쌍만, 쌍 페이지는 영어", async ({ page }) => {
  const res = await page.goto("/en/compare/toggle-vs-checkbox");
  expect(res?.status()).toBe(200);
  await expectLangHead(page, "/compare/toggle-vs-checkbox", "/en/compare/toggle-vs-checkbox", "en");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/ vs /);
  await expect(page.locator("main")).not.toContainText(HANGUL);
  await page.goto("/en/compare");
  await expectLangHead(page, "/compare", "/en/compare", "en");
  const links = await page.locator('a[href^="/en/compare/"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")));
  expect(links.length).toBeGreaterThan(0);
  for (const href of links) expect((await page.request.get(href!)).status(), href!).toBe(200);
});

test("언어 전환: 같은 페이지의 다른 언어 주소로 전체 이동, 영어판이 없으면 영어 분류 페이지로 가며 알린다", async ({ page }) => {
  await page.goto("/components/toggle");
  await page.evaluate(() => ((window as unknown as { stay: number }).stay = 1));
  const toEn = page.getByRole("banner").getByRole("link", { name: "English" });
  await expect(toEn).toHaveAttribute("href", "/en/components/toggle");
  await toEn.click();
  await expect(page).toHaveURL("/en/components/toggle");
  expect(await page.evaluate(() => (window as unknown as { stay?: number }).stay)).toBeUndefined(); // 전체 이동
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  const toKo = page.getByRole("banner").getByRole("link", { name: "한국어" });
  await expect(toKo).toHaveAttribute("href", "/components/toggle");
  await toKo.click();
  await expect(page).toHaveURL("/components/toggle");
  await expect(page.locator("html")).toHaveAttribute("lang", "ko");

  // 영어판이 없는 항목
  await page.goto("/components/cascader");
  const fallback = page.getByRole("banner").getByRole("link", { name: /English/ });
  await expect(fallback).toContainText("영어판 준비 중");
  await expect(fallback).toHaveAttribute("href", "/en/components");
  // 첫 화면은 거르기가 있어도 /en 으로
  await page.goto("/?c=components");
  await expect(page.getByRole("banner").getByRole("link", { name: "English" })).toHaveAttribute("href", "/en");
});

test("한국어 상세 창(가로채기)은 그대로: 목록 카드를 누르면 창, 언어 전환은 그 항목의 영어 주소", async ({ page }) => {
  await page.goto("/?c=components");
  await page.locator('a[data-term="toggle"]').click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page).toHaveURL("/components/toggle");
  await expect(page.locator("html")).toHaveAttribute("lang", "ko");
  await expect(page.getByRole("banner").getByRole("link", { name: "English" })).toHaveAttribute("href", "/en/components/toggle");
});

test("한국어 페이지 머리 회귀 없음: 정규 주소 그대로, 영어 짝이 있을 때만 hreflang", async ({ page }) => {
  await page.goto("/components/toggle");
  await expectLangHead(page, "/components/toggle", "/en/components/toggle", "ko");
  await page.goto("/components/cascader");
  await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute("href", /\/components\/cascader$/);
  await expect(page.locator('head link[rel="alternate"][hreflang]')).toHaveCount(0);
  await page.goto("/?c=components");
  await expectLangHead(page, "/", "/en", "ko");
});

for (const path of ["/en", "/en/components/toggle", "/en/compare"]) {
  test(`390 폭 ${path}: 가로 넘침 없음, 머리줄에 언어 전환`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    await expect(page.getByRole("banner").getByRole("link", { name: "한국어" })).toBeVisible();
  });
}

// 미리보기 영상은 한국어 데모를 찍은 것 — 글자 없는 장면(content/previews.ts)만 영어 페이지에 보인다
const TEXT_FREE = [...readFileSync("src/content/previews.ts", "utf8").match(/TEXT_FREE_PREVIEWS = new Set\((\[[^\]]*\])\)/)![1].matchAll(/"([a-z0-9-]+)"/g)].map((m) => m[1]);
const previews = (page: Page) => page.locator('img[src^="/previews/"]');
const previewSlugs = async (page: Page) =>
  [...new Set((await previews(page).evaluateAll((xs) => xs.map((x) => x.getAttribute("src")!))).map((src) => src.match(/^\/previews\/(.+)-(light|dark)\.webp$/)![1]))];

test("영어 페이지는 한국어 글자가 든 미리보기를 숨기고, 글자 없는 것만 보인다(목록·상세·비교)", async ({ page }) => {
  expect(TEXT_FREE).toEqual(["fade-in", "skeleton"]);
  await page.goto("/en?c=all");
  await expect(page.locator("a[data-term]")).toHaveCount(translated.length);
  expect((await previewSlugs(page)).sort()).toEqual(TEXT_FREE);
  // 상세: 헷갈릴 수 있는 UI 카드(이즈 인 → 페이드 인은 보임), 비교: 스피너(숨김) vs 스켈레톤(보임)
  for (const [path, shown] of [["/en/motion/ease-in", ["fade-in"]], ["/en/components/toggle", []], ["/en/compare/spinner-vs-skeleton", ["skeleton"]]] as const) {
    await page.goto(path);
    expect(await previewSlugs(page), path).toEqual(shown);
  }
  // 한국어 페이지는 그대로 모두 보인다
  await page.goto("/compare/spinner-vs-skeleton");
  expect((await previewSlugs(page)).sort()).toEqual(["skeleton", "spinner"]);
});

