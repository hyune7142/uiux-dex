import { expect, test, type Page } from "@playwright/test";

// 모든 시험에서 콘솔 오류 0
test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  (page as Page & { errors?: string[] }).errors = errors;
});
test.afterEach(async ({ page }) => {
  expect((page as Page & { errors?: string[] }).errors).toEqual([]);
});

const card = (page: Page, slug: string) => page.locator(`a[data-term="${slug}"]`);
const dialog = (page: Page) => page.locator('[role="dialog"]:visible');

test("카드 → 확대 상세 → Esc로 닫고 카드로 초점 복귀", async ({ page }) => {
  await page.goto("/");
  await card(page, "toggle-vs-checkbox").click();
  await expect(page).toHaveURL("/components/toggle-vs-checkbox");
  await expect(dialog(page)).toBeVisible();
  await expect(dialog(page).getByRole("heading", { name: "토글 vs 체크박스" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL("/");
  await expect(dialog(page)).toHaveCount(0);
  await expect(card(page, "toggle-vs-checkbox")).toBeFocused();
});

test("닫기 버튼과 바깥 누르기, 브라우저 뒤로 가기로 닫힌다", async ({ page }) => {
  await page.goto("/");
  await card(page, "hero").click();
  await dialog(page).getByRole("button", { name: "닫기" }).click();
  await expect(page).toHaveURL("/");

  await card(page, "hero").click();
  await expect(dialog(page)).toBeVisible();
  await page.mouse.click(5, 400);
  await expect(page).toHaveURL("/");

  await card(page, "fade-up").click();
  await expect(dialog(page)).toBeVisible();
  await page.goBack();
  await expect(dialog(page)).toHaveCount(0);
});

test("주소로 바로 들어오면 전체 페이지 상세", async ({ page }) => {
  await page.goto("/components/modal-vs-bottom-sheet");
  await expect(page.getByRole("heading", { level: 1, name: "모달 vs 바텀시트" })).toBeVisible();
  await expect(dialog(page)).toHaveCount(0);
  await expect(page).toHaveTitle(/모달 vs 바텀시트/);
});

test("없는 항목·틀린 분류는 404", async ({ request }) => {
  expect((await request.get("/components/nope")).status()).toBe(404);
  expect((await request.get("/motion/toggle-vs-checkbox")).status()).toBe(404);
  expect((await request.get("/md/nope.md")).status()).toBe(404);
});

test("검색: 영문·별칭·초성, 결과 없음과 지우기", async ({ page }) => {
  await page.goto("/");
  const search = page.getByRole("searchbox", { name: "용어 검색" });
  const cards = page.locator("a[data-term]");

  await search.fill("bottom sheet");
  await expect(cards).toHaveCount(1);
  await expect(card(page, "modal-vs-bottom-sheet")).toBeVisible();

  await search.fill("아래서 올라오는");
  await expect(card(page, "modal-vs-bottom-sheet")).toBeVisible();

  await search.fill("ㅌㄱ");
  await expect(cards).toHaveCount(1);
  await expect(card(page, "toggle-vs-checkbox")).toBeVisible();

  await search.fill("없는말없는말");
  await expect(page.getByText("에 맞는 용어가 없어요")).toBeVisible();
  await page.getByRole("button", { name: "검색 지우기" }).click();
  await expect(cards).toHaveCount(5);
});

test("큰 분류로 거르기", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /^모션/ }).click();
  await expect(page.locator("a[data-term]")).toHaveCount(1);
  await expect(page.getByRole("button", { name: /^모션/ })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: /^전체/ }).click();
  await expect(page.locator("a[data-term]")).toHaveCount(5);
});

test("키보드만으로 열고 조작 UI를 쓴다", async ({ page }) => {
  await page.goto("/");
  await card(page, "toggle-vs-checkbox").focus();
  await page.keyboard.press("Enter");
  await expect(dialog(page)).toBeVisible();
  const sw = dialog(page).getByRole("switch", { name: "푸시 알림" });
  await expect(sw).toHaveAttribute("aria-checked", "true");
  await sw.focus();
  await page.keyboard.press("Space");
  await expect(sw).toHaveAttribute("aria-checked", "false");
  const box = dialog(page).getByRole("checkbox", { name: "이벤트·혜택" });
  await box.focus();
  await page.keyboard.press("Space");
  await expect(box).toBeChecked();
});

test("조작 UI의 바텀시트는 Esc로 그 창만 닫힌다", async ({ page }) => {
  await page.goto("/");
  await card(page, "modal-vs-bottom-sheet").click();
  await dialog(page).getByRole("button", { name: "공유" }).click();
  const sheet = page.getByRole("dialog", { name: "공유하기" });
  await expect(sheet).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(sheet).toBeHidden();
  await expect(page).toHaveURL("/components/modal-vs-bottom-sheet");
  await expect(dialog(page).getByRole("button", { name: "공유" })).toBeFocused();
});

test("스낵바 실행 취소로 메모가 돌아온다", async ({ page }) => {
  await page.goto("/components/toast-vs-snackbar");
  await page.getByRole("button", { name: "삭제" }).click();
  await expect(page.getByText("메모를 삭제했어요", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "실행 취소" }).click();
  await expect(page.getByText("회의 메모", { exact: true })).toBeVisible();
});

test("AI 문장 복사 → 복사됨", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/components/toggle-vs-checkbox");
  await page.getByRole("button", { name: "English 문장 복사" }).click();
  await expect(page.getByRole("button", { name: "English 문장 복사" })).toHaveText("복사됨");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("role=\"switch\"");
});

test("모드 전환: 시스템 설정을 따르고, 고른 모드는 새로고침해도 깜빡임 없이 유지", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const theme = () => page.evaluate(() => document.documentElement.dataset.theme);
  expect(await theme()).toBe("dark");
  await page.getByRole("button", { name: "다크 모드" }).click();
  expect(await theme()).toBe("light");
  // 그리기 전에 적용되는지: HTML 해석 직후 값 확인
  await page.goto("/", { waitUntil: "commit" });
  await page.waitForFunction(() => document.body !== null);
  expect(await theme()).toBe("light");
  await expect(page.getByRole("button", { name: "다크 모드" })).toHaveAttribute("aria-pressed", "false");
});

test("움직임 줄이기면 영상 대신 정지 그림", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("a[data-term] img").first()).toBeVisible();
  await expect(page.locator("video")).toHaveCount(0);
});

test("미리보기 영상은 화면에 보일 때만 재생", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 700 });
  await page.goto("/");
  const playing = (slug: string) =>
    page.locator(`a[data-term="${slug}"] video`).evaluate((v: HTMLVideoElement) => !v.paused);
  await expect.poll(() => playing("toggle-vs-checkbox")).toBe(true);
  await expect.poll(() => playing("fade-up")).toBe(false);
});

for (const path of ["/", "/components/toast-vs-snackbar"]) {
  test(`390 폭 가로 넘침 없음: ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}

test("AI가 읽는 형태: llms.txt와 항목 마크다운", async ({ request }) => {
  const llms = await request.get("/llms.txt");
  expect(llms.headers()["content-type"]).toContain("text/plain");
  expect(await llms.text()).toContain("/md/hero.md");
  const md = await request.get("/md/hero.md");
  expect(md.headers()["content-type"]).toContain("text/markdown");
  expect(await md.text()).toContain("# 히어로 (Hero section)");
});
