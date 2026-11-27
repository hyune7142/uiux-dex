import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

// 쌍 목록은 데이터 파일에서 읽는다(시험 코드가 따로 목록을 들고 있지 않게)
const pairs = [...readFileSync("src/content/compare.ts", "utf8").matchAll(/\["([a-z0-9-]+)", "([a-z0-9-]+)"\]/g)].map((m) => ({
  a: m[1],
  b: m[2],
  slug: `${m[1]}-vs-${m[2]}`,
}));

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  (page as Page & { errors?: string[] }).errors = errors;
});
test.afterEach(async ({ page }) => {
  expect((page as Page & { errors?: string[] }).errors).toEqual([]);
});

const dialog = (page: Page) => page.locator('[role="dialog"]:visible');

test("비교 페이지: 양쪽 차이 문장·내용·상세 링크, 메타데이터", async ({ page }) => {
  const res = await page.goto("/compare/toast-vs-snackbar");
  expect(res?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("토스트 vs 스낵바");
  await expect(page).toHaveTitle("토스트 vs 스낵바 차이 — UI · UX Dex");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/compare\/toast-vs-snackbar$/);
  await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute("content", "UI · UX Dex");

  const glance = page.getByRole("region", { name: "한눈에 차이" });
  await expect(glance.getByText("토스트 항목의 설명")).toBeVisible();
  await expect(glance.getByText("스낵바 항목의 설명")).toBeVisible();
  await expect(glance.getByRole("listitem")).toHaveCount(2);

  for (const [name, en, href] of [
    ["토스트", "Toast", "/components/toast"],
    ["스낵바", "Snackbar", "/components/snackbar"],
  ]) {
    const side = page.getByRole("region", { name, exact: true });
    await expect(side.getByText(en, { exact: true })).toBeVisible();
    await expect(side.getByRole("heading", { name: "이럴 때" })).toBeVisible();
    await expect(side.getByRole("button", { name: `${name} 한국어 문장 복사` })).toBeVisible();
    const more = side.getByRole("link", { name: `${name} 자세히 보기 →` });
    await expect(more).toHaveAttribute("href", href);
    await expect(more).not.toHaveAttribute("target", /.*/);
    expect(await more.evaluate((a) => getComputedStyle(a).cursor)).toBe("pointer");
  }
  // 공유 이미지
  expect((await page.request.get("/compare/toast-vs-snackbar/opengraph-image")).status()).toBe(200);
});

test("상세 창의 '나란히 비교 →'는 창을 닫고 비교 페이지로 간다(가로채기 없음)", async ({ page }) => {
  await page.goto("/?c=all");
  await page.locator('a[data-term="toggle"]').click();
  await expect(dialog(page)).toBeVisible();
  await dialog(page).getByRole("link", { name: "토글 vs 체크박스 나란히 비교 →" }).click();
  await expect(page).toHaveURL("/compare/toggle-vs-checkbox");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("토글 vs 체크박스");
  await expect(dialog(page)).toHaveCount(0);
  await expect(page.locator("#page")).not.toHaveAttribute("inert", /.*/);
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
  // 뒤로 가면 상세 주소로 돌아간다(전체 이동이라 전체 페이지 상세)
  await page.goBack();
  await expect(page).toHaveURL("/components/toggle");
});

test("상세 페이지의 '나란히 비교 →'로 이동, 비교 짝이 없는 카드에는 링크가 없다", async ({ page }) => {
  await page.goto("/components/toast");
  const section = page.getByRole("region", { name: "헷갈릴 수 있는 UI" });
  await expect(section.getByRole("link", { name: /나란히 비교 →$/ })).toHaveCount(2); // 스낵바·알럿
  await section.getByRole("link", { name: "토스트 vs 알럿 나란히 비교 →" }).click();
  await expect(page).toHaveURL("/compare/toast-vs-alert");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("토스트 vs 알럿");
  await expect(dialog(page)).toHaveCount(0);
});

test("비교 페이지의 '자세히 보기 →'는 같은 탭에서 상세(사이트 공통 상세 창)로 가고, 닫으면 비교 페이지로 돌아온다", async ({ page }) => {
  await page.goto("/compare/toggle-vs-checkbox");
  await page.getByRole("link", { name: "체크박스 자세히 보기 →" }).click();
  await expect(page).toHaveURL("/components/checkbox");
  await expect(dialog(page).getByRole("heading", { name: "체크박스", exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL("/compare/toggle-vs-checkbox");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("토글 vs 체크박스");
});

test("/compare 목록: 분류별 30쌍", async ({ page }) => {
  await page.goto("/compare");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("나란히 비교");
  const links = page.locator("main a[href^='/compare/']");
  await expect(links).toHaveCount(30);
  await expect(page.getByRole("heading", { level: 2 })).toHaveCount(5);
  await page.getByRole("link", { name: /^토스트 vs 스낵바/ }).click();
  await expect(page).toHaveURL("/compare/toast-vs-snackbar");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("토스트 vs 스낵바");
});

for (const path of ["/compare", "/compare/shared-element-transition-vs-view-transition", "/compare/choice-overload-vs-hicks-law"]) {
  test(`390 폭 가로 넘침 없음: ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}

test("390 폭에서는 두 칸이 위아래로 쌓인다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/compare/toggle-vs-checkbox");
  const a = (await page.getByRole("region", { name: "토글", exact: true }).boundingBox())!;
  const b = (await page.getByRole("region", { name: "체크박스", exact: true }).boundingBox())!;
  expect(b.y).toBeGreaterThan(a.y + a.height - 1);
});

test("다크 모드: 비교 판이 어두운 바탕", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/compare/glassmorphism-vs-neumorphism");
  expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe("dark");
  expect(await page.locator("article").first().evaluate((el) => getComputedStyle(el).backgroundColor)).toBe("rgb(28, 28, 31)");
});

test("30쌍 전부 열린다", async ({ page }) => {
  expect(pairs).toHaveLength(30);
  for (const p of pairs) {
    const res = await page.goto(`/compare/${p.slug}`);
    expect(res?.status(), p.slug).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(" vs ");
    await expect(page.getByRole("region", { name: "한눈에 차이" }).getByRole("listitem")).toHaveCount(2);
    await expect(page.locator(`a[href$="/${p.a}"]`).first()).toBeVisible();
    await expect(page.locator(`a[href$="/${p.b}"]`).first()).toBeVisible();
  }
});

test.describe("목록 밖 페이지의 왼쪽 분류 메뉴", () => {
  const nav = (page: Page) => page.getByRole("navigation", { name: "분류" });
  const cards = (page: Page) => page.locator("[data-sub] a[data-term]");
  test.beforeEach(async ({ page }) => page.setViewportSize({ width: 1280, height: 900 }));

  test("비교 페이지: 메뉴가 보이고 '나란히 비교'만 현재 위치, 큰 분류를 누르면 그 목록(창·404 없음)", async ({ page }) => {
    await page.goto("/compare/toast-vs-snackbar");
    await expect(nav(page)).toBeVisible();
    await expect(nav(page).locator("[aria-current]")).toHaveText([/^나란히 비교\s*30$/]);
    await nav(page).getByRole("button", { name: /^모션/ }).click();
    await expect(page).toHaveURL("/?c=motion");
    await expect(cards(page).first()).toBeVisible();
    await expect(dialog(page)).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 1, name: "404" })).toHaveCount(0);
    // 목록에서는 큰 분류가 현재 위치
    await expect(nav(page).getByRole("button", { name: /^모션/ })).toHaveAttribute("aria-current", "true");
  });

  test("상세 전체 페이지: 메뉴에 현재 위치 없음, 그 큰 분류만 펼침, 작은 분류·전체로 이동", async ({ page }) => {
    await page.goto("/components/toast");
    await expect(nav(page)).toBeVisible();
    await expect(nav(page).locator("[aria-current]")).toHaveCount(0);
    await expect(nav(page).getByRole("button", { name: /^컴포넌트/ })).toHaveAttribute("aria-expanded", "true");
    await expect(nav(page).getByRole("button", { name: /^모션/ })).toHaveAttribute("aria-expanded", "false");
    const feedback = nav(page).getByRole("link", { name: /^피드백 \d+$/ });
    const n = Number((await feedback.textContent())!.match(/\d+/)![0]);
    await feedback.click();
    await expect(page).toHaveURL("/?c=components&s=feedback");
    await expect(cards(page)).toHaveCount(n);
    await expect(dialog(page)).toHaveCount(0);
    await page.goto("/components/toast");
    await nav(page).getByRole("link", { name: /^전체/ }).click();
    await expect(page).toHaveURL("/?c=all");
    await expect(cards(page)).toHaveCount(368);
  });

  test("메뉴의 '나란히 비교' → /compare (소개·목록·상세에서)", async ({ page }) => {
    for (const from of ["/", "/?c=all", "/components/toggle"]) {
      await page.goto(from);
      await nav(page).getByRole("link", { name: /^나란히 비교/ }).click();
      await expect(page).toHaveURL("/compare");
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("나란히 비교");
      await expect(nav(page).locator("[aria-current]")).toHaveText([/^나란히 비교/]);
    }
  });

  test("위쪽 경로 글자: 비교 페이지는 분류·나란히 비교로, 상세 전체 페이지는 큰·작은 분류 목록으로", async ({ page }) => {
    await page.goto("/compare/toast-vs-snackbar");
    const article = page.locator("article");
    await article.getByRole("link", { name: "컴포넌트", exact: true }).click();
    await expect(page).toHaveURL("/?c=components");
    await expect(cards(page).first()).toBeVisible();
    await page.goto("/compare/toast-vs-snackbar");
    await article.getByRole("link", { name: "나란히 비교", exact: true }).click();
    await expect(page).toHaveURL("/compare");
    await page.goto("/components/toast");
    await page.locator("article").getByRole("link", { name: "피드백", exact: true }).click();
    await expect(page).toHaveURL("/?c=components&s=feedback");
    await expect(cards(page).first()).toBeVisible();
    // 목록의 상세 창 안에서는 경로가 링크가 아니다(닫기가 돌아가는 길)
    await page.locator('a[data-term="toast"]').click();
    await expect(dialog(page).getByRole("link", { name: "피드백", exact: true })).toHaveCount(0);
  });

  test("390 폭: 왼쪽 메뉴 없음, 칩 줄에 '나란히 비교' 없음, 넘침 없음", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const path of ["/compare/toast-vs-snackbar", "/components/toast", "/compare"]) {
      await page.goto(path);
      await expect(nav(page)).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    }
    await page.goto("/?c=all");
    await expect(nav(page).getByRole("link", { name: /나란히 비교/ })).toHaveCount(0);
  });
});
