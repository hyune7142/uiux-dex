import { expect, test, type Page } from "@playwright/test";

// T-19 애니메이션 원칙 + 포스텔의 법칙 체험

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

test("애니메이션 12원칙: 원칙을 끄면 켠 개수가 줄고 공이 다시 움직인다", async ({ page }) => {
  await page.goto("/motion/animation-principles");
  const d = demo(page);
  await expect(d.locator("[data-count]")).toHaveAttribute("data-count", "4");
  await d.getByLabel("아크 (휜 길)").uncheck();
  await expect(d.locator("[data-count]")).toHaveAttribute("data-count", "3");
  expect(await d.locator("[data-ball]").evaluate((el) => el.getAnimations().length)).toBe(1);
});

test("스쿼시 앤 스트레치: 고른 정도가 버튼에 걸리고, 누르면 횟수를 알린다", async ({ page }) => {
  await page.goto("/motion/squash-and-stretch");
  const d = demo(page);
  const btn = d.getByRole("button", { name: "결제하기" });
  await expect(btn).toHaveAttribute("data-squash", "1.04,0.94");
  await d.getByLabel("누를 때 모양").selectOption("heavy");
  await expect(btn).toHaveAttribute("data-squash", "1.25,0.7");
  await btn.click();
  await expect(d.getByRole("status")).toHaveText("눌렀어요 1번");
});

test("예비 동작: 지우면 알림이 사라지고 되돌리기로 초점이 가며, 되돌리면 다시 보인다", async ({ page }) => {
  await page.goto("/motion/anticipation");
  const d = demo(page);
  await d.getByRole("button", { name: "지우기" }).click();
  await expect(d.getByRole("status")).toHaveText("알림을 지웠어요");
  const undo = d.getByRole("button", { name: "알림 되돌리기" });
  await expect(undo).toBeFocused();
  await undo.click();
  await expect(d.getByRole("button", { name: "지우기" })).toBeFocused();
});

test("스테이징: 있음이면 알림 하나만, 없음이면 모두 움직인다", async ({ page }) => {
  await page.goto("/motion/staging");
  const d = demo(page);
  await d.getByRole("button", { name: "새 알림 받기" }).click();
  await expect(d.locator("[data-moved]")).toHaveAttribute("data-moved", "1");
  await d.getByLabel("스테이징").selectOption("off");
  await expect(d.locator("[data-moved]")).toHaveAttribute("data-moved", "4");
  await expect(d.getByText("새 알림: 재고가 5개 남았어요").first()).toBeVisible();
});

test("팔로우 스루: 오버래핑이면 부분마다 지연이 다르고, 한 덩어리면 같다", async ({ page }) => {
  await page.goto("/motion/follow-through");
  const d = demo(page);
  await expect(d.locator("[data-delays]")).toHaveAttribute("data-delays", "0,60,120");
  await d.getByLabel("움직이는 방식").selectOption("block");
  await expect(d.locator("[data-delays]")).toHaveAttribute("data-delays", "0,0,0");
});

test("보조 동작: 가입하면 체크(주 동작)와 점(보조 동작), 없음이면 점이 없다", async ({ page }) => {
  await page.goto("/motion/secondary-action");
  const d = demo(page);
  await expect(d.locator("[data-dots]")).toHaveAttribute("data-dots", "6");
  await d.getByRole("button", { name: "가입하기" }).click();
  await expect(d.getByRole("status")).toHaveText("가입했어요");
  await d.getByLabel("보조 동작").selectOption("off");
  await expect(d.locator("[data-dots]")).toHaveAttribute("data-dots", "0");
  await expect(d.getByRole("button", { name: "가입하기" })).toBeVisible();
});

test("과장: 하트를 누르면 좋아요 상태가 되고 수가 늘어난다", async ({ page }) => {
  await page.goto("/motion/exaggeration");
  const d = demo(page);
  const heart = d.getByRole("button", { name: /좋아요/ });
  await d.getByLabel("과장 정도").selectOption("1.6");
  await heart.click();
  await expect(heart).toHaveAttribute("aria-pressed", "true");
  await expect(heart).toContainText("좋아요 13");
});

test("움직임 줄이기: 스쿼시는 모양을 바꾸지 않고 과장은 크기 변화 없이 안내한다", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/motion/squash-and-stretch");
  await expect(demo(page).getByRole("button", { name: "결제하기" })).toHaveAttribute("data-squash", "1,1");
  await page.goto("/motion/exaggeration");
  await expect(demo(page).getByText("움직임 줄이기 설정이라 크기는 바꾸지 않고")).toBeVisible();
});

test("포스텔의 법칙: 너그럽게면 여러 모양을 받아 숫자로 저장하고, 엄격하게면 오류로 돌려보낸다", async ({ page }) => {
  await page.goto("/ux-principles/postels-law");
  const d = demo(page);
  await d.getByRole("button", { name: "+82 10-1234-5678" }).click();
  await d.getByRole("button", { name: "저장" }).click();
  await expect(d.getByRole("status")).toHaveText("저장했어요 — 서버로 보내는 값: 01012345678");
  await expect(d.getByLabel("휴대폰 번호")).toHaveValue("+82 10-1234-5678"); // 친 모양은 그대로
  await d.getByText("엄격하게").click();
  await d.getByRole("button", { name: "저장" }).click();
  const field = d.getByLabel("휴대폰 번호");
  await expect(field).toHaveAttribute("aria-invalid", "true");
  await expect(d.getByText("010-0000-0000 형식(하이픈 포함)으로 적어 주세요.")).toBeVisible();
});

for (const path of ["motion/animation-principles", "motion/squash-and-stretch", "motion/anticipation", "motion/staging", "motion/follow-through", "motion/secondary-action", "motion/exaggeration", "ux-principles/postels-law"]) {
  test(`390 폭 다크: ${path} 가로 넘침 없음`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(`/${path}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}
