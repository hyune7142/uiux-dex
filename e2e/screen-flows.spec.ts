import { expect, test, type Page } from "@playwright/test";

// T-17 묶음 2: 채팅 화면·2단계 인증·비밀번호 재설정·연락처·CTA·로고 띠·프로즈·폼·아이콘 체험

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

test("채팅 화면: Enter로 보내면 role=log에 붙고 입력 칸에 초점이 남으며, 빠른 응답도 보낸다", async ({ page }) => {
  await page.goto(lp("chat-screen"));
  const d = demo(page);
  const log = d.getByRole("log");
  const box = d.getByRole("textbox", { name: "메시지" });
  await box.fill("안녕하세요");
  await box.press("Enter");
  await expect(log).toContainText("나: 안녕하세요");
  await expect(box).toBeFocused();
  await expect(box).toHaveValue("");
  await expect(log).toContainText("흉내 답장");
  await d.getByRole("button", { name: "배송 조회" }).click();
  await expect(log).toContainText("나: 배송 조회");
  await d.getByText("사람", { exact: true }).click();
  await expect(d.getByRole("button", { name: "배송 조회" })).toHaveCount(0);
});

test("2단계 인증: 틀리면 칸에 오류를 잇고, 맞으면 로그인, 다른 방법(백업 코드)으로 바꿀 수 있다", async ({ page }) => {
  await page.goto(lp("two-factor-auth"));
  const d = demo(page);
  const code = d.getByRole("textbox", { name: "보안 코드" });
  await expect(code).toHaveAttribute("autocomplete", "one-time-code");
  await code.fill("000000");
  await d.getByRole("button", { name: "확인", exact: true }).click();
  await expect(code).toHaveAttribute("aria-invalid", "true");
  await expect(code).toHaveAccessibleDescription(/맞지 않아요/);
  await d.getByRole("button", { name: "다른 방법으로 확인" }).click();
  const backup = d.getByRole("textbox", { name: "백업 코드" });
  await backup.fill("abcd-1234");
  await backup.press("Enter");
  await expect(d.getByRole("status")).toHaveText("확인됐어요. 로그인했어요.");
});

test("비밀번호 재설정: 없는 계정도 같은 안내, 나쁜 예를 켜면 '없어요'가 새고, 링크로 새 비밀번호를 정한다", async ({ page }) => {
  await page.goto(lp("password-reset"));
  const d = demo(page);
  const email = d.getByRole("textbox", { name: "가입한 이메일" });
  await email.fill("nobody@example.com");
  await d.getByRole("button", { name: "재설정 링크 받기" }).click();
  await expect(d.getByRole("heading", { name: "메일을 보냈어요" })).toBeFocused();
  await d.getByRole("button", { name: "처음부터" }).click();
  await d.getByLabel(/나쁜 예/).check();
  await d.getByRole("textbox", { name: "가입한 이메일" }).fill("nobody@example.com");
  await d.getByRole("button", { name: "재설정 링크 받기" }).click();
  await expect(d.getByText(/가입한 계정이 없어요/)).toBeVisible();
  await d.getByRole("textbox", { name: "가입한 이메일" }).fill("me@example.com");
  await d.getByRole("button", { name: "재설정 링크 받기" }).click();
  await d.getByRole("button", { name: /받은 링크 열기/ }).click();
  await d.getByLabel(/새 비밀번호/).fill("newpassword1");
  await d.getByRole("button", { name: "비밀번호 바꾸기" }).click();
  await expect(d.getByRole("heading", { name: "비밀번호 찾기" })).toBeVisible();
});

test("연락처 구역: 전화는 tel: 링크, 나쁜 예를 켜면 양식만 남는다", async ({ page }) => {
  await page.goto(lp("contact-section"));
  const d = demo(page);
  await expect(d.getByRole("link", { name: "1588-0000" })).toHaveAttribute("href", "tel:1588-0000");
  await d.getByLabel(/나쁜 예/).check();
  await expect(d.getByRole("link", { name: "1588-0000" })).toHaveCount(0);
  await expect(d.getByRole("status")).toContainText("NN/g");
});

test("CTA 구역: 히어로와 같은 행동/다른 행동을 바꿔 본다", async ({ page }) => {
  await page.goto(lp("cta-section"));
  const d = demo(page);
  await expect(d.locator("[data-cta]")).toContainText("무료로 시작하기");
  await d.getByText("다른 행동").click();
  await expect(d.locator("[data-cta]")).toContainText("뉴스레터 구독");
  await expect(d.getByRole("status")).toContainText("흐려져요");
});

test("로고 띠: 수에 따라 권장 범위를 알리고 로고마다 이름이 있다", async ({ page }) => {
  await page.goto(lp("logo-wall"));
  const d = demo(page);
  await expect(d.getByRole("img", { name: "회사 A" })).toBeVisible();
  await expect(d.getByRole("status")).toContainText("권장 범위");
  await d.getByLabel("로고 수").selectOption("14");
  await expect(d.locator("[data-logos] li")).toHaveCount(14);
  await expect(d.getByRole("status")).toContainText("12개 이상");
});

test("프로즈: 끄면 문단 여백이 사라지고 켜면 목록 글머리표가 돌아온다", async ({ page }) => {
  await page.goto(lp("prose"));
  const d = demo(page);
  const ul = d.locator("article ul");
  await expect(ul).toHaveCSS("list-style-type", "disc");
  await d.getByLabel("프로즈 서식 켜기").uncheck();
  await expect(ul).toHaveCSS("list-style-type", "none");
  await expect(d.locator("article p")).toHaveCSS("margin-top", "0px");
});

test("폼: 빈 채로 보내면 오류 요약에 초점, 요약 링크·칸 오류가 이어지고 다 채우면 보낸다", async ({ page }) => {
  await page.goto("/components/form");
  const d = demo(page);
  const form = d.getByRole("form", { name: "회원가입" });
  await form.getByRole("button", { name: "가입하기" }).click();
  const alert = form.getByRole("alert");
  await expect(alert).toBeFocused();
  await expect(alert).toContainText("고칠 곳이 3개");
  await expect(form.getByRole("textbox", { name: "이름" })).toHaveAccessibleDescription("이름을 입력해 주세요");
  await expect(form.getByRole("textbox", { name: "전화번호 (선택)" })).toBeVisible();
  await form.getByRole("textbox", { name: "이름" }).fill("김민지");
  await form.getByRole("textbox", { name: "이메일" }).fill("me@example.com");
  await form.getByRole("checkbox", { name: "이용 약관에 동의해요" }).check();
  await form.getByRole("button", { name: "가입하기" }).click();
  await expect(d.getByRole("status")).toHaveText("가입 신청을 보냈어요. (흉내)");
});

test("아이콘: 글이 있으면 글이 이름, 아이콘만이면 aria-label, 크기를 바꾼다", async ({ page }) => {
  await page.goto("/style/icon");
  const d = demo(page);
  const btn = d.getByRole("button", { name: "알림" });
  await expect(btn).toBeVisible();
  await expect(btn).not.toHaveAttribute("aria-label");
  await d.getByLabel("글 없이 아이콘만").check();
  await expect(btn).toHaveAttribute("aria-label", "알림");
  await d.getByLabel("크기").selectOption("32");
  await expect(d.locator("[data-icon] svg")).toHaveAttribute("width", "32");
  expect((await btn.boundingBox())!.height).toBeGreaterThanOrEqual(44);
});

test("채팅 화면 390 폭: 띄어쓰기 없는 긴 글도 말풍선 안에서 줄을 바꿔 넘치지 않는다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(lp("chat-screen"));
  const d = demo(page);
  const box = d.getByRole("textbox", { name: "메시지" });
  await box.fill("가".repeat(40) + "https://example.com/" + "a".repeat(120));
  await box.press("Enter");
  await expect(d.getByRole("log")).toContainText("나: 가가가");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  expect(await d.getByRole("log").evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(0);
});

for (const path of [lp("chat-screen"), lp("two-factor-auth"), lp("password-reset"), lp("prose"), "/components/form", "/style/icon"]) {
  test(`390 폭 다크: ${path} 가로 넘침 없음`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}
