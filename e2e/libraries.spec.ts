import { expect, test, type Page } from "@playwright/test";

// T-14 라이브러리별 이름 대조: 상세 구역·주의 표시·검색·마크다운

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  (page as Page & { errors?: string[] }).errors = errors;
});
test.afterEach(async ({ page }) => {
  expect((page as Page & { errors?: string[] }).errors).toEqual([]);
});

const libs = (page: Page) => page.getByRole("region", { name: "라이브러리에서는" });

test("알럿: 웹·앱 묶음, 코드 이름, 새 창 문서 링크, '이름 같고 뜻 다름' 주의와 콜아웃 연결", async ({ page }) => {
  await page.goto("/components/alert");
  const s = libs(page);
  await expect(s.getByRole("heading", { name: "웹", exact: true })).toBeVisible();
  await expect(s.getByRole("heading", { name: "앱", exact: true })).toBeVisible();
  await expect(s.locator("code", { hasText: /^AlertDialog$/ }).first()).toBeVisible();
  // 사람이 보는 화면에는 외부 문서 링크가 없다(사이트 안 항목 연결만) — 문서 주소는 md·llms.txt에
  await expect(s.locator('a[target="_blank"], a[href^="http"]')).toHaveCount(0);
  await expect(s.getByRole("button", { name: "shadcn/ui AlertDialog 이름 복사" })).toBeVisible();
  // 웹 묶음 첫 줄은 shadcn/ui
  await expect(s.getByRole("heading", { name: "웹", exact: true }).locator("xpath=following-sibling::ul[1]/li[1]")).toContainText("shadcn/ui");

  const note = s.getByRole("note", { name: "이름이 같아도 다른 UI" });
  await expect(note).toBeVisible();
  const shadcn = note.locator('[data-homonym="shadcn:Alert"]');
  await expect(shadcn).toContainText("shadcn/ui에서 ‘알럿’에 맞는 이름: AlertDialog");
  await shadcn.getByRole("link", { name: "Alert에 해당하는 UI: 콜아웃 →" }).click();
  await expect(page).toHaveURL("/components/callout");
  // 사전 안 이동은 상세 창으로 열린다(헷갈리는 UI 링크와 같음)
  await expect(page.getByRole("dialog").getByRole("region", { name: "라이브러리에서는" }).getByText("2026-11-27 확인", { exact: false })).toBeVisible();
});

test("토글: shadcn·Radix Toggle은 주의(토글 버튼 그룹으로), Switch는 같음", async ({ page }) => {
  await page.goto("/components/toggle");
  const s = libs(page);
  await expect(s.getByRole("note").locator("[data-homonym]")).toHaveCount(2);
  await expect(s.getByRole("note").getByRole("link", { name: /토글 버튼 그룹/ }).first()).toBeVisible();
  const row = s.locator("li:not([data-homonym])", { has: page.locator("code", { hasText: /^Switch$/ }) }).first();
  await expect(row).toContainText("같음");
});

test("바텀시트: 앱 묶음에 ModalBottomSheet와 실험 단계 주의, 주의 상자는 없다", async ({ page }) => {
  await page.goto("/components/bottom-sheet");
  const s = libs(page);
  const row = s.locator("li", { has: page.locator("code", { hasText: /^ModalBottomSheet$/ }) });
  await expect(row).toContainText("실험 단계 API");
  await expect(s.getByRole("note")).toHaveCount(0);
});

test("shadcn 대응이 없는 항목은 웹 묶음 첫 줄에 '공식 컴포넌트 없음'을 흐리게 보인다", async ({ page }) => {
  await page.goto("/components/chip");
  const first = libs(page).getByRole("heading", { name: "웹", exact: true }).locator("xpath=following-sibling::ul[1]/li[1]");
  await expect(first).toHaveText("shadcn/ui — 공식 컴포넌트 없음(2026-11-27 확인)");
  await expect(first).toHaveAttribute("data-no-shadcn");
  await expect(first).toHaveClass(/text-ink-muted/); // 흐린 표시
  await page.goto("/components/alert");
  await expect(libs(page).locator("[data-no-shadcn]")).toHaveCount(0);
});

test("대응이 없는 항목에는 구역이 없다", async ({ page }) => {
  await page.goto("/layout-patterns/hero");
  await expect(page.getByRole("heading", { level: 1, name: "히어로" })).toBeVisible();
  await expect(libs(page)).toHaveCount(0);
});

test("검색: 라이브러리 이름으로 찾고, Drawer는 뜻별 항목(드로어·바텀시트·사이드 시트)이 나온다", async ({ page }) => {
  await page.goto("/?c=all");
  const q = page.getByRole("searchbox", { name: "용어 검색" });
  await q.fill("ModalBottomSheet");
  await expect(page.locator("a[data-term]")).toHaveCount(1);
  await expect(page.locator('a[data-term="bottom-sheet"]')).toBeVisible();
  await q.fill("Sonner");
  await expect(page.locator('a[data-term="toast"]')).toBeVisible();
  await q.fill("Drawer");
  for (const slug of ["drawer", "bottom-sheet", "side-sheet"]) await expect(page.locator(`a[data-term="${slug}"]`)).toBeVisible();
});

test("마크다운에 라이브러리 이름과 주의가 있다", async ({ request }) => {
  const md = await (await request.get("/md/dropdown.md")).text();
  expect(md).toContain("## 라이브러리에서는");
  expect(md).toContain("- 주의 shadcn/ui: `DropdownMenu` — 이름 같고 뜻 다름");
});

for (const [width, scheme] of [
  [390, "dark"],
  [1440, "light"],
] as const) {
  test(`${width} 폭 ${scheme}: 라이브러리 구역이 넘치지 않고 키보드로 복사 단추에 닿는다`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto("/components/alert");
    const s = libs(page);
    await s.scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const box = await s.boundingBox();
    expect(box!.x + box!.width).toBeLessThanOrEqual(width);
    // 구역 제목에서 Tab → 주의 상자 첫 복사 단추
    await s.getByRole("heading", { name: "라이브러리에서는" }).evaluate((h: HTMLElement) => {
      h.tabIndex = -1;
      h.focus();
    });
    await page.keyboard.press("Tab");
    await expect(page.locator(":focus")).toHaveAccessibleName("shadcn/ui Alert 이름 복사");
  });
}
