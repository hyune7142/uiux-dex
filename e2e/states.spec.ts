import { expect, test, type Page } from "@playwright/test";

// T-15 상호작용 상태: 조작 UI의 실제 포인터·키보드·폼 동작

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  (page as Page & { errors?: string[] }).errors = errors;
});
test.afterEach(async ({ page }) => {
  expect((page as Page & { errors?: string[] }).errors).toEqual([]);
});

const demo = (page: Page) => page.getByRole("region", { name: "직접 해 보기" });

test("상호작용 상태: 호버·선택·초점이 겹쳐 보이고, aria-disabled면 눌러도 바뀌지 않는다", async ({ page }) => {
  await page.goto("/components/interaction-states");
  const d = demo(page);
  const b = d.getByRole("button", { name: "팔로우" });
  const now = d.locator("[data-states]");
  await b.hover();
  await expect(now).toHaveText("지금 상태: 기본 + 호버");
  await b.click();
  await expect(d.getByRole("button", { name: "✓ 팔로잉" })).toHaveAttribute("aria-pressed", "true");
  await expect(now).toContainText("선택 + 호버");
  await d.getByRole("checkbox").check();
  await d.getByRole("button", { name: "✓ 팔로잉" }).click({ force: true }); // aria-disabled는 플레이라이트가 누를 수 없다고 보므로 강제로
  await expect(d.getByRole("button", { name: "✓ 팔로잉" })).toHaveAttribute("aria-disabled", "true");
  // 머티리얼 3: 비활성이면 올려도·눌러도 상태가 바뀌지 않는다
  await d.getByRole("button", { name: "✓ 팔로잉" }).hover();
  await expect(now).toHaveText("지금 상태: 비활성 + 선택");
  await page.mouse.move(0, 0);
  await d.getByRole("checkbox").focus();
  await page.keyboard.press("Shift+Tab");
  await expect(now).toHaveText("지금 상태: 비활성 + 선택 + 초점");
  await page.keyboard.down("Space");
  await expect(now).toHaveText("지금 상태: 비활성 + 선택 + 초점");
  await page.keyboard.up("Space");
});

test("호버 상태: 지연 없는 줄은 지나가기만 해도 바뀌고, 150ms 지연 줄은 머물러야 바뀐다", async ({ page }) => {
  await page.goto("/components/hover-state");
  const d = demo(page);
  const rows = d.locator("div.rounded-xl.border");
  for (const row of [0, 1]) {
    const cells = rows.nth(row).getByRole("button");
    for (let i = 0; i < 5; i++) await cells.nth(i).hover();
  }
  await expect(d.locator('[data-count="0"]')).toHaveText("5");
  await page.mouse.move(0, 0);
  await expect(d.locator('[data-count="150"]')).toHaveText("0");
  await rows.nth(1).getByRole("button").first().hover();
  await expect(d.locator('[data-count="150"]')).toHaveText("1");
});

test("눌림 상태: 누른 횟수를 세고, 비교용 토글은 눌린 채 남는다", async ({ page }) => {
  await page.goto("/components/pressed-state");
  const d = demo(page);
  await d.getByRole("button", { name: "담기" }).first().click();
  await expect(d.getByRole("status")).toContainText("반응 있음 1번");
  const bold = d.getByRole("button", { name: "굵게" });
  await bold.click();
  await expect(bold).toHaveAttribute("aria-pressed", "true");
});

test("비활성 상태: disabled는 Tab이 건너뛰고, aria-disabled는 멈추지만 실행되지 않는다", async ({ page }) => {
  await page.goto("/components/disabled-state");
  const d = demo(page);
  const agree = d.getByRole("checkbox", { name: "약관에 동의해요" });
  await agree.focus();
  await page.keyboard.press("Tab");
  await expect(d.getByRole("button", { name: "가입하기" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(d.getByRole("status")).toHaveText("실행되지 않았어요 — 약관에 동의하면 가입할 수 있어요.");
  await d.getByText("disabled 속성", { exact: true }).click();
  await agree.focus();
  await page.keyboard.press("Tab");
  await expect(d.getByRole("button", { name: "취소" })).toBeFocused();
  await agree.check();
  await d.getByRole("button", { name: "가입하기" }).click();
  await expect(d.getByRole("status")).toHaveText("가입했어요(체험).");
});

test("읽기 전용 상태: 읽기 전용 칸은 초점·제출, 비활성 칸은 건너뛰고 제출에서 빠진다", async ({ page }) => {
  await page.goto("/components/read-only-state");
  const d = demo(page);
  const ro = d.getByRole("textbox", { name: "주문 번호 (읽기 전용)" });
  await ro.focus();
  await page.keyboard.type("XYZ");
  await expect(ro).toHaveValue("A-1024");
  await page.keyboard.press("Tab");
  await expect(d.getByRole("button", { name: "보내기" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(d.getByRole("status")).toHaveText("보낸 값: 읽기전용=A-1024. 비활성 칸은 빠졌어요.");
});

test("선택됨 상태: 화살표는 초점만 옮기고 Enter로 고른다(aria-selected), 체크·눌린 토글도 알린다", async ({ page }) => {
  await page.goto("/components/selected-state");
  const d = demo(page);
  await d.getByRole("tab", { name: "목록" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(d.getByRole("tab", { name: "격자" })).toBeFocused();
  await expect(d.getByRole("tab", { name: "목록" })).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Enter");
  await expect(d.getByRole("tab", { name: "격자" })).toHaveAttribute("aria-selected", "true");
  await d.getByRole("checkbox").check();
  await d.getByRole("button", { name: /즐겨찾기/ }).click();
  await expect(d.getByRole("status")).toHaveText("탭 ‘격자’ 선택됨(aria-selected), 교통 정보 체크됨(checked), 즐겨찾기 눌림(aria-pressed).");
});

test("로딩 상태: aria-busy와 '저장하는 중…', 처리 중 다시 누르면 무시, 끝나면 알린다", async ({ page }) => {
  await page.clock.install();
  await page.goto("/components/loading-state");
  const d = demo(page);
  const save = d.getByRole("button", { name: "저장" });
  await save.click();
  const busy = d.getByRole("button", { name: "저장하는 중…" });
  await expect(busy).toHaveAttribute("aria-busy", "true");
  await busy.click();
  await expect(d.getByText("무시한 누름 1번")).toBeVisible();
  await page.clock.runFor(2100);
  await expect(d.getByRole("status")).toHaveText("저장했어요.");
  await expect(save).toHaveAttribute("aria-busy", "false");
});

test("방문한 링크: 누른 링크가 방문 표시되고, 같은 색이면 구분할 수 없다고 알린다", async ({ page }) => {
  await page.goto("/components/visited-link");
  const d = demo(page);
  await d.getByRole("link", { name: "쿠폰 쓰는 법" }).click();
  await expect(d.getByRole("link", { name: "쿠폰 쓰는 법" })).toHaveAttribute("data-visited", "true");
  await expect(page).toHaveURL("/components/visited-link");
  await d.getByText("같은 색", { exact: true }).click();
  await expect(d.getByRole("status")).toContainText("같은 색이라");
});

for (const slug of ["interaction-states", "disabled-state", "read-only-state", "selected-state", "loading-state"]) {
  test(`390 폭 다크: ${slug} 가로 넘침 없음`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(`/components/${slug}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}
