import { expect, test, type Page } from "@playwright/test";

// T-16 모션 보강: 스크롤 상자·FLIP·관성·흔들기·카드 뒤집기 체험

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

test("스크롤 트리거: 상자를 내리면 카드가 보일 때 재생되고, 지원 여부를 알린다", async ({ page }) => {
  await page.goto("/motion/scroll-triggered-animation");
  const d = demo(page);
  await expect(d.locator("[data-support]")).toContainText("IntersectionObserver");
  const box = d.getByRole("region", { name: "스크롤 트리거 체험 상자" });
  await box.evaluate((el) => el.scrollTo({ top: el.scrollHeight }));
  await expect.poll(async () => Number(await d.locator("[data-played]").textContent())).toBeGreaterThan(0);
});

test("스크롤 스냅: mandatory면 멈출 때 카드에 맞춰 서고, none이면 사이에 멈출 수 있다", async ({ page }) => {
  await page.goto("/motion/scroll-snap");
  const d = demo(page);
  const box = d.getByRole("region", { name: "스크롤 스냅 체험 상자" });
  await box.evaluate((el) => el.scrollBy({ left: 60 }));
  await expect(d.getByRole("status")).toContainText("번 카드에 맞춰 섰어요");
  await d.getByLabel("scroll-snap-type").selectOption("none");
  await box.evaluate((el) => el.scrollTo({ left: 60 }));
  await expect(d.getByRole("status")).toHaveText("카드 사이에 멈췄어요");
});

test("부드러운 스크롤: instant면 누르는 즉시 그 절로 옮긴다", async ({ page }) => {
  await page.goto("/motion/smooth-scrolling");
  const d = demo(page);
  await d.getByLabel("scroll-behavior").selectOption("instant");
  await d.getByRole("button", { name: "3절로" }).click();
  expect(await d.getByRole("region", { name: "부드러운 스크롤 체험 상자" }).evaluate((el) => el.scrollTop)).toBeGreaterThan(100);
});

test("오버스크롤 바운스: 안쪽 목록에 overscroll-behavior를 고른 값으로 준다", async ({ page }) => {
  await page.goto("/motion/overscroll-bounce");
  const d = demo(page);
  await d.getByLabel("안쪽 목록의 overscroll-behavior").selectOption("contain");
  await expect(d.getByRole("region", { name: "안쪽 목록" })).toHaveCSS("overscroll-behavior-y", "contain");
});

test("펼침·접힘: 질문을 누르면 aria-expanded와 함께 답이 열린다", async ({ page }) => {
  await page.goto("/motion/expand-collapse-animation");
  const d = demo(page);
  const q = d.getByRole("button", { name: /배송은 얼마나 걸려요/ });
  await q.click();
  await expect(q).toHaveAttribute("aria-expanded", "true");
  await expect(d.getByText("보통 2~3일 걸려요.", { exact: false })).toBeVisible();
});

test("레이아웃 애니메이션(FLIP): 가격순으로 바꾸면 순서가 바뀌고 항목이 움직인다", async ({ page }) => {
  await page.goto("/motion/layout-animation");
  const d = demo(page);
  await d.getByRole("button", { name: "가격순" }).click();
  await expect(d.locator("li[data-name]").first()).toHaveAttribute("data-name", "양말");
  await expect(d.getByRole("button", { name: "가격순" })).toHaveAttribute("aria-pressed", "true");
});

test("관성: '던지기'를 누르면 위치가 미끄러지듯 늘다가 멈춘다, 관성 없음이면 그대로", async ({ page }) => {
  await page.goto("/motion/inertia");
  const d = demo(page);
  await d.getByRole("button", { name: "왼쪽으로 던지기" }).click();
  await expect.poll(async () => Number((await d.locator("[data-x]").textContent())!.replace(/\D/g, ""))).toBeGreaterThan(100);
  await d.getByLabel("손을 뗀 뒤").selectOption("none");
  const before = await d.locator("[data-x]").textContent();
  await d.getByRole("button", { name: "왼쪽으로 던지기" }).click();
  await expect(d.locator("[data-x]")).toHaveText(before!);
});

test("흔들기: 틀린 비밀번호면 오류 글이 이어지고(aria-invalid) 칸이 흔들린다", async ({ page }) => {
  await page.goto("/motion/shake");
  const d = demo(page);
  const pw = d.getByLabel("비밀번호");
  await pw.fill("0000");
  await d.getByRole("button", { name: "로그인" }).click();
  await expect(pw).toHaveAttribute("aria-invalid", "true");
  await expect(pw).toHaveAccessibleDescription("비밀번호가 맞지 않아요");
  await expect(pw).toBeFocused();
});

test("흔들기: 움직임 줄이기면 흔들지 않고 안내한다", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/motion/shake");
  const d = demo(page);
  await expect(d.getByText("움직임 줄이기 설정이라 흔들지 않고", { exact: false })).toBeVisible();
  await d.getByLabel("비밀번호").fill("0000");
  await d.getByRole("button", { name: "로그인" }).click();
  expect(await d.getByLabel("비밀번호").evaluate((el) => el.getAnimations().length)).toBe(0);
});

test("카드 뒤집기: 누르면 뒷면 보기 상태(aria-pressed)가 된다", async ({ page }) => {
  await page.goto("/motion/card-flip");
  const d = demo(page);
  // 단추 이름은 보이는 면의 글 — 뒤집으면 뒷면 뜻이 이름이 된다(숨은 면은 inert)
  const card = d.getByRole("button", { name: "단어 카드 앞면: serendipity" });
  await card.press("Enter");
  const back = d.getByRole("button", { name: "단어 카드 뒷면: 뜻밖의 행운 — 우연히 좋은 것을 찾아내는 일" });
  await expect(back).toHaveAttribute("aria-pressed", "true");
});

test("로티: 흉내라는 것을 밝히고 다시 재생할 수 있다", async ({ page }) => {
  await page.goto("/motion/lottie");
  const d = demo(page);
  await expect(d.getByText("이 사전의 체험: 로티 파일이 아니라 SVG로 흉내 낸 것", { exact: false })).toBeVisible();
  await d.getByRole("button", { name: "다시 재생" }).click();
});

for (const slug of ["scroll-snap", "inertia", "overscroll-bounce", "card-flip"]) {
  test(`390 폭 다크: ${slug} 가로 넘침 없음`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(`/motion/${slug}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}
