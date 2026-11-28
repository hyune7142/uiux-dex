import { expect, test, type Page } from "@playwright/test";

// T-17 레이아웃 기초·배치 체험: 안전 영역·폴드·RTL·비율·컨테이너·스택·가상 목록·피드·구역 고정 머리·스크롤 막대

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
const lp = (slug: string) => `/layout-patterns/${slug}`;

test("안전 영역: 켜면 탭바 아래 여백이 흉내 홈 막대만큼 늘고, 이 기기의 실제 env() 값을 알린다", async ({ page }) => {
  await page.goto(lp("safe-area"));
  const d = demo(page);
  await expect(d.locator("[data-real]")).toHaveText("0px"); // 데스크톱은 사각형 화면
  const tab = d.locator("[data-tabbar]");
  await expect(tab).toHaveCSS("padding-bottom", "6px");
  await d.getByLabel(/안전 영역 적용/).check();
  await expect(tab).toHaveCSS("padding-bottom", "28px");
  await expect(d.getByRole("status")).toContainText("안쪽에 있어요");
});

test("폴드 위: 히어로를 키우고 화면을 낮추면 버튼이 폴드 아래로 밀린다", async ({ page }) => {
  await page.goto(lp("above-the-fold"));
  const d = demo(page);
  await expect(d.getByRole("status")).toContainText("폴드 위에 있어요");
  await d.getByLabel("히어로 이미지 크게").check();
  await d.getByLabel("화면 높이 (흉내)").selectOption("560");
  await expect(d.getByRole("status")).toContainText("폴드 아래로 밀렸어요");
});

test("양방향 배치: rtl이면 모형에 dir=rtl, 뒤로 화살표는 뒤집히고 로고는 그대로", async ({ page }) => {
  await page.goto(lp("rtl-layout"));
  const d = demo(page);
  const mock = d.locator("[data-mock]");
  await expect(mock).toHaveAttribute("dir", "rtl");
  await expect(d.locator("[data-back]")).not.toHaveCSS("transform", "none");
  await expect(d.locator("[data-logo]")).toHaveCSS("transform", "none");
  await d.getByText("ltr (왼→오)").click();
  await expect(mock).toHaveAttribute("dir", "ltr");
  await expect(d.locator("[data-back]")).toHaveCSS("transform", "none");
});

test("가로세로 비율: 폭을 바꿔도 높이가 비율대로 따라온다", async ({ page }) => {
  await page.goto(lp("aspect-ratio"));
  const d = demo(page);
  await d.getByLabel("aspect-ratio").selectOption("1");
  await expect(d.getByRole("status")).toContainText("높이 240px");
  await d.getByLabel(/^폭/).focus();
  await page.keyboard.press("End");
  await expect(d.getByRole("status")).toContainText("폭 320px × aspect-ratio 1 → 높이 320px");
});

test("컨테이너: 넓은 화면에서 내용 폭이 최대 폭에 멈춘다", async ({ page }) => {
  await page.goto(lp("container"));
  const d = demo(page);
  await expect(d.getByRole("status")).toContainText("내용 폭 1200px");
  await d.getByLabel("컨테이너 max-width").selectOption("0");
  await expect(d.getByRole("status")).toContainText("내용 폭 1408px");
  await d.getByLabel("화면 폭 (흉내)").selectOption("390");
  await expect(d.getByRole("status")).toContainText("내용 폭 358px");
});

test("스택: 부모 gap이면 사이에만, 자식 margin이면 끝에도 여백이 남는다", async ({ page }) => {
  await page.goto(lp("stack"));
  const d = demo(page);
  const stack = d.locator("[data-stack]");
  await expect(stack).toHaveCSS("row-gap", "16px");
  await d.getByText("자식 margin").click();
  await expect(stack).toHaveCSS("row-gap", "0px");
  await expect(d.getByRole("status")).toContainText("마지막 항목 뒤에도");
});

test("가상 목록: 켜면 5000줄 중 몇십 줄만 그리고, 끄면 다 그린다", async ({ page }) => {
  await page.goto(lp("virtual-list"));
  const d = demo(page);
  const n = d.locator("[data-dom]");
  await expect.poll(async () => Number(await n.textContent())).toBeGreaterThan(0);
  expect(Number(await n.textContent())).toBeLessThan(20);
  await d.getByRole("region", { name: "주문 5000줄 목록" }).evaluate((el) => el.scrollTo({ top: 32 * 2500 }));
  await expect(d.getByText("주문 #2501")).toBeVisible();
  await expect.poll(async () => Number(await n.textContent())).toBeLessThan(20);
  await d.getByLabel(/가상화 켜기/).uncheck();
  await expect(n).toHaveText("5000");
  await expect(d.getByRole("status")).toHaveText("전체 5000줄 중 지금 그린 줄 5000개"); // 스크롤이 멈춘 뒤 한 번만 알림
});

test("피드: role=feed 글 사이를 Page Down으로 옮기고 끝에서 더 붙는다", async ({ page }) => {
  await page.goto(lp("feed"));
  const d = demo(page);
  const feed = d.getByRole("feed", { name: "동네 소식" });
  await expect(feed.getByRole("article")).toHaveCount(5);
  await feed.getByRole("article").first().focus();
  for (let i = 0; i < 4; i++) await page.keyboard.press("PageDown");
  await expect(feed.getByRole("article", { name: "소식 5" })).toBeFocused();
  await expect(d.locator("[data-count]")).toHaveText("10");
  await expect(feed).toHaveAttribute("aria-busy", "false");
});

test("목록 구역 고정 머리: 내리면 지금 묶음 제목을 알리고, 끄면 제목이 sticky가 아니다", async ({ page }) => {
  await page.goto(lp("sticky-section-header"));
  const d = demo(page);
  const box = d.getByRole("region", { name: "연락처 목록" });
  await expect(box.getByRole("heading", { name: "ㄴ" })).toHaveCSS("position", "sticky");
  await box.evaluate((el) => el.scrollTo({ top: (el.querySelector('[data-group="ㄷ"]') as HTMLElement).offsetTop + 20 }));
  await expect(d.getByRole("status")).toContainText("지금 'ㄷ' 묶음");
  await d.getByLabel(/묶음 제목 고정/).uncheck();
  await expect(box.getByRole("heading", { name: "ㄴ" })).toHaveCSS("position", "static");
});

test("스크롤 막대: 고른 값이 상자에 들어가고, 내용이 짧으면 다 보인다고 알린다", async ({ page }) => {
  await page.goto("/components/scrollbar");
  const d = demo(page);
  const box = d.getByRole("region", { name: "스크롤 막대 체험 상자" });
  await d.getByLabel("scrollbar-width").selectOption("thin");
  await expect(box).toHaveCSS("scrollbar-width", "thin");
  await d.getByLabel("scrollbar-gutter").selectOption("stable");
  await expect(box).toHaveCSS("scrollbar-gutter", "stable");
  await expect(d.getByRole("status")).toContainText("스크롤할 내용이 더 있어요");
  await d.getByLabel("내용 짧게 (다 보이게)").check();
  await expect(d.getByRole("status")).toContainText("내용이 다 보여요");
});

for (const path of [lp("safe-area"), lp("rtl-layout"), lp("container"), lp("virtual-list"), lp("feed"), "/components/scrollbar"]) {
  test(`390 폭 다크: ${path} 가로 넘침 없음`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}
