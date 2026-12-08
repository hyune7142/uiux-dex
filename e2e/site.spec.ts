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

const card = (page: Page, slug: string) =>
  page.locator(`a[data-term="${slug}"]`);
const dialog = (page: Page) => page.locator('[role="dialog"]:visible');
/** 카드가 그 작은 분류 제목(h3, 개수 포함) 아래 묶음에 있는지 */
const expectGroup = async (page: Page, slug: string, sub: string) => {
  const group = page.locator("[data-sub]").filter({ has: page.locator(`a[data-term="${slug}"]`) });
  await expect(group.getByRole("heading", { level: 3 })).toHaveText(new RegExp(`^${sub}\\s*\\d+$`));
};

test("카드 → 확대 상세 → Esc로 닫고 카드로 초점 복귀", async ({ page }) => {
  await page.goto("/?c=all");
  await card(page, "toggle").click();
  await expect(page).toHaveURL("/components/toggle");
  await expect(dialog(page)).toBeVisible();
  await expect(
    dialog(page).getByRole("heading", { name: "토글", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL("/?c=all");
  await expect(dialog(page)).toHaveCount(0);
  await expect(card(page, "toggle")).toBeFocused();
});

test("닫기 버튼과 바깥 누르기, 브라우저 뒤로 가기로 닫힌다", async ({
  page,
}) => {
  await page.goto("/?c=all");
  await card(page, "hero").click();
  await dialog(page).getByRole("button", { name: "닫기" }).click();
  await expect(page).toHaveURL("/?c=all");

  await card(page, "hero").click();
  await expect(dialog(page)).toBeVisible();
  await page.mouse.click(5, 400);
  await expect(page).toHaveURL("/?c=all");

  await card(page, "fade-up").click();
  await expect(dialog(page)).toBeVisible();
  await page.goBack();
  await expect(dialog(page)).toHaveCount(0);
});

test("주소로 바로 들어오면 전체 페이지 상세", async ({ page }) => {
  await page.goto("/components/bottom-sheet");
  await expect(
    page.getByRole("heading", { level: 1, name: "바텀시트" }),
  ).toBeVisible();
  await expect(dialog(page)).toHaveCount(0);
  await expect(page).toHaveTitle(/바텀시트/);
});

test("없는 항목·틀린 분류는 404", async ({ request }) => {
  expect((await request.get("/components/nope")).status()).toBe(404);
  expect((await request.get("/motion/toggle")).status()).toBe(404);
  expect((await request.get("/md/nope.md")).status()).toBe(404);
});

test("검색: 영문·별칭·초성, 결과 없음과 지우기", async ({ page }) => {
  await page.goto("/"); // 소개 화면에서 바로 검색한다
  const search = page.getByRole("searchbox", { name: "용어 검색" });
  const cards = page.locator("a[data-term]");

  await search.fill("bottom sheet");
  await expect(page).toHaveURL("/?q=bottom+sheet");
  await expect(page.getByRole("heading", { name: "이렇게 쓰세요" })).toHaveCount(0);
  await expect(cards).toHaveCount(1);
  await expect(card(page, "bottom-sheet")).toBeVisible();

  await search.fill("아래서 올라오는");
  await expect(card(page, "bottom-sheet")).toBeVisible();

  await search.fill("ㅊㅋㅂㅅ");
  await expect(cards).toHaveCount(2); // 멀티 셀렉트의 별칭 '체크박스 드롭다운'도 걸린다
  await expect(card(page, "checkbox")).toBeVisible();

  await search.fill("없는말없는말");
  await expect(page.getByText("에 맞는 용어가 없어요")).toBeVisible();
  await page.getByRole("button", { name: "검색 지우기" }).click();
  await expect(page).toHaveURL("/?c=all");
  await expect(cards).toHaveCount(442);
});

test("검색 데이터: 처음 HTML에는 없고 카드 링크는 남으며, 검색칸을 누르면 정적 파일을 한 번 받고, 주소로 바로 들어와도 요약·라이브러리 이름으로 찾는다", async ({ page, request }) => {
  const html = await (await request.get("/")).text();
  expect(html).toContain('href="/components/toggle"');
  expect(html).not.toContain("ModalBottomSheet"); // 라이브러리 이름은 검색 데이터에만 있다
  const data: Record<string, [string[], string, string[]]> = await (await request.get("/search/ko.json")).json();
  expect(Object.keys(data)).toHaveLength(442);
  expect(data["bottom-sheet"][2]).toContain("ModalBottomSheet");

  const files: string[] = [];
  page.on("request", (r) => r.url().includes("/search/") && files.push(new URL(r.url()).pathname));
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  expect(files).toEqual([]); // 검색 전에는 받지 않는다
  await page.getByRole("searchbox", { name: "용어 검색" }).focus();
  await expect.poll(() => files).toEqual(["/search/ko.json"]);

  await page.goto("/?q=ModalBottomSheet");
  await expect(card(page, "bottom-sheet")).toBeVisible();
  await expect(page.locator("a[data-term]")).toHaveCount(1);
  await page.goto("/?q=%EC%95%84%EB%9E%98%EC%84%9C+%EC%98%AC%EB%9D%BC%EC%98%A4%EB%8A%94");
  await expect(card(page, "bottom-sheet")).toBeVisible();
});

test("큰 분류로 거르기: 큰 분류 줄은 펼치면서 거르고, 다시 누르면 접기만(거르기 유지)", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "분류" });
  const motion = nav.getByRole("button", { name: /^모션/ });
  await expect(motion).toHaveAttribute("aria-expanded", "false");
  await expect(motion).toHaveAccessibleDescription("작은 분류를 펼치고 이 분류 카드만 보여 줍니다");
  await motion.click();
  await expect(page).toHaveURL("/?c=motion");
  await expect(page.locator("a[data-term]")).toHaveCount(55);
  await expect(motion).toHaveAttribute("aria-expanded", "true");
  await expect(motion).toHaveAttribute("aria-current", "true");
  await expect(nav.getByRole("link", { name: /^이징/ })).toBeVisible();
  await expect(nav.getByRole("link", { name: /모션 전체/ })).toHaveCount(0); // 큰 분류 줄이 맡아 중복 줄 없음
  await motion.click();
  await expect(motion).toHaveAttribute("aria-expanded", "false");
  await expect(nav.getByRole("link", { name: /^이징/ })).toHaveCount(0);
  await expect(page).toHaveURL("/?c=motion");
  await expect(page.locator("a[data-term]")).toHaveCount(55);
  await expect(motion).toHaveAttribute("aria-current", "true");
  await motion.click(); // 접힌 채 다시 누르면 펼치기만, 기록은 쌓지 않는다
  await expect(motion).toHaveAttribute("aria-expanded", "true");
  await nav.getByRole("link", { name: /^전체/ }).click();
  await expect(page).toHaveURL("/?c=all");
  await expect(page.locator("a[data-term]")).toHaveCount(442);
  await page.goBack();
  await expect(page).toHaveURL("/?c=motion");
  await page.goBack();
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { name: "이렇게 쓰세요" })).toBeVisible();
});

test("키보드만으로 열고 조작 UI를 쓴다", async ({ page }) => {
  await page.goto("/?c=all");
  await card(page, "toggle").focus();
  await page.keyboard.press("Enter");
  await expect(dialog(page)).toBeVisible();
  // 창이 열리며 제목으로 초점이 간 뒤에 조작한다
  await expect(
    dialog(page).getByRole("heading", { name: "토글", exact: true }),
  ).toBeFocused();
  const sw = dialog(page).getByRole("switch", { name: "푸시 알림" });
  await expect(sw).toHaveAttribute("aria-checked", "true");
  await sw.focus();
  await page.keyboard.press("Space");
  await expect(sw).toHaveAttribute("aria-checked", "false");
});

test("체크박스: 하위 일부만 고르면 전체 동의가 중간 상태", async ({ page }) => {
  await page.goto("/components/checkbox");
  const all = page.getByRole("checkbox", { name: "전체 동의" });
  expect(await all.evaluate((el: HTMLInputElement) => el.indeterminate)).toBe(
    true,
  );
  await all.focus();
  await page.keyboard.press("Space");
  await expect(all).toBeChecked();
  await expect(
    page.getByRole("checkbox", { name: "마케팅 수신 (선택)" }),
  ).toBeChecked();
  await page.getByRole("checkbox", { name: "이용약관 (필수)" }).uncheck();
  expect(await all.evaluate((el: HTMLInputElement) => el.indeterminate)).toBe(
    true,
  );
});

test("헷갈릴 수 있는 UI: 체크박스를 별개로 보여 주고 그 항목으로 이어 간다", async ({
  page,
}) => {
  await page.goto("/?c=all");
  await card(page, "toggle").click();
  const section = dialog(page).getByRole("region", {
    name: "헷갈릴 수 있는 UI",
  });
  await expect(section.getByText("체크박스", { exact: true })).toBeVisible();
  await expect(
    section.getByText("누르는 즉시 켜짐·꺼짐이 적용되는 스위치").first(),
  ).toBeVisible();
  await expect(
    section.getByText("여러 개를 고른 뒤 저장·제출로 확정하는 선택"),
  ).toBeVisible();
  await section.getByRole("link", { name: "체크박스 자세히 보기 →" }).click();
  await expect(page).toHaveURL("/components/checkbox");
  await expect(
    dialog(page).getByRole("heading", { name: "체크박스", exact: true }),
  ).toBeVisible();
  // 체크박스 쪽에도 토글로 되돌아가는 연결이 있다
  await expect(
    dialog(page).getByRole("link", { name: "토글 자세히 보기 →" }),
  ).toBeVisible();
});

test("조작 UI의 바텀시트는 Esc로 그 창만 닫힌다", async ({ page }) => {
  await page.goto("/?c=all");
  await card(page, "bottom-sheet").click();
  await dialog(page).getByRole("button", { name: "공유" }).click();
  const sheet = page.getByRole("dialog", { name: "공유하기" });
  await expect(sheet).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(sheet).toBeHidden();
  await expect(page).toHaveURL("/components/bottom-sheet");
  await expect(
    dialog(page).getByRole("button", { name: "공유" }),
  ).toBeFocused();
});

test("바텀시트는 손잡이를 끌어내리면 닫힌다", async ({ page }) => {
  await page.goto("/components/bottom-sheet");
  await page.getByRole("button", { name: "공유" }).click();
  const sheet = page.getByRole("dialog", { name: "공유하기" });
  await expect(sheet).toBeVisible();
  await page.waitForTimeout(400); // 올라오는 전환이 끝난 뒤
  const box = (await sheet.locator("[data-handle]").boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2, box.y + 160, { steps: 8 });
  await page.mouse.up();
  await expect(sheet).toBeHidden();
});

test("토스트는 버튼 없이 떴다가 사라진다", async ({ page }) => {
  await page.goto("/components/toast");
  await page.getByRole("button", { name: "저장하기" }).click();
  const toast = page.getByRole("status").filter({ hasText: "저장됐어요" });
  await expect(toast).toBeVisible();
  await expect(toast.getByRole("button")).toHaveCount(0);
  await expect(toast).toBeHidden({ timeout: 5000 });
});

test("스낵바 실행 취소로 메모가 돌아온다", async ({ page }) => {
  await page.goto("/components/snackbar");
  await page.getByRole("button", { name: "회의 메모 삭제" }).click();
  await expect(page.getByText("‘회의 메모’ 메모를 삭제했어요")).toBeVisible();
  await page.getByRole("button", { name: "실행 취소" }).click();
  await expect(page.getByText("회의 메모", { exact: true })).toBeVisible();
});

test("AI 문장 복사 → 복사됨", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/components/toggle");
  await page.getByRole("button", { name: "English 문장 복사" }).click();
  await expect(
    page.getByRole("button", { name: "English 문장 복사" }),
  ).toHaveText("복사됨");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    'role="switch"',
  );
});

test("모드 전환: 시스템 설정을 따르고, 고른 모드는 새로고침해도 깜빡임 없이 유지", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const theme = () =>
    page.evaluate(() => document.documentElement.dataset.theme);
  expect(await theme()).toBe("dark");
  await page.getByRole("button", { name: "다크 모드" }).click();
  expect(await theme()).toBe("light");
  // 그리기 전에 적용되는지: HTML 해석 직후 값 확인
  await page.goto("/", { waitUntil: "commit" });
  await page.waitForFunction(() => document.body !== null);
  expect(await theme()).toBe("light");
  await expect(page.getByRole("button", { name: "다크 모드" })).toHaveAttribute(
    "aria-pressed",
    "false",
  );
});

test("움직임 줄이기면 영상 대신 정지 그림", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?c=all");
  await expect(page.locator("a[data-term] img").first()).toBeVisible();
  await expect(page.locator("video")).toHaveCount(0);
});

test("미리보기 영상은 화면에 보일 때만 재생", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 700 });
  await page.goto("/?c=all");
  const playing = (slug: string) =>
    page
      .locator(`a[data-term="${slug}"] video`)
      .evaluate((v: HTMLVideoElement) => !v.paused);
  await expect.poll(() => playing("toggle")).toBe(true);
  await expect.poll(() => playing("fade-up")).toBe(false);
});

for (const path of [
  "/",
  "/?c=all",
  "/components/toggle",
  "/components/snackbar",
  "/components/carousel",
  "/layout-patterns/header",
]) {
  test(`390 폭 가로 넘침 없음: ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      ),
    ).toBeLessThanOrEqual(0);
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

test("핵심 구조 요점은 기본으로 접혀 있고 눌러서 펼친다", async ({ page }) => {
  await page.goto("/components/toggle");
  const details = page
    .locator("details")
    .filter({ has: page.getByRole("heading", { name: "핵심 구조 요점" }) });
  await expect(details).not.toHaveAttribute("open", /.*/);
  await expect(details.getByText("접근성 속성")).toBeHidden();
  await details.locator("summary").click();
  await expect(details).toHaveAttribute("open", /.*/);
  await expect(details.getByText("접근성 속성")).toBeVisible();
});

test("라디오 버튼: 화살표 키로 옮기면 바로 하나만 선택", async ({ page }) => {
  await page.goto("/components/radio-button");
  const standard = page.getByRole("radio", { name: /일반 배송/ });
  await standard.focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("radio", { name: /빠른 배송/ })).toBeChecked();
  await expect(standard).not.toBeChecked();
});

test("세그먼트 컨트롤: 고르는 즉시 정렬이 바뀐다", async ({ page }) => {
  await page.goto("/components/segmented-control");
  await page.getByText("가격순", { exact: true }).click();
  await expect(page.getByRole("radio", { name: "가격순" })).toBeChecked();
  await expect(
    page
      .getByRole("list", { name: "정렬된 상품" })
      .getByRole("listitem")
      .first(),
  ).toContainText("컵받침");
});

test("알럿: 취소에 초점, 바깥을 눌러도 닫히지 않고 Esc는 취소", async ({
  page,
}) => {
  await page.goto("/components/alert");
  await page.getByRole("button", { name: "계정 삭제" }).click();
  const alert = page.getByRole("alertdialog", { name: "계정을 삭제할까요?" });
  await expect(alert).toBeVisible();
  await expect(alert.getByRole("button", { name: "취소" })).toBeFocused();
  await page.mouse.click(5, 5);
  await expect(alert).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(alert).toBeHidden();
  await expect(page.getByText("취소했어요")).toBeVisible();
});

test("팝오버: 버튼 아래에 열리고 Esc는 팝오버만 닫는다", async ({ page }) => {
  await page.goto("/?c=all");
  await card(page, "popover").click();
  const trigger = dialog(page).getByRole("button", { name: "보기 설정" });
  const pop = page.getByRole("dialog", { name: "보기 설정" });
  // 카드가 커지는 전환(320ms) 중에는 누르기가 창에 닿지 않으므로 열릴 때까지 다시 누른다
  await expect(async () => {
    if (!(await pop.isVisible())) await trigger.click();
    await expect(pop).toBeVisible({ timeout: 1000 });
  }).toPass();
  const [t, p] = [await trigger.boundingBox(), await pop.boundingBox()];
  expect(p!.y).toBeGreaterThan(t!.y + t!.height - 1);
  await page.keyboard.press("Escape");
  await expect(pop).toBeHidden();
  await expect(page).toHaveURL("/components/popover");
});

test("드로어: 메뉴를 고르면 닫히고 지금 페이지가 표시된다", async ({
  page,
}) => {
  await page.goto("/components/drawer");
  await page.getByRole("button", { name: "메뉴" }).click();
  const nav = page.getByRole("navigation", { name: "주요 메뉴" });
  await expect(nav).toBeVisible();
  await nav.getByRole("link", { name: "설정" }).click();
  await expect(nav).toBeHidden();
  await page.getByRole("button", { name: "메뉴" }).click();
  await expect(nav.getByRole("link", { name: "설정" })).toHaveAttribute(
    "aria-current",
    "page",
  );
});

test("캐러셀: 다음 버튼으로 넘기고 몇 번째인지 알린다", async ({ page }) => {
  await page.goto("/components/carousel");
  const carousel = page.getByRole("region", { name: "상품 사진" });
  await expect(carousel.getByRole("group", { name: "1 / 3" })).toBeVisible();
  await carousel.getByRole("button", { name: "다음 사진" }).click();
  await expect(carousel.getByRole("group", { name: "2 / 3" })).toBeVisible();
  await expect(carousel.getByRole("group", { name: "1 / 3" })).toBeHidden();
});

test("헷갈리는 UI 연결: 새 항목과 기존 항목이 서로 이어진다", async ({
  page,
}) => {
  for (const [from, to] of [
    ["/layout-patterns/hero", "헤더"],
    ["/layout-patterns/header", "히어로"],
    ["/motion/fade-up", "스태거"],
    ["/components/toast", "배너"],
    ["/components/modal", "다이얼로그"],
  ]) {
    await page.goto(from);
    const section = page.getByRole("region", { name: "헷갈릴 수 있는 UI" });
    await expect(
      section.getByRole("link", { name: `${to} 자세히 보기 →` }),
    ).toBeVisible();
    await expect(section.getByText("사전에 곧 추가돼요")).toHaveCount(0);
  }
});

for (const width of [1440, 390]) {
  test(`다이얼로그 ${width}: 모달이면 뒤 화면 버튼이 눌리지 않고, 모달리스면 눌리며 창이 안내를 가리지 않는다`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/components/dialog");
    // 상위-하위 도식과 비교표
    await expect(
      page.getByRole("figure").getByText("모달리스(비모달) 다이얼로그"),
    ).toBeVisible();
    await expect(
      page.getByRole("table").getByRole("rowheader", { name: "접근성" }),
    ).toBeVisible();

    const back = page.getByRole("button", { name: /뒤 화면 버튼/ });
    const win = page.getByRole("dialog", { name: "찾기" });
    const box = (await back.boundingBox())!;

    const note = page.locator("[data-note]");
    // 창이 안내 문구·뒤 화면 버튼을 가리지 않는다
    const apart = async () => {
      const [a, b2, c] = [
        (await win.boundingBox())!,
        (await note.boundingBox())!,
        (await back.boundingBox())!,
      ];
      for (const o of [b2, c])
        expect(
          a.x >= o.x + o.width ||
            o.x >= a.x + a.width ||
            a.y >= o.y + o.height ||
            o.y >= a.y + a.height,
        ).toBe(true);
    };

    await page.getByRole("button", { name: "모달로 열기" }).click();
    await expect(win).toBeVisible();
    await apart();
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await expect(back).toContainText("0번 눌림");
    await page.keyboard.press("Escape");
    await expect(win).toBeHidden();
    await expect(
      page.getByRole("button", { name: "모달로 열기" }),
    ).toBeFocused();

    await page.getByRole("button", { name: "모달리스로 열기" }).click();
    await expect(win).toBeVisible();
    await apart();
    await back.click();
    await expect(back).toContainText("1번 눌림");
    await expect(win).toBeVisible();
    await win.getByRole("textbox").press("Escape");
    await expect(win).toBeHidden();
  });
}

test("탭: 화살표로 옮기면 바로 패널이 바뀐다", async ({ page }) => {
  await page.goto("/components/tabs");
  const desc = page.getByRole("tab", { name: "설명" });
  await desc.focus();
  await page.keyboard.press("ArrowRight");
  const review = page.getByRole("tab", { name: "리뷰" });
  await expect(review).toBeFocused();
  await expect(review).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel", { name: "리뷰" })).toBeVisible();
  await page.keyboard.press("End");
  await expect(page.getByRole("tab", { name: "문의" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
});

test("툴팁: 초점이 가면 뜨고 Esc로 닫힌다", async ({ page }) => {
  await page.goto("/components/tooltip");
  const btn = page.getByRole("button", { name: "삭제" });
  await btn.focus();
  const tip = page.getByRole("tooltip", { name: "삭제" });
  await expect(tip).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(tip).toBeHidden();
  await expect(btn).toBeFocused();
});

test("햄버거 메뉴: 펼침 상태를 알리고 메뉴를 고르면 접힌다", async ({
  page,
}) => {
  await page.goto("/components/hamburger-menu");
  const btn = page.getByRole("button", { name: "메뉴" });
  await expect(btn).toHaveAttribute("aria-expanded", "false");
  await btn.click();
  await expect(btn).toHaveAttribute("aria-expanded", "true");
  await page
    .getByRole("navigation", { name: "예시 사이트 메뉴" })
    .getByRole("link", { name: "상품" })
    .click();
  await expect(btn).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByText("상품 페이지")).toBeVisible();
});

test("드롭다운: 고르지 않고 저장하면 오류, 고르면 저장", async ({ page }) => {
  await page.goto("/components/dropdown");
  await page.getByRole("button", { name: "저장" }).click();
  await expect(page.getByText("시·도를 골라 주세요")).toBeVisible();
  await page
    .getByRole("combobox", { name: "시·도" })
    .selectOption("부산광역시");
  await page.getByRole("button", { name: "저장" }).click();
  await expect(page.getByText("부산광역시로 저장했어요")).toBeVisible();
});

test("메뉴 버튼: ↓로 열고 화살표로 옮겨 실행, 상세 창 안에서 Esc는 메뉴만 닫는다", async ({
  page,
}) => {
  await page.goto("/?c=all");
  await card(page, "menu-button").click();
  const btn = dialog(page).getByRole("button", { name: "더보기" });
  await expect(async () => {
    await btn.focus();
    await expect(btn).toBeFocused({ timeout: 500 });
  }).toPass();
  await page.keyboard.press("ArrowDown");
  const menu = page.getByRole("menu", { name: "더보기" });
  await expect(
    menu.getByRole("menuitem", { name: "이름 바꾸기" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(btn).toBeFocused();
  await expect(page).toHaveURL("/components/menu-button");
  await page.keyboard.press("ArrowDown");
  await expect(
    menu.getByRole("menuitem", { name: "이름 바꾸기" }),
  ).toBeFocused();
  await page.keyboard.press("End");
  await expect(menu.getByRole("menuitem", { name: "삭제" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByText("'삭제'을(를) 실행했어요")).toBeVisible();
});

test("콤보박스: 글자로 거르고 화살표·Enter로 고른다", async ({ page }) => {
  await page.goto("/components/combobox");
  const input = page.getByRole("combobox", { name: "도시" });
  await input.fill("주");
  const list = page.getByRole("listbox", { name: "도시 추천" });
  await expect(list.getByRole("option")).toHaveCount(4); // 광주·전주·제주·청주
  await input.press("ArrowDown");
  await expect(input).toHaveAttribute("aria-activedescendant", /.+/);
  await input.press("Enter");
  await expect(input).toHaveValue("광주");
  await expect(list).toBeHidden();
});

test("아코디언: 여러 개를 함께 펼칠 수 있다", async ({ page }) => {
  await page.goto("/components/accordion");
  const q2 = page.getByRole("button", { name: "교환할 수 있나요?" });
  await expect(q2).toHaveAttribute("aria-expanded", "false");
  await q2.click();
  await expect(q2).toHaveAttribute("aria-expanded", "true");
  await expect(
    page.getByRole("button", { name: "배송은 얼마나 걸리나요?" }),
  ).toHaveAttribute("aria-expanded", "true");
  await expect(
    page.getByText("받은 날부터 7일 안에 교환할 수 있어요."),
  ).toBeVisible();
});

test("하단 탭바: 지금 구역이 aria-current로 표시된다", async ({ page }) => {
  await page.goto("/components/bottom-tab-bar");
  const nav = page.getByRole("navigation", { name: "예시 앱 주요 메뉴" });
  await nav.getByRole("link", { name: "주문" }).click();
  await expect(nav.getByRole("link", { name: "주문" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await expect(nav.getByRole("link", { name: "홈" })).not.toHaveAttribute(
    "aria-current",
    "page",
  );
});

test("미트볼 메뉴: 케밥과 같은 메뉴 버튼 동작이고 서로 연결된다", async ({
  page,
}) => {
  await page.goto("/components/meatball-menu");
  const btn = page.getByRole("button", { name: "회의록 더보기" });
  await expect(btn).toHaveAttribute("aria-haspopup", "menu");
  await btn.click();
  await expect(page.getByRole("menuitem", { name: "삭제" })).toBeVisible();
  await page.keyboard.press("Escape");
  const section = page.getByRole("region", { name: "헷갈릴 수 있는 UI" });
  await expect(
    section.getByRole("link", { name: "케밥 메뉴 자세히 보기 →" }),
  ).toBeVisible();
  await expect(section.getByText("사전에 곧 추가돼요")).toHaveCount(0);
});

test("모든 항목에 이름만 있는 헷갈리는 용어가 없다", async ({ request }) => {
  const txt = await (await request.get("/llms.txt")).text();
  const slugs = [...txt.matchAll(/\/md\/([a-z0-9-]+)\.md/g)].map((m) => m[1]);
  expect(slugs.length).toBe(442);
});

test("슬라이더·스테퍼: 키보드로 값을 바꾸고 끝값에서 멈춘다", async ({
  page,
}) => {
  await page.goto("/components/slider");
  const range = page.getByRole("slider", { name: "화면 밝기" });
  await range.focus();
  await page.keyboard.press("ArrowRight");
  await expect(range).toHaveValue("75");
  await page.keyboard.press("End");
  await expect(page.locator("output")).toHaveText("100%");

  await page.goto("/components/stepper");
  const spin = page.getByRole("spinbutton", { name: "아메리카노 수량" });
  await spin.focus();
  await page.keyboard.press("ArrowUp");
  await expect(spin).toHaveAttribute("aria-valuenow", "2");
  await expect(page.getByText("9,000원")).toBeVisible();
  await page.keyboard.press("End");
  await expect(spin).toHaveAttribute("aria-valuenow", "10");
  await expect(
    page.getByRole("button", { name: "수량 늘리기" }),
  ).toBeDisabled();
});

test("텍스트 필드·라벨: 떠날 때 오류를 알리고, 라벨을 누르면 칸에 초점이 간다", async ({
  page,
}) => {
  await page.goto("/components/text-field");
  const nick = page.getByRole("textbox", { name: "닉네임" });
  await nick.fill("가");
  await nick.press("Tab");
  await expect(nick).toHaveAttribute("aria-invalid", "true");
  await expect(nick).toHaveAccessibleDescription(/2자 이상 입력해 주세요/);

  await page.goto("/components/label");
  await page.getByText("받는 분 이름").click();
  await expect(
    page.getByRole("textbox", { name: "받는 분 이름" }),
  ).toBeFocused();
});

test("페이지네이션: 번호를 누르면 지금 쪽이 aria-current로 바뀌고 목록 제목으로 초점", async ({
  page,
}) => {
  await page.goto("/layout-patterns/pagination");
  const nav = page.getByRole("navigation", { name: "페이지" });
  await nav.getByRole("button", { name: "2쪽" }).click();
  await expect(nav.getByRole("button", { name: "2쪽" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await expect(page.getByRole("heading", { name: /공지 6–10/ })).toBeFocused();
  await nav.getByRole("button", { name: "9쪽" }).click();
  await expect(nav.getByRole("button", { name: "다음 쪽" })).toBeDisabled();
});

test("무한 스크롤: 끝까지 내리면 다음 묶음이 붙고 알린다", async ({ page }) => {
  await page.goto("/layout-patterns/infinite-scroll");
  const feed = page.getByRole("region", { name: "사진 피드 (스크롤)" });
  await expect(feed.getByRole("listitem")).toHaveCount(6);
  await feed.evaluate((el) => el.scrollTo(0, el.scrollHeight));
  await expect(feed.getByRole("listitem")).toHaveCount(12);
  await expect(
    page.getByRole("status").filter({ hasText: "6개 더 불러왔어요" }),
  ).toBeVisible();
});

test("앵커링: 기준을 바꿔 두 번 어림하면 두 답을 나란히 보여 준다", async ({
  page,
}) => {
  await page.goto("/ux-principles/anchoring");
  await page.getByRole("button", { name: "더 비쌀 것 같다" }).click();
  const guess = page.getByRole("textbox", { name: "그럼 얼마일 것 같나요?" });
  await expect(guess).toBeFocused();
  await guess.fill("190000");
  await page.getByRole("button", { name: "답하기" }).click();
  await page.getByRole("button", { name: "기준 바꿔서 다시" }).click();
  await expect(page.getByText("49,000원보다")).toBeVisible();
  await page.getByRole("button", { name: "더 쌀 것 같다" }).click();
  await guess.fill("70000");
  await guess.press("Enter");
  await expect(page.getByText("190,000원")).toBeVisible();
  await expect(page.getByText("70,000원")).toBeVisible();
});

test.describe("모션 놀이터: 선택한 값이 실제 애니메이션에 반영된다", () => {
  // 놀이터 무대는 하나(data-stage)
  const timings = (page: Page) =>
    page
      .locator("[data-stage]")
      .locator("li")
      .evaluateAll((lis) =>
        lis.map((li) => {
          const a = li.getAnimations().at(-1);
          const t = a?.effect?.getTiming();
          return {
            duration: t?.duration,
            delay: t?.delay,
            easing: t?.easing,
            from: (a?.effect as KeyframeEffect | undefined)?.getKeyframes()[0]
              ?.transform,
          };
        }),
      );

  test("페이드 업: 속도·이동 거리·이징을 고르면 바로 그 값으로 재생되고 현재 값이 보인다", async ({
    page,
  }) => {
    await page.goto("/motion/fade-up");
    await page.getByRole("combobox", { name: "속도" }).selectOption("2400");
    await page.getByRole("combobox", { name: "이동 거리" }).selectOption("8");
    await page.getByRole("combobox", { name: "이징" }).selectOption("linear");
    const mine = await timings(page);
    expect(
      mine.every(
        (m) =>
          m.duration === 2400 &&
          m.easing === "linear" &&
          m.from === "translateY(8px)",
      ),
    ).toBe(true);
    await expect(page.locator("[data-stage]")).toContainText(
      "2400ms · 8px · linear",
    );
  });

  test("놀이터에는 고른 값의 장면 하나만 있다(기준 비교 패널 없음)", async ({
    page,
  }) => {
    await page.goto("/motion/fade-in");
    await expect(page.locator("[data-stage]")).toHaveCount(1);
    await expect(page.getByText("기준", { exact: true })).toHaveCount(0);
  });

  test("스태거: 간격을 고르면 카드마다 그만큼 늦게 시작한다", async ({
    page,
  }) => {
    await page.goto("/motion/stagger");
    await page.getByRole("combobox", { name: "간격" }).selectOption("150");
    expect((await timings(page)).map((m) => m.delay)).toEqual([
      0, 150, 300, 450, 600, 750,
    ]);
  });

  test("움직임 줄이기 설정: 자동 재생은 없고, 누르면 실제 움직임을 보여 준다", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/motion/slide-up");
    expect((await timings(page)).every((m) => m.duration === undefined)).toBe(
      true,
    );
    await page.getByRole("button", { name: "다시 재생" }).click();
    const mine = await timings(page);
    expect(mine[0].duration).toBe(1200);
    expect(mine[0].from).toBe("translateY(110%)");
  });
  test("이즈 인·이즈 아웃: 고른 곡선이 그대로 재생된다", async ({ page }) => {
    // 애니메이션이 붙은 뒤에 읽는다(바로 읽으면 아직 비어 있을 수 있음)
    await page.goto("/motion/ease-in");
    await expect.poll(async () => (await timings(page))[0]?.easing).toBe("ease-in");
    await page.getByRole("combobox", { name: "이징" }).selectOption("linear");
    await page.getByRole("combobox", { name: "속도" }).selectOption("600");
    await expect.poll(async () => (await timings(page))[0]).toMatchObject({ duration: 600, easing: "linear" });
    await page.goto("/motion/ease-out");
    await expect.poll(async () => (await timings(page))[0]?.easing).toBe("ease-out");
  });

  test("마키: 한 바퀴 시간을 고르면 무한 반복 시간이 바뀌고, 멈춤 버튼으로 멈춘다(WCAG 2.2.2)", async ({
    page,
  }) => {
    await page.goto("/motion/marquee");
    await page
      .getByRole("combobox", { name: "한 바퀴 시간" })
      .selectOption("16000");
    const li = page.locator("[data-stage]").locator("li");
    expect(
      await li.evaluate((el) => {
        const t = el.getAnimations()[0].effect!.getTiming();
        return [t.duration, t.iterations];
      }),
    ).toEqual([16000, Infinity]);
    await page.getByRole("button", { name: "멈춤" }).click();
    expect(await li.evaluate((el) => el.getAnimations()[0].playState)).toBe(
      "paused",
    );
    await page.getByRole("button", { name: "계속 흐르게" }).click();
    expect(await li.evaluate((el) => el.getAnimations()[0].playState)).toBe(
      "running",
    );
    // 이음매용 복사본은 화면 낭독기에 읽히지 않는다
    await expect(li.locator('[aria-hidden="true"]')).toHaveCount(1);
  });

  test("카운트 업: 고른 시간·곡선으로 올라가 최종 숫자에 멈추고, 화면 낭독기에는 최종 숫자만", async ({
    page,
  }) => {
    await page.goto("/motion/count-up");
    await page.getByRole("combobox", { name: "속도" }).selectOption("600");
    await page.getByRole("combobox", { name: "이징" }).selectOption("linear");
    expect(await timings(page)).toMatchObject([
      { duration: 600, easing: "linear" },
    ]);
    const fig = page.locator("[data-stage]");
    await expect(fig.locator("[data-text]")).toHaveText("12,480");
    await expect(fig.locator(".sr-only")).toHaveText("12,480명");
  });

  test("타이핑 효과: 글자 간격을 고르면 글자 수 × 간격만큼 써지고 완성된 글이 남는다", async ({
    page,
  }) => {
    await page.goto("/motion/typing-effect");
    await page.getByRole("combobox", { name: "글자 간격" }).selectOption("30");
    expect((await timings(page))[0].duration).toBe(14 * 30);
    const fig = page.locator("[data-stage]");
    await expect(fig.locator("[data-text]")).toHaveText(
      "디자이너를 위한 용어 사전",
    );
  });

  // 무대 안 요소의 마지막 애니메이션 정보
  const anim = (page: Page, sel: string) =>
    page
      .locator("[data-stage]")
      .locator(sel)
      .first()
      .evaluate((el) => {
        const a = el.getAnimations().at(-1);
        const t = a?.effect?.getTiming();
        const k = (a?.effect as KeyframeEffect | undefined)?.getKeyframes();
        return {
          duration: t?.duration,
          delay: t?.delay,
          easing: t?.easing,
          fill: t?.fill,
          first: k?.[0]?.transform,
          last: k?.at(-1)?.transform,
          timeline: a?.timeline?.constructor.name,
        };
      });
  // linear(0, 0.35 …) 이징의 진행 값들(뒤에 붙는 % 위치는 뺀다)
  const points = (easing?: string) =>
    (easing ?? "")
      .replace(/^linear\(|\)$/g, "")
      .split(",")
      .map((p) => parseFloat(p));

  test("페이드 아웃: 고른 시간·곡선으로 사라지고 사라진 채 남는다", async ({ page }) => {
    await page.goto("/motion/fade-out");
    expect((await timings(page))[0].easing).toBe("ease-in");
    await page.getByRole("combobox", { name: "속도" }).selectOption("300");
    await page.getByRole("combobox", { name: "이징" }).selectOption("linear");
    expect(await anim(page, "li")).toMatchObject({ duration: 300, easing: "linear", fill: "forwards" });
  });

  test("크로스페이드: '새 화면 시작'을 고르면 새 화면이 그만큼 늦게 나타난다", async ({ page }) => {
    await page.goto("/motion/crossfade");
    await page.getByRole("combobox", { name: "속도" }).selectOption("600");
    expect((await timings(page)).map((m) => m.delay)).toEqual([0, 0]);
    await page.getByRole("combobox", { name: "새 화면 시작" }).selectOption("1");
    expect((await timings(page)).map((m) => m.delay)).toEqual([0, 600]);
    await expect(page.locator("[data-stage]")).toContainText("다 사라진 뒤");
  });

  test("스프링: 튕김 정도를 고르면 linear() 곡선이 바뀌고, 세게는 목표(1)를 넘는다", async ({ page }) => {
    await page.goto("/motion/spring");
    const pick = async (v: string) => {
      await page.getByRole("combobox", { name: "튕김 정도" }).selectOption(v);
      return (await timings(page))[0].easing;
    };
    const none = await pick("none");
    const strong = await pick("strong");
    expect(strong).toMatch(/^linear\(/);
    expect(Math.max(...points(none))).toBeLessThanOrEqual(1);
    expect(Math.max(...points(strong))).toBeGreaterThan(1.3);
    await page.getByRole("combobox", { name: "속도" }).selectOption("2400");
    expect((await timings(page))[0].duration).toBe(2400);
  });

  test("바운스: 세게는 바닥(1)에 여러 번 닿되 넘지 않고, 없음과 곡선이 다르다", async ({ page }) => {
    await page.goto("/motion/bounce");
    const strong = (await timings(page))[0].easing;
    const pts = points(strong);
    expect(Math.max(...pts)).toBeLessThanOrEqual(1);
    // 바닥에 닿았다가 다시 떠오르는 횟수(올라가다 내려가는 꺾임)
    const hops = pts.filter((p, i) => i > 0 && i < pts.length - 1 && p > pts[i - 1] && p > pts[i + 1]).length;
    expect(hops).toBeGreaterThanOrEqual(2);
    await page.getByRole("combobox", { name: "튕김 정도" }).selectOption("none");
    expect((await timings(page))[0].easing).not.toBe(strong);
  });

  test("스크램블 텍스트: 고른 시간 동안 뒤섞이다 완성된 글로 멈추고, 화면 낭독기에는 완성된 글만", async ({ page }) => {
    await page.goto("/motion/scramble-text");
    await page.getByRole("combobox", { name: "속도" }).selectOption("300");
    // 고른 뒤 새 애니메이션이 붙기까지 기다린다(바로 읽으면 이전 값·빈 값을 읽어 흔들렸다)
    await expect.poll(async () => (await timings(page))[0]?.duration).toBe(300);
    const fig = page.locator("[data-stage]");
    await expect(fig.locator("[data-text]")).toHaveText("DESIGN 용어 사전");
    await expect(fig.locator("[data-text]")).toHaveAttribute("aria-hidden", "true");
    await expect(fig.locator(".sr-only")).toHaveText("DESIGN 용어 사전");
  });

  test("공유 요소 전환: 상세 그림이 목록의 작은 자리에서 고른 시간·곡선으로 커진다", async ({ page }) => {
    await page.goto("/motion/shared-element-transition");
    await page.getByRole("combobox", { name: "속도" }).selectOption("600");
    await page.getByRole("combobox", { name: "이징" }).selectOption("ease-out");
    const a = await anim(page, "[data-to]");
    expect(a).toMatchObject({ duration: 600, easing: "ease-out", last: "none" });
    expect(a.first).toMatch(/translate\(.+\) scale\(/);
  });

  test("패럴랙스: 배경 속도를 고르면 스크롤 타임라인에 묶인 배경 이동량이 바뀐다", async ({ page }) => {
    await page.goto("/motion/parallax");
    await page.getByRole("combobox", { name: "배경 속도" }).selectOption("0.15");
    const slow = await anim(page, "[data-bg]");
    expect(slow.timeline).toBe("ScrollTimeline");
    expect(parseFloat(String(slow.last).replace("translateY(", ""))).toBeGreaterThan(100);
    await page.getByRole("combobox", { name: "배경 속도" }).selectOption("1");
    expect((await anim(page, "[data-bg]")).last).toBe("translateY(0px)");
    // 스크롤 상자는 키보드로도 굴릴 수 있다
    await expect(page.getByRole("region", { name: "패럴랙스 체험 스크롤 상자" })).toHaveAttribute("tabindex", "0");
  });

  test("스크롤 연동: 진행 막대는 스크롤 타임라인, 카드는 보이는 구간(뷰 타임라인)에 묶이고 이동 거리가 반영된다", async ({ page }) => {
    await page.goto("/motion/scroll-driven-animation");
    await page.getByRole("combobox", { name: "이동 거리" }).selectOption("8");
    expect(await anim(page, "[data-progress]")).toMatchObject({ timeline: "ScrollTimeline", first: "scaleX(0)", last: "scaleX(1)" });
    expect(await anim(page, "[data-reveal]")).toMatchObject({ timeline: "ViewTimeline", first: "translateY(8px)" });
  });
});

test("컨펌: 돌아가기에 초점, Esc는 돌아가기, 확정하면 결과를 알린다", async ({
  page,
}) => {
  await page.goto("/components/confirm");
  const open = page.getByRole("button", { name: "주문 확정" });
  await open.click();
  const dlg = page.getByRole("dialog", { name: "주문을 확정할까요?" });
  await expect(dlg).toHaveAccessibleDescription(/결제가 바로 진행돼요/);
  await expect(dlg.getByRole("button", { name: "돌아가기" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByText("주문 화면으로 돌아왔어요")).toBeVisible();
  await expect(open).toBeFocused();
  await open.click();
  await dlg.getByRole("button", { name: "주문 확정" }).click();
  await expect(page.getByText("주문을 확정했어요")).toBeVisible();
});

test("브레드크럼: 지금 페이지는 aria-current, 위 단계를 누르면 그 페이지 제목으로 초점", async ({
  page,
}) => {
  await page.goto("/components/breadcrumb");
  const nav = page.getByRole("navigation", { name: "이동 경로" });
  await expect(nav.getByText("전기포트")).toHaveAttribute(
    "aria-current",
    "page",
  );
  await nav.getByRole("button", { name: "가전", exact: true }).click();
  await expect(nav.getByText("가전", { exact: true })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await expect(nav.getByText("전기포트")).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "가전", exact: true }),
  ).toBeFocused();
});

test("칩·배지: 필터 칩을 켜면 결과 수가 바뀌고, 배지 수는 버튼 이름에 들어간다", async ({
  page,
}) => {
  await page.goto("/components/chip");
  const free = page.getByRole("button", { name: "무료 배송" });
  await free.click();
  await expect(free).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("status").filter({ hasText: "상품" })).toHaveText(
    "상품 3개",
  );
  await page.getByRole("button", { name: "오늘 도착" }).click();
  await expect(page.getByRole("status").filter({ hasText: "상품" })).toHaveText(
    "상품 2개",
  );

  await page.goto("/components/badge");
  await expect(page.getByRole("button", { name: "알림 3개" })).toBeVisible();
  await page.getByRole("button", { name: "100개 더" }).click();
  await expect(page.getByRole("button", { name: "알림 103개" })).toContainText(
    "99+",
  );
  await page.getByRole("button", { name: "모두 읽음" }).click();
  await expect(
    page.getByRole("button", { name: "알림", exact: true }),
  ).toBeVisible();
});

test("날짜 입력·피커: 없는 날짜는 틀린 칸을 알리고, 휠은 화살표로 고른다", async ({
  page,
}) => {
  await page.goto("/components/date-input");
  await page.getByRole("textbox", { name: "연" }).fill("1990");
  await page.getByRole("textbox", { name: "월" }).fill("2");
  await page.getByRole("textbox", { name: "일" }).fill("30");
  await page.getByRole("button", { name: "확인" }).click();
  await expect(
    page.getByRole("group", { name: "생년월일" }),
  ).toHaveAccessibleDescription(/실제로 있는 날짜/);
  await expect(page.getByRole("textbox", { name: "일" })).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await expect(page.getByRole("textbox", { name: "월" })).toBeFocused();
  await page.getByRole("textbox", { name: "일" }).fill("28");
  await page.getByRole("button", { name: "확인" }).click();
  await expect(page.getByText("1990년 2월 28일로 저장했어요")).toBeVisible();

  await page.goto("/components/picker");
  const hour = page.getByRole("listbox", { name: "시" });
  await hour.focus();
  await page.keyboard.press("ArrowDown");
  await expect(
    hour.getByRole("option", { name: "3", exact: true }),
  ).toHaveAttribute("aria-selected", "true");
  await expect(page.getByText("오후 3:30")).toBeVisible();
});

test("코치마크: 다음에 초점, Esc는 안내만 닫고 시작 버튼으로 초점을 돌려준다", async ({
  page,
}) => {
  await page.goto("/?c=all");
  await card(page, "coachmark").click();
  const start = page.getByRole("button", { name: "사용법 보기" });
  await start.click();
  const tip = page.getByRole("dialog", { name: "검색" });
  await expect(tip.getByRole("button", { name: "다음" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(tip.getByRole("button", { name: "건너뛰기" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(tip).toHaveCount(0);
  await expect(start).toBeFocused();
  await expect(page).toHaveURL(/\/components\/coachmark$/); // 상세 창은 그대로
});

test("UX 원리로 거르면 80개가 작은 분류(인지 편향·UX 법칙·기억·지각·게슈탈트 원리·주의·인지·상호작용 원리·접근성 원리·다크 패턴)로 나온다", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "분류" }).getByRole("button", { name: /^UX 원리/ }).click();
  await expect(page).toHaveURL("/?c=ux-principles");
  await expect(page.locator("a[data-term]")).toHaveCount(80);
  await expectGroup(page, "loss-aversion", "인지 편향");
  await expectGroup(page, "fitts-law", "UX 법칙");
  await expectGroup(page, "peak-end-rule", "기억·지각");
  await expectGroup(page, "proximity", "게슈탈트 원리");
  await expectGroup(page, "gestalt-principles", "게슈탈트 원리");
  await expectGroup(page, "cognitive-load", "주의·인지");
  await expectGroup(page, "visual-hierarchy", "주의·인지");
  await expectGroup(page, "serial-position-effect", "기억·지각");
  await expectGroup(page, "teslers-law", "UX 법칙");
  await expectGroup(page, "postels-law", "UX 법칙"); // T-19
  await expectGroup(page, "pareto-principle", "UX 법칙");
  await expectGroup(page, "halo-effect", "인지 편향");
  await expectGroup(page, "commitment-consistency", "인지 편향");
  await expectGroup(page, "usability-heuristics", "상호작용 원리");
  await expectGroup(page, "slips-and-mistakes", "상호작용 원리");
  await expectGroup(page, "pour", "접근성 원리");
  await expectGroup(page, "focus-visible", "접근성 원리");
  await expectGroup(page, "dark-pattern", "다크 패턴");
  await expectGroup(page, "confirmshaming", "다크 패턴");
  await expectGroup(page, "sludge", "다크 패턴");
});

test("힉의 법칙: 보기 수를 고르고 찾을 과일을 누르면 그 보기 수의 시간이 남는다", async ({
  page,
}) => {
  await page.goto("/ux-principles/hicks-law");
  await page.getByRole("combobox", { name: "보기 수" }).selectOption("2");
  await page.getByRole("button", { name: "시작", exact: true }).click();
  const target = (await page
    .locator("p", { hasText: "를 찾아 누르세요" })
    .locator("span")
    .textContent())!;
  const other = target === "사과" ? "배" : "사과";
  await page.getByRole("button", { name: other, exact: true }).click();
  await expect(
    page.getByRole("status").filter({ hasText: "아니에요" }),
  ).toBeVisible();
  await page.getByRole("button", { name: target, exact: true }).click();
  await expect(
    page.getByRole("status").filter({ hasText: "보기 2개에서" }),
  ).toBeVisible();
});

test("밀러의 법칙: 3초 본 숫자를 적으면 맞은 자리 수를 보여 준다", async ({
  page,
}) => {
  await page.goto("/ux-principles/millers-law");
  await page
    .getByRole("combobox", { name: "보여 주는 방식" })
    .selectOption("chunked");
  await page.getByRole("button", { name: "3초 보기" }).click();
  await expect(page.getByText("731-4082-596")).toBeVisible();
  const input = page.getByRole("textbox", {
    name: "방금 본 숫자를 기억나는 대로 적어 보세요",
  });
  await expect(input).toBeVisible({ timeout: 5000 });
  await input.fill("7314000000");
  await input.press("Enter");
  await expect(
    page.getByLabel("맞은 자리 수").getByText("5 / 10"),
  ).toBeVisible();
});

test("도허티 임계: 응답 지연을 고르면 그만큼 뒤에 결과와 응답 시간이 알려진다", async ({
  page,
}) => {
  await page.goto("/ux-principles/doherty-threshold");
  await page.getByRole("combobox", { name: "응답 지연" }).selectOption("3000");
  await expect(page.getByText("3초 — 기다린다고 느껴요")).toBeVisible();
  await page.getByRole("button", { name: "‘우산’ 검색" }).click();
  await expect(page.getByText("불러오는 중…")).toBeVisible({ timeout: 2000 });
  await expect(
    page.getByRole("status").filter({ hasText: /결과 3개 · 응답 3\.\d\d초/ }),
  ).toBeVisible({ timeout: 5000 });
});

test("디폴트 효과: 기본값을 '켜진 채'로 바꾸면 칸이 체크된 채 시작하고, 그대로 내면 그대로 뒀다고 알린다", async ({
  page,
}) => {
  await page.goto("/ux-principles/default-effect");
  const box = page.getByRole("checkbox", {
    name: "장기 기증 희망자로 등록합니다",
  });
  await expect(box).not.toBeChecked();
  await page.getByText("켜진 채 시작 (옵트아웃)").click();
  await expect(box).toBeChecked();
  await page.getByRole("button", { name: "신청하기" }).click();
  await expect(
    page
      .getByRole("status")
      .filter({ hasText: "등록 함 · 기본값을 그대로 뒀어요" }),
  ).toBeVisible();
});

test("목표 기울기 효과: 2칸 찍힌 카드는 17%에서 시작하고 도장을 찍으면 남은 잔 수가 준다", async ({
  page,
}) => {
  await page.goto("/ux-principles/goal-gradient-effect");
  await expect(page.getByLabel("도장 12칸 중 2칸 찍힘")).toBeVisible();
  await page.getByRole("button", { name: "커피 사기" }).click();
  await expect(
    page
      .getByRole("status")
      .filter({ hasText: "산 커피 1잔 · 무료까지 9잔 · 채운 비율 25%" }),
  ).toBeVisible();
  await page.locator("label", { hasText: "10칸 빈 카드" }).click();
  await expect(page.getByLabel("도장 10칸 중 0칸 찍힘")).toBeVisible();
});

test("만든 사람: 모든 페이지 바닥글에 GitHub 링크(새 탭)와 아이콘", async ({
  page,
  request,
}) => {
  for (const path of ["/", "/components/toggle"]) {
    await page.goto(path);
    const footer = page.getByRole("contentinfo");
    await expect(footer).toContainText("Made by Hyune91");
    for (const [name, href] of [
      ["GitHub", "https://github.com/hyune7142/uiux-dex"],
    ]) {
      const link = footer.getByRole("link", { name });
      await expect(link).toHaveAttribute("href", href);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  }
  for (const icon of ["/favicon.ico", "/icon.png", "/apple-icon.png"])
    expect((await request.get(icon)).status()).toBe(200);
  await page.goto("/");
  expect(await page.locator('link[rel="icon"]').count()).toBeGreaterThan(0);
  expect(await page.locator('link[rel="apple-touch-icon"]').count()).toBe(1);
  expect(await (await request.get("/llms.txt")).text()).toContain(
    "Made by Hyune91",
  );
});

test("레이아웃·패턴으로 거르면 72개(T-17 반영)가 나오고 새 작은 분류 '화면 유형'·'레이아웃 기초'가 보인다", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "분류" }).getByRole("button", { name: /^레이아웃·패턴/ }).click();
  await expect(page.locator("a[data-term]")).toHaveCount(72); // T-17: 묶음 1 레이아웃 기초 7 + 배치 2, 묶음 2 구역 4·흐름 2·화면 유형 1
  await expectGroup(page, "safe-area", "레이아웃 기초");
  await expectGroup(page, "empty-state", "화면 유형");
  await expectGroup(page, "masonry-layout", "배치");
  await expectGroup(page, "footer", "페이지 구역");
});

test("마스터-디테일: 좁은 화면에서 고르면 상세 제목으로, 목록으로 돌아오면 고른 메일로 초점", async ({ page }) => {
  await page.goto("/layout-patterns/list-detail");
  await page.getByText("좁은 화면", { exact: true }).click();
  await page.getByRole("button", { name: /민지/ }).click();
  await expect(page.getByRole("heading", { name: "주말 약속" })).toBeFocused();
  await page.getByRole("button", { name: "← 목록" }).click();
  const item = page.getByRole("button", { name: /민지/ });
  await expect(item).toBeFocused();
  await expect(item).toHaveAttribute("aria-current", "true");
});

test("빈 상태: 마지막 할 일을 지우면 빈 상태와 추가 버튼이 나오고, 버튼은 입력칸으로 초점을 보낸다", async ({ page }) => {
  await page.goto("/layout-patterns/empty-state");
  await expect(page.getByRole("heading", { name: "아직 할 일이 없어요" })).toBeVisible();
  const input = page.getByRole("textbox", { name: "새 할 일" });
  await input.fill("우유 사기");
  await input.press("Enter");
  await expect(page.getByRole("list", { name: "할 일" }).getByRole("listitem")).toHaveCount(1);
  await page.getByRole("button", { name: "우유 사기 지우기" }).click();
  await expect(page.getByRole("status").filter({ hasText: "할 일을 모두 지웠어요" })).toBeVisible();
  await page.getByRole("button", { name: "할 일 추가" }).click();
  await expect(input).toBeFocused();
});

test("온보딩: 다음으로 단계가 넘어가며 제목에 초점, 건너뛰면 홈과 '다시 보기'가 나온다", async ({ page }) => {
  await page.goto("/layout-patterns/onboarding");
  await expect(page.getByText("1 / 3", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "다음" }).click();
  await expect(page.getByRole("heading", { name: "알림을 받을까요?" })).toBeFocused();
  await expect(page.getByText("2 / 3", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "건너뛰기" }).click();
  await expect(page.getByRole("heading", { name: "홈", exact: true })).toBeFocused();
  await page.getByRole("button", { name: "시작 안내 다시 보기" }).click();
  await expect(page.getByRole("heading", { name: "관심 주제를 골라 주세요" })).toBeFocused();
});

test("맨 위로 버튼: 두 화면 넘게 내리면 나타나고, 누르면 맨 위로 가며 글 제목에 초점", async ({ page }) => {
  await page.goto("/components/back-to-top");
  const region = page.getByRole("region", { name: "도움말 긴 글 (스크롤)" });
  const btn = page.getByRole("button", { name: "↑ 맨 위로" });
  await expect(btn).toHaveCount(0);
  await region.evaluate((el) => el.scrollTo(0, el.scrollHeight));
  await expect(btn).toBeVisible();
  await btn.click();
  await expect(page.getByRole("heading", { name: "모아 도움말" })).toBeFocused();
  await expect.poll(() => region.evaluate((el) => el.scrollTop)).toBe(0);
  await expect(btn).toHaveCount(0);
});

test("사이드바·가로 스크롤: 접기 버튼이 레일로 바꾸고, 다음 버튼이 목록을 옆으로 민다", async ({ page }) => {
  await page.goto("/layout-patterns/sidebar-layout");
  const toggle = page.getByRole("button", { name: /사이드바 접기/ });
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await toggle.click();
  await expect(page.getByRole("button", { name: /사이드바 펼치기/ })).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByRole("link", { name: "주문" })).toBeVisible(); // 이름은 숨겨도 링크 이름은 남는다

  await page.goto("/layout-patterns/horizontal-scroll");
  const shelf = page.getByRole("region", { name: "최근 본 상품 (옆으로 스크롤)" });
  await expect(page.getByRole("button", { name: "이전 상품" })).toBeDisabled();
  await page.getByRole("button", { name: "다음 상품" }).click();
  await expect.poll(() => shelf.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
  await expect(page.getByRole("button", { name: "이전 상품" })).toBeEnabled();
});

test("검색창: 검색 영역에서 Enter로 찾으면 결과 수를 알리고, Esc는 검색어만 지운다", async ({ page }) => {
  await page.goto("/components/search-field");
  const search = page.getByRole("search");
  const box = search.getByRole("searchbox", { name: "용어 검색" });
  await box.fill("토");
  await box.press("Enter");
  await expect(page.getByRole("status").filter({ hasText: "결과" })).toHaveText("‘토’ 결과 2개");
  await expect(page.getByRole("list", { name: "검색 결과" }).getByRole("listitem")).toHaveCount(2);
  await box.press("Escape");
  await expect(box).toHaveValue("");
  await expect(box).toBeFocused();
});

test("파일 업로드: 고른 파일마다 진행이 차고, 너무 큰 파일은 이유를 보이며, 빼기로 뺀다", async ({ page }) => {
  await page.goto("/components/file-upload");
  await page.getByLabel("파일 선택").setInputFiles([
    { name: "견적서.pdf", mimeType: "application/pdf", buffer: Buffer.alloc(240 * 1024) },
    { name: "큰사진.png", mimeType: "image/png", buffer: Buffer.alloc(6 * 1024 * 1024) },
  ]);
  const files = page.getByRole("list", { name: "고른 파일" });
  await expect(files.getByRole("listitem")).toHaveCount(2);
  await expect(files).toContainText("5MB보다 커서 올릴 수 없어요");
  await expect(page.getByText("1개 모두 올렸어요.")).toBeVisible();
  await expect(files.getByRole("progressbar", { name: "견적서.pdf 올리기" })).toHaveAttribute("value", "100");
  await page.getByRole("button", { name: "큰사진.png 빼기" }).click();
  await expect(files.getByRole("listitem")).toHaveCount(1);
});

test("데이터 표: 정렬한 열에만 aria-sort가 붙고 행 순서가 바뀐다", async ({ page }) => {
  await page.goto("/components/data-table");
  const table = page.getByRole("table", { name: /이번 주 주문/ });
  const price = table.getByRole("columnheader", { name: /금액/ });
  const qty = table.getByRole("columnheader", { name: /수량/ });
  await expect(price).toHaveAttribute("aria-sort", "descending");
  await expect(table.getByRole("row").nth(1)).toContainText("원두");
  await qty.getByRole("button").click();
  await expect(qty).toHaveAttribute("aria-sort", "ascending");
  await expect(price).not.toHaveAttribute("aria-sort");
  await expect(table.getByRole("row").nth(1)).toContainText("텀블러");
  await qty.getByRole("button").click();
  await expect(qty).toHaveAttribute("aria-sort", "descending");
  await expect(table.getByRole("row").nth(1)).toContainText("컵받침");
});

test("별점·토글 버튼 그룹: 별점은 화살표로 바로 고르고, 토글 버튼은 여럿이 함께 눌린 채 남는다", async ({ page }) => {
  await page.goto("/components/star-rating");
  const group = page.getByRole("group", { name: "이 용어 사전은 어땠나요?" });
  await group.getByRole("radio", { name: "1점 별로예요" }).focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await expect(group.getByRole("radio", { name: "4점 좋아요" })).toBeChecked();
  await expect(group).toContainText("4점 — 좋아요");
  await expect(page.getByRole("img", { name: "평균 별점 5점 만점에 4.3점" })).toBeVisible();

  await page.goto("/components/toggle-button-group");
  const bold = page.getByRole("button", { name: "굵게" });
  const italic = page.getByRole("button", { name: "기울임" });
  await expect(bold).toHaveAttribute("aria-pressed", "true");
  await italic.click();
  await expect(italic).toHaveAttribute("aria-pressed", "true");
  await expect(bold).toHaveAttribute("aria-pressed", "true");
  await bold.click();
  await expect(bold).toHaveAttribute("aria-pressed", "false");
});

test("분할 버튼·스피드 다이얼·컨텍스트 메뉴: 메뉴를 키보드로 열어 실행하고 Esc는 메뉴만 닫는다", async ({ page }) => {
  await page.goto("/components/split-button");
  await page.getByRole("button", { name: "보내기", exact: true }).click();
  await expect(page.getByRole("status").filter({ hasText: "바로 보냈어요" })).toBeVisible();
  const caret = page.getByRole("button", { name: "보내기 옵션" });
  await caret.focus();
  await page.keyboard.press("ArrowDown");
  await expect(caret).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("menuitem", { name: "예약 보내기" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(caret).toBeFocused();
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(page).toHaveURL("/components/split-button");

  await page.goto("/components/speed-dial");
  const fab = page.getByRole("button", { name: "새로 만들기" });
  await fab.click();
  await expect(fab).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status").filter({ hasText: "'사진 메모'을(를) 새로 만들어요" })).toBeVisible();
  await expect(fab).toBeFocused();

  await page.goto("/components/context-menu");
  const row = page.getByRole("button", { name: "예산표.xlsx" });
  await row.click({ button: "right" });
  await expect(page.getByRole("menu", { name: "예산표.xlsx 메뉴" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(row).toBeFocused();
  await page.keyboard.press("Shift+F10");
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status").filter({ hasText: "'예산표.xlsx' — '삭제'을(를) 실행했어요" })).toBeVisible();
});

test("툴바: Tab은 한 번만 멈추고 화살표로 도구를 옮기며, 굵게는 눌린 상태로 남는다", async ({ page }) => {
  await page.goto("/components/toolbar");
  const bar = page.getByRole("toolbar", { name: "글 서식" });
  await expect(bar.locator('[tabindex="0"]')).toHaveCount(1);
  await bar.getByRole("button", { name: "굵게" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(bar.getByRole("button", { name: "기울임" })).toBeFocused();
  await page.keyboard.press("End");
  await expect(bar.getByRole("button", { name: "링크 넣기" })).toBeFocused();
  await page.keyboard.press("Home");
  await page.keyboard.press("Enter");
  await expect(bar.getByRole("button", { name: "굵게" })).toHaveAttribute("aria-pressed", "true");
  await expect(bar.locator('[tabindex="0"]')).toHaveCount(1);
});

test("스와이프 액션: 밀지 않아도 ⋯로 삭제를 드러내고, 지운 뒤 실행 취소로 돌아온다", async ({ page }) => {
  await page.goto("/components/swipe-actions");
  const list = page.getByRole("list", { name: "받은 메일" });
  await page.getByRole("button", { name: "택배 도착 알림 동작 보기" }).click();
  const del = list.getByRole("button", { name: "택배 도착 알림 삭제" });
  await expect(del).toBeFocused();
  await del.click();
  await expect(list).not.toContainText("택배 도착 알림");
  await expect(page.getByRole("status").filter({ hasText: "지웠어요" })).toBeVisible();
  await page.getByRole("button", { name: "실행 취소" }).click();
  await expect(list.getByRole("listitem").nth(1)).toContainText("택배 도착 알림");
  await expect(page.getByRole("button", { name: "택배 도착 알림 동작 보기" })).toBeFocused();
});

test("커맨드 팔레트: Ctrl+K로 열어 글자로 거르고 Enter로 실행하면 닫힌다", async ({ page }) => {
  await page.goto("/components/command-palette");
  await expect(page.getByRole("heading", { level: 1, name: "커맨드 팔레트" })).toBeVisible();
  await page.keyboard.press("Control+k");
  const box = page.getByRole("combobox", { name: "명령 이름" });
  await expect(box).toBeFocused();
  await box.fill("설정");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(box).toHaveAttribute("aria-activedescendant", /.+/);
  await box.press("Enter");
  await expect(page.getByRole("dialog", { name: "명령 검색" })).toBeHidden();
  await expect(page.getByRole("status").filter({ hasText: "'설정 열기'을(를) 실행했어요" })).toBeVisible();
});

test("라이트박스·사이드 시트: 크게 본 사진은 화살표로 넘기고, 닫으면 누른 곳으로 초점이 돌아온다", async ({ page }) => {
  await page.goto("/components/lightbox");
  const thumb = page.getByRole("button", { name: "눈 덮인 산봉우리 크게 보기" });
  await thumb.click();
  await expect(page.getByText("눈 덮인 산봉우리 · 2 / 4")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByText("초록 숲길 · 3 / 4")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(thumb).toBeFocused();

  await page.goto("/components/side-sheet");
  const row = page.getByRole("button", { name: /#1023 텀블러/ });
  await row.click();
  await expect(page.getByRole("dialog", { name: "주문 #1023" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(row).toBeFocused();
});

test("호버 카드: 초점이 가면 잠시 뒤 뜨고 Esc로 카드만 닫힌다", async ({ page }) => {
  await page.goto("/components/hover-card");
  const name = page.getByRole("link", { name: "@지민" });
  await name.focus();
  const profile = page.getByRole("link", { name: "프로필 보기" });
  await expect(profile).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(profile).toBeFocused(); // 카드 안 링크로 이어진다
  await page.keyboard.press("Escape");
  await expect(profile).toHaveCount(0);
  await expect(page).toHaveURL("/components/hover-card");
});

test("버튼·링크·복사 버튼: 버튼은 이 화면에서 일하고, 링크는 다른 항목으로 이동하며, 복사 버튼은 복사됨으로 바뀐다", async ({ page, context }) => {
  await page.goto("/components/button");
  await page.getByRole("button", { name: "주문하기" }).click();
  await expect(page.getByRole("button", { name: "주문하는 중…" })).toHaveAttribute("aria-disabled", "true");
  await expect(page.getByRole("status").filter({ hasText: "주문했어요" })).toBeVisible();

  await page.goto("/components/link");
  const big = page.getByRole("button", { name: "글자 크게" });
  await big.click();
  await expect(big).toHaveAttribute("aria-pressed", "true");
  await expect(page).toHaveURL("/components/link");
  await page.getByRole("region", { name: "직접 해 보기" }).getByRole("link", { name: "버튼 항목 보기" }).click();
  await expect(page).toHaveURL("/components/button");

  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/components/copy-button");
  await page.getByRole("button", { name: "링크 복사" }).click();
  await expect(page.getByRole("button", { name: "복사됨 ✓" })).toBeVisible();
  await expect(page.getByRole("status").filter({ hasText: "초대 링크를 복사했어요" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("https://moa.example/invite/7F3K");
});

const tryIt = (page: Page) => page.getByRole("region", { name: "직접 해 보기" });

test("텍스트 영역·비밀번호·인증번호: 글자 수를 세고, 보기로 드러내며, 6자리가 차면 바로 확인한다", async ({ page }) => {
  await page.goto("/components/textarea");
  const area = page.getByRole("textbox", { name: "문의 내용" });
  await area.fill("첫 줄\n둘째 줄");
  await expect(tryIt(page).getByText("8 / 200자")).toBeVisible();
  await area.fill("가".repeat(201));
  await expect(area).toHaveAttribute("aria-invalid", "true");

  await page.goto("/components/password-input");
  const pw = page.getByLabel("비밀번호", { exact: true });
  await pw.fill("sunny2026!");
  await expect(pw).toHaveAttribute("type", "password");
  await page.getByRole("button", { name: "보기" }).click();
  await expect(pw).toHaveAttribute("type", "text");
  await expect(tryIt(page).getByRole("status")).toHaveText("비밀번호가 글자로 보여요");
  await expect(page.getByRole("button", { name: "숨기기" })).toBeFocused();

  await page.goto("/components/otp-input");
  const otp = page.getByLabel("인증번호 6자리");
  await expect(otp).toHaveAttribute("autocomplete", "one-time-code");
  await otp.fill("111111");
  await expect(tryIt(page).getByRole("status")).toHaveText("번호가 맞지 않아요. 다시 넣어 주세요");
  await expect(otp).toHaveValue("");
  await otp.pressSequentially("123456");
  await expect(tryIt(page).getByRole("status")).toHaveText("확인됐어요");
});

test("태그 입력: Enter로 넣고 같은 태그는 막으며, 빈 칸 Backspace·× 버튼으로 뺀다", async ({ page }) => {
  await page.goto("/components/tag-input");
  const input = page.getByRole("textbox", { name: /태그/ });
  const tags = page.getByRole("list", { name: "넣은 태그" }).getByRole("listitem");
  await input.fill("모션");
  await input.press("Enter");
  await expect(tags).toHaveCount(3);
  await input.fill("디자인");
  await input.press("Enter");
  await expect(tryIt(page).getByRole("status")).toHaveText("'디자인'은(는) 이미 있는 태그예요");
  await input.fill("");
  await input.press("Backspace");
  await expect(tags).toHaveCount(2);
  await page.getByRole("button", { name: "디자인 태그 빼기" }).click();
  await expect(tags).toHaveCount(1);
  await expect(input).toBeFocused();
});

test("범위 슬라이더: 두 손잡이는 서로 넘지 못하고 화살표·PageUp으로 움직인다", async ({ page }) => {
  await page.goto("/components/range-slider");
  const lo = page.getByRole("slider", { name: "최소 가격" });
  const hi = page.getByRole("slider", { name: "최대 가격" });
  await lo.focus();
  await page.keyboard.press("End");
  await expect(lo).toHaveAttribute("aria-valuenow", "30");
  await page.keyboard.press("ArrowRight");
  await expect(lo).toHaveAttribute("aria-valuenow", "30");
  await page.keyboard.press("Tab");
  await expect(hi).toBeFocused();
  await page.keyboard.press("PageUp");
  await expect(hi).toHaveAttribute("aria-valuetext", "35만 원");
  await expect(lo).toHaveAttribute("aria-valuemax", "35");
});

test("색상 선택기·시간 입력: 견본은 화살표로 바로 고르고, 시간은 저장하면 말로 알려 준다", async ({ page }) => {
  await page.goto("/components/color-picker");
  await page.getByRole("radio", { name: "하늘색" }).focus();
  await page.keyboard.press("ArrowRight");
  const navy = page.getByRole("radio", { name: "남색" });
  await expect(navy).toBeFocused();
  await expect(navy).toHaveAttribute("aria-checked", "true");
  await expect(tryIt(page).getByRole("status")).toHaveText("고른 색: 남색");

  await page.goto("/components/time-input");
  await page.getByLabel("알람 시간").fill("08:30");
  await page.getByRole("button", { name: "저장" }).click();
  await expect(tryIt(page).getByRole("status")).toHaveText("오전 8시 30분에 울려요");
});

test("날짜 범위 선택: 키보드로 시작일·끝날을 고르면 기간과 박 수를 알린다", async ({ page }) => {
  await page.goto("/components/date-range-picker");
  const day24 = page.getByRole("gridcell", { name: "12월 24일 목요일" });
  await expect(day24).toHaveAttribute("tabindex", "0");
  await day24.focus();
  await page.keyboard.press("Enter");
  await expect(tryIt(page).getByRole("status")).toHaveText("체크아웃 날짜를 골라 주세요");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("gridcell", { name: "12월 26일 토요일" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(tryIt(page).getByRole("status")).toHaveText("12월 24일 ~ 12월 26일 · 2박");
  await expect(page.getByRole("gridcell", { name: "12월 25일 금요일" })).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("PageDown");
  await expect(tryIt(page).getByRole("heading", { name: "2027년 1월" })).toBeVisible();
  await expect(page.getByRole("gridcell", { name: "1월 26일 화요일" })).toBeFocused();
});

test("멀티 셀렉트·리스트박스: 열린 채로 여러 개를 고르고, 리스트박스는 화살표가 곧 고르기다", async ({ page }) => {
  await page.goto("/components/multi-select");
  const btn = page.getByRole("button", { name: /지역/ });
  await btn.focus();
  await page.keyboard.press("ArrowDown");
  await expect(btn).toHaveAttribute("aria-expanded", "true");
  const list = page.getByRole("listbox", { name: "지역" });
  await expect(list).toBeFocused();
  await expect(list).toHaveAttribute("aria-multiselectable", "true");
  await page.keyboard.press("Space");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Space");
  await expect(list.getByRole("option", { selected: true })).toHaveCount(2);
  await page.keyboard.press("Escape");
  await expect(btn).toBeFocused();
  await expect(btn).toHaveAccessibleName("지역 지역 2곳");
  await expect(page).toHaveURL("/components/multi-select");

  await page.goto("/components/listbox");
  const langs = page.getByRole("listbox", { name: "표시 언어" });
  await langs.focus();
  await page.keyboard.press("ArrowDown");
  await expect(langs.getByRole("option", { name: "English" })).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("End");
  await expect(tryIt(page).getByRole("status")).toHaveText("지금 언어: Tiếng Việt");
  await page.keyboard.press("e");
  await expect(tryIt(page).getByRole("status")).toHaveText("지금 언어: English");
});

test("정렬 가능한 목록: 끌지 않고 위로 버튼으로 옮기면 초점이 항목을 따라가고 맨 위에선 멈춘다", async ({ page }) => {
  await page.goto("/components/sortable-list");
  const up = page.getByRole("button", { name: "운동 30분 위로" });
  await up.click();
  await expect(page.getByRole("list", { name: /오늘 할 일/ }).getByRole("listitem").nth(1)).toContainText("운동 30분");
  await expect(up).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(tryIt(page).getByRole("status")).toHaveText("'운동 30분'을(를) 1번째로 옮겼어요");
  await expect(up).toBeFocused();
  await expect(up).toHaveAttribute("aria-disabled", "true");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("list", { name: /오늘 할 일/ }).getByRole("listitem").first()).toContainText("운동 30분");
});

test("리치 텍스트 편집기: 고른 글에 굵게를 적용하면 버튼이 눌린 상태가 되고 툴바는 화살표로 옮긴다", async ({ page }) => {
  await page.goto("/components/rich-text-editor");
  const editor = page.getByRole("textbox", { name: "공지 본문" });
  await editor.click();
  await page.keyboard.press("ControlOrMeta+a");
  const bar = page.getByRole("toolbar", { name: "글 서식" });
  const bold = bar.getByRole("button", { name: "굵게" });
  await bold.click();
  await expect(bold).toHaveAttribute("aria-pressed", "true");
  await expect(editor.locator("b, strong").first()).toContainText("다음 주");
  await bold.focus();
  await page.keyboard.press("ArrowRight");
  await expect(bar.getByRole("button", { name: "기울임" })).toBeFocused();
  await expect(bar.locator('[tabindex="0"]')).toHaveCount(1);
});

test("내비게이션 바·건너뛰기 링크: 화면이 바뀌면 위 줄 제목으로 초점, 건너뛰기는 메뉴를 건너 본문 제목으로", async ({ page }) => {
  await page.goto("/components/navigation-bar");
  await page.getByRole("button", { name: "박두리" }).click();
  await expect(tryIt(page).getByRole("heading", { name: "박두리" })).toBeFocused();
  await page.getByRole("button", { name: "뒤로" }).click();
  await expect(page.getByRole("button", { name: "박두리" })).toBeFocused();

  await page.goto("/components/skip-link");
  const skip = page.getByRole("link", { name: "본문 바로가기" });
  await skip.focus();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(tryIt(page).getByRole("heading", { name: "오늘의 추천 상품" })).toBeFocused();
  await expect(tryIt(page).getByRole("status")).toHaveText("본문으로 건너뛰었어요 — 메뉴 6개를 지나지 않았어요");
});

test("메가 메뉴·사이드 내비게이션: 펼침 버튼은 aria-expanded, Esc는 판만 닫고, 고른 링크에 aria-current", async ({ page }) => {
  await page.goto("/components/mega-menu");
  const cat = page.getByRole("button", { name: /카테고리/ });
  await cat.focus();
  await page.keyboard.press("Enter");
  await expect(cat).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "냉장고" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(cat).toHaveAttribute("aria-expanded", "false");
  await expect(cat).toBeFocused();
  await cat.click();
  await page.getByRole("link", { name: "소파" }).click();
  await expect(tryIt(page).getByRole("status")).toHaveText("'소파' 페이지로 옮겼어요 (체험)");

  await page.goto("/components/side-navigation");
  const nav = page.getByRole("navigation", { name: "관리 메뉴" });
  await expect(nav.getByRole("link", { name: "알림" })).toHaveAttribute("aria-current", "page");
  const group = nav.getByRole("button", { name: "설정" });
  await group.click();
  await expect(group).toHaveAttribute("aria-expanded", "false");
  await expect(nav.getByRole("link", { name: "계정" })).toBeHidden();
  await nav.getByRole("link", { name: "주문" }).click();
  await expect(nav.getByRole("link", { name: "주문" })).toHaveAttribute("aria-current", "page");
});

test("단계 표시기·페이지 표시점: 지금 단계는 aria-current=step, 끝낸 단계로 돌아가고, 점은 이름 있는 버튼", async ({ page }) => {
  await page.goto("/components/step-indicator");
  const steps = page.getByRole("navigation", { name: "주문 단계" });
  await expect(steps.locator('[aria-current="step"]')).toContainText("장바구니");
  await tryIt(page).getByRole("button", { name: "다음", exact: true }).click();
  await expect(tryIt(page).getByRole("heading", { name: "2/3단계 · 배송" })).toBeFocused();
  await expect(steps.locator('[aria-current="step"]')).toContainText("배송");
  await steps.getByRole("button", { name: "장바구니 (완료)" }).click();
  await expect(tryIt(page).getByRole("heading", { name: "1/3단계 · 장바구니" })).toBeFocused();

  await page.goto("/components/page-indicator");
  await page.getByRole("button", { name: "3번째 장" }).click();
  await expect(page.getByRole("button", { name: "3번째 장" })).toHaveAttribute("aria-current", "true");
  await expect(tryIt(page).getByText("3 / 5")).toBeVisible();
  await page.getByRole("button", { name: "다음 장" }).click();
  await expect(page.getByRole("button", { name: "4번째 장" })).toHaveAttribute("aria-current", "true");
});

test("목차: 링크를 누르면 그 구역 제목으로 초점이 가고, 글을 끝까지 내리면 마지막 구역이 강조된다", async ({ page }) => {
  await page.goto("/components/table-of-contents");
  const toc = page.getByRole("navigation", { name: "이 페이지 목차" });
  await toc.getByRole("link", { name: "배송비" }).click();
  await expect(tryIt(page).getByRole("heading", { name: "배송비" })).toBeFocused();
  await expect(toc.getByRole("link", { name: "배송비" })).toHaveAttribute("aria-current", "true");
  await page.getByRole("region", { name: "환불 안내 글" }).evaluate((b) => b.scrollTo({ top: b.scrollHeight }));
  await expect(toc.getByRole("link", { name: "돌려받는 때" })).toHaveAttribute("aria-current", "true");
});

test("메뉴바: Tab은 한 번만 멈추고, ←/→로 이름, ↓로 열고, 열린 채 →는 옆 메뉴, Esc는 이름으로", async ({ page }) => {
  await page.goto("/components/menubar");
  const bar = page.getByRole("menubar", { name: "글 편집기 메뉴" });
  await expect(bar.locator('[tabindex="0"]')).toHaveCount(1);
  await bar.getByRole("menuitem", { name: "파일" }).focus();
  await page.keyboard.press("ArrowRight");
  const edit = bar.getByRole("menuitem", { name: "편집" });
  await expect(edit).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(edit).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("menuitem", { name: "실행 취소" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("menuitem", { name: "글자 크게" })).toBeFocused();
  await page.keyboard.press("Escape");
  const view = bar.getByRole("menuitem", { name: "보기" });
  await expect(view).toBeFocused();
  await expect(view).toHaveAttribute("aria-expanded", "false");
  await page.keyboard.press("Enter");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(tryIt(page).getByRole("status")).toHaveText("'전체 화면'을(를) 실행했어요 (체험)");
  await expect(view).toBeFocused();
});

test("인라인 오류·콜아웃: 칸을 떠나면 고칠 방법을 칸에 잇고 고치면 지우며, 콜아웃은 늘 있는 안내 상자", async ({ page }) => {
  await page.goto("/components/inline-error");
  const email = page.getByRole("textbox", { name: "이메일" });
  await email.fill("hana");
  await page.keyboard.press("Tab");
  await expect(email).toHaveAttribute("aria-invalid", "true");
  await expect(email).toHaveAccessibleDescription(/이메일에 @를 넣어 주세요/);
  await email.fill("hana@mail.com");
  await expect(email).not.toHaveAttribute("aria-invalid", "true");
  await email.fill("");
  await page.getByRole("button", { name: "가입하기" }).click();
  await expect(email).toBeFocused();
  await expect(email).toHaveAccessibleDescription(/이메일을 넣어 주세요/);

  await page.goto("/components/callout");
  const note = tryIt(page).getByRole("note");
  await expect(note).toContainText("주의: 제출하면 고칠 수 없어요");
  await page.getByRole("radio", { name: "참고" }).check();
  await expect(note).toContainText("참고: 사진이 있으면 더 빨라요");
});

test("원형 진행 표시·상태 표시점: 처음엔 비율 없이 돌다가 100%까지 차고, 상태가 바뀌면 글로 알린다", async ({ page }) => {
  await page.goto("/components/circular-progress");
  await page.getByRole("button", { name: "올리기" }).click();
  const bar = page.getByRole("progressbar", { name: "사진 올리는 중" });
  await expect(bar).not.toHaveAttribute("aria-valuenow");
  await expect(bar).toHaveAttribute("aria-valuenow", "100", { timeout: 6000 });
  await expect(tryIt(page).getByRole("status")).toHaveText("다 올렸어요");

  await page.goto("/components/status-dot");
  await page.getByRole("button", { name: "결제 서버 상태 바꾸기" }).click();
  await expect(tryIt(page).getByRole("status")).toHaveText("결제 서버가 '점검 중'(으)로 바뀌었어요");
  await page.getByRole("checkbox", { name: "나쁜 예: 색 점만" }).check();
  await expect(page.getByRole("list", { name: "서버 상태" }).getByRole("listitem").first()).toHaveText(/결제 서버\s*점검 중/);
});

test("알림 센터: 종 이름에 안 읽은 수, 열면 첫 버튼으로, 읽으면 수가 줄고 Esc는 종으로 초점", async ({ page }) => {
  await page.goto("/components/notification-center");
  const bell = page.getByRole("button", { name: "알림, 안 읽음 3개" });
  await bell.click();
  await expect(bell).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("button", { name: "모두 읽음" })).toBeFocused();
  await page.getByRole("button", { name: /휴가 신청이 승인됐어요/ }).click();
  await expect(page.getByRole("button", { name: "알림, 안 읽음 2개" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "알림, 안 읽음 2개" })).toBeFocused();
  await expect(page.getByRole("dialog", { name: "알림" })).toHaveCount(0);
  await expect(page).toHaveURL("/components/notification-center");
});

test("트리 뷰: Tab 한 번, ↓/→로 폴더를 펼쳐 첫 자식으로, ←로 부모, Enter로 파일 열기, Home/End", async ({ page }) => {
  await page.goto("/components/tree-view");
  const tree = page.getByRole("tree", { name: "내 파일" });
  await expect(tree.locator('[tabindex="0"]')).toHaveCount(1);
  await tree.getByRole("treeitem", { name: "문서", exact: true }).focus();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  const photos = tree.getByRole("treeitem", { name: "사진", exact: true });
  await expect(photos).toBeFocused();
  await expect(photos).toHaveAttribute("aria-expanded", "false");
  await page.keyboard.press("ArrowRight");
  await expect(photos).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("ArrowRight");
  const trip = tree.getByRole("treeitem", { name: "여행.jpg" });
  await expect(trip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(trip).toHaveAttribute("aria-selected", "true");
  await expect(tryIt(page).getByRole("status")).toHaveText("'여행.jpg'을(를) 열었어요 (체험)");
  await page.keyboard.press("ArrowLeft");
  await expect(photos).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(photos).toHaveAttribute("aria-expanded", "false");
  await page.keyboard.press("End");
  await expect(tree.getByRole("treeitem", { name: "메모.txt" })).toBeFocused();
  await page.keyboard.press("Home");
  await expect(tree.getByRole("treeitem", { name: "문서", exact: true })).toBeFocused();
});

test("캘린더: 오늘에서 화살표로 날을 옮기고 Enter로 그날 일정을 펼친다", async ({ page }) => {
  await page.goto("/components/calendar");
  const grid = page.getByRole("grid", { name: "2026년 12월 일정" });
  const today = grid.getByRole("gridcell", { name: "12월 3일 목요일, 오늘, 일정 2개" });
  await expect(today).toHaveAttribute("aria-current", "date");
  await today.focus();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  const d15 = grid.getByRole("gridcell", { name: "12월 15일 화요일, 일정 3개" });
  await expect(d15).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(d15).toHaveAttribute("aria-selected", "true");
  await expect(tryIt(page).getByRole("status")).toHaveText("12월 15일 화요일, 일정 3개");
  await expect(tryIt(page).getByText("14:00 분기 발표")).toBeVisible();
  await page.keyboard.press("PageDown");
  await expect(page.getByRole("grid", { name: "2027년 1월 일정" }).getByRole("gridcell", { name: /^1월 15일/ })).toBeFocused();
});

test("칸반 보드: 끌기 대신 ▶ 버튼으로 옆 열에 옮기면 수가 바뀌고 초점이 카드를 따라간다", async ({ page }) => {
  await page.goto("/components/kanban-board");
  const todo = page.getByRole("list", { name: "할 일" });
  const doing = page.getByRole("list", { name: "진행 중" });
  await expect(todo.getByRole("listitem")).toHaveCount(2);
  await page.getByRole("button", { name: "'디자인 검토' 진행 중으로 옮기기" }).click();
  await expect(doing.getByText("디자인 검토")).toBeVisible();
  await expect(todo.getByRole("listitem")).toHaveCount(1);
  await expect(page.getByRole("button", { name: "'디자인 검토' 완료로 옮기기" })).toBeFocused();
  await expect(tryIt(page).getByRole("status")).toHaveText("'디자인 검토'을(를) 진행 중으로 옮겼어요");
  await page.keyboard.press("Enter");
  const last = page.getByRole("button", { name: "'디자인 검토' 뒤 열 없음" });
  await expect(last).toBeFocused();
  await expect(last).toHaveAttribute("aria-disabled", "true");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("list", { name: "완료" }).getByRole("listitem")).toHaveCount(2);
});

test("태그·통계 카드: 읽기 전용 태그는 Tab이 멈추지 않고, × 로 조건을 빼면 글이 늘며, 기간을 바꾸면 숫자가 바뀐다", async ({ page }) => {
  await page.goto("/components/tag");
  const posts = page.getByRole("list", { name: "글 목록" });
  await expect(posts.getByRole("button")).toHaveCount(0);
  await page.getByRole("button", { name: "모바일 태그 빼기" }).click();
  await expect(tryIt(page).getByRole("status")).toHaveText("'모바일' 태그를 뺐어요 — 글 2개");
  await expect(posts.locator("> li")).toHaveCount(2);

  await page.goto("/components/stat-card");
  const kpi = page.getByRole("list", { name: "핵심 지표" });
  await expect(kpi.getByRole("listitem").first()).toContainText("1,240만 원");
  await expect(kpi.getByRole("listitem").first()).toContainText("어제보다 12% 올랐어요");
  await page.getByRole("radio", { name: "이번 주" }).check();
  await expect(kpi.getByRole("listitem").first()).toContainText("7,980만 원");
  await expect(tryIt(page).getByRole("status")).toHaveText("이번 주 기준으로 바꿨어요");
});

test("코드 블록: 상자에 Tab으로 멈춰 이름이 읽히고, 코드 복사는 $ 없이 클립보드에 넣는다", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/components/code-block");
  const pre = tryIt(page).locator("pre");
  await expect(pre).toHaveAttribute("tabindex", "0");
  await expect(pre).toHaveAccessibleName("bash · 설치 명령어");
  await page.getByRole("button", { name: "줄 바꿈" }).click();
  await expect(page.getByRole("button", { name: "줄 바꿈" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "코드 복사" }).click();
  await expect(page.getByRole("button", { name: "복사됨 ✓" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("npm install pretendard\nnpx next dev --port 3000 --experimental-https --turbopack");
});

test("이미지 갤러리·카드·목록: 작은 사진에 aria-current, 카드 전체 누르기와 따로 눌리는 저장, 목록 줄 수 바꾸기", async ({ page }) => {
  await page.goto("/components/image-gallery");
  await page.getByRole("button", { name: "사진 3: 뒷모습" }).click();
  await expect(page.getByRole("button", { name: "사진 3: 뒷모습" })).toHaveAttribute("aria-current", "true");
  await expect(tryIt(page).getByRole("img", { name: "가방 뒷모습" })).toBeVisible();
  await expect(tryIt(page).getByText("사진 3 / 5 · 뒷모습")).toBeVisible();

  await page.goto("/components/card");
  const save = page.getByRole("button", { name: "저장", exact: true });
  await save.click();
  await expect(save).toHaveAttribute("aria-pressed", "true");
  await expect(tryIt(page).getByRole("status")).toHaveText("저장했어요");
  await tryIt(page).locator("article").click();
  await expect(tryIt(page).getByRole("status")).toHaveText("'경포 해변' 상세로 옮겼어요 (체험)");

  await page.goto("/components/list");
  const list = page.getByRole("list", { name: "연락처" });
  await expect(list.getByRole("listitem")).toHaveCount(4);
  await expect(list.getByText("010-1234-5678")).toBeVisible();
  await page.getByRole("radio", { name: "한 줄" }).check();
  await expect(list.getByText("010-1234-5678")).toHaveCount(0);
});

test("설명 목록·구분선·타임라인: 바꾸기 링크 이름에 대상, <hr> 개수, 새 기록이 위에 붙어 현재가 된다", async ({ page }) => {
  await page.goto("/components/description-list");
  await expect(tryIt(page).locator("dl dt")).toHaveCount(4);
  await page.getByRole("link", { name: "바꾸기 배송지" }).click();
  await expect(tryIt(page).getByRole("status")).toHaveText("'배송지'을(를) 바꾸러 가요 (체험)");

  await page.goto("/components/divider");
  const settings = page.getByRole("group", { name: "설정" });
  await expect(settings.getByRole("separator")).toHaveCount(2);
  await page.getByRole("radio", { name: "선 없이 여백만" }).check();
  await expect(settings.getByRole("separator")).toHaveCount(0);

  await page.goto("/components/timeline");
  const log = page.getByRole("list", { name: "배송 기록" });
  await page.getByRole("button", { name: "다음 소식 받기" }).click();
  await expect(log.getByRole("listitem").first()).toContainText("배송 출발");
  await expect(log.getByRole("listitem").first()).toHaveAttribute("aria-current", "step");
  await expect(tryIt(page).getByRole("status")).toHaveText("새 기록: 배송 출발");
});

test.describe("분류 탐색기 (T-06)", () => {
  const nav = (page: Page) => page.getByRole("navigation", { name: "분류" }); // 화면에 보이는 쪽만 잡힌다
  const cards = (page: Page) => page.locator("a[data-term]");
  const countOf = async (link: ReturnType<Page["locator"]>) => Number((await link.textContent())!.match(/\d+/)![0]);

  test("넓은 화면: 왼쪽 내비게이터에서 작은 분류를 고르면 그 묶음만, 개수·제목·알림이 맞는다", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    // 큰 분류는 처음에 접혀 있고 단추로 펼친다
    const compToggle = nav(page).getByRole("button", { name: /^컴포넌트/ });
    await expect(compToggle).toHaveAttribute("aria-expanded", "false");
    await expect(nav(page).getByRole("link", { name: /^입력 \d+$/ })).toHaveCount(0);
    await compToggle.click();
    await expect(compToggle).toHaveAttribute("aria-expanded", "true");
    await expect(page).toHaveURL("/?c=components");
    const input = nav(page).getByRole("link", { name: /^입력 \d+$/ });
    const n = await countOf(input);
    expect(n).toBeGreaterThan(0);
    await input.click();
    await expect(page).toHaveURL("/?c=components&s=input");
    await expect(cards(page)).toHaveCount(n);
    await expect(input).toHaveAttribute("aria-current", "true");
    await expect(nav(page).locator("[aria-current]")).toHaveCount(1); // 작은 분류를 고르면 큰 분류 줄은 표시하지 않는다
    await expect(page.getByRole("heading", { level: 2 })).toHaveText(/^컴포넌트/);
    await expect(page.getByRole("heading", { level: 3 })).toHaveText([`입력 ${n}`]);
    await expect(page.getByRole("status").filter({ hasText: "입력" })).toHaveText(`컴포넌트 › 입력 ${n}개`);
    // 내비게이터는 스크롤해도 붙어 있다
    await page.evaluate(() => scrollTo(0, 2000));
    await expect.poll(() => nav(page).evaluate((el) => el.getBoundingClientRect().top)).toBe(0);
    await expect(input).toBeInViewport();
    // 내려온 채 다른 작은 분류를 고르면 새 목록의 처음이 보인다
    await nav(page).getByRole("link", { name: /^버튼·실행/ }).click();
    await expect(page.getByRole("heading", { level: 3, name: /^버튼·실행/ })).toBeInViewport();
  });

  test("넓은 화면: '홈' 줄은 '전체' 위에 있고, 소개에서 현재 위치이며 누르면 거르기·검색어를 비우고 소개로 간다", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const home = nav(page).getByRole("link", { name: "홈", exact: true });
    const all = nav(page).getByRole("link", { name: /^전체/ });
    await expect(home).toHaveAttribute("aria-current", "true");
    await expect(home).toHaveAttribute("href", "/");
    expect((await home.boundingBox())!.y).toBeLessThan((await all.boundingBox())!.y);
    await expect(all).not.toHaveAttribute("aria-current");
    // 분류를 거르고 검색어를 넣은 뒤 홈 → 소개
    await page.goto("/?c=motion&q=%ED%8E%98%EC%9D%B4%EB%93%9C");
    await expect(home).not.toHaveAttribute("aria-current");
    await home.click();
    await expect(page).toHaveURL("/");
    await expect(page.getByRole("heading", { name: "이렇게 쓰세요" })).toBeVisible();
    await expect(home).toHaveAttribute("aria-current", "true");
    await expect(page.getByRole("searchbox", { name: "용어 검색" })).toHaveValue("");
    // 키보드: 목록에서 홈 줄에 초점을 옮겨 Enter
    await all.click();
    await expect(page).toHaveURL("/?c=all");
    await home.focus();
    await expect(home).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL("/");
    await expect(page.getByRole("heading", { name: "이렇게 쓰세요" })).toBeVisible();
  });

  test("Navigation API가 없는 브라우저(흉내)에서도 홈 줄·머리줄 로고를 누르면 소개로 바뀐다", async ({ page }) => {
    await page.addInitScript(() => Object.defineProperty(window, "navigation", { value: undefined, configurable: true }));
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/?c=motion&q=%ED%8E%98%EC%9D%B4%EB%93%9C");
    expect(await page.evaluate(() => (window as { navigation?: unknown }).navigation)).toBeUndefined();
    const intro = page.getByRole("heading", { name: "이렇게 쓰세요" });
    await expect(intro).toBeHidden();
    await nav(page).getByRole("link", { name: "홈", exact: true }).click();
    await expect(page).toHaveURL("/");
    await expect(intro).toBeVisible();
    await expect(page.locator("[data-sub] a[data-term]")).toHaveCount(0); // 소개에는 목록 카드가 없다
    await nav(page).getByRole("link", { name: /^전체/ }).click();
    await expect(page).toHaveURL("/?c=all");
    await page.getByRole("banner").getByRole("link", { name: "UI · UX Dex" }).click();
    await expect(page).toHaveURL("/");
    await expect(intro).toBeVisible();
    await page.goBack();
    await expect(page).toHaveURL("/?c=all");
    await expect(page.locator("[data-sub] a[data-term]")).toHaveCount(442);
  });

  test("좁은 화면(390): 큰 분류 칩을 고르면 둘째 줄에 작은 분류 칩이 나오고 넘침이 없다", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await expect(page.getByRole("list", { name: /작은 분류/ })).toHaveCount(0);
    await nav(page).getByRole("link", { name: /^컴포넌트/ }).click();
    const subs = page.getByRole("list", { name: "컴포넌트 작은 분류" });
    await expect(subs.getByRole("link", { name: /^전체/ })).toHaveAttribute("aria-current", "true");
    const action = subs.getByRole("link", { name: /^버튼·실행/ });
    const n = await countOf(action);
    await action.click();
    await expect(page).toHaveURL("/?c=components&s=action");
    await expect(cards(page)).toHaveCount(n);
    await expect(action).toHaveAttribute("aria-current", "true");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    // 검색창과 칩 두 줄이 붙은 영역이 화면의 4분의 1을 넘지 않는다
    const bar = await page.locator("form[role=search]").evaluate((f) => f.parentElement!.offsetHeight);
    expect(bar).toBeLessThanOrEqual(844 / 4);
  });

  test("좁은 화면: 공유 주소로 들어오면 끝쪽 작은 분류 칩도 보이게 스크롤된다", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/?c=motion&s=scroll");
    const chip = page.getByRole("list", { name: "모션 작은 분류" }).getByRole("link", { name: /^스크롤 효과/ });
    await expect
      .poll(() =>
        chip.evaluate((a) => {
          const r = a.getBoundingClientRect();
          const box = a.closest("ul")!.getBoundingClientRect();
          return r.left >= box.left - 1 && r.right <= box.right + 1;
        }),
      )
      .toBe(true);
  });

  test("주소: 공유·뒤로 가기·새로고침에서 거르기가 유지되고, 잘못된 값은 전체", async ({ page }) => {
    await page.goto("/?c=motion&s=easing");
    const easing = nav(page).getByRole("link", { name: /^이징/ });
    const n = await countOf(easing);
    await expect(cards(page)).toHaveCount(n);
    await expect(easing).toHaveAttribute("aria-current", "true");

    await nav(page).getByRole("button", { name: /^UX 원리/ }).click(); // 큰 분류 줄 = 펼치기 + 거르기
    await expect(page).toHaveURL("/?c=ux-principles");
    await expect(cards(page)).toHaveCount(80);
    await page.goBack();
    await expect(page).toHaveURL("/?c=motion&s=easing");
    await expect(cards(page)).toHaveCount(n);
    await page.goForward();
    await expect(cards(page)).toHaveCount(80);
    await page.reload();
    await expect(cards(page)).toHaveCount(80);
    await expect(nav(page).getByRole("button", { name: /^UX 원리/ })).toHaveAttribute("aria-current", "true");
    await expect(nav(page).getByRole("button", { name: /^UX 원리/ })).toHaveAttribute("aria-expanded", "true");

    await page.goto("/?c=nope&s=input");
    await expect(cards(page)).toHaveCount(442);
    await expect(nav(page).getByRole("link", { name: /^전체/ })).toHaveAttribute("aria-current", "true");
    await page.goto("/?c=motion&s=input"); // 다른 큰 분류의 작은 분류는 무시하고 큰 분류만
    await expect(cards(page)).toHaveCount(55);
  });

  test("상세 창을 열고 닫아도 거르기와 검색어가 남고 카드로 초점이 돌아온다", async ({ page }) => {
    await page.goto("/?c=components&s=input&q=%ED%86%A0");
    await expect(page.getByRole("searchbox", { name: "용어 검색" })).toHaveValue("토");
    await expect(page.getByRole("status")).toContainText("‘토’"); // 검색 데이터를 받아 거른 뒤
    const before = await cards(page).count();
    await card(page, "toggle").click();
    await expect(page).toHaveURL("/components/toggle");
    await expect(dialog(page)).toBeVisible();
    await expect(cards(page)).toHaveCount(before); // 창 뒤의 목록도 그대로
    await page.keyboard.press("Escape");
    await expect(page).toHaveURL("/?c=components&s=input&q=%ED%86%A0");
    await expect(cards(page)).toHaveCount(before);
    await expect(card(page, "toggle")).toBeFocused();
    await expect(nav(page).getByRole("link", { name: /^입력/ })).toHaveAttribute("aria-current", "true");
  });

  test("검색과 거르기를 함께: 개수는 검색 결과 기준, 결과 0개면 다른 분류 결과로 안내", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("searchbox", { name: "용어 검색" }).fill("토글");
    await expect(page).toHaveURL("/?q=%ED%86%A0%EA%B8%80");
    await expect(nav(page).getByRole("link", { name: /^전체/ })).toHaveText("전체 7");
    await expect(nav(page).getByRole("button", { name: /^모션/ })).toHaveText(/^모션\s*0$/);
    await nav(page).getByRole("button", { name: /^모션/ }).click();
    await expect(page).toHaveURL("/?c=motion&q=%ED%86%A0%EA%B8%80");
    await expect(page.getByText("모션에서 ‘토글’에 맞는 용어가 없어요")).toBeVisible();
    await expect(page.getByText("다른 분류에서 7개를 찾았어요.")).toBeVisible();
    await page.getByRole("button", { name: "전체에서 7개 보기" }).click();
    await expect(page).toHaveURL("/?q=%ED%86%A0%EA%B8%80");
    await expect(cards(page)).toHaveCount(7); // 버튼 그룹 설명의 '토글 그룹', 토글팁, 알약 모양 설명의 '토글의 홈', 선택됨 상태 요약의 '토글 버튼'도 걸린다
    await nav(page).getByRole("button", { name: /^컴포넌트/ }).click();
    await nav(page).getByRole("link", { name: /^입력/ }).click();
    await expect(cards(page)).toHaveCount(1); // 토글만 입력, 토글 버튼 그룹·툴바·버튼 그룹은 버튼·실행, 토글팁은 겹침 창
    await expect(card(page, "toggle")).toBeVisible();
  });

  test("키보드만으로 내비게이터를 옮겨 고르고, 초점 테두리가 보인다", async ({ page }) => {
    await page.goto("/");
    const all = nav(page).getByRole("link", { name: /^전체/ });
    await all.focus();
    await page.keyboard.press("Tab");
    const compToggle = nav(page).getByRole("button", { name: /^컴포넌트/ });
    await expect(compToggle).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(compToggle).toHaveAttribute("aria-expanded", "true");
    await expect(page).toHaveURL("/?c=components");
    await expect(compToggle).toBeFocused();
    await page.keyboard.press("Space"); // 이미 고른 분류는 접기만
    await expect(compToggle).toHaveAttribute("aria-expanded", "false");
    await expect(page).toHaveURL("/?c=components");
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    const input = nav(page).getByRole("link", { name: /^입력/ });
    await expect(input).toBeFocused();
    expect(await input.evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe("none");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL("/?c=components&s=input");
    await expect(input).toBeFocused();
    await expect(input).toHaveAttribute("aria-current", "true");
  });
});

test("데이트 피커: 모달이라 바깥을 누르면 값은 그대로 두고 닫힌다(APG 예제와 같음)", async ({ page }) => {
  await page.clock.setFixedTime(new Date(2026, 11, 24, 10));
  await page.goto("/components/date-picker");
  const input = page.getByRole("textbox", { name: "출발일" });
  await input.fill("2026-12-01");
  await page.getByRole("button", { name: "날짜 고르기" }).click();
  await expect(page.getByRole("dialog", { name: "출발일 고르기" })).toBeVisible();
  await page.getByRole("heading", { level: 1 }).click(); // 대화 상자 바깥
  await expect(page.getByRole("dialog", { name: "출발일 고르기" })).toHaveCount(0);
  await expect(input).toHaveValue("2026-12-01");
});

test("데이트 피커: 모달 달력은 오늘에 초점, Tab은 안에서 돌고, 화살표·PageDown·Shift+PageUp으로 옮기고 Enter면 칸에 넣고 버튼으로, Esc는 닫기만", async ({ page }) => {
  await page.clock.setFixedTime(new Date(2026, 11, 24, 10)); // 오늘을 고정해 시험이 날짜에 흔들리지 않게
  await page.goto("/components/date-picker");
  const open = page.getByRole("button", { name: "날짜 고르기" });
  await open.click();
  const cal = page.getByRole("dialog", { name: "출발일 고르기" });
  await expect(cal).toHaveAttribute("aria-modal", "true");
  const today = cal.getByRole("gridcell", { name: "12월 24일 목요일" });
  await expect(today).toBeFocused(); // 빈 칸이면 오늘
  expect(await today.evaluate((td) => getComputedStyle(td.firstElementChild!).outlineStyle)).not.toBe("none"); // 마우스로 열어도 보인다
  await expect(cal.locator("[aria-selected]")).toHaveCount(0); // 고르지 않은 칸엔 aria-selected 없음
  await page.keyboard.press("Tab");
  await expect(cal.getByRole("button", { name: "이전 달" })).toBeFocused(); // 모달이라 Tab이 안에서 돈다
  await page.keyboard.press("Shift+Tab");
  await expect(today).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("PageDown");
  await expect(cal.getByRole("heading", { name: "2027년 1월" })).toBeVisible();
  await expect(cal.getByRole("gridcell", { name: "1월 25일 월요일" })).toBeFocused();
  await page.keyboard.press("Shift+PageUp");
  await expect(cal.getByRole("gridcell", { name: "1월 25일 일요일" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(cal).toHaveCount(0);
  await expect(open).toBeFocused();
  await expect(page.getByRole("textbox", { name: "출발일" })).toHaveValue("2026-01-25");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("gridcell", { name: "1월 25일 일요일" })).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "출발일 고르기" })).toHaveCount(0);
  await expect(open).toBeFocused();
  await expect(page).toHaveURL(/\/components\/date-picker$/);
  // 없는 날을 쳐 두고 열면 오늘로
  await page.getByRole("textbox", { name: "출발일" }).fill("2026-02-30");
  await open.click();
  await expect(page.getByRole("gridcell", { name: "12월 24일 목요일" })).toBeFocused();
});

test("단계식 선택: ↓로 고르고 →·Enter로 다음 칸, 마지막 칸 Enter면 경로를 넣고 버튼으로, Esc는 판만 닫는다", async ({ page }) => {
  await page.goto("/components/cascader");
  const btn = page.getByRole("button", { name: /^지역/ });
  await btn.click();
  await expect(page.getByRole("listbox", { name: "시/도" })).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowRight");
  const gu = page.getByRole("listbox", { name: "시군구" });
  await expect(gu).toBeFocused();
  await expect(gu.getByRole("option", { name: "해운대구" })).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("listbox", { name: "동" })).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(gu).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(btn).toHaveAccessibleName("지역 부산 / 해운대구 / 중동");
  await expect(btn).toBeFocused();
  await expect(btn).toHaveAttribute("aria-expanded", "false");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("listbox", { name: "동" })).toBeFocused(); // 고른 경로로 다시 열린다
  await page.keyboard.press("Escape");
  await expect(btn).toBeFocused();
  await expect(page.getByRole("listbox", { name: "시/도" })).toHaveCount(0);
  await expect(page).toHaveURL(/\/components\/cascader$/);
});

test("이동 목록: Space·Shift+↓로 여럿 골라 Enter로 추가하면 옮겨 알리고 초점은 그대로, Ctrl+A 모두 고르기, Delete로 뺀다", async ({ page }) => {
  await page.goto("/components/transfer-list");
  const left = page.getByRole("listbox", { name: /고를 수 있는 열/ });
  const right = page.getByRole("listbox", { name: /보일 열/ });
  await expect(left).toHaveAttribute("aria-multiselectable", "true");
  await expect(page.getByRole("button", { name: "추가" })).toBeDisabled();
  await left.focus();
  await page.keyboard.press("Space");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Space");
  await expect(left.getByRole("option", { name: "고객 이름" })).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Shift+ArrowDown"); // 옮기며 고르기
  await expect(left.getByRole("option", { name: "상품명" })).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Enter");
  await expect(tryIt(page).getByRole("status")).toHaveText("3개를 '보일 열'에 추가했어요");
  await expect(left).toBeFocused(); // 초점은 원래 목록에
  await expect(right.getByRole("option")).toHaveText(["주문 번호", "주문일", "고객 이름", "상품명", "금액"]);
  await expect(left.getByRole("option", { name: "주문일" })).toHaveCount(0);
  await right.focus();
  await page.keyboard.press("Control+a");
  await expect(right.locator('[aria-selected="true"]')).toHaveCount(5);
  await page.keyboard.press("Control+a"); // 모두 골랐으면 모두 풀기
  await expect(right.locator('[aria-selected="true"]')).toHaveCount(0);
  await page.keyboard.press("Space");
  await page.keyboard.press("Delete");
  await expect(tryIt(page).getByRole("status")).toHaveText("1개를 뺐어요");
  await expect(right).toBeFocused();
  await expect(left.getByRole("option", { name: "주문 번호" })).toHaveCount(1);
});

test("트리 선택: 버튼이 나무 판을 열어 지금 폴더에 초점, →로 펼쳐 하위로, Enter면 경로를 넣고 닫으며 Esc는 판만 닫는다", async ({ page }) => {
  await page.goto("/components/tree-select");
  const btn = page.getByRole("button", { name: /^저장할 폴더/ });
  await expect(btn).toHaveAttribute("aria-haspopup", "tree");
  await btn.click();
  const tree = page.getByRole("tree", { name: "저장할 폴더" });
  await expect(tree.getByRole("treeitem", { name: "문서" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(tree.getByRole("treeitem", { name: "문서" })).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("ArrowRight");
  await expect(tree.getByRole("treeitem", { name: "업무" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(btn).toHaveAccessibleName("저장할 폴더 문서 / 업무");
  await expect(btn).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(tree.getByRole("treeitem", { name: "업무" })).toBeFocused();
  await expect(tree.getByRole("treeitem", { name: "업무" })).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Escape");
  await expect(tree).toHaveCount(0);
  await expect(btn).toBeFocused();
  await expect(page).toHaveURL(/\/components\/tree-select$/);
});

test("멘션 입력: @ 뒤 글자로 후보를 거르고, 초점은 칸에 둔 채 ↓·Enter로 넣으며, 없으면 없다고 알린다", async ({ page }) => {
  await page.goto("/components/mentions");
  const box = page.getByRole("textbox", { name: "댓글" });
  await box.click();
  await page.keyboard.type("확인 부탁해요 @김");
  const list = page.getByRole("listbox", { name: "언급할 팀원" });
  await expect(list.getByRole("option")).toHaveText(["@김하나", "@김민준"]);
  await page.keyboard.press("ArrowDown");
  const second = list.getByRole("option", { name: "@김민준" });
  await expect(second).toHaveAttribute("aria-selected", "true");
  await expect(box).toHaveAttribute("aria-activedescendant", (await second.getAttribute("id"))!);
  await expect(box).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(box).toHaveValue("확인 부탁해요 @김민준 ");
  await expect(list).toHaveCount(0);
  await page.keyboard.type("@없");
  await expect(tryIt(page).getByRole("status")).toHaveText("찾는 사람이 없어요");
  await page.keyboard.press("Escape");
  await expect(tryIt(page).getByRole("status")).toHaveText("");
  await expect(page).toHaveURL(/\/components\/mentions$/);
});

test("글자 수 세기: 남은 글자를 세고, 넘겨도 막지 않으며, 보내면 오류를 칸에 잇고, 문턱을 켜면 적을 땐 숨는다", async ({ page }) => {
  await page.goto("/components/character-count");
  const area = page.getByRole("textbox", { name: "신청 사유" });
  const count = page.locator("[data-count]");
  await area.fill("가".repeat(10));
  await expect(count).toHaveText("40자 남았어요");
  await area.fill("가".repeat(53));
  await expect(area).toHaveValue("가".repeat(53)); // 입력을 막지 않는다
  await expect(count).toHaveText("3자 넘었어요");
  await expect(area).toHaveAttribute("aria-invalid", "true");
  await expect(page.locator('[aria-live="polite"].sr-only')).toHaveText("3자 넘었어요"); // 멈춘 뒤에 읽힌다
  await page.getByRole("button", { name: "보내기" }).click();
  await expect(area).toHaveAccessibleDescription(/50자 이내로 줄여 주세요/);
  await area.fill("가".repeat(10));
  await page.getByRole("checkbox", { name: /문턱/ }).check();
  await expect(count).toHaveText("");
});

test("입력 덧붙임·필드셋: 덧붙임 글은 칸 설명으로 읽히고, 필드셋 체크를 켜면 묶음 안 칸이 한꺼번에 꺼진다", async ({ page }) => {
  await page.goto("/components/input-group");
  await expect(page.getByRole("textbox", { name: "홈페이지" })).toHaveAccessibleDescription("https://");
  await page.getByRole("textbox", { name: "쿠폰 코드" }).fill("WELCOME10");
  await page.getByRole("button", { name: "적용" }).click();
  await expect(tryIt(page).getByRole("status")).toHaveText("'WELCOME10' 쿠폰을 적용했어요 (체험)");

  await page.goto("/components/fieldset");
  await expect(page.getByRole("group", { name: "배송 방법" }).getByRole("radio")).toHaveCount(3);
  const address = page.getByRole("group", { name: "받는 주소" });
  await expect(address.getByRole("textbox", { name: "도로명 주소" })).toBeEnabled();
  await page.getByRole("checkbox", { name: "주문자 주소와 같아요" }).check();
  await expect(address.getByRole("textbox", { name: "도로명 주소" })).toBeDisabled();
  await expect(address.getByRole("textbox", { name: "상세 주소" })).toBeDisabled();
});

test("제자리 편집: 버튼으로 칸을 열어 Enter로 저장하면 글로 돌아와 버튼에 초점, Esc는 취소, 빈 값은 오류", async ({ page }) => {
  await page.goto("/components/inline-edit");
  const edit = page.getByRole("button", { name: "프로젝트 이름 바꾸기" });
  await edit.click();
  const input = page.getByRole("textbox", { name: "프로젝트 이름" });
  await expect(input).toBeFocused();
  await page.keyboard.type("봄 캠페인"); // 값 전체가 골라져 있어 바로 바뀐다
  await page.keyboard.press("Enter");
  await expect(tryIt(page).getByText("봄 캠페인", { exact: true })).toBeVisible();
  await expect(edit).toBeFocused();
  await expect(tryIt(page).getByRole("status")).toHaveText("저장했어요");
  await page.keyboard.press("Enter");
  await page.keyboard.type("버릴 이름");
  await page.keyboard.press("Escape");
  await expect(edit).toBeFocused();
  await expect(tryIt(page).getByText("봄 캠페인", { exact: true })).toBeVisible();
  await expect(page).toHaveURL(/\/components\/inline-edit$/);
  await edit.click();
  await input.fill("");
  await page.keyboard.press("Enter");
  await expect(input).toHaveAttribute("aria-invalid", "true");
  await expect(input).toHaveAccessibleDescription("이름을 적어 주세요");
});

test("버튼 그룹: role=group 안 버튼마다 Tab이 멈추고, 누르면 동작만 하고 눌린 상태가 없다", async ({ page }) => {
  await page.goto("/components/button-group");
  const group = page.getByRole("group", { name: "메일 동작" });
  const buttons = group.getByRole("button");
  await expect(buttons).toHaveText(["보관", "읽지 않음 표시", "삭제"]);
  await buttons.first().focus();
  await page.keyboard.press("Tab");
  await expect(group.getByRole("button", { name: "읽지 않음 표시" })).toBeFocused();
  await group.getByRole("button", { name: "삭제" }).click();
  await expect(tryIt(page).getByRole("status")).toHaveText("메일을 휴지통으로 옮겼어요 (체험)");
  for (const b of await buttons.all()) await expect(b).not.toHaveAttribute("aria-pressed", /.*/);
  // 헷갈리는 짝: 토글 버튼 그룹 ↔ 버튼 그룹, 피커 ↔ 데이트 피커
  await expect(page.getByRole("region", { name: "헷갈릴 수 있는 UI" }).getByRole("link", { name: "토글 버튼 그룹 자세히 보기 →" })).toBeVisible();
  await page.goto("/components/picker");
  await expect(page.getByRole("region", { name: "헷갈릴 수 있는 UI" }).getByRole("link", { name: "데이트 피커 자세히 보기 →" })).toBeVisible();
});

test("390 폭: 새 입력 조작 UI를 펼쳐도 가로로 넘치지 않는다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const inside = async () => {
    const r = (await tryIt(page).boundingBox())!;
    const widest = await tryIt(page).evaluate((s) => Math.max(...[...s.querySelectorAll("*")].map((e) => e.getBoundingClientRect().right)));
    expect(widest).toBeLessThanOrEqual(r.x + r.width + 1);
  };
  await page.goto("/components/date-picker");
  await page.getByRole("button", { name: "날짜 고르기" }).click();
  expect(await overflow()).toBeLessThanOrEqual(0);
  await inside();
  await page.goto("/components/cascader");
  await page.getByRole("button", { name: /^지역/ }).click();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("listbox", { name: "동" })).toBeVisible();
  expect(await overflow()).toBeLessThanOrEqual(0);
  await inside();
  for (const slug of ["transfer-list", "tree-select", "mentions", "character-count", "input-group", "fieldset", "inline-edit", "button-group"]) {
    await page.goto(`/components/${slug}`);
    expect(await overflow(), slug).toBeLessThanOrEqual(0);
    await inside();
  }
});

/* ───────── T-07 묶음 2: 피드백·겹침·탐색 ───────── */

test("백드롭: 창 뒤 막을 누르면 닫히고 여는 버튼으로 초점, Esc도 닫으며, 막 색을 없애도 막은 남는다", async ({ page }) => {
  await page.goto("/components/backdrop");
  const open = page.getByRole("button", { name: "메모 삭제" });
  await open.click();
  const dlg = page.getByRole("dialog", { name: "메모를 삭제할까요?" });
  await expect(dlg).toBeVisible();
  const backdrop = () => dlg.evaluate((d) => getComputedStyle(d, "::backdrop").backgroundColor);
  expect(await backdrop()).not.toBe("rgba(0, 0, 0, 0)");
  await dlg.click({ position: { x: 10, y: 10 } }); // 창 안 여백은 닫지 않는다
  await expect(dlg).toBeVisible();
  await page.mouse.click(5, 5); // 막
  await expect(dlg).toHaveCount(0);
  await expect(open).toBeFocused();
  await expect(tryIt(page).getByRole("status")).toHaveText("막을 눌러 닫았어요");
  await page.getByRole("checkbox", { name: "막 색 없애기" }).check();
  await open.click();
  expect(await backdrop()).toBe("rgba(0, 0, 0, 0)");
  await page.keyboard.press("Escape");
  await expect(dlg).toHaveCount(0);
  await expect(open).toBeFocused();
  await expect(tryIt(page).getByRole("status")).toHaveText("Esc로 닫았어요");
  await expect(page).toHaveURL(/\/components\/backdrop$/);
});

test("토글팁: 올리기만으로는 안 열리고, 눌러야 열려 Tab이 안으로 이어지며, Esc·다시 누르기·바깥 누르기로 닫힌다", async ({ page }) => {
  await page.goto("/components/toggletip");
  const btn = page.getByRole("button", { name: "보안 코드 설명" });
  const tip = tryIt(page).getByText("카드 뒷면 서명란 옆 숫자 3자리예요.");
  await btn.hover();
  await expect(tip).toBeHidden();
  await btn.click();
  await expect(btn).toHaveAttribute("aria-expanded", "true");
  await expect(tip).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "다른 카드 안내" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(tip).toBeHidden();
  await expect(btn).toBeFocused();
  await expect(page).toHaveURL(/\/components\/toggletip$/); // 상세 창은 그대로
  await page.keyboard.press("Space");
  await expect(tip).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(btn).toHaveAttribute("aria-expanded", "false");
  await btn.click();
  await tryIt(page).getByText(/ⓘ를 눌러야 열려요/).click(); // 바깥
  await expect(tip).toBeHidden();
});

test("미터: role=meter가 범위 안의 지금 값을 글로 알리고, 키 조작 없이 앱 동작으로만 바뀐다", async ({ page }) => {
  await page.goto("/components/meter");
  const meter = page.getByRole("meter", { name: "저장 공간" });
  await expect(meter).toHaveAttribute("aria-valuemin", "0");
  await expect(meter).toHaveAttribute("aria-valuemax", "64");
  await expect(meter).toHaveAttribute("aria-valuenow", "18");
  await expect(meter).not.toHaveAttribute("tabindex", /.*/);
  const add = page.getByRole("button", { name: "동영상 받기 +12GB" });
  await add.click();
  await add.click();
  await expect(meter).toHaveAttribute("aria-valuetext", "64GB 중 42GB 사용");
  await expect(tryIt(page).locator("[data-level]")).toHaveText("많이 썼어요");
  await add.click();
  await add.click();
  await expect(meter).toHaveAttribute("aria-valuenow", "64");
  await expect(add).toBeDisabled();
  await expect(tryIt(page).locator("[data-level]")).toHaveText("거의 찼어요");
  // 헷갈리는 짝: 진행 막대 ↔ 미터
  await page.goto("/components/progress-bar");
  await expect(page.getByRole("region", { name: "헷갈릴 수 있는 UI" }).getByRole("link", { name: "미터 자세히 보기 →" })).toBeVisible();
});

test("오류 요약: 빈 채 보내면 위에 오류를 모아 초점을 옮기고, 링크 Enter로 그 칸에 가며, 칸 곁에도 같은 글", async ({ page }) => {
  await page.goto("/components/error-summary");
  await page.getByRole("button", { name: "보내기" }).click();
  const summary = page.getByRole("region", { name: "문제가 있어요" });
  await expect(summary).toBeFocused();
  await expect(summary.getByRole("link")).toHaveText(["이름을 넣어 주세요", "이메일을 넣어 주세요"]);
  await expect(page.getByRole("textbox", { name: "이메일" })).toHaveAccessibleDescription("이메일을 넣어 주세요");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  const email = page.getByRole("textbox", { name: "이메일" });
  await expect(email).toBeFocused();
  await expect(page).toHaveURL(/\/components\/error-summary$/);
  await email.fill("mail");
  await page.getByRole("textbox", { name: "이름" }).fill("김하나");
  await page.getByRole("button", { name: "보내기" }).click();
  await expect(summary.getByRole("link")).toHaveText(["이메일에 @를 넣어 주세요"]);
  await email.fill("mail@example.com");
  await page.getByRole("button", { name: "보내기" }).click();
  await expect(summary).toHaveCount(0);
  await expect(tryIt(page).getByRole("status")).toHaveText("가입 신청을 보냈어요 (체험)");
});

test("쿠키 동의 배너: 받기를 누르면 확인 글(role=alert)로 초점, 숨기면 배너가 사라지고 다시 보기로 초점", async ({ page }) => {
  await page.goto("/components/cookie-banner");
  const banner = page.getByRole("region", { name: "체험 서비스의 쿠키" });
  await expect(banner.getByRole("button")).toHaveText(["분석 쿠키 받기", "분석 쿠키 거절"]);
  await banner.getByRole("button", { name: "분석 쿠키 거절" }).click();
  const done = banner.getByRole("alert");
  await expect(done).toHaveText("분석 쿠키를 거절했어요. 언제든 쿠키 설정을 바꿀 수 있어요.");
  await expect(done).toBeFocused();
  await banner.getByRole("button", { name: "쿠키 메시지 숨기기" }).click();
  await expect(banner).toHaveCount(0);
  const again = page.getByRole("button", { name: "배너 다시 보기" });
  await expect(again).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(banner.getByRole("button", { name: "분석 쿠키 받기" })).toBeFocused();
  await expect(page).toHaveURL(/\/components\/cookie-banner$/);
});

test("뒤로 가기 링크: 1단계엔 없고, 링크로 앞 쪽에 돌아가면 제목에 초점, 넣었던 값이 남아 있다", async ({ page }) => {
  await page.goto("/components/back-link");
  const back = tryIt(page).getByRole("link", { name: "뒤로" });
  await expect(back).toHaveCount(0);
  await page.getByRole("textbox", { name: "도로명 주소" }).fill("서울 중구 세종대로 110");
  await page.getByRole("button", { name: "다음" }).click();
  await page.getByRole("radio", { name: "퀵" }).check();
  await page.getByRole("button", { name: "다음" }).click();
  await expect(tryIt(page).locator("[data-summary]")).toHaveText("서울 중구 세종대로 110 · 퀵");
  await back.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "배송 방법을 골라 주세요" })).toBeFocused();
  await expect(page.getByRole("radio", { name: "퀵" })).toBeChecked();
  await back.click();
  await expect(page.getByRole("textbox", { name: "도로명 주소" })).toHaveValue("서울 중구 세종대로 110");
  await expect(back).toHaveCount(0);
  await expect(page).toHaveURL(/\/components\/back-link$/);
  // 헷갈리는 짝: 브레드크럼 ↔ 뒤로 가기 링크
  await page.goto("/components/breadcrumb");
  await expect(page.getByRole("region", { name: "헷갈릴 수 있는 UI" }).getByRole("link", { name: "뒤로 가기 링크 자세히 보기 →" })).toBeVisible();
});

test("언어 전환: 지금 언어는 aria-current 글, 다른 언어는 hreflang 링크이고, 누르면 그 언어 내용으로 바뀐다", async ({ page }) => {
  await page.goto("/components/language-switcher");
  const nav = page.getByRole("navigation", { name: "언어" });
  await expect(nav.locator('[aria-current="true"]')).toHaveText("한국어");
  await expect(nav.getByRole("link")).toHaveText(["English", "日本語"]);
  const en = nav.getByRole("link", { name: "English" });
  await expect(en).toHaveAttribute("hreflang", "en");
  await en.focus();
  await page.keyboard.press("Enter");
  const heading = tryIt(page).getByRole("heading", { name: "How to use" });
  await expect(heading).toBeFocused();
  await expect(heading.locator("..")).toHaveAttribute("lang", "en");
  await expect(nav.locator('[aria-current="true"]')).toHaveText("English");
  await expect(nav.getByRole("link")).toHaveText(["한국어", "日本語"]);
  await expect(page).toHaveURL(/\/components\/language-switcher$/);
});

test("디스클로저: 버튼 하나가 내용 하나를 Enter·Space로 펼치고 접으며, 아코디언과 서로 이어진다", async ({ page }) => {
  await page.goto("/components/disclosure");
  const btn = page.getByRole("button", { name: "생년월일을 왜 묻나요?" });
  const body = tryIt(page).getByText("나이에 따라 받을 수 있는 지원이 달라서 확인해요.", { exact: false });
  await expect(btn).toHaveAttribute("aria-expanded", "false");
  await expect(body).toBeHidden();
  await btn.focus();
  await page.keyboard.press("Enter");
  await expect(btn).toHaveAttribute("aria-expanded", "true");
  await expect(body).toBeVisible();
  await page.keyboard.press("Space");
  await expect(body).toBeHidden();
  await page.goto("/components/accordion");
  await expect(page.getByRole("region", { name: "헷갈릴 수 있는 UI" }).getByRole("link", { name: "디스클로저 자세히 보기 →" })).toBeVisible();
});

test("분할 조절 막대: separator에 초점, ←/→ 10%씩, Home은 접기, Enter는 되돌리기, End는 최대(70%), 끌어도 바뀐다", async ({ page }) => {
  await page.goto("/components/splitter");
  const bar = page.getByRole("separator", { name: "메일 목록" });
  const list = tryIt(page).getByRole("region", { name: "메일 목록" });
  await expect(bar).toHaveAttribute("aria-valuenow", "40");
  await expect(bar).toHaveAttribute("aria-orientation", "vertical");
  await bar.focus();
  await page.keyboard.press("ArrowRight");
  await expect(bar).toHaveAttribute("aria-valuenow", "50");
  await page.keyboard.press("Home");
  await expect(bar).toHaveAttribute("aria-valuenow", "0");
  await expect(list).toBeHidden();
  await page.keyboard.press("Enter");
  await expect(bar).toHaveAttribute("aria-valuenow", "50"); // 접기 전 자리로
  await page.keyboard.press("End");
  await page.keyboard.press("ArrowRight");
  await expect(bar).toHaveAttribute("aria-valuenow", "70");
  await page.keyboard.press("Enter");
  await expect(bar).toHaveAttribute("aria-valuenow", "0");
  await page.keyboard.press("Enter");
  await expect(bar).toHaveAttribute("aria-valuenow", "70");
  const box = (await bar.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x - 150, box.y + box.height / 2, { steps: 5 });
  await page.mouse.up();
  expect(Number(await bar.getAttribute("aria-valuenow"))).toBeLessThan(70);
  await expect(list).toBeVisible();
});

test("390 폭: 묶음 2 조작 UI를 펼쳐도 가로로 넘치지 않는다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const inside = async () => {
    const r = (await tryIt(page).boundingBox())!;
    const widest = await tryIt(page).evaluate((s) => Math.max(...[...s.querySelectorAll("*")].map((e) => e.getBoundingClientRect().right)));
    expect(widest).toBeLessThanOrEqual(r.x + r.width + 1);
  };
  await page.goto("/components/toggletip");
  await page.getByRole("button", { name: "보안 코드 설명" }).click();
  expect(await overflow()).toBeLessThanOrEqual(0);
  await inside();
  await page.goto("/components/error-summary");
  await page.getByRole("button", { name: "보내기" }).click();
  expect(await overflow()).toBeLessThanOrEqual(0);
  await inside();
  for (const slug of ["backdrop", "meter", "cookie-banner", "back-link", "language-switcher", "disclosure", "splitter"]) {
    await page.goto(`/components/${slug}`);
    expect(await overflow(), slug).toBeLessThanOrEqual(0);
    await inside();
  }
  // 분할 막대를 끝까지(End) 밀어도 본문 칸이 한 글자씩 끊기지 않을 폭(96px 이상)이 남는다
  await page.getByRole("separator", { name: "메일 목록" }).focus();
  const bar = page.getByRole("separator", { name: "메일 목록" });
  await expect(bar).toHaveAttribute("aria-valuemax", "50"); // 좁은 화면이라 최댓값을 낮춘다
  await page.keyboard.press("End");
  await expect(bar).toHaveAttribute("aria-valuenow", "50");
  expect((await tryIt(page).locator("[data-split-body]").boundingBox())!.width).toBeGreaterThanOrEqual(95);
  const ratio = await tryIt(page).getByRole("region", { name: "메일 목록" }).evaluate((l) => l.getBoundingClientRect().width / l.parentElement!.clientWidth);
  expect(Math.abs(ratio - 0.5)).toBeLessThan(0.02); // 알리는 값과 실제 폭이 맞다
});

/* ───────── T-07 묶음 3: 콘텐츠 ───────── */

const related = (page: Page, name: string) =>
  expect(page.getByRole("region", { name: "헷갈릴 수 있는 UI" }).getByRole("link", { name: `${name} 자세히 보기 →`, exact: true })).toBeVisible();

test("트리 표: 줄에서 →로 펼치고 다시 →로 칸에 들어가며, 닫힌 줄의 ←는 움직이지 않고, 칸의 ←는 줄로", async ({ page }) => {
  await page.goto("/components/tree-grid");
  const grid = page.getByRole("treegrid", { name: "프로젝트 파일" });
  const row = (name: string) => grid.getByRole("row", { name: new RegExp(`^${name} `) });
  await expect(row("기획")).toHaveAttribute("tabindex", "0");
  await expect(row("기획")).toHaveAttribute("aria-expanded", "true");
  await expect(row("요구사항.pdf")).toHaveAttribute("aria-level", "2");
  await expect(row("요구사항.pdf")).not.toHaveAttribute("aria-expanded", /.*/);
  await row("기획").focus();
  await page.keyboard.press("ArrowDown");
  await expect(row("요구사항.pdf")).toBeFocused();
  await page.keyboard.press("ArrowLeft"); // 하위 줄 없는 줄 — 그대로(APG, 트리 뷰와 다름)
  await expect(row("요구사항.pdf")).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("ArrowLeft");
  await expect(row("기획")).toHaveAttribute("aria-expanded", "false");
  await expect(row("요구사항.pdf")).toHaveCount(0);
  await page.keyboard.press("ArrowDown");
  await expect(row("디자인")).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(row("디자인")).toHaveAttribute("aria-expanded", "true");
  await expect(row("아이콘")).toHaveAttribute("aria-setsize", "2");
  await page.keyboard.press("ArrowRight");
  await expect(row("디자인").getByRole("gridcell").first()).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(row("디자인").getByRole("gridcell", { name: "폴더" })).toBeFocused();
  await page.keyboard.press("ArrowDown"); // 칸이면 같은 열 아래 칸
  await expect(row("아이콘").getByRole("gridcell", { name: "폴더" })).toBeFocused();
  await page.keyboard.press("End");
  await expect(row("아이콘").getByRole("gridcell", { name: "1개 항목" })).toBeFocused();
  await page.keyboard.press("Home");
  await page.keyboard.press("ArrowLeft");
  await expect(row("아이콘")).toBeFocused();
  await page.keyboard.press("End");
  await expect(row("README.md")).toBeFocused();
  await page.keyboard.press("Control+Home");
  await expect(row("기획")).toBeFocused();
  await page.goto("/components/tree-view");
  await related(page, "트리 표");
});

test("차트: 제목·부제로 핵심을 알리고, 막대마다 이름, ←/→·Home/End로 막대를 옮기면 값 글이 바뀐다", async ({ page }) => {
  await page.goto("/components/chart");
  const plot = page.getByRole("group", { name: "지난주 걸음 수" });
  await expect(tryIt(page).getByText("목요일이 12,400걸음으로 가장 많았어요")).toBeVisible();
  await expect(plot.getByRole("img")).toHaveCount(7);
  const thu = plot.getByRole("img", { name: "목요일 12,400걸음" });
  await expect(thu).toHaveAttribute("tabindex", "0");
  await thu.focus();
  await page.keyboard.press("ArrowRight");
  await expect(plot.getByRole("img", { name: "금요일 9,800걸음" })).toBeFocused();
  await expect(tryIt(page).getByText("금요일 9,800걸음", { exact: true })).toBeVisible();
  await page.keyboard.press("End");
  await expect(plot.getByRole("img", { name: "일요일 5,600걸음" })).toBeFocused();
  await page.keyboard.press("Home");
  await expect(plot.getByRole("img", { name: "월요일 6,200걸음" })).toBeFocused();
  await page.keyboard.press("Tab"); // 막대 묶음은 Tab 한 번
  await expect(plot.getByRole("img", { name: "화요일 8,400걸음" })).not.toBeFocused();
  await page.goto("/components/stat-card");
  await related(page, "차트");
});

test("키보드 키 표시: <kbd>로 키를 보이고, 연습 칸에서 단축키를 누르면 그 줄을 알리며, Mac이면 Cmd", async ({ page }) => {
  await page.goto("/components/kbd");
  await expect(tryIt(page).locator("kbd")).toHaveCount(6);
  const box = page.getByRole("textbox", { name: "단축키 연습 칸" });
  await box.focus();
  await page.keyboard.press("Control+k");
  await expect(tryIt(page).getByRole("status")).toHaveText("Ctrl + K — 검색 열기 (체험)");
  await page.keyboard.press("Shift+?");
  await expect(tryIt(page).getByRole("status")).toHaveText("Shift + ? — 단축키 도움말 (체험)");
  await page.getByRole("radio", { name: "Mac" }).check();
  await expect(tryIt(page).locator("kbd").first()).toHaveText("Cmd");
  await box.focus();
  await page.keyboard.press("Meta+Enter");
  await expect(tryIt(page).getByRole("status")).toHaveText("Cmd + Enter — 메시지 보내기 (체험)");
  await page.goto("/components/code-block");
  await related(page, "키보드 키 표시");
});

test("동영상 재생기: controls와 한국어 자막 트랙, 자막 버튼이 트랙을 끄고 켜며, 대본을 펼친다", async ({ page }) => {
  await page.goto("/components/video-player");
  const video = tryIt(page).locator("video");
  await expect(video).toHaveAttribute("controls", "");
  await expect(video).not.toHaveAttribute("autoplay", /.*/);
  await expect(video).toHaveAccessibleName("토스트 사용법");
  const track = video.locator("track");
  await expect(track).toHaveAttribute("kind", "captions");
  await expect(track).toHaveAttribute("srclang", "ko");
  expect((await page.request.get("/captions/toast.vtt")).ok()).toBe(true);
  const cc = page.getByRole("button", { name: "자막" });
  await expect(cc).toHaveAttribute("aria-pressed", "true");
  await cc.press("Enter");
  await expect(cc).toHaveAttribute("aria-pressed", "false");
  expect(await video.evaluate((v: HTMLVideoElement) => v.textTracks[0].mode)).toBe("hidden");
  await cc.press("Space");
  expect(await video.evaluate((v: HTMLVideoElement) => v.textTracks[0].mode)).toBe("showing");
  await tryIt(page).getByText("대본 보기").click();
  await expect(tryIt(page).getByText("토스트가 저절로 사라져요.")).toBeVisible();
  await page.goto("/components/lightbox");
  await related(page, "동영상 재생기");
});

test("인용문: blockquote에 cite 주소, 출처는 blockquote 바깥 figcaption, 줄 안 인용은 <q>", async ({ page }) => {
  await page.goto("/components/quote");
  const bq = tryIt(page).locator("blockquote");
  await expect(bq).toHaveAttribute("cite", /developer\.mozilla\.org/);
  await expect(bq).not.toContainText("MDN,");
  await expect(tryIt(page).locator("figure > figcaption")).toContainText("MDN,");
  await page.getByRole("radio", { name: "줄 안 인용 <q>" }).check();
  await expect(tryIt(page).locator("q")).toBeVisible();
  await expect(tryIt(page).locator("blockquote")).toHaveCount(0);
  await page.goto("/components/callout");
  await related(page, "인용문");
});

test("첨부 파일: 올리는 중은 끝나면 정보로 바뀌고, 실패는 이유 글과 다시 시도, 빼면 다음 카드로 초점(없으면 입력칸)", async ({ page }) => {
  await page.goto("/components/attachment");
  await expect(tryIt(page).getByText("연결이 끊겨 올리지 못했어요")).toBeVisible();
  await expect(tryIt(page).getByText("JPG · 3.1MB")).toBeVisible(); // 64% → 100%
  await page.getByRole("button", { name: "계약서 스캔.png 다시 시도" }).click();
  await expect(tryIt(page).getByText("PNG · 1.8MB")).toBeVisible();
  await page.getByRole("button", { name: "견적서.pdf 빼기" }).click();
  await expect(page.getByRole("button", { name: "현장 사진.jpg 열기" })).toBeFocused();
  await expect(tryIt(page).getByRole("status")).toHaveText("견적서.pdf을(를) 뺐어요");
  await page.getByRole("button", { name: "계약서 스캔.png 빼기" }).click();
  await expect(page.getByRole("button", { name: "현장 사진.jpg 열기" })).toBeFocused(); // 마지막이면 앞 카드로
  await page.getByRole("button", { name: "현장 사진.jpg 빼기" }).click();
  await expect(page.getByRole("textbox", { name: "메시지" })).toBeFocused();
  await page.goto("/components/file-upload");
  await related(page, "첨부 파일");
});

test("채팅 말풍선: role=log 대화에 Enter로 보내면 내 말풍선이 붙고 초점은 입력칸, 입력 중 뒤 답이 온다", async ({ page }) => {
  await page.goto("/components/chat-bubble");
  const log = page.getByRole("log", { name: "상담 대화" });
  await expect(log.getByText("나: 주문한 물건이 아직 안 왔어요.")).toHaveCount(1);
  const input = page.getByRole("textbox", { name: "메시지" });
  await input.fill("A-2048이에요.");
  await input.press("Enter");
  await expect(log.locator("p").filter({ hasText: "A-2048이에요." })).toContainText("나:");
  await expect(input).toBeFocused();
  await expect(input).toHaveValue("");
  await expect(log.getByText("상담원: 확인해 볼게요. 잠시만 기다려 주세요.")).toBeVisible();
  await page.goto("/components/tooltip");
  await related(page, "채팅 말풍선");
});

test("댓글: 시간은 지금 기준(<time datetime>), 답글을 누르면 그 아래 입력칸, 달면 새 답글로 초점, 좋아요는 aria-pressed", async ({ page }) => {
  await page.clock.setFixedTime(new Date(2026, 10, 24, 10)); // 지금을 고정해 시험이 시각에 흔들리지 않게
  await page.goto("/components/comment");
  const first = page.getByRole("article", { name: "김도윤" });
  const t = first.locator("time").first();
  await expect(t).toHaveText("2시간 전");
  await expect(t).toHaveAttribute("datetime", new Date(2026, 10, 24, 8).toISOString());
  const like = first.getByRole("button", { name: /^좋아요/ }).first();
  await like.click();
  await expect(like).toHaveAttribute("aria-pressed", "true");
  await expect(like).toHaveText("좋아요 4");
  const reply = first.getByRole("button", { name: "답글" }).first();
  await reply.click();
  await expect(reply).toHaveAttribute("aria-expanded", "true");
  const box = page.getByRole("textbox", { name: "김도윤 님에게 답글" });
  await expect(box).toBeFocused();
  await box.fill("저도 찬성해요!");
  await page.getByRole("button", { name: "답글 달기" }).click();
  const mine = first.getByRole("article", { name: "나" });
  await expect(mine).toBeFocused();
  await expect(mine.locator("time")).toHaveText("방금");
  await page.goto("/components/timeline");
  await related(page, "댓글");
});

test("QR 코드: 예시 그림이라고 밝히고, 크기를 키우며, 같은 주소 링크와 복사 버튼이 있다", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/components/qr-code");
  const img = page.getByRole("img", { name: /QR 코드 \(예시 그림/ });
  await expect(img).toHaveAttribute("width", "120");
  await page.getByRole("radio", { name: "크게 200px" }).check();
  await expect(img).toHaveAttribute("width", "200");
  await expect(tryIt(page).getByRole("link", { name: "example.com/app" })).toHaveAttribute("href", "https://example.com/app");
  await page.getByRole("button", { name: "주소 복사" }).click();
  await expect(tryIt(page).getByRole("status")).toHaveText("주소를 복사했어요");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("https://example.com/app");
  await page.goto("/components/link");
  await related(page, "QR 코드");
});

test("하이라이트: 찾은 낱말을 <mark>로 칠하고 수를 알리며, 없으면 없다고 한다", async ({ page }) => {
  await page.goto("/components/highlight");
  const marks = tryIt(page).locator("[data-passage] mark");
  await expect(marks).toHaveCount(3);
  await expect(tryIt(page).getByRole("status")).toHaveText("'버튼' 3곳");
  const q = page.getByRole("searchbox", { name: "본문에서 찾기" });
  await q.fill("링크");
  await expect(marks).toHaveCount(1);
  await q.fill("없는말");
  await expect(marks).toHaveCount(0);
  await expect(tryIt(page).getByRole("status")).toHaveText("맞는 곳이 없어요");
  await page.goto("/components/search-field");
  await related(page, "하이라이트");
});

test("390 폭: 묶음 3 조작 UI를 펼쳐도 가로로 넘치지 않는다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const inside = async () => {
    const r = (await tryIt(page).boundingBox())!;
    const widest = await tryIt(page).evaluate((s) => Math.max(...[...s.querySelectorAll("*")].map((e) => e.getBoundingClientRect().right)));
    expect(widest).toBeLessThanOrEqual(r.x + r.width + 1);
  };
  await page.goto("/components/qr-code");
  await page.getByRole("radio", { name: "크게 200px" }).check();
  expect(await overflow()).toBeLessThanOrEqual(0);
  await inside();
  await page.goto("/components/tree-grid");
  await page.getByRole("row", { name: /^디자인 / }).click();
  await page.getByRole("row", { name: /^아이콘 / }).click();
  expect(await overflow()).toBeLessThanOrEqual(0);
  await inside();
  for (const slug of ["chart", "kbd", "video-player", "quote", "attachment", "chat-bubble", "comment", "highlight"]) {
    await page.goto(`/components/${slug}`);
    expect(await overflow(), slug).toBeLessThanOrEqual(0);
    await inside();
  }
});

// T-08 묶음 1: 화면 유형 11개
const lp = (slug: string) => `/layout-patterns/${slug}`;
const said = (page: Page, text: string | RegExp) => expect(tryIt(page).getByRole("status").filter({ hasText: text })).toBeVisible();

test("로그인 화면: 단계별이면 '계속' 뒤 비밀번호 칸에 초점, 틀리면 무엇이 틀렸는지 가리지 않는 같은 문구", async ({ page }) => {
  await page.goto(lp("login-screen"));
  const box = tryIt(page);
  await expect(box.getByLabel("비밀번호 (예시 값)")).toHaveCount(0);
  await box.getByLabel("아이디 (예시 값)").press("Enter");
  await expect(box.getByLabel("비밀번호 (예시 값)")).toBeFocused();
  await box.getByText("틀리게", { exact: true }).click();
  await box.getByRole("button", { name: "로그인" }).click();
  await expect(box.getByRole("alert")).toHaveText(/아이디 또는 비밀번호가 맞지 않아요/);
  await box.getByRole("link", { name: "아이디 바꾸기" }).click();
  await expect(box.getByLabel("아이디 (예시 값)")).toBeFocused();
  await box.getByText("한 번에", { exact: true }).click();
  await expect(box.getByLabel("비밀번호 (예시 값)")).toBeVisible();
  await expect(box.getByLabel("아이디 (예시 값)")).toHaveAttribute("readonly", "");
  await related(page, "비밀번호 입력");
});

test("랜딩 페이지: 페이지 전체와 히어로 구역을 번갈아 밝히고, 히어로와 연결된다", async ({ page }) => {
  await page.goto(lp("landing-page"));
  await expect(tryIt(page).getByText("랜딩 페이지 = 머리줄부터 푸터까지")).toBeVisible();
  await tryIt(page).getByText("히어로 구역만", { exact: true }).click();
  await expect(tryIt(page).getByText("히어로 = 그 페이지 맨 위의 구역 하나.")).toBeVisible();
  await tryIt(page).getByRole("link", { name: "무료로 시작하기" }).click();
  await said(page, "가입 화면으로 가요");
  await related(page, "히어로");
});

test("오류 페이지: 404·문제 발생·점검·종료로 본문만 바뀌고, 점검·종료는 지금 기준 내일 9시를 알린다", async ({ page }) => {
  await page.clock.setFixedTime(new Date(2026, 10, 25, 15)); // 11월 25일(수) 오후 3시
  await page.goto(lp("error-page"));
  const box = tryIt(page);
  await expect(box.getByRole("heading", { name: "페이지를 찾을 수 없어요" })).toBeVisible();
  await expect(box.getByRole("navigation", { name: "주 메뉴(예시)" })).toBeVisible();
  await box.getByText("문제 발생", { exact: true }).click();
  await expect(box.getByRole("heading", { name: "죄송합니다. 서비스에 문제가 있어요" })).toBeVisible();
  await box.getByText("점검·종료", { exact: true }).click();
  await expect(box.getByText(/11월 26일 \(목\) 오전 9시부터 다시 쓸 수 있어요/)).toBeVisible();
  await expect(box.getByRole("navigation", { name: "주 메뉴(예시)" })).toBeVisible();
  await related(page, "빈 상태");
});

test("설정 화면: 바꾸면 저장 막대가 나오고, 버리면 원래 값·저장하면 새 값으로 남으며 초점은 제목으로", async ({ page }) => {
  await page.goto(lp("settings-screen"));
  const box = tryIt(page);
  const news = box.getByRole("checkbox", { name: "새 글 소식 받기" });
  await expect(box.getByText("저장하지 않은 변경이 있어요")).toHaveCount(0);
  await news.press("Space");
  await expect(news).not.toBeChecked();
  await expect(box.getByText("저장하지 않은 변경이 있어요")).toBeVisible();
  await box.getByRole("button", { name: "버리기" }).click();
  await expect(news).toBeChecked();
  await expect(box.getByRole("heading", { name: "설정" })).toBeFocused();
  await said(page, "변경을 버렸어요");
  await box.getByRole("radio", { name: "다크" }).check();
  await box.getByRole("button", { name: "저장" }).click();
  await said(page, "설정을 저장했어요");
  await expect(box.getByRole("radio", { name: "다크" })).toBeChecked();
  await expect(box.getByText("저장하지 않은 변경이 있어요")).toHaveCount(0);
  await related(page, "토글");
});

test("목록 화면: 거르면 개수를 알리고 목록이 줄며, 보기를 카드로 바꿔도 항목은 그대로", async ({ page }) => {
  await page.goto(lp("list-screen"));
  const box = tryIt(page);
  const list = box.getByRole("list", { name: "텀블러 목록" });
  await expect(list.getByRole("listitem")).toHaveCount(6);
  await box.getByText("재고 있음 4", { exact: true }).click();
  await said(page, "재고 있음 4개");
  await expect(list.getByRole("listitem")).toHaveCount(4);
  await box.getByText("카드", { exact: true }).click();
  await expect(list.getByRole("listitem")).toHaveCount(4);
  await list.getByRole("link", { name: /모아 텀블러 350ml/ }).click();
  await said(page, "‘모아 텀블러 350ml’ 상세 화면으로 가요");
  await related(page, "카드 그리드");
  await related(page, "데이터 표");
});

test("상세 화면: 브레드크럼은 지금 위치를 표시하고, 품절 색이면 담기를 막고, 담으면 알린다", async ({ page }) => {
  await page.goto(lp("detail-screen"));
  const box = tryIt(page);
  await expect(box.getByRole("navigation", { name: "브레드크럼" }).getByText("모아 텀블러 350ml")).toHaveAttribute("aria-current", "page");
  const add = box.getByRole("button", { name: "장바구니 담기" });
  await box.getByRole("radio", { name: "파랑" }).check();
  await expect(add).toBeDisabled();
  await box.getByRole("radio", { name: "흰색" }).press("ArrowDown");
  await box.getByRole("radio", { name: "검정" }).check();
  await add.click();
  await said(page, "‘모아 텀블러 350ml · 검정’을 장바구니에 담았어요. 장바구니 1개.");
  await expect(add).toBeFocused();
  await related(page, "마스터-디테일");
});

test("검색 결과: Enter로 찾으면 결과 수를 알리고(0개도), 범위가 좁으면 '전체에서 찾기'로 넓힌다", async ({ page }) => {
  await page.goto(lp("search-results"));
  const box = tryIt(page);
  await expect(box.getByRole("status").filter({ hasText: "결과" })).toHaveText("‘텀블러’ 전체 결과 3개");
  await box.getByRole("combobox", { name: "검색 범위" }).selectOption("help");
  const q = box.getByRole("searchbox", { name: "검색어" });
  await q.fill("모아");
  await q.press("Enter");
  await expect(box.getByRole("status").filter({ hasText: "결과" })).toHaveText("‘모아’ 도움말 결과 0개");
  await box.getByRole("button", { name: "전체에서 찾기" }).press("Enter");
  await expect(box.getByRole("status").filter({ hasText: "결과" })).toHaveText("‘모아’ 전체 결과 1개");
  await expect(box.getByRole("link", { name: "모아 텀블러 350ml" })).toBeFocused(); // 버튼이 사라져도 초점이 body로 빠지지 않는다
  await expect(box.getByRole("list", { name: "검색 결과" }).getByRole("listitem")).toHaveCount(1);
  await expect(box.getByRole("combobox", { name: "검색 범위" })).toHaveValue("all");
  await related(page, "검색창");
});

test("카테고리 화면: 타일을 고르면 목록 제목으로, '← 주방'으로 돌아오면 고른 타일로 초점", async ({ page }) => {
  await page.goto(lp("category-page"));
  const box = tryIt(page);
  await expect(box.getByRole("list", { name: "주방 하위 분류" }).getByRole("listitem")).toHaveCount(4);
  await box.getByRole("link", { name: /^접시/ }).press("Enter");
  await expect(box.getByRole("heading", { name: /^접시/ })).toBeFocused();
  await box.getByRole("button", { name: "← 주방" }).click();
  await expect(box.getByRole("link", { name: /^접시/ })).toBeFocused();
  await related(page, "목록 화면");
});

test("장바구니: 수량을 바꾸면 결제 금액을 알리고, 0이 되면 빼며 초점은 다음 항목으로", async ({ page }) => {
  await page.goto(lp("shopping-cart"));
  const box = tryIt(page);
  await box.getByRole("button", { name: "모아 텀블러 수량 늘리기" }).click();
  await said(page, "‘모아 텀블러’ 2개. 결제 금액 54,000원.");
  await box.getByRole("button", { name: "모아 텀블러 수량 줄이기" }).click();
  await box.getByRole("button", { name: "모아 텀블러 수량 줄이기" }).click();
  await said(page, "‘모아 텀블러’를 뺐어요. 결제 금액 21,000원."); // 9,000×2 + 배송비 3,000
  await expect(box.getByRole("button", { name: "수저 2벌 수량 줄이기" })).toBeFocused();
  await box.getByRole("button", { name: "수저 2벌 빼기" }).click();
  await expect(box.getByRole("heading", { name: /장바구니/ })).toBeFocused();
  await expect(box.getByText("장바구니가 비었어요.")).toBeVisible();
  await related(page, "스테퍼");
});

test("검토 화면: '바꾸기'로 그 질문만 고치고 '계속'이면 돌아와 그 줄의 바꾸기에 초점", async ({ page }) => {
  await page.goto(lp("review-screen"));
  const box = tryIt(page);
  await box.getByRole("link", { name: "바꾸기 받는 시간" }).click();
  await expect(box.getByText("받는 시간을(를) 골라 주세요")).toBeFocused();
  await box.getByRole("radio", { name: "저녁" }).check();
  await box.getByRole("button", { name: "계속" }).click();
  await expect(box.getByRole("link", { name: "바꾸기 받는 시간" })).toBeFocused();
  await expect(box.getByRole("definition").filter({ hasText: "저녁" })).toBeVisible();
  await box.getByRole("button", { name: "동의하고 보내기" }).click();
  await said(page, "체험이라 아무 데도 보내지 않았어요");
  await related(page, "완료 화면");
});

test("완료 화면: 보내면 완료 제목에 초점, 접수 번호를 복사하고, 처음으로 돌아가면 보내기 버튼에 초점", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto(lp("confirmation-screen"));
  const box = tryIt(page);
  await box.getByRole("button", { name: "동의하고 보내기" }).click();
  await expect(box.getByRole("heading", { name: "신청이 끝났어요" })).toBeFocused();
  const ref = await box.locator("strong").textContent();
  expect(ref).toMatch(/^MOA-[A-Z0-9]{1,6}$/);
  await box.getByRole("button", { name: "번호 복사" }).click();
  await said(page, `접수 번호 ${ref}을(를) 복사했어요.`);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(ref);
  await box.getByRole("button", { name: "체험 처음으로" }).click();
  await expect(box.getByRole("button", { name: "동의하고 보내기" })).toBeFocused();
  await related(page, "검토 화면");
});

test("390 폭: 화면 유형 조작 UI를 펼쳐도 가로로 넘치지 않는다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const inside = async () => {
    const r = (await tryIt(page).boundingBox())!;
    const widest = await tryIt(page).evaluate((s) => Math.max(...[...s.querySelectorAll("*")].map((e) => e.getBoundingClientRect().right)));
    expect(widest).toBeLessThanOrEqual(r.x + r.width + 1);
  };
  for (const slug of ["login-screen", "landing-page", "error-page", "settings-screen", "list-screen", "detail-screen", "search-results", "category-page", "shopping-cart", "review-screen", "confirmation-screen"]) {
    await page.goto(lp(slug));
    expect(await overflow(), slug).toBeLessThanOrEqual(0);
    await inside();
  }
  // 펼친 상태: 설정 저장 막대, 목록 카드 보기, 오류 '점검·종료'
  await page.goto(lp("settings-screen"));
  await tryIt(page).getByRole("radio", { name: "다크" }).check();
  await inside();
  await page.goto(lp("list-screen"));
  await tryIt(page).getByText("카드", { exact: true }).click();
  await inside();
  await page.goto(lp("error-page"));
  await tryIt(page).getByText("점검·종료", { exact: true }).click();
  await inside();
  expect(await overflow()).toBeLessThanOrEqual(0);
});

// T-08 묶음 2: 흐름 11개
test("위저드: 1단계 답에 따라 2단계가 바뀌고, 단계를 옮기면 질문에 초점, 이전으로 가도 답이 남는다", async ({ page }) => {
  await page.goto(lp("wizard"));
  const box = tryIt(page);
  const steps = box.getByRole("list", { name: "신청 단계" });
  await box.getByRole("radio", { name: "매장 수령" }).check();
  await box.getByRole("button", { name: "다음: 매장 고르기" }).click();
  await expect(box.getByRole("heading", { name: "어느 매장에서 받을까요?" })).toBeFocused();
  await expect(steps.locator('[aria-current="step"]')).toHaveText("2 매장 고르기");
  await box.getByRole("button", { name: "이전" }).click();
  await expect(box.getByRole("radio", { name: "매장 수령" })).toBeChecked();
  await box.getByRole("button", { name: "다음: 매장 고르기" }).click();
  await box.getByRole("radio", { name: "홍대점" }).check();
  await box.getByRole("button", { name: "다음: 확인" }).click();
  await expect(box.getByRole("definition").filter({ hasText: "홍대점" })).toBeVisible();
  await box.getByRole("button", { name: "신청하기" }).click();
  await said(page, "체험이라 아무 데도 보내지 않았어요");
  await related(page, "단계 표시기");
  await related(page, "점진적 공개");
});

test("체크아웃 흐름: 다음 단계를 쓴 버튼으로 나아가고, 검토에서 고치면 '검토로 돌아가기', 요약 금액이 바뀐다", async ({ page }) => {
  await page.goto(lp("checkout-flow"));
  const box = tryIt(page);
  const summary = box.getByRole("definition").filter({ hasText: /^27,000원$/ });
  await expect(summary).toBeVisible();
  await box.getByRole("button", { name: "결제로 계속" }).click();
  await expect(box.getByRole("heading", { name: "결제 방법" })).toBeFocused();
  await box.getByRole("button", { name: "검토로 계속" }).click();
  await box.getByRole("button", { name: "고치기 배송" }).click();
  await expect(box.getByRole("heading", { name: "배송 방법" })).toBeFocused();
  await box.getByRole("radio", { name: /빠른 배송/ }).check();
  await expect(box.getByRole("definition").filter({ hasText: /^29,000원$/ })).toBeVisible();
  await box.getByRole("button", { name: "검토로 돌아가기" }).click();
  await expect(box.getByRole("heading", { name: "주문 검토" })).toBeFocused();
  await box.getByRole("button", { name: /✓ 1 배송/ }).click(); // 진행 표시의 지난 단계
  await expect(box.getByRole("heading", { name: "배송 방법" })).toBeFocused();
  await box.getByRole("button", { name: "검토로 돌아가기" }).click();
  await box.getByRole("button", { name: "주문하기 · 29,000원" }).click();
  await said(page, "체험이라 결제하지 않았어요");
  await related(page, "장바구니 화면");
  await related(page, "게스트 체크아웃");
});

test("게스트 체크아웃: 비회원 주문이 먼저, 주문 뒤 계정 만들기는 선택", async ({ page }) => {
  await page.goto(lp("guest-checkout"));
  const box = tryIt(page);
  const buttons = box.getByRole("button");
  await expect(buttons.first()).toHaveText("비회원으로 주문하기");
  await box.getByRole("button", { name: "로그인하고 주문하기" }).click();
  await said(page, "로그인 화면으로 가요");
  await box.getByRole("button", { name: "비회원으로 주문하기" }).click();
  await expect(box.getByRole("heading", { name: "비회원 주문" })).toBeFocused();
  await box.getByRole("button", { name: "주문하기" }).click();
  await expect(box.getByRole("heading", { name: "주문했어요" })).toBeFocused();
  await box.getByRole("button", { name: "계정 만들기(선택)" }).click();
  await said(page, "체험이라 계정을 만들지 않았어요");
  await related(page, "로그인·가입 화면");
});

test("필터 패널: 바로 적용은 결과 수를 바로 알리고, 한 번에 방식은 '필터 적용'까지 기다리며, 칩을 지우면 초점이 다음 칩으로", async ({ page }) => {
  await page.goto(lp("filter-panel"));
  const box = tryIt(page);
  const count = box.getByRole("status").filter({ hasText: "결과" });
  const toggle = box.getByRole("button", { name: /^필터($| · )/ });
  await expect(count).toHaveText("결과 8개");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await box.getByRole("checkbox", { name: "검정" }).check();
  await expect(count).toHaveText("결과 3개");
  await box.getByText("버튼으로 한 번에", { exact: true }).click();
  await box.getByRole("checkbox", { name: "파랑" }).check();
  await box.getByRole("checkbox", { name: "재고 있음" }).check();
  await expect(count).toHaveText("결과 3개");
  await box.getByRole("button", { name: "필터 적용" }).click();
  await expect(count).toHaveText("결과 3개"); // 검정·파랑 중 재고 있음: 검정 2 + 파랑 1
  await expect(toggle).toHaveText("필터 · 3개 적용");
  await box.getByRole("button", { name: "검정 필터 지우기" }).click();
  await expect(box.getByRole("button", { name: "파랑 필터 지우기" })).toBeFocused();
  await expect(count).toHaveText("결과 1개");
  await box.getByRole("button", { name: "모두 지우기" }).click();
  await expect(count).toHaveText("결과 8개");
  await expect(toggle).toBeFocused();
  await related(page, "칩");
});

test("더 보기: 눌러야 6개씩 붙고 새 첫 항목에 초점, 다 보면 버튼이 사라진다", async ({ page }) => {
  await page.goto(lp("load-more"));
  const box = tryIt(page);
  const items = box.getByRole("list", { name: "상품 목록" }).getByRole("listitem");
  await expect(items).toHaveCount(6);
  await expect(box.getByText("20개 중 6개 보는 중")).toBeVisible();
  const more = box.getByRole("button", { name: "더 보기" });
  await more.click();
  await said(page, "6개를 더 불러왔어요. 20개 중 12개.");
  await expect(items).toHaveCount(12);
  await expect(items.nth(6)).toBeFocused();
  await more.click();
  await expect(items).toHaveCount(18);
  await more.click();
  await said(page, "2개를 더 불러왔어요. 20개를 모두 봤어요.");
  await expect(box.getByRole("button", { name: "더 보기" })).toHaveCount(0);
  await related(page, "페이지네이션");
  await related(page, "무한 스크롤");
});

test("점진적 공개: 고급 설정은 펼쳐야 보이고, 바꾼 채 접으면 버튼에 바꾼 수가 남는다", async ({ page }) => {
  await page.goto(lp("progressive-disclosure"));
  const box = tryIt(page);
  const adv = box.getByRole("button", { name: /고급 설정/ });
  await expect(box.getByRole("checkbox", { name: "거꾸로 인쇄" })).toHaveCount(0);
  await adv.press("Enter");
  await expect(adv).toHaveAttribute("aria-expanded", "true");
  await box.getByRole("checkbox", { name: "거꾸로 인쇄" }).check();
  await adv.click();
  await expect(adv).toContainText("바꾼 설정 1개");
  await box.getByText("모두 한 화면", { exact: true }).click();
  await expect(box.getByRole("checkbox", { name: "거꾸로 인쇄" })).toBeChecked();
  await related(page, "디스클로저");
  await related(page, "위저드");
});

test("실행 취소: 지우면 바로 사라지고, 이름 붙은 버튼과 Ctrl+Z로 여러 번 되돌리며, Shift+Ctrl+Z로 다시 실행", async ({ page }) => {
  await page.goto(lp("undo"));
  const box = tryIt(page);
  const notes = box.getByRole("list", { name: "메모" }).getByRole("listitem");
  await box.getByRole("button", { name: "장보기 지우기" }).click();
  await expect(box.getByRole("button", { name: "치과 예약 지우기" })).toBeFocused();
  await box.getByRole("button", { name: "치과 예약 지우기" }).press("Enter");
  await expect(notes).toHaveCount(2);
  await expect(box.getByRole("button", { name: /실행 취소: ‘치과 예약’ 지우기/ })).toBeVisible();
  await page.keyboard.press("Control+z");
  await said(page, "‘치과 예약’을(를) 되살렸어요.");
  await expect(box.getByRole("button", { name: "치과 예약 지우기" })).toBeFocused();
  await box.getByRole("button", { name: /실행 취소: ‘장보기’ 지우기/ }).click();
  await expect(notes.first()).toHaveText(/장보기/);
  await expect(box.getByRole("button", { name: "장보기 지우기" })).toBeFocused();
  await page.keyboard.press("Control+Shift+z");
  await said(page, "‘장보기’을(를) 다시 지웠어요.");
  await expect(notes).toHaveCount(3);
  await related(page, "스낵바");
  await related(page, "컨펌");
});

test("장바구니 담기 확인: 배지·소계가 바뀌고, 사라지지 않는 확인 영역에 초점, Esc로 닫으면 '하나 더 담기'로", async ({ page }) => {
  await page.goto(lp("added-to-cart"));
  const box = tryIt(page);
  await box.getByRole("radio", { name: "흰색" }).check();
  await box.getByRole("button", { name: "장바구니 담기" }).click();
  await expect(box.getByRole("heading", { name: "✓ 장바구니에 담았어요" })).toBeFocused();
  await said(page, "‘모아 텀블러 350ml · 흰색’을(를) 장바구니에 담았어요. 장바구니 1개.");
  await expect(box.getByRole("link", { name: "장바구니 1개, 18,000원" })).toBeVisible();
  await expect(box.getByText("색: 흰색 · 수량 1 · 18,000원")).toBeVisible();
  await page.waitForTimeout(3000); // 저절로 사라지지 않는다
  await expect(box.getByRole("region", { name: "✓ 장바구니에 담았어요" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(box.getByRole("region", { name: "✓ 장바구니에 담았어요" })).toHaveCount(0);
  await expect(box.getByRole("button", { name: "하나 더 담기" })).toBeFocused();
  await expect(box.getByText("장바구니에 1개 있어요")).toBeVisible();
  await related(page, "토스트");
  await related(page, "배지");
});

test("작업 목록 화면: 상태를 보이고, 앞 작업을 다 끝내야 '신청서 보내기'가 링크가 되며, 저장하고 돌아오면 그 작업에 초점", async ({ page }) => {
  await page.goto(lp("task-list-screen"));
  const box = tryIt(page);
  await expect(box.getByText("4개 중 1개 완료")).toBeVisible();
  await expect(box.getByRole("link", { name: "신청서 보내기" })).toHaveCount(0);
  await expect(box.getByText("시작할 수 없음")).toBeVisible();
  await expect(box.getByRole("link", { name: "서류 고르기" })).toHaveAccessibleDescription("시작 전");
  for (const name of ["서류 고르기", "받는 방법 고르기"]) {
    await box.getByRole("link", { name }).click();
    await expect(box.getByRole("heading", { name })).toBeFocused();
    await box.getByRole("radio", { name: "예, 다 했어요" }).check();
    await box.getByRole("button", { name: "저장하고 돌아가기" }).click();
    await expect(box.getByRole("link", { name })).toBeFocused();
  }
  await said(page, "4개 중 3개 완료.");
  await expect(box.getByRole("link", { name: "받는 방법 고르기" })).toHaveAccessibleDescription("완료");
  await box.getByRole("link", { name: "신청서 보내기" }).click();
  await expect(box.getByRole("heading", { name: "신청서를 보냈어요" })).toBeFocused();
  await related(page, "온보딩");
});

test("당겨서 새로고침: 당김 띠를 기준선 전에 놓으면 취소, 넘겨 놓으면 새 글이 위에 붙고, 목록은 스크롤을 막지 않으며, 키보드는 새로고침 버튼", async ({ page }) => {
  await page.goto(lp("pull-to-refresh"));
  const box = tryIt(page);
  const items = box.getByRole("list", { name: "받은 편지 목록" }).getByRole("listitem");
  await expect(items).toHaveCount(3);
  await box.locator("[data-pull-area]").evaluate((el) => scrollBy(0, el.getBoundingClientRect().top - 100)); // 끌 자리를 화면 안에
  const area = (await box.locator("[data-pull-area]").boundingBox())!;
  const x = area.x + area.width / 2;
  const y = area.y + area.height / 2;
  // 몸짓은 당김 띠에서만 받고, 목록은 touch-action을 막지 않는다
  await expect(box.locator("[data-pull-area]")).toHaveCSS("touch-action", "none");
  await expect(box.getByRole("list", { name: "받은 편지 목록" })).toHaveCSS("touch-action", "auto");
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y + 60, { steps: 5 }); // 당긴 거리 30px
  await page.mouse.up();
  await said(page, "기준선 전에 놓아서 새로고침하지 않았어요.");
  await expect(items).toHaveCount(3);
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y + 160, { steps: 8 }); // 당긴 거리 80px
  await page.mouse.up();
  await said(page, "새 글 1개를 불러왔어요.");
  await expect(items).toHaveCount(4);
  await expect(items.first()).toHaveText("새 소식: 회의 시간이 바뀌었어요");
  for (let i = 0; i < 3; i++) {
    await box.getByRole("button", { name: "↻ 새로고침" }).press("Enter");
    await expect(items).toHaveCount(5 + i);
  }
  await expect(items.filter({ hasText: "새 소식: 회의 시간이 바뀌었어요" })).toHaveCount(2); // 예시 글을 돌려 써도 줄이 겹쳐 사라지지 않는다
  await related(page, "스피너");
});

test("권한 요청 사전 안내: 기능을 누르면 이유를 먼저, 애플식은 '계속' 하나, 거절해도 기능 버튼으로 돌아온다", async ({ page }) => {
  await page.goto(lp("permission-priming"));
  const box = tryIt(page);
  await box.getByRole("button", { name: "답장 알림 켜기" }).click();
  await expect(box.getByRole("heading", { name: "팀이 답장하면 알려 드릴까요?" })).toBeFocused();
  await expect(box.getByRole("button", { name: "나중에" })).toHaveCount(0);
  await expect(box.getByRole("button", { name: /허용/ })).toHaveCount(0); // 앱 화면 버튼에 '허용'을 쓰지 않는다
  await box.getByRole("button", { name: "계속" }).click();
  const sys = box.getByRole("dialog", { name: "‘모아’에서 알림을 보내려고 해요" });
  await expect(sys.getByText("시스템 권한 창 모형 — 실제로 묻지 않아요")).toBeVisible();
  await sys.getByRole("button", { name: "허용 안 함" }).click();
  await said(page, "알림 없이 계속 써요");
  await expect(box.getByRole("button", { name: "답장 알림 켜기" })).toBeFocused();
  await box.getByText("안드로이드식", { exact: true }).click();
  await box.getByRole("button", { name: "답장 알림 켜기" }).click();
  await box.getByRole("button", { name: "나중에" }).click();
  await said(page, "나중에 다시 켤 수 있어요");
  await box.getByRole("button", { name: "답장 알림 켜기" }).click();
  await box.getByRole("button", { name: "계속" }).click();
  await box.getByRole("button", { name: "허용", exact: true }).click();
  await expect(box.getByText("켜짐")).toBeVisible();
  await related(page, "다이얼로그");
});

test("390 폭: 흐름 조작 UI를 펼쳐도 가로로 넘치지 않는다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const inside = async () => {
    const r = (await tryIt(page).boundingBox())!;
    const widest = await tryIt(page).evaluate((s) => Math.max(...[...s.querySelectorAll("*")].map((e) => e.getBoundingClientRect().right)));
    expect(widest).toBeLessThanOrEqual(r.x + r.width + 1);
  };
  for (const slug of ["wizard", "checkout-flow", "guest-checkout", "filter-panel", "load-more", "progressive-disclosure", "undo", "added-to-cart", "task-list-screen", "pull-to-refresh", "permission-priming"]) {
    await page.goto(lp(slug));
    expect(await overflow(), slug).toBeLessThanOrEqual(0);
    await inside();
  }
  // 펼친 상태: 필터 패널·칩, 담기 확인, 실행 취소 이름 붙은 버튼, 권한 시스템 창 모형, 검토 단계
  await page.goto(lp("filter-panel"));
  await tryIt(page).getByRole("button", { name: /^필터/ }).click();
  await tryIt(page).getByText("버튼으로 한 번에", { exact: true }).click();
  for (const n of ["검정", "흰색", "파랑", "350ml", "500ml", "재고 있음"]) await tryIt(page).getByRole("checkbox", { name: n }).check();
  await tryIt(page).getByRole("button", { name: "필터 적용" }).click();
  await inside();
  await page.goto(lp("added-to-cart"));
  await tryIt(page).getByRole("button", { name: "장바구니 담기" }).click();
  await inside();
  await page.goto(lp("undo"));
  await tryIt(page).getByRole("button", { name: "치과 예약 지우기" }).click();
  await tryIt(page).getByRole("button", { name: /실행 취소: / }).click();
  await inside();
  await page.goto(lp("permission-priming"));
  await tryIt(page).getByRole("button", { name: "답장 알림 켜기" }).click();
  await tryIt(page).getByRole("button", { name: "계속" }).click();
  await inside();
  await page.goto(lp("checkout-flow"));
  await tryIt(page).getByRole("button", { name: "결제로 계속" }).click();
  await tryIt(page).getByRole("button", { name: "검토로 계속" }).click();
  await inside();
  expect(await overflow()).toBeLessThanOrEqual(0);
});

test("검색 결과: 전체에서도 0개면 초점은 검색칸으로, 공백 없는 긴 검색어도 390 폭을 넘지 않는다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(lp("search-results"));
  const box = tryIt(page);
  const q = box.getByRole("searchbox", { name: "검색어" });
  await box.getByRole("combobox", { name: "검색 범위" }).selectOption("goods");
  for (const long of ["가".repeat(40), "a".repeat(300)]) {
    await q.fill(long);
    await q.press("Enter");
    await expect(box.getByRole("status").filter({ hasText: "결과 0개" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    const r = (await box.boundingBox())!;
    const widest = await box.evaluate((s) => Math.max(...[...s.querySelectorAll("*")].map((e) => e.getBoundingClientRect().right)));
    expect(widest).toBeLessThanOrEqual(r.x + r.width + 1);
  }
  await box.getByRole("button", { name: "전체에서 찾기" }).click();
  await expect(q).toBeFocused();
});

// T-08 묶음 3: 구역·배치 10개
test("스티키 푸터: 본문이 짧으면 스티키 푸터는 화면 바닥에, 그냥 쌓으면 본문 밑에 뜬다", async ({ page }) => {
  await page.goto(lp("sticky-footer"));
  const box = tryIt(page);
  const screen = box.getByRole("region", { name: "화면 모형" });
  const footer = box.getByText("푸터 · 회사 정보 · 이용 약관");
  const gap = async () => (await screen.boundingBox())!.y + (await screen.boundingBox())!.height - ((await footer.boundingBox())!.y + (await footer.boundingBox())!.height);
  expect(await gap()).toBeLessThan(16);
  await box.getByText("그냥 쌓기", { exact: true }).click();
  await said(page, "푸터가 본문 바로 밑에 떠서");
  expect(await gap()).toBeGreaterThan(60);
  await box.getByText("길게", { exact: true }).click();
  await said(page, "끝까지 스크롤해야 보여요");
  await related(page, "푸터");
  await related(page, "고정 헤더");
  await related(page, "성배 레이아웃");
});

test("가격표: 연 결제로 바꾸면 가격만 바뀌고 알리며, 추천은 글자, 버튼 이름에 요금제", async ({ page }) => {
  await page.goto(lp("pricing-table"));
  const box = tryIt(page);
  await expect(box.getByText("추천", { exact: true })).toBeVisible();
  await expect(box.getByText("월 9,000원", { exact: true })).toBeVisible();
  await box.getByText("연 결제", { exact: true }).click();
  await said(page, "연 결제로 바꿨어요");
  await expect(box.getByText("월 7,500원", { exact: true })).toBeVisible();
  await box.getByRole("button", { name: "팀으로 시작" }).click();
  await said(page, "팀 요금제를 골랐어요 — 체험이라 결제하지 않아요.");
  await related(page, "비교표");
  await related(page, "카드 그리드");
});

test("비교표: '다른 점만 보기'는 같은 줄을 숨기고 알리며, 상품을 빼면 '모두 되돌리기'로 초점, 되돌리면 체크 상자로", async ({ page }) => {
  await page.goto(lp("comparison-table"));
  const box = tryIt(page);
  const table = box.getByRole("table", { name: "무선 청소기 비교" });
  await expect(table.getByRole("columnheader")).toHaveCount(3);
  const diff = box.getByRole("checkbox", { name: "다른 점만 보기" });
  await diff.check();
  await said(page, "값이 모두 같은 줄 2개를 숨겼어요.");
  await expect(table.getByRole("rowheader", { name: "먼지통" })).toHaveCount(0);
  await box.getByRole("button", { name: "가벼운 모델 비교에서 빼기" }).click();
  await said(page, "가벼운 모델을 비교에서 뺐어요. 값이 모두 같은 줄 4개를 숨겼어요.");
  await expect(table.getByRole("columnheader")).toHaveCount(2);
  await expect(box.getByRole("button", { name: "모두 되돌리기" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(diff).toBeFocused();
  await expect(table.getByRole("columnheader")).toHaveCount(3);
  await related(page, "가격표");
  await related(page, "데이터 표");
});

test("랜드마크: 목록에서 고르면 그 구역 모형으로 초점·알림, div만이면 건너뛸 곳이 없다", async ({ page }) => {
  await page.goto(lp("landmarks"));
  const box = tryIt(page);
  await box.getByRole("button", { name: "main", exact: true }).click();
  await said(page, "main 랜드마크에 왔어요 (4/6).");
  await expect(box.locator('[tabindex="-1"]').filter({ hasText: "본문 · 오늘의 글" })).toBeFocused();
  await expect(box.getByRole("button", { name: "navigation 주 메뉴" })).toBeVisible();
  await box.getByText("div만", { exact: true }).click();
  await said(page, "랜드마크가 없어요");
  await expect(box.getByRole("button", { name: "main", exact: true })).toHaveCount(0);
  for (const n of ["헤더", "푸터", "건너뛰기 링크", "사이드바 레이아웃"]) await related(page, n);
});

test("반응형 레이아웃: 체험 영역 폭을 줄이면 한 단·메뉴 접힘, 메뉴 버튼으로 펼치고, 넓히면 두 단·왼쪽 메뉴", async ({ page }) => {
  await page.goto(lp("responsive-layout"));
  const box = tryIt(page);
  const w = box.getByRole("slider", { name: "체험 영역 폭" });
  await w.fill("180");
  await said(page, "영역 폭 180px — 한 단 · 메뉴 접힘");
  await expect(w).toHaveAttribute("aria-valuetext", "180px");
  const menu = box.getByRole("button", { name: "메뉴" });
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await expect(box.getByRole("list", { name: "메뉴 모형" })).toBeVisible();
  await w.fill("320");
  await said(page, "영역 폭 320px — 카드 두 단 · 메뉴 접힘");
  await w.press("End");
  await said(page, /왼쪽 메뉴 \+ 카드 두 단/);
  await expect(box.getByRole("button", { name: "메뉴" })).toHaveCount(0);
  await related(page, "그리드 시스템");
  await related(page, "사이드바 레이아웃");
});

test("반응형 레이아웃 390 폭: 슬라이더 최댓값이 쓸 수 있는 폭이라 끝까지 움직여도 넘치지 않고, 움직이면 배치가 바뀐다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(lp("responsive-layout"));
  const box = tryIt(page);
  const w = box.getByRole("slider", { name: "체험 영역 폭" });
  const area = box.locator("[data-area]");
  const room = (await area.locator("..").boundingBox())!.width;
  const max = Number(await w.getAttribute("max"));
  expect(max).toBeLessThanOrEqual(room);
  expect(max).toBeGreaterThan(room - 20);
  await w.press("End");
  await expect(w).toHaveAttribute("aria-valuetext", `${max}px`);
  expect(Math.round((await area.boundingBox())!.width)).toBe(max);
  await said(page, `영역 폭 ${max}px — 카드 두 단 · 메뉴 접힘`);
  await w.press("Home");
  await said(page, "영역 폭 160px — 한 단 · 메뉴 접힘");
  expect(Math.round((await area.boundingBox())!.width)).toBe(160);
});

test("자주 묻는 질문: 검색하면 남은 질문 수를 알리고, 질문 버튼으로 답을 펼치며, 0개면 문의 길", async ({ page }) => {
  await page.goto(lp("faq-section"));
  const box = tryIt(page);
  const q = box.getByRole("searchbox", { name: "질문 검색" });
  await q.fill("반품");
  await said(page, "질문 2개");
  const btn = box.getByRole("button", { name: "반품은 언제까지 되나요?" });
  await btn.click();
  await expect(btn).toHaveAttribute("aria-expanded", "true");
  await expect(box.getByText("받은 날부터 7일 안에 신청해 주세요.")).toBeVisible();
  await q.fill("없는말");
  await said(page, "맞는 질문이 없어요. 아래 '문의하기'로 물어봐 주세요.");
  await related(page, "아코디언");
  await related(page, "디스클로저");
});

test("고객 후기: 같은 크기 3개 또는 하나 크게, 인용이 길면 3~4줄을 넘었다고 알린다", async ({ page }) => {
  await page.goto(lp("testimonials"));
  const box = tryIt(page);
  await expect(box.getByRole("figure")).toHaveCount(3);
  await expect(box.getByRole("figure").first().locator("blockquote")).toBeVisible();
  await box.getByText("하나 크게", { exact: true }).click();
  await expect(box.getByRole("figure")).toHaveCount(1);
  await box.getByText("길게", { exact: true }).click();
  await said(page, "인용이 3~4줄을 넘으면 읽고 이해하기 어려워요");
  for (const n of ["인용문", "캐러셀", "사회적 증거"]) await related(page, n);
});

test("페이지 머리: 넓으면 브레드크럼·제목·동작, 좁으면 상위 링크 하나, 링크는 이동하지 않고 알린다", async ({ page }) => {
  await page.goto(lp("page-header"));
  const box = tryIt(page);
  await expect(box.getByRole("heading", { name: "디자인 시스템 팀 소개" })).toBeVisible();
  await box.getByRole("navigation", { name: "경로" }).getByRole("link", { name: "프로젝트" }).click();
  await said(page, "‘프로젝트’ 링크예요 — 체험이라 이동하지 않아요.");
  await box.getByText("좁은 화면", { exact: true }).click();
  await expect(box.getByRole("navigation", { name: "경로" })).toHaveCount(0);
  await expect(box.getByRole("link", { name: "← 디자인 시스템" })).toBeVisible();
  await box.getByRole("button", { name: "편집" }).click();
  await said(page, "체험이라 아무것도 바꾸지 않아요");
  for (const n of ["헤더", "브레드크럼", "내비게이션 바"]) await related(page, n);
});

test("미디어 객체: 그림을 오른쪽으로 옮겨도 문서 순서는 그대로, 안에 하나 더 넣고, 좁으면 쌓는다", async ({ page }) => {
  await page.goto(lp("media-object"));
  const box = tryIt(page);
  await box.getByText("오른쪽", { exact: true }).click();
  await said(page, "그림 오른쪽 · 아이콘 · 두 칸");
  await box.getByRole("checkbox", { name: /안에 답글 넣기/ }).check();
  await expect(box.getByText("사진 고마워요!")).toBeVisible();
  await box.getByText("좁게", { exact: true }).click();
  await said(page, "좁아서 위아래로 쌓음 · 안에 답글 하나");
  for (const n of ["카드", "댓글", "목록"]) await related(page, n);
});

test("풀블리드: 사진을 풀블리드로 두면 모형 양끝까지, 본문 폭이면 가운데 래퍼 안", async ({ page }) => {
  await page.goto(lp("full-bleed"));
  const box = tryIt(page);
  const frame = (await box.getByRole("group", { name: "글 화면 모형" }).boundingBox())!;
  const photo = box.getByRole("img", { name: "장터 사진 자리(예시)" });
  expect((await photo.boundingBox())!.width).toBeGreaterThan(frame.width - 4);
  await box.getByText("본문 폭", { exact: true }).click();
  await said(page, "사진 본문 폭 안");
  expect((await photo.boundingBox())!.width).toBeLessThanOrEqual(201);
  await related(page, "그리드 시스템");
  await related(page, "히어로");
});

test("390 폭: 구역·배치 조작 UI를 펼쳐도 가로로 넘치지 않는다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const inside = async () => {
    const r = (await tryIt(page).boundingBox())!;
    const widest = await tryIt(page).evaluate((s) => Math.max(...[...s.querySelectorAll("*")].map((e) => e.getBoundingClientRect().right)));
    expect(widest).toBeLessThanOrEqual(r.x + r.width + 1);
  };
  for (const slug of ["sticky-footer", "pricing-table", "comparison-table", "landmarks", "responsive-layout", "faq-section", "testimonials", "page-header", "media-object", "full-bleed"]) {
    await page.goto(lp(slug));
    expect(await overflow(), slug).toBeLessThanOrEqual(0);
    await inside();
  }
  // 펼친 상태: 긴 제목·좁은 머리, 긴 인용 하나 크게, 답 펼친 FAQ와 공백 없는 긴 검색어, 넓힌 반응형, 안에 넣은 사진 미디어 객체
  await page.goto(lp("page-header"));
  await tryIt(page).getByRole("checkbox", { name: "긴 제목으로 바꾸기" }).check();
  await inside();
  await tryIt(page).getByText("좁은 화면", { exact: true }).click();
  await inside();
  await page.goto(lp("testimonials"));
  await tryIt(page).getByText("하나 크게", { exact: true }).click();
  await tryIt(page).getByText("길게", { exact: true }).click();
  await inside();
  await page.goto(lp("faq-section"));
  await tryIt(page).getByRole("button", { name: "반품비는 누가 내나요?" }).click();
  await inside();
  await tryIt(page).getByRole("searchbox", { name: "질문 검색" }).fill("가".repeat(80));
  await inside();
  await page.goto(lp("responsive-layout"));
  await tryIt(page).getByRole("slider", { name: "체험 영역 폭" }).press("End");
  await inside();
  await page.goto(lp("media-object"));
  await tryIt(page).getByText("사진", { exact: true }).click();
  await tryIt(page).getByRole("checkbox", { name: /안에 답글 넣기/ }).check();
  await inside();
  await page.goto(lp("comparison-table"));
  await tryIt(page).getByRole("checkbox", { name: "다른 점만 보기" }).check();
  await inside();
  expect(await overflow()).toBeLessThanOrEqual(0);
});

// T-09 묶음 1: 이징·모션 원칙 11개
const mp = (slug: string) => `/motion/${slug}`;
// 무대 안 요소들의 마지막 애니메이션 정보
const stageAnims = (page: Page) =>
  page
    .locator("[data-stage] li")
    .evaluateAll((lis) =>
      lis.map((li) => {
        const a = li.getAnimations().at(-1);
        const t = a?.effect?.getTiming();
        const k = (a?.effect as KeyframeEffect | undefined)?.getKeyframes() ?? [];
        return { duration: t?.duration, delay: t?.delay, easing: t?.easing, fill: t?.fill, offsets: k.map((f) => +(f.computedOffset ?? 0).toFixed(3)), frames: k };
      }),
    );

test("모션으로 거르면 55개(T-19 반영), 새 작은 분류 '모션 원칙·시간'과 이징 묶음에 새 항목이 들어간다", async ({ page }) => {
  await page.goto("/?c=motion");
  await expect(page.locator("a[data-term]")).toHaveCount(55);
  await expectGroup(page, "duration", "모션 원칙·시간");
  await expectGroup(page, "choreography", "모션 원칙·시간");
  await expectGroup(page, "anticipation", "모션 원칙·시간"); // T-19 애니메이션 원칙
  await expectGroup(page, "linear", "이징");
  await expectGroup(page, "step-easing", "이징");
  // 분류 탐색기(내비게이터)에 새 작은 분류가 개수와 함께 나타난다
  const sub = page.getByRole("navigation", { name: "분류" }).getByRole("link", { name: /^모션 원칙·시간\s*14$/ });
  await sub.click();
  await expect(page).toHaveURL("/?c=motion&s=principles");
  await expect(page.locator("a[data-term]")).toHaveCount(14);
});

test.describe("T-09 묶음 1 놀이터: 고른 값이 실제 애니메이션에 반영된다", () => {
  test("이즈 인 아웃·리니어: 키워드 곡선 그대로 재생된다", async ({ page }) => {
    await page.goto(mp("ease-in-out"));
    expect((await stageAnims(page))[0].easing).toBe("ease-in-out");
    await page.goto(mp("linear"));
    expect((await stageAnims(page))[0].easing).toBe("linear");
    await page.getByRole("combobox", { name: "속도" }).selectOption("600");
    expect((await stageAnims(page))[0].duration).toBe(600);
  });

  test("큐빅 베지어: 고른 숫자 네 개가 그대로 쓰이고 조절점 두 개가 그려진다", async ({ page }) => {
    await page.goto(mp("cubic-bezier"));
    await page.getByRole("combobox", { name: "곡선" }).selectOption("cubic-bezier(0, 1.1, 0.8, 4)");
    expect((await stageAnims(page))[0].easing).toBe("cubic-bezier(0, 1.1, 0.8, 4)");
    await expect(page.locator("[data-stage] svg circle")).toHaveCount(2);
    await expect(page.locator("[data-stage]")).toContainText("조절점");
  });

  test("스텝 이징: 칸 수·건너뛰는 때를 고르면 steps()로 재생되고 계단이 그려진다", async ({ page }) => {
    await page.goto(mp("step-easing"));
    await page.getByRole("combobox", { name: "계단" }).selectOption("steps(12, end)");
    expect((await stageAnims(page))[0].easing).toMatch(/^steps\(12/);
    await page.getByRole("combobox", { name: "계단" }).selectOption("steps(4, jump-start)");
    expect((await stageAnims(page))[0].easing).toBe("steps(4, jump-start)");
    await expect(page.locator("[data-stage] svg polyline")).toHaveCount(1);
  });

  test("표준 이징: 체계를 고르면 그 체계 원문 값으로 재생된다", async ({ page }) => {
    await page.goto(mp("standard-easing"));
    expect((await stageAnims(page))[0].easing).toBe("cubic-bezier(0.4, 0, 0.2, 1)");
    await page.getByRole("combobox", { name: "표준 이징" }).selectOption("cubic-bezier(0.2, 0, 0, 1)");
    expect((await stageAnims(page))[0].easing).toBe("cubic-bezier(0.2, 0, 0, 1)");
  });

  test("지속 시간: 고른 ms로 재생되고 곡선은 ease-out 그대로", async ({ page }) => {
    await page.goto(mp("duration"));
    await page.getByRole("combobox", { name: "지속 시간" }).selectOption("1000");
    expect(await stageAnims(page)).toMatchObject([{ duration: 1000, easing: "ease-out" }]);
  });

  test("키프레임: 개수를 고르면 그만큼의 키프레임·표시(◆)가 생긴다", async ({ page }) => {
    await page.goto(mp("keyframes"));
    await page.getByRole("combobox", { name: "키프레임" }).selectOption("5");
    expect((await stageAnims(page))[0].offsets).toEqual([0, 0.25, 0.5, 0.75, 1]);
    await expect(page.locator("[data-stage] [data-mark]")).toHaveCount(5);
    await page.getByRole("combobox", { name: "키프레임" }).selectOption("2");
    expect((await stageAnims(page))[0].offsets).toEqual([0, 1]);
  });

  test("보간: 고른 속성만 바뀌고, 끝나면 진행 100%, 진행 글은 화면 낭독기에서 숨긴다", async ({ page }) => {
    await page.goto(mp("interpolation"));
    await page.getByRole("combobox", { name: "속도" }).selectOption("150");
    const [font] = await stageAnims(page);
    expect(font.frames.map((f) => f.fontFamily)).toEqual(["serif", "monospace"]);
    await page.getByRole("combobox", { name: "바뀌는 속성" }).selectOption("opacity");
    expect((await stageAnims(page))[0].frames.map((f) => f.opacity)).toEqual(["0.15", "1"]);
    const text = page.locator("[data-stage] [data-text]");
    await expect(text).toHaveText("진행 100%");
    await expect(text).toHaveAttribute("aria-hidden", "true");
  });

  test("비대칭 타이밍: 들어올 때·나갈 때를 따로 고르면 한 애니메이션 안의 구간 길이가 바뀐다", async ({ page }) => {
    await page.goto(mp("asymmetric-timing"));
    await page.getByRole("combobox", { name: "들어올 때" }).selectOption("100");
    await page.getByRole("combobox", { name: "나갈 때" }).selectOption("500");
    const [a] = await stageAnims(page);
    expect(a.duration).toBe(1300); // 100 + 머묾 700 + 500
    expect(a.offsets).toEqual([0, +(100 / 1300).toFixed(3), +(800 / 1300).toFixed(3), 1]);
    expect(a.frames.map((f) => f.easing)).toEqual(["ease-out", "linear", "ease-in", "linear"]);
    await expect(page.locator("[data-stage]")).toContainText("들어올 때 100ms · 나갈 때 500ms");
  });

  test("모션 안무: 순서를 고르면 요소마다 단계 × 간격(+표 줄 20ms)만큼 늦게 들어온다", async ({ page }) => {
    await page.goto(mp("choreography"));
    const delays = async () => (await stageAnims(page)).map((m) => m.delay);
    await expect.poll(delays).toEqual([0, 150, 300, 320, 340, 450]);
    await page.getByRole("combobox", { name: "순서" }).selectOption("together");
    await expect.poll(delays).toEqual([0, 0, 0, 0, 0, 0]);
    await page.getByRole("combobox", { name: "순서" }).selectOption("reverse");
    await page.getByRole("combobox", { name: "단계 간격" }).selectOption("60");
    await expect.poll(delays).toEqual([180, 120, 60, 80, 100, 0]);
  });

  test("생산적·표현적 모션: 스타일을 고르면 카본 곡선과 시간이 함께 바뀐다", async ({ page }) => {
    await page.goto(mp("productive-expressive-motion"));
    expect(await stageAnims(page)).toMatchObject([{ duration: 240, easing: "cubic-bezier(0.2, 0, 0.38, 0.9)" }]);
    await page.getByRole("combobox", { name: "모션 스타일" }).selectOption("expressive");
    expect(await stageAnims(page)).toMatchObject([{ duration: 400, easing: "cubic-bezier(0.4, 0.14, 0.3, 1)" }]);
  });

  test("움직임 줄이기 설정: 새 놀이터도 자동 재생하지 않고, 누르면 보여 준다", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(mp("choreography"));
    expect((await stageAnims(page)).every((m) => m.duration === undefined)).toBe(true);
    await page.getByRole("button", { name: "다시 재생" }).click();
    expect((await stageAnims(page))[0].duration).toBe(300);
  });
});

test("T-09 묶음 1: 새 연결이 양쪽 상세에 보인다", async ({ page }) => {
  await page.goto(mp("ease-in-out"));
  await related(page, "이즈 인");
  await page.goto(mp("ease-in"));
  await related(page, "이즈 인 아웃");
  await page.goto(mp("stagger"));
  await related(page, "모션 안무(시퀀싱)");
  await page.goto("/ux-principles/doherty-threshold");
  await related(page, "지속 시간");
  await page.goto(mp("keyframes"));
  await related(page, "보간");
});

test("390 폭: 이징·모션 원칙 놀이터는 가장 긴 선택지를 골라도 가로로 넘치지 않는다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  for (const slug of ["ease-in-out", "linear", "cubic-bezier", "step-easing", "standard-easing", "duration", "keyframes", "interpolation", "asymmetric-timing", "choreography", "productive-expressive-motion"]) {
    await page.goto(mp(slug));
    expect(await overflow(), slug).toBeLessThanOrEqual(0);
  }
  await page.goto(mp("choreography"));
  await page.getByRole("combobox", { name: "순서" }).selectOption("carbon");
  await page.goto(mp("cubic-bezier"));
  await page.getByRole("combobox", { name: "곡선" }).selectOption("cubic-bezier(0.1, -0.6, 0.2, 0)");
  expect(await overflow()).toBeLessThanOrEqual(0);
});

// T-09 묶음 2: 전환·등장·피드백·접근성 11개
test("새 작은 분류 '피드백 움직임'이 탐색기에 개수와 함께 나타나고, 새 항목이 제 묶음에 들어간다", async ({ page }) => {
  await page.goto("/?c=motion");
  await expectGroup(page, "fade-through", "화면 전환");
  await expectGroup(page, "view-transition", "화면 전환");
  await expectGroup(page, "scale-in", "등장·퇴장");
  await expectGroup(page, "slide-in", "등장·퇴장");
  await expectGroup(page, "reduced-motion", "모션 원칙·시간");
  await expectGroup(page, "pulse", "피드백 움직임");
  const sub = page.getByRole("navigation", { name: "분류" }).getByRole("link", { name: /^피드백 움직임\s*4$/ }); // T-16 흔들기 추가
  await sub.click();
  await expect(page).toHaveURL("/?c=motion&s=feedback-motion");
  await expect(page.locator("a[data-term]")).toHaveCount(4);
});

test.describe("T-09 묶음 2 놀이터", () => {
  test("페이드 스루: 처음엔 이전 화면이 다 사라진 뒤 새 화면이 92%에서 커지고, '동시에'를 고르면 크로스페이드가 된다", async ({ page }) => {
    await page.goto(mp("fade-through"));
    const [old, next] = await stageAnims(page);
    expect([old.delay, next.delay]).toEqual([0, 600]);
    expect(next.frames[0]).toMatchObject({ opacity: "0", transform: "scale(0.92)" });
    await page.getByRole("combobox", { name: "새 화면 시작" }).selectOption("0");
    expect((await stageAnims(page)).map((a) => a.delay)).toEqual([0, 0]);
  });

  test("스케일 인·아웃: 고른 시작 크기로 커지고, 나가기는 100%→95%로 사라진 채 남는다", async ({ page }) => {
    await page.goto(mp("scale-in"));
    expect((await stageAnims(page))[0].frames[0]).toMatchObject({ opacity: "0", transform: "scale(0.95)" });
    await page.getByRole("combobox", { name: "시작 크기" }).selectOption("in-0.8");
    expect((await stageAnims(page))[0].frames[0].transform).toBe("scale(0.8)");
    await page.getByRole("combobox", { name: "시작 크기" }).selectOption("out-0.95");
    const [a] = await stageAnims(page);
    expect(a.frames.map((f) => f.opacity)).toEqual(["1", "0"]);
    expect(a.fill).toBe("both");
  });

  test("슬라이드 인: 고른 방향의 바깥에서 들어온다", async ({ page }) => {
    await page.goto(mp("slide-in"));
    expect((await stageAnims(page))[0].frames[0].transform).toBe("translateX(-110%)");
    await expect(page.locator("[data-panel-label]")).toHaveText("왼쪽 패널");
    await page.getByRole("combobox", { name: "들어오는 방향" }).selectOption("right");
    expect((await stageAnims(page))[0].frames[0].transform).toBe("translateX(110%)");
    await expect(page.locator("[data-panel-label]")).toHaveText("오른쪽 패널");
    await page.getByRole("combobox", { name: "들어오는 방향" }).selectOption("bottom");
    expect((await stageAnims(page))[0].frames[0].transform).toBe("translateY(110%)");
    await expect(page.locator("[data-panel-label]")).toHaveText("하단 패널");
  });

  test("뷰 전환: 지원하면 document.startViewTransition으로 바꾸고 항목마다 이름을 준다", async ({ page }) => {
    await page.addInitScript(() => {
      const orig = Document.prototype.startViewTransition;
      (window as unknown as { vtCalls: number }).vtCalls = 0;
      Document.prototype.startViewTransition = function (this: Document, ...args: Parameters<typeof orig>) {
        (window as unknown as { vtCalls: number }).vtCalls++;
        return orig.apply(this, args);
      } as typeof orig;
    });
    await page.goto(mp("view-transition"));
    await expect(page.locator("[data-support]")).toContainText("지원해요");
    await page.getByRole("button", { name: "격자" }).click();
    await expect(page.locator("[data-stage] ul")).toHaveAttribute("data-layout", "grid");
    await expect(page.getByRole("button", { name: "격자" })).toHaveAttribute("aria-pressed", "true");
    expect(await page.evaluate(() => (window as unknown as { vtCalls: number }).vtCalls)).toBe(1);
    const names = await page.locator("[data-stage] li").evaluateAll((lis) => lis.map((li) => getComputedStyle(li).viewTransitionName));
    expect(new Set(names).size).toBe(3);
    // 전환 시간은 이 체험의 이름에만 — 페이지 전체(*)·root에는 걸지 않는다
    const css = await page.locator("[data-stage]").locator("xpath=..").locator("style").textContent();
    expect(css).not.toContain("(*)");
    expect(css).not.toContain("root");
    expect(await page.locator("[data-stage] ul").evaluate((ul) => getComputedStyle(ul).viewTransitionName)).not.toBe("none");
    await page.getByRole("combobox", { name: "옮겨 갈 요소" }).selectOption("plain");
    expect(await page.locator("[data-stage] li").first().evaluate((li) => getComputedStyle(li).viewTransitionName)).toBe("none");
  });

  test("뷰 전환: 지원하지 않는 브라우저에서는 그렇다고 밝히고 즉시 바뀐다", async ({ page }) => {
    await page.addInitScript(() => {
      delete (Document.prototype as Partial<Document>).startViewTransition;
    });
    await page.goto(mp("view-transition"));
    await expect(page.locator("[data-support]")).toContainText("즉시 바뀝니다");
    await page.getByRole("button", { name: "격자" }).click();
    await expect(page.locator("[data-stage] ul")).toHaveAttribute("data-layout", "grid");
  });

  test("모핑: 메뉴 버튼이 X로 바뀌며(aria-expanded) 고른 시간만큼 이어지고, 즉시 교체를 고르면 전환이 없다", async ({ page }) => {
    await page.goto(mp("morph"));
    const menu = page.getByRole("button", { name: "메뉴" });
    await menu.click();
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    const bar = page.locator("[data-bar]").first();
    expect(await bar.evaluate((el) => getComputedStyle(el).transitionDuration)).toContain("0.3s");
    await page.getByRole("combobox", { name: "바꾸는 방식" }).selectOption("swap");
    expect(await bar.evaluate((el) => getComputedStyle(el).transitionProperty)).toBe("none");
    const follow = page.getByRole("button", { name: "팔로우" });
    await follow.click();
    await expect(page.getByRole("button", { name: "팔로잉" })).toHaveAttribute("aria-pressed", "true");
  });

  test("모션 경로: 고른 길(offset-path)을 따라 offset-distance 0%→100%로, 이징은 따로 바뀐다", async ({ page }) => {
    await page.goto(mp("motion-path"));
    const ball = page.locator("[data-ball]");
    const anim = () =>
      ball.evaluate((el) => {
        const a = el.getAnimations().at(-1)!;
        return { easing: a.effect?.getTiming().easing, frames: (a.effect as KeyframeEffect).getKeyframes().map((f) => f.offsetDistance), path: getComputedStyle(el).offsetPath };
      });
    expect(await anim()).toMatchObject({ easing: "ease-in-out", frames: ["0%", "100%"] });
    await page.getByRole("combobox", { name: "경로" }).selectOption("line");
    expect((await anim()).path).toContain("L 226 14");
    await page.getByRole("combobox", { name: "이징" }).selectOption("linear");
    expect((await anim()).easing).toBe("linear");
  });

  const loopAnims = (page: Page, sel: string) =>
    page.locator(sel).evaluateAll((els) => els.flatMap((el) => el.getAnimations()).map((a) => ({ state: a.playState, iterations: a.effect?.getTiming().iterations, easing: a.effect?.getTiming().easing, duration: a.effect?.getTiming().duration })));

  test("펄스·스핀: 저절로 계속 움직이고 '멈춤'으로 멈추며, 고른 값이 반영된다", async ({ page }) => {
    await page.goto(mp("pulse"));
    expect(await loopAnims(page, "[data-pulse]")).toMatchObject([{ state: "running", iterations: Infinity, duration: 2000 }]);
    await page.getByRole("button", { name: "멈춤" }).click();
    expect((await loopAnims(page, "[data-pulse]"))[0].state).toBe("paused");
    await page.getByRole("combobox", { name: "모양" }).selectOption("ping");
    expect(await loopAnims(page, "[data-pulse]")).toMatchObject([{ state: "running", easing: "cubic-bezier(0, 0, 0.2, 1)" }]);

    await page.goto(mp("spin"));
    expect(await loopAnims(page, "[data-stage] svg")).toMatchObject([{ state: "running", iterations: Infinity, easing: "linear", duration: 1000 }]);
    await page.getByRole("combobox", { name: "곡선" }).selectOption("ease-in-out");
    expect((await loopAnims(page, "[data-stage] svg"))[0].easing).toBe("ease-in-out");
    await page.getByRole("button", { name: "멈춤" }).click();
    expect((await loopAnims(page, "[data-stage] svg"))[0].state).toBe("paused");
  });

  test("펄스·스핀: 움직임 줄이기 설정이면 저절로 움직이지 않고, '움직이기'를 누르면 움직인다", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const [slug, sel] of [["pulse", "[data-pulse]"], ["spin", "[data-stage] svg"]]) {
      await page.goto(mp(slug));
      await expect(page.getByText("저절로 움직이지 않아요")).toBeVisible();
      expect(await loopAnims(page, sel)).toEqual([]);
      await page.getByRole("button", { name: "움직이기" }).click();
      expect((await loopAnims(page, sel))[0].state).toBe("running");
    }
  });

  test("마이크로인터랙션: 누르면 상태가 바뀌고(aria-pressed·aria-checked) 고른 반응 시간으로 피드백한다", async ({ page }) => {
    await page.goto(mp("microinteraction"));
    const like = page.getByRole("button", { name: "좋아요" });
    await page.getByRole("combobox", { name: "반응 시간" }).selectOption("1000");
    await like.click();
    await expect(like).toHaveAttribute("aria-pressed", "true");
    await expect(like).toContainText("13");
    expect(await like.locator("svg").evaluate((el) => el.getAnimations()[0]?.effect?.getTiming().duration)).toBe(1000);
    const sw = page.getByRole("switch", { name: "알림 받기" });
    await sw.click();
    await expect(sw).toHaveAttribute("aria-checked", "true");
    await expect(page.getByText("트리거: 스위치 누름")).toBeVisible();
  });

  test("움직임 줄이기: 기기 설정은 읽기만 하고, 체험 안 스위치로 줄이면 카드는 투명도만·띠는 멈춘다", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(mp("reduced-motion"));
    await expect(page.locator("[data-os]")).toContainText("꺼짐");
    const sw = page.getByRole("switch", { name: "이 체험 안에서 움직임 줄이기" });
    await expect(sw).toHaveAttribute("aria-checked", "false");
    expect(await loopAnims(page, "[data-strip]")).toMatchObject([{ state: "running", iterations: Infinity }]);
    await page.getByRole("button", { name: "멈춤" }).click();
    expect(await loopAnims(page, "[data-strip]")).toEqual([]);
    await sw.click();
    await expect(sw).toHaveAttribute("aria-checked", "true");
    await page.getByRole("button", { name: "다시 재생" }).click();
    const card = await page.locator("[data-card]").evaluate((el) => {
      const a = el.getAnimations()[0];
      return { duration: a.effect?.getTiming().duration, frames: (a.effect as KeyframeEffect).getKeyframes().map((f) => f.transform ?? null) };
    });
    expect(card).toEqual({ duration: 200, frames: [null, null] });
    await expect(page.locator("[data-os]")).toContainText("꺼짐");

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(mp("reduced-motion"));
    await expect(page.locator("[data-os]")).toContainText("켜짐");
    await expect(page.getByRole("switch", { name: "이 체험 안에서 움직임 줄이기" })).toHaveAttribute("aria-checked", "true");
    expect(await loopAnims(page, "[data-strip]")).toEqual([]);
  });
});

test("T-09 묶음 2: 새 연결이 양쪽 상세에 보인다", async ({ page }) => {
  const pairs: [string, string][] = [
    [mp("fade-through"), "크로스페이드"],
    [mp("crossfade"), "페이드 스루(최상위 전환)"],
    [mp("shared-element-transition"), "뷰 전환"],
    ["/components/toggle", "모핑"],
    ["/components/toggle", "마이크로인터랙션"],
    ["/components/modal", "스케일 인·아웃(확대 등장)"],
    ["/components/skeleton", "펄스"],
    ["/components/spinner", "스핀(회전)"],
    ["/components/carousel", "움직임 줄이기"],
    [mp("reduced-motion"), "패럴랙스"],
  ];
  for (const [path, name] of pairs) {
    await page.goto(path);
    await related(page, name);
  }
});

test("390 폭: 전환·등장·피드백·접근성 놀이터는 가로로 넘치지 않는다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  for (const slug of ["fade-through", "view-transition", "morph", "motion-path", "scale-in", "slide-in", "pulse", "spin", "microinteraction", "reduced-motion"]) {
    await page.goto(mp(slug));
    expect(await overflow(), slug).toBeLessThanOrEqual(0);
  }
  await page.goto(mp("scale-in"));
  await page.getByRole("combobox", { name: "시작 크기" }).selectOption("in-0");
  expect(await overflow()).toBeLessThanOrEqual(0);
});


test("T-09 묶음 1 검증 반영: 키프레임 2개면 처음·끝 모두 바닥, 넘치는 곡선도 공이 길 안에 머문다", async ({ page }) => {
  await page.goto(mp("keyframes"));
  await page.getByRole("combobox", { name: "키프레임" }).selectOption("2");
  expect((await stageAnims(page))[0].frames.map((f) => String(f.transform).trim().endsWith("0px)"))).toEqual([true, true]);
  await page.getByRole("combobox", { name: "키프레임" }).selectOption("3");
  expect((await stageAnims(page))[0].frames.map((f) => String(f.transform).includes("-14px"))).toEqual([false, true, false]);

  await page.goto(mp("cubic-bezier"));
  // 재생 중 여러 시점에서 공이 길(ul) 안에 있는지 잰다
  for (const curve of ["cubic-bezier(0, 1.1, 0.8, 4)", "cubic-bezier(0.1, -0.6, 0.2, 0)"]) {
    await page.getByRole("combobox", { name: "곡선" }).selectOption(curve);
    const outside = await page.locator("[data-stage] ul").evaluate((ul) => {
      const li = ul.querySelector("li")!;
      const a = li.getAnimations()[0];
      const track = ul.getBoundingClientRect();
      let worst = 0;
      for (let i = 0; i <= 50; i++) {
        a.currentTime = (Number(a.effect!.getTiming().duration) * i) / 50;
        const ball = li.firstElementChild!.getBoundingClientRect();
        worst = Math.max(worst, track.left - ball.left, ball.right - track.right);
      }
      return worst;
    });
    expect(outside, curve).toBeLessThanOrEqual(1);
  }
});

test("390 폭: 길 무대 놀이터는 재생 중에도 가로로 넘치지 않는다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const cases: [string, string, string][] = [
    ["cubic-bezier", "곡선", "cubic-bezier(0, 1.1, 0.8, 4)"],
    ["cubic-bezier", "곡선", "cubic-bezier(0.1, -0.6, 0.2, 0)"],
    ["spring", "튕김 정도", "strong"],
    ["ease-in-out", "속도", "1200"],
    ["keyframes", "키프레임", "5"],
    ["standard-easing", "속도", "1200"],
  ];
  for (const [slug, label, pick] of cases) {
    await page.goto(mp(slug));
    await page.getByRole("combobox", { name: label }).selectOption(pick); // 고르면 바로 재생된다
    let worst = -Infinity;
    for (let i = 0; i < 12; i++) {
      worst = Math.max(worst, await page.evaluate(() => document.documentElement.scrollWidth - innerWidth));
      await page.waitForTimeout(80);
    }
    expect(worst, slug).toBeLessThanOrEqual(0);
  }
});

// T-10 묶음 1: 게슈탈트 원리 11개 — 단서를 바꾸면 묶음이 달라지고, 그 결과를 글(role=status)로도 알린다
const gp = (slug: string) => `/ux-principles/${slug}`;
/** 알약 라디오(입력은 sr-only)는 라벨을 눌러 고른다 */
const pick = async (page: Page, name: string) => {
  await tryIt(page).locator("label").filter({ has: page.getByRole("radio", { name, exact: true }) }).click();
  await expect(tryIt(page).getByRole("radio", { name, exact: true })).toBeChecked();
};

test("게슈탈트 원리: 같은 점에 간격·모양·바탕·선 단서를 바꾸면 묶음 설명이 바뀐다", async ({ page }) => {
  await page.goto(gp("gestalt-principles"));
  await said(page, "한 덩어리");
  await pick(page, "간격");
  await said(page, "근접성: 두 칸마다 틈을 넓혀");
  await pick(page, "바탕");
  await said(page, "공통 영역");
  await pick(page, "선");
  await said(page, "연결성");
});

test("근접성: 가운데 틈만 넓히면 두 묶음, 줄 사이를 넓히면 세 묶음 — 모양을 섞어도 간격이 이긴다", async ({ page }) => {
  await page.goto(gp("proximity"));
  const dots = tryIt(page).locator("[data-stage] .rounded-full");
  const xOf = async (i: number) => (await dots.nth(i).boundingBox())!.x;
  await pick(page, "가운데 세로 틈");
  await said(page, "왼쪽 6개·오른쪽 6개 두 묶음");
  // 1·2번째 점 사이보다 2·3번째 점 사이가 넓다
  expect((await xOf(2)) - (await xOf(1))).toBeGreaterThan((await xOf(1)) - (await xOf(0)) + 20);
  await expect(tryIt(page).getByText("묶음 사이 간격 42px")).toBeVisible();
  await tryIt(page).getByRole("checkbox", { name: "모양(원·네모) 섞기" }).check();
  await said(page, "근접성은 모양의 유사성을 이길 수 있어요");
  await pick(page, "줄 사이 넓게");
  await said(page, "가로 4개씩 세 묶음");
});

test("유사성: 간격이 같아도 모양을 번갈아 바꾸면 세로줄, 색을 바꾸면 가로줄로 묶인다", async ({ page }) => {
  await page.goto(gp("similarity"));
  await pick(page, "모양");
  await said(page, "세로 4줄");
  await pick(page, "색");
  await said(page, "떨어져 있는 1·3번째 줄도 같은 무리");
});

test("공통 영역: 점 거리는 그대로인데 테두리가 가장 가까운 두 점을 가른다", async ({ page }) => {
  await page.goto(gp("common-region"));
  const dots = tryIt(page).locator("[data-stage] .rounded-full");
  const xs = () => dots.evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().x)));
  const before = await xs();
  await said(page, "가운데 두 점이 가장 가까워");
  await pick(page, "테두리");
  await said(page, "공통 영역은 근접성을 이길 수 있어요");
  expect(await xs()).toEqual(before);
  await pick(page, "바탕색");
  await said(page, "바탕색이 가운데 두 점을 갈라");
});

test("연결성: 선이 없으면 같은 모양끼리, 다른 모양끼리 이으면 이은 둘씩 묶인다", async ({ page }) => {
  await page.goto(gp("uniform-connectedness"));
  await said(page, "유사성");
  await pick(page, "다른 모양끼리 잇기");
  await said(page, "연결성은 작은 차이를 뒤집을 만큼 강해요");
});

test("단순성(프래그넌츠): 같은 선을 원 둘 / 조각 셋으로 읽는 두 해석", async ({ page }) => {
  await page.goto(gp("pragnanz"));
  await said(page, "원 두 개가 겹쳤다고");
  await expect(tryIt(page).locator("[data-stage] circle")).toHaveCount(2);
  await pick(page, "조각으로 나눠 보기");
  await expect(tryIt(page).locator("[data-stage] path")).toHaveCount(3);
  await said(page, "더 복잡한 해석");
});

test("폐쇄성: 빈틈이 너무 크면 메우기 어렵고, 캐러셀의 다음 카드는 걸쳐 보여야 더 있다는 신호가 된다", async ({ page }) => {
  await page.goto(gp("closure"));
  await pick(page, "아주 많이");
  await said(page, "빈칸을 메우기 어렵다");
  await said(page, "40% 정도 걸쳐 보여");
  await pick(page, "안 보이게");
  await said(page, "완결 착각");
  await pick(page, "끝만 살짝");
  await said(page, "너무 작아 놓치기 쉬워요");
});

test("전경-배경: 창을 열면 제목에 초점, 뒤 화면은 막히고, Esc로 닫으면 연 버튼으로 돌아온다", async ({ page }) => {
  await page.goto(gp("figure-ground"));
  const open = tryIt(page).getByRole("button", { name: "주문하기" });
  await open.click();
  await expect(tryIt(page).getByRole("heading", { name: "주문을 확정할까요? (체험)" })).toBeFocused();
  await said(page, "뒤를 어둡게 덮어");
  await page.keyboard.press("Tab");
  await expect(tryIt(page).getByRole("button", { name: "닫기" })).toBeFocused();
  expect(await open.evaluate((e) => e.closest("[inert]") !== null)).toBe(true); // 뒤 화면은 inert로 막힌다
  await pick(page, "그대로");
  await said(page, "무엇이 앞인지 덜 또렷해요");
  await pick(page, "흐리게");
  await said(page, "뒤를 흐리게 해");
  await tryIt(page).getByRole("heading", { name: "주문을 확정할까요? (체험)" }).focus();
  await page.keyboard.press("Escape");
  await expect(tryIt(page).getByRole("button", { name: "주문하기" })).toBeFocused();
});

test("연속성: 엇갈린 점을 두 직선/꺾쇠 둘로 칠해 보고, 메뉴 줄이 들쭉날쭉하면 선이 끊긴다", async ({ page }) => {
  await page.goto(gp("continuity"));
  await said(page, "매끄럽게 이어지는 두 직선");
  await pick(page, "꺾쇠 둘로");
  await said(page, "길이 갑자기 꺾여");
  await pick(page, "들쭉날쭉");
  await said(page, "이어지는 선이 끊겼어요");
});

test("공동 운명: 움직이기를 누르면 고른 점 4개만 같이 움직이고 멈춤으로 멈춘다", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(gp("common-fate"));
  const moving = () => tryIt(page).locator("[data-mover]").evaluateAll((els) => els.filter((e) => e.getAnimations().some((a) => a.playState === "running")).length);
  expect(await moving()).toBe(0); // 저절로 움직이지 않는다
  await tryIt(page).getByRole("button", { name: "움직이기" }).click();
  await expect.poll(moving).toBe(4);
  await said(page, "2·4·5·7번 점이 같이 오르내려");
  await pick(page, "1~4번");
  await said(page, "1~4번 점이 같이");
  await tryIt(page).getByRole("button", { name: "멈춤" }).click();
  await expect.poll(moving).toBe(0);
});

test("공동 운명: 움직임 줄이기 설정이면 멈춘 화살표 그림으로 먼저 보여 준다", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(gp("common-fate"));
  await expect(tryIt(page).getByRole("radio", { name: "화살표(멈춘 그림)" })).toBeChecked();
  await expect(tryIt(page).getByRole("button", { name: "움직이기" })).toHaveCount(0);
  await said(page, "움직이지 않아도 화살표 같은 단서로");
});

test("대칭성: 가운데 축 대칭과 한쪽으로 쏠린 배치를 비교한다", async ({ page }) => {
  await page.goto(gp("symmetry"));
  await said(page, "거울처럼 같아");
  await tryIt(page).getByRole("checkbox", { name: "가운데 축 보이기" }).check();
  await pick(page, "한쪽으로 쏠림");
  await said(page, "한쪽으로 기울어 보여요");
});

test("390 폭: 게슈탈트 조작 UI를 펼쳐도 가로로 넘치지 않는다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const inside = async () => {
    const r = (await tryIt(page).boundingBox())!;
    const widest = await tryIt(page).evaluate((s) => [...s.querySelectorAll("*")].filter((e) => !e.parentElement?.closest("[data-peek]")).map((e) => [e.getBoundingClientRect().right, e.outerHTML.slice(0, 80)] as const).sort((a, b) => b[0] - a[0])[0]);
    expect(widest[0], widest[1]).toBeLessThanOrEqual(r.x + r.width + 1);
  };
  // 폐쇄성의 캐러셀 모형은 뒤 카드가 일부러 잘리므로(data-peek) 그 안은 빼고 잰다
  const cases: [string, string[]][] = [
    ["gestalt-principles", ["간격", "모양", "바탕", "선"]],
    ["proximity", ["가운데 세로 틈", "줄 사이 넓게"]],
    ["similarity", ["색", "모양", "크기"]],
    ["common-region", ["테두리", "바탕색"]],
    ["uniform-connectedness", ["다른 모양끼리 잇기"]],
    ["pragnanz", ["조각으로 나눠 보기"]],
    ["closure", ["아주 많이", "안 보이게", "끝만 살짝"]],
    ["figure-ground", ["흐리게"]],
    ["continuity", ["꺾쇠 둘로", "들쭉날쭉"]],
    ["common-fate", ["1~4번", "화살표(멈춘 그림)"]],
    ["symmetry", ["한쪽으로 쏠림"]],
  ];
  for (const [slug, picks] of cases) {
    await page.goto(gp(slug));
    expect(await overflow(), slug).toBeLessThanOrEqual(0);
    await inside();
    for (const name of picks) {
      await pick(page, name);
      expect(await overflow(), `${slug} ${name}`).toBeLessThanOrEqual(0);
      await inside();
    }
  }
  await page.goto(gp("figure-ground"));
  await tryIt(page).getByRole("button", { name: "주문하기" }).click();
  await inside();
});

// T-10 묶음 2: 주의·인지와 기억 12개 — 체험 결과를 글(role=status)로도 알린다
const btnIn = (page: Page, name: string | RegExp) => tryIt(page).getByRole("button", { name });

test("인지 부하: 복잡한 화면과 단순한 화면에서 배송비를 찾은 시간을 나란히 남긴다", async ({ page }) => {
  await page.goto(gp("cognitive-load"));
  await btnIn(page, "시작").click();
  await btnIn(page, /할인/).click();
  await said(page, "'할인'가 아니에요");
  await btnIn(page, /배송비/).click();
  await said(page, "복잡한 화면에서");
  await pick(page, "단순하게");
  await btnIn(page, "시작").click();
  await expect(btnIn(page, /HOT/)).toHaveCount(0); // 단순한 화면엔 딱지가 없다
  await btnIn(page, /^배송비/).click();
  await said(page, "단순한 화면에서");
  await expect(tryIt(page).getByRole("definition")).toHaveCount(2);
});

test("작업 기억: 3초 뒤 숫자를 가리고, 계속 보이게 하면 그대로 남는다", async ({ page }) => {
  await page.clock.install();
  await page.goto(gp("working-memory"));
  await btnIn(page, "문제 받기").click();
  const problem = tryIt(page).locator("form p").first();
  const [a, b] = (await problem.innerText()).split("+").map((x) => Number(x.trim()));
  await page.clock.runFor(3100);
  await expect(problem).toHaveText("??? + ???");
  await tryIt(page).getByLabel("두 수의 합 (머릿속으로 계산)").fill(String(a + b));
  await btnIn(page, "확인").click();
  await said(page, "맞았어요");
  await pick(page, "계속 보이게");
  await btnIn(page, "문제 받기").click();
  await page.clock.runFor(5000);
  await expect(tryIt(page).locator("form p").first()).not.toHaveText("??? + ???");
});

test("선택적 주의: 가장 싼 상품을 고른 뒤 '오늘 출발' 개수를 물어 정답과 비교한다", async ({ page }) => {
  await page.goto(gp("selective-attention"));
  await btnIn(page, "시작").click();
  const n = await btnIn(page, /오늘 출발/).count();
  await btnIn(page, /6,900원/).click();
  await pick(page, `${n}개`);
  await btnIn(page, "확인").click();
  await said(page, `정답은 ${n}개 — 맞혔어요`);
});

test("배너 맹시: 광고처럼 꾸민 안내·광고 자리는 건너뛰기 쉽고, 본문 흐름의 본문 모양은 읽힌다", async ({ page }) => {
  await page.goto(gp("banner-blindness"));
  await said(page, "광고처럼 꾸민 안내는");
  await pick(page, "본문처럼");
  await said(page, "맨 위 띠는 전통적인 광고 자리");
  await pick(page, "오른쪽 단");
  await said(page, "함께 무시되기 쉬워요");
  await pick(page, "본문 흐름");
  await said(page, "지나치기 어려워요");
});

test("변화 맹시: 빈 화면을 사이에 두고 두 장면이 번갈아 보이고, 바뀐 칸을 누르면 시간을 남기고 멈춘다", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.clock.install();
  await page.goto(gp("change-blindness"));
  await btnIn(page, "시작").click();
  const stage = tryIt(page).locator("[data-scene]");
  await expect(stage).toHaveAttribute("data-scene", "a");
  await page.clock.runFor(1260);
  await expect(stage).toHaveAttribute("data-scene", "blank");
  await page.clock.runFor(300);
  await expect(stage).toHaveAttribute("data-scene", "b");
  const target = tryIt(page).locator("[data-changed]");
  const other = tryIt(page).locator("[data-scene] button:not([data-changed])").first();
  await other.click();
  await said(page, "그대로예요");
  await target.click();
  await said(page, /찾았어요! .* 빈 화면을 사이에 두고/);
  await expect(btnIn(page, "멈춤")).toHaveCount(0);
  // 1.25초에 빈 화면 한 번 — 1초에 3번 넘게 깜빡이지 않는다(WCAG 2.3.1)
  await pick(page, "빼기");
  await btnIn(page, "시작").click();
  await page.clock.runFor(1050);
  await expect(stage).toHaveAttribute("data-scene", "b");
  await btnIn(page, "멈춤").click();
  await page.clock.runFor(3000);
  await expect(stage).toHaveAttribute("data-scene", "b");
});

test("변화 맹시: 움직임 줄이기 설정이면 저절로 번갈아 보이지 않고 '장면 바꾸기'로 넘긴다", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.goto(gp("change-blindness"));
  await btnIn(page, "시작").click();
  const stage = tryIt(page).locator("[data-scene]");
  await page.clock.runFor(3000);
  await expect(stage).toHaveAttribute("data-scene", "a");
  await expect(btnIn(page, "멈춤")).toHaveCount(0);
  await btnIn(page, "장면 바꾸기").click();
  await page.clock.runFor(300);
  await expect(stage).toHaveAttribute("data-scene", "b");
});

test("무주의 맹시: 세는 동안 잠깐 '고릴라'가 나타나고, 끝나면 두 가지를 묻고 알려 준다", async ({ page }) => {
  await page.clock.install();
  await page.goto(gp("inattentional-blindness"));
  await btnIn(page, "6초 세기 시작").click();
  const n = await tryIt(page).getByRole("listitem").filter({ hasText: "ㄱ" }).count();
  await expect(tryIt(page).locator("[data-extra]")).toHaveCount(0);
  await page.clock.runFor(2100);
  await expect(tryIt(page).locator("[data-extra]")).toBeVisible();
  await page.clock.runFor(4000);
  await pick(page, `${n}개`);
  await pick(page, "아니요");
  await btnIn(page, "확인").click();
  await said(page, `'ㄱ'은 ${n}개였어요(맞혔어요)`);
  await said(page, "무주의 맹시");
});

test("전주의 시각 속성: 색·모양이 다른 칸과 숫자만 다른 칸을 찾은 시간을 남긴다", async ({ page }) => {
  await page.goto(gp("preattentive-attributes"));
  await btnIn(page, "시작").click();
  await expect(btnIn(page, /삼각형$/)).toHaveCount(1);
  await btnIn(page, /삼각형$/).click();
  await said(page, "색·모양이 다른 칸");
  await pick(page, "숫자만");
  await btnIn(page, "시작").click();
  const task = await tryIt(page).getByText(/을\(를\) 찾아 누르세요/).innerText();
  await tryIt(page).getByRole("button", { name: task.match(/\d+/)![0], exact: true }).click();
  await said(page, "숫자를 읽어 찾은 칸");
});

test("시각적 위계: 평평한 화면과 위계 있는 화면을 흐리게 보기로 비교한다", async ({ page }) => {
  await page.goto(gp("visual-hierarchy"));
  await said(page, "어디부터 볼지 정해지지 않아요");
  await tryIt(page).getByRole("checkbox", { name: "흐리게 보기 (NN/g 점검법)" }).check();
  expect(await tryIt(page).locator("[data-stage] > div").evaluate((e) => getComputedStyle(e).filter)).toContain("blur");
  await pick(page, "위계 있게");
  await said(page, "의도한 위계대로");
});

test("회상보다 재인: 떠올려 적기 뒤 보기에서 고르기로 넘어가 두 결과를 나란히 보여 준다", async ({ page }) => {
  await page.goto(gp("recognition-over-recall"));
  await btnIn(page, "시작").click();
  await tryIt(page).getByLabel("글자 가운데에 줄을 긋는 서식의 이름은?").fill("취소선");
  await page.keyboard.press("Enter");
  await expect(tryIt(page).getByRole("group", { name: /위로 올려 쓰는 서식/ })).toBeVisible();
  await btnIn(page, "위 첨자").click();
  await said(page, /떠올리기 맞음 · .*고르기 맞음/);
});

test("계열 위치 효과: 낱말 9개를 차례로 보고, 처음과 끝만 적으면 위치별로 알려 준다", async ({ page }) => {
  await page.clock.install();
  await page.goto(gp("serial-position-effect"));
  await btnIn(page, "낱말 9개 보기").click();
  const words: string[] = [];
  const shown = tryIt(page).locator("p[aria-live]");
  for (let k = 0; k < 9; k++) {
    await page.clock.runFor(k === 0 ? 10 : 1200);
    words.push((await shown.innerText()).replace(/^\d+번째:\s*/, "").trim());
  }
  await page.clock.runFor(1300);
  await tryIt(page).getByLabel("기억나는 낱말을 순서 상관없이 띄어 적으세요").fill(`${words[0]} ${words[8]}`);
  await btnIn(page, "확인").click();
  await said(page, "처음 3개 중 1개, 가운데 3개 중 0개, 끝 3개 중 1개를 기억했어요");
});

test("점화 효과: 문장을 읽고 '버_' 낱말을 고르면 어떤 문장이었는지와 함께 알려 준다", async ({ page }) => {
  await page.goto(gp("priming"));
  await btnIn(page, "시작").click();
  await btnIn(page, "읽었어요").click();
  await btnIn(page, "버터").click();
  await said(page, /방금 읽은 건 '(빵|정류장)' 문장이었어요/);
  await btnIn(page, "다른 문장으로 다시").click();
  await btnIn(page, "읽었어요").click();
  await btnIn(page, "버스").click();
  await expect(tryIt(page).getByText(/기록: .* · /)).toBeVisible(); // 두 문장을 번갈아 기록
});

test("멘탈 모델: 사진 보기를 기록에 안 넣으면 뒤로가 목록까지, 넣으면 사진만 닫힌다", async ({ page }) => {
  await page.goto(gp("mental-model"));
  const open = async () => {
    await btnIn(page, "겨울 니트 머플러 →").click();
    await btnIn(page, "사진 크게 보기").click();
    await said(page, "사진 보기가 열렸어요");
  };
  await open();
  await btnIn(page, "← 뒤로").click();
  await said(page, "상품 목록까지 돌아가 버렸어요");
  await pick(page, "한 단계 넣음");
  await open();
  await btnIn(page, "← 뒤로").click();
  await said(page, "기대대로 사진 보기만 닫히고");
  await btnIn(page, "사진 크게 보기").click();
  await page.keyboard.press("Escape");
  await said(page, "사진 보기를 닫았어요");
});

test("390 폭: 주의·인지와 기억 조작 UI를 펼쳐도 가로로 넘치지 않는다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const inside = async (label: string) => {
    const r = (await tryIt(page).boundingBox())!;
    const widest = await tryIt(page).evaluate((s) => [...s.querySelectorAll("*")].map((e) => [e.getBoundingClientRect().right, e.outerHTML.slice(0, 80)] as const).sort((a, b) => b[0] - a[0])[0]);
    expect(widest[0], `${label} ${widest[1]}`).toBeLessThanOrEqual(r.x + r.width + 1);
    expect(await overflow(), label).toBeLessThanOrEqual(0);
  };
  const cases: [string, string[]][] = [
    ["cognitive-load", ["시작"]],
    ["working-memory", ["문제 받기"]],
    ["selective-attention", ["시작"]],
    ["change-blindness", ["시작"]],
    ["inattentional-blindness", ["6초 세기 시작"]],
    ["preattentive-attributes", ["시작"]],
    ["recognition-over-recall", ["시작"]],
    ["serial-position-effect", ["낱말 9개 보기"]],
    ["priming", ["시작", "읽었어요"]],
    ["mental-model", ["겨울 니트 머플러 →", "사진 크게 보기"]],
  ];
  for (const [slug, clicks] of cases) {
    await page.goto(gp(slug));
    await inside(slug);
    for (const name of clicks) {
      await btnIn(page, name).click();
      await inside(`${slug} ${name}`);
    }
  }
  for (const [slug, picks] of [["banner-blindness", ["오른쪽 단", "본문처럼", "본문 흐름"]], ["visual-hierarchy", ["위계 있게"]], ["cognitive-load", ["단순하게"]]] as const) {
    await page.goto(gp(slug));
    for (const name of picks) {
      await pick(page, name);
      await inside(`${slug} ${name}`);
    }
  }
  await page.goto(gp("cognitive-load"));
  await btnIn(page, "시작").click();
  await inside("cognitive-load busy");
});

// T-10 묶음 3: UX 법칙(테슬러·오컴·파레토)과 편향·설득 12개 — 결과는 role=status 글로도 알린다
/** 1~5 점수를 매기고 다음으로(TwoRounds) */
const rate = async (page: Page, n: string, next: string) => {
  await pick(page, n);
  await btnIn(page, next).click();
};

test("테슬러의 법칙: 사용자가 떠안으면 형식 오류까지 직접, 시스템이 떠안으면 주소 찾기·하이픈 자동으로 덜 친다", async ({ page }) => {
  await page.goto(gp("teslers-law"));
  const t = tryIt(page);
  await t.getByLabel("우편번호").fill("12345");
  await t.getByLabel("주소", { exact: true }).fill("체험시 예시구 연습로 12");
  await t.getByLabel("상세 주소").fill("3층");
  await t.getByLabel("연락처").fill("01012345678");
  await btnIn(page, "배송지 저장").click();
  await said(page, "010-0000-0000 형식");
  await t.getByLabel("연락처").fill("010-1234-5678");
  await btnIn(page, "배송지 저장").click();
  await said(page, /사용자가 떠안은 경우: .*직접 친 글자 34자/);
  await pick(page, "시스템이 떠안음");
  await btnIn(page, "주소 찾기").click();
  await btnIn(page, "(12345) 체험시 예시구 연습로 12").click();
  await expect(t.getByLabel("상세 주소")).toBeFocused();
  await page.keyboard.type("3층");
  await t.getByLabel("연락처").fill("01012345678");
  await expect(t.getByLabel("연락처")).toHaveValue("010-1234-5678");
  await btnIn(page, "배송지 저장").click();
  await said(page, /시스템이 떠안은 경우: .*직접 친 글자 13자/);
  await expect(t.getByRole("definition").filter({ hasText: "직접 친 글자" })).toHaveCount(2);
});

test("오컴의 면도날: 필요 없는 요소를 빼면 '끝난' 상태, 필요한 요소를 빼면 지나친 단순화", async ({ page }) => {
  await page.goto(gp("occams-razor"));
  const t = tryIt(page);
  for (const name of ["장식 배너 '알림을 똑똑하게!'", "'이메일로 댓글 받기' 체크 (같은 기능)", "알림 도움말 긴 문단"]) await t.getByRole("checkbox", { name }).uncheck();
  await said(page, "요소 6개 → 3개. 과제는 그대로");
  await t.getByRole("checkbox", { name: "프리미엄 광고 카드" }).uncheck();
  await said(page, "더 덜어 낼 것이 없어요");
  await t.getByRole("checkbox", { name: "저장 버튼" }).uncheck();
  await said(page, "지나친 단순화");
});

test("파레토 법칙: 많이 쓴 순 앞 3개가 82%, 가나다순으로 바꾸면 쏠림이 안 보인다", async ({ page }) => {
  await page.goto(gp("pareto-principle"));
  await said(page, "많이 쓴 순으로 앞 2개 기능이 사용 횟수의 68%");
  await tryIt(page).getByLabel("앞에서 몇 개까지").selectOption("3");
  await said(page, "앞 3개 기능이 사용 횟수의 82%를 차지해요 (기능 30%)");
  await pick(page, "가나다순");
  await said(page, "가나다 순으로 앞 3개");
  await expect(tryIt(page).locator("tr[data-top]")).toHaveCount(3);
});

test("후광 효과: 글이 같은 두 카드의 고객센터 점수를 나란히 보여 준다", async ({ page }) => {
  await page.goto(gp("halo-effect"));
  await rate(page, "2", "다음");
  await rate(page, "4", "결과 보기");
  await expect(tryIt(page).getByText("두 카드의 글은 똑같고")).toBeVisible();
  await expect(tryIt(page).getByText("사람마다 다를 수 있고")).toBeVisible();
});

test("소유 효과: 살 때 값과 내 것일 때 받을 값을 비교한다", async ({ page }) => {
  await page.goto(gp("endowment-effect"));
  await pick(page, "4,000원");
  await btnIn(page, "정했어요").click();
  await expect(tryIt(page).getByText("이제 당신 것이에요")).toBeVisible();
  await pick(page, "8,000원");
  await btnIn(page, "정했어요").click();
  await said(page, "팔 때 값이 살 때 값의 2배예요");
});

test("이케아 효과: 직접 꾸민 표지는 '다 만들었어요' 뒤에야 점수를 매긴다", async ({ page }) => {
  await page.goto(gp("ikea-effect"));
  await rate(page, "3", "다음");
  await expect(tryIt(page).getByRole("radiogroup", { name: /마음에 드나요/ })).toHaveCount(0);
  await expect(tryIt(page).getByRole("group", { name: /마음에 드나요/ })).toHaveCount(0);
  await pick(page, "진한 채움");
  await pick(page, "달");
  await btnIn(page, "다 만들었어요").click();
  await rate(page, "5", "결과 보기");
  await expect(tryIt(page).getByText("공정한 실험이 아니에요")).toBeVisible();
});

test("부정성 편향: 읽은 다섯 가지 중 떠오르는 하나와 다시 이용할 마음을 묻고 알려 준다", async ({ page }) => {
  await page.goto(gp("negativity-bias"));
  await btnIn(page, "다 읽었어요").click();
  await pick(page, "고객센터 답장이 하루 늦었어요");
  await pick(page, "3");
  await btnIn(page, "결과 보기").click();
  await said(page, "(나쁜 일) · 다시 이용할 마음 3점. 다섯 가지 중 넷이 좋은 일");
});

test("가용성 어림법: 지명 명단을 가린 뒤 어느 쪽이 많았는지 묻고 실제 개수를 알려 준다", async ({ page }) => {
  await page.goto(gp("availability-heuristic"));
  await expect(tryIt(page).getByRole("listitem")).toHaveCount(10);
  await btnIn(page, "다 봤어요").click();
  await expect(tryIt(page).getByText("파리")).toHaveCount(0);
  await pick(page, "외국 도시");
  await btnIn(page, "확인").click();
  await said(page, "실제로는 우리나라 동네 6개, 외국 도시 4개였어요");
});

test("만족화: 조건에 맞는 첫 숙소에서 멈추면 만족화라고 알려 주고, 정렬을 바꾸면 맨 위가 바뀐다", async ({ page }) => {
  await page.goto(gp("satisficing"));
  await btnIn(page, /바람채 호텔/).click();
  await said(page, "조건에 안 맞아요");
  await btnIn(page, /숲속 민박/).click();
  await said(page, "조건을 채운 첫 숙소에서 멈췄어요");
  await btnIn(page, /정원 하우스/).click();
  await said(page, "더 살펴봤어요");
  await pick(page, "평점순");
  await expect(tryIt(page).getByRole("listitem").first()).toContainText("정원 하우스");
});

test("상호성 원리: 먼저 가입 요구와 먼저 가치 주기 화면을 차례로 매기고 연구의 두 결과를 함께 알려 준다", async ({ page }) => {
  await page.goto(gp("reciprocity-principle"));
  await expect(tryIt(page).getByText("가입해야 레시피를 볼 수 있어요")).toBeVisible();
  await expect(tryIt(page).getByRole("textbox")).toHaveCount(0); // 입력은 받지 않는다
  await rate(page, "2", "다음");
  await expect(tryIt(page).getByText("10분 김치볶음밥")).toBeVisible();
  await rate(page, "4", "결과 보기");
  await expect(tryIt(page).getByText(/제출할 가능성은 먼저 요구한 쪽이 더 높았어요/)).toBeVisible();
});

test("권위 원리: 같은 추천 글에 다른 분야 직함만 붙인 두 장을 비교한다", async ({ page }) => {
  await page.goto(gp("authority-principle"));
  await rate(page, "3", "다음");
  await expect(tryIt(page).getByText("의학 박사", { exact: true })).toBeVisible();
  await rate(page, "4", "결과 보기");
  await expect(tryIt(page).getByText(/다른 분야\(의학\)의 직함만/)).toBeVisible();
});

test("일관성 원리: 한 문항에 답하면 진행 막대와 함께 이어 답하기를 묻는다", async ({ page }) => {
  await page.goto(gp("commitment-consistency"));
  await rate(page, "2", "다음");
  await pick(page, "가끔");
  await expect(tryIt(page).getByRole("progressbar", { name: "설문 진행" })).toHaveAttribute("aria-valuetext", "20문항 중 1문항 답함");
  await rate(page, "4", "결과 보기");
  await expect(tryIt(page).getByText(/23andMe/)).toBeVisible();
});

test("390 폭: UX 법칙과 편향·설득 조작 UI를 펼쳐도 가로로 넘치지 않는다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const inside = async (label: string) => {
    const r = (await tryIt(page).boundingBox())!;
    const widest = await tryIt(page).evaluate((s) => [...s.querySelectorAll("*")].map((e) => [e.getBoundingClientRect().right, e.outerHTML.slice(0, 80)] as const).sort((a, b) => b[0] - a[0])[0]);
    expect(widest[0], `${label} ${widest[1]}`).toBeLessThanOrEqual(r.x + r.width + 1);
    expect(await overflow(), label).toBeLessThanOrEqual(0);
  };
  const cases: [string, string[]][] = [
    ["teslers-law", []],
    ["occams-razor", []],
    ["pareto-principle", []],
    ["halo-effect", []],
    ["endowment-effect", []],
    ["negativity-bias", ["다 읽었어요"]],
    ["availability-heuristic", ["다 봤어요"]],
    ["satisficing", ["바람채 호텔"]],
    ["reciprocity-principle", []],
    ["authority-principle", []],
  ];
  for (const [slug, clicks] of cases) {
    await page.goto(gp(slug));
    await inside(slug);
    for (const name of clicks) {
      await btnIn(page, new RegExp(name)).click();
      await inside(`${slug} ${name}`);
    }
  }
  await page.goto(gp("teslers-law"));
  await pick(page, "시스템이 떠안음");
  await btnIn(page, "주소 찾기").click();
  await inside("teslers-law 주소 찾기");
  for (const slug of ["halo-effect", "reciprocity-principle", "authority-principle", "commitment-consistency", "ikea-effect"]) {
    await page.goto(gp(slug));
    await rate(page, "3", "다음");
    await inside(`${slug} 2번째`);
  }
  await pick(page, "테두리");
  await inside("ikea-effect 꾸미기");
});

// T-10 묶음 4: 상호작용 원리·접근성 원리 10개 — 결과는 role=status 글로도 알린다
/** 여러 알약 묶음 중 legend로 고른 묶음 안의 보기를 누른다 */
const pickIn = async (page: Page, legend: string | RegExp, name: string) => {
  const g = tryIt(page).getByRole("group", { name: legend });
  await g.locator("label").filter({ has: page.getByRole("radio", { name, exact: true }) }).click();
  await expect(g.getByRole("radio", { name, exact: true })).toBeChecked();
};

test("닐슨의 휴리스틱: 문제마다 어긴 원칙을 고르고 채점한다", async ({ page }) => {
  await page.goto(gp("usability-heuristics"));
  const t = tryIt(page);
  for (const [i, v] of [[1, "1"], [2, "9"], [3, "5"], [4, "4"]] as const) await t.getByLabel(`문제 ${i}이 어긴 휴리스틱`).selectOption(v);
  await btnIn(page, "채점하기").click();
  await said(page, "4개 중 4개가 NN/g 정의와 맞아요");
  await t.getByLabel("문제 2이 어긴 휴리스틱").selectOption("1");
  await btnIn(page, "채점하기").click();
  await said(page, "4개 중 3개");
  await expect(t.getByText("✗ 다시 보세요")).toHaveCount(1);
});

test("어포던스: 지각되는·숨은·거짓 어포던스를 눌러 보고, 거짓 어포던스는 Tab으로도 닿지 않는다", async ({ page }) => {
  await page.goto(gp("affordance"));
  const t = tryIt(page);
  await btnIn(page, "메모 저장").click();
  await said(page, "지각되는 어포던스");
  await btnIn(page, /장보기 목록/).click();
  await said(page, "숨은 어포던스");
  await t.getByText("자세히", { exact: true }).click();
  await said(page, "거짓 어포던스");
  await btnIn(page, /장보기 목록/).focus();
  await page.keyboard.press("Tab");
  await expect(btnIn(page, "정체 밝히기")).toBeFocused();
  await btnIn(page, "정체 밝히기").click();
  await expect(btnIn(page, "정체 밝히기")).toHaveAttribute("aria-pressed", "true");
  await expect(t.getByText("숨은 어포던스", { exact: true })).toBeVisible();
});

test("시그니파이어: 단서가 강한/약한 화면에서 '예약하기'를 찾은 시간을 나란히 남긴다", async ({ page }) => {
  await page.goto(gp("signifier"));
  const t = tryIt(page);
  await btnIn(page, /^시작/).click();
  await expect(t.getByRole("group", { name: "체험용 숙소 카드" }).or(t.locator('[aria-label="체험용 숙소 카드"]'))).toBeFocused();
  await btnIn(page, "예약하기").click();
  await said(page, "단서가 강한 화면");
  await pick(page, "약함");
  await btnIn(page, /^시작/).click();
  await btnIn(page, "예약하기").click();
  await said(page, "단서가 약한 화면");
  await expect(t.getByRole("definition").filter({ hasText: "초" })).toHaveCount(2);
});

test("발견 가능성: 보이는 메뉴는 한 번에, 햄버거 뒤에 숨긴 메뉴는 열고 나서야 찾는다", async ({ page }) => {
  await page.goto(gp("discoverability"));
  await btnIn(page, "배송 조회").click();
  await said(page, "보이는 메뉴에서 1번");
  await pick(page, "☰ 뒤에 숨김");
  await expect(btnIn(page, "배송 조회")).toHaveCount(0);
  await btnIn(page, "오늘의 특가").click();
  await said(page, "아직 '배송 조회'가 아니에요");
  await expect(btnIn(page, "메뉴")).toHaveAttribute("aria-expanded", "false");
  await btnIn(page, "메뉴").click();
  await expect(btnIn(page, "메뉴")).toHaveAttribute("aria-expanded", "true");
  await btnIn(page, "배송 조회").click();
  await said(page, "숨긴 메뉴에서 3번");
});

test("실수와 착오: 다섯 예를 나누고 채점한다", async ({ page }) => {
  await page.goto(gp("slips-and-mistakes"));
  const answers = ["실수", "실수", "착오", "착오", "실수"];
  for (const [i, a] of answers.entries()) await pickIn(page, new RegExp(`^${i + 1}\\. `), a);
  await btnIn(page, "채점하기").click();
  await said(page, "5개 중 5개를 맞혔어요");
  await pickIn(page, /^3\. /, "실수");
  await btnIn(page, "채점하기").click();
  await said(page, "5개 중 4개");
});

test("POUR: 원칙마다 지킨 예와 어긴 예 — 이름 없는 버튼, Tab이 건너뛰는 div, 역할 있는 스위치", async ({ page }) => {
  await page.goto(gp("pour"));
  const t = tryIt(page);
  await btnIn(page, "장바구니").click();
  await said(page, "이름을 읽어요");
  await pick(page, "조작");
  await expect(btnIn(page, "쿠폰 받기")).toHaveCount(1); // div는 버튼이 아니다
  await t.getByText("쿠폰 받기").nth(1).click();
  await said(page, "마우스로만 눌렸어요");
  await pick(page, "견고");
  const sw = t.getByRole("switch");
  await expect(sw).toHaveAttribute("aria-checked", "false");
  await sw.click();
  await expect(sw).toHaveAttribute("aria-checked", "true");
  await said(page, "역할(스위치)");
});

test("최소 터치 영역: 크기·간격에 따라 WCAG 2.5.8·2.5.5 판정과 잰 크기가 바뀐다", async ({ page }) => {
  await page.goto(gp("target-size"));
  const t = tryIt(page);
  await expect(t.getByText("실패 (작고 붙어 있음)")).toBeVisible();
  await t.getByLabel("버튼 사이 간격").selectOption("8");
  await expect(t.getByText(/통과 \(간격 예외/)).toBeVisible();
  await t.getByLabel("버튼 크기 (CSS px)").selectOption("44");
  await expect(t.getByText("44×44 CSS px · 간격 8px")).toBeVisible();
  await expect(t.getByRole("definition").filter({ hasText: /^통과$/ })).toHaveCount(1);
  await btnIn(page, "기울임").click();
  await btnIn(page, "굵게").click();
  await said(page, "맞게 누름 1번 · 옆 버튼 잘못 누름 1번");
});

test("명도 대비: WCAG 공식대로 계산하고 반올림하지 않는다", async ({ page }) => {
  await page.goto(gp("color-contrast"));
  const t = tryIt(page);
  await said(page, "대비 비율 4.54:1");
  await t.getByLabel("예시 색 고르기").selectOption("#777777/#ffffff");
  await said(page, "대비 비율 4.47:1");
  await expect(t.getByText("✗ 실패 · 본문 글자 (1.4.3, 4.5:1)")).toBeVisible();
  await expect(t.getByText(/✓ 통과 · 큰 글자/)).toBeVisible();
  await t.getByLabel(/^글자 색/).fill("#000000");
  await said(page, "대비 비율 21.00:1");
  await expect(t.getByLabel("예시 색 고르기")).toHaveValue("#000000/#ffffff");
});

test("색에만 의존하지 않기: 색만 쓰면 어느 칸이 오류인지 글로 알 수 없고, 모양·글을 더하면 알린다", async ({ page }) => {
  await page.goto(gp("use-of-color"));
  const t = tryIt(page);
  await expect(t.getByText("⚠ 이메일 형식이 아니에요")).toHaveCount(0);
  await t.getByRole("checkbox", { name: /흑백으로 보기/ }).check();
  await pick(page, "모르겠어요");
  await said(page, "오류는 이메일 칸이었어요. 색(빨강/초록)만으로");
  await pick(page, "색 + 모양·글");
  await expect(t.getByText("⚠ 이메일 형식이 아니에요")).toBeVisible();
  await pick(page, "이메일");
  await said(page, "⚠ 모양과 글로 알 수 있어요");
});

test("초점 표시: Tab으로 옮기면 위 묶음은 윤곽이 보이고 아래 묶음은 지워져 있다", async ({ page }) => {
  await page.goto(gp("focus-visible"));
  const t = tryIt(page);
  const shown = t.getByRole("group", { name: "초점 표시 있음 도구" });
  const hidden = t.getByRole("group", { name: /초점 표시 지움/ });
  await shown.getByRole("button", { name: "굵게" }).focus();
  await page.keyboard.press("Tab");
  const b = shown.getByRole("button", { name: "기울임" });
  await expect(b).toBeFocused();
  expect(await b.evaluate((e) => getComputedStyle(e).outlineStyle)).toBe("solid");
  await expect(t.getByText("지금 초점: 초점 표시 있음 › 기울임")).toBeVisible();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  const h = hidden.getByRole("button", { name: "굵게" });
  await expect(h).toBeFocused();
  expect(await h.evaluate((e) => getComputedStyle(e).outlineStyle)).toBe("none");
  await expect(t.getByText(/눈으로는 초점이 보이지 않아요/)).toBeVisible();
});

test("390 폭: 상호작용·접근성 원리 조작 UI를 펼쳐도 가로로 넘치지 않는다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const inside = async (label: string) => {
    const r = (await tryIt(page).boundingBox())!;
    const widest = await tryIt(page).evaluate((s) => [...s.querySelectorAll("*")].map((e) => [e.getBoundingClientRect().right, e.outerHTML.slice(0, 80)] as const).sort((a, b) => b[0] - a[0])[0]);
    expect(widest[0], `${label} ${widest[1]}`).toBeLessThanOrEqual(r.x + r.width + 1);
    expect(await overflow(), label).toBeLessThanOrEqual(0);
  };
  const cases: [string, string[]][] = [
    ["usability-heuristics", ["채점하기"]],
    ["affordance", ["정체 밝히기"]],
    ["signifier", ["^시작"]],
    ["discoverability", []],
    ["slips-and-mistakes", ["채점하기"]],
    ["pour", []],
    ["target-size", []],
    ["color-contrast", []],
    ["use-of-color", []],
    ["focus-visible", []],
  ];
  for (const [slug, clicks] of cases) {
    await page.goto(gp(slug));
    await inside(slug);
    for (const name of clicks) {
      await btnIn(page, new RegExp(name)).click();
      await inside(`${slug} ${name}`);
    }
  }
  await page.goto(gp("discoverability"));
  await pick(page, "☰ 뒤에 숨김");
  await btnIn(page, "메뉴").click();
  await inside("discoverability 숨긴 메뉴");
  await page.goto(gp("pour"));
  for (const p of ["조작", "이해", "견고"]) {
    await pick(page, p);
    await inside(`pour ${p}`);
  }
  await page.goto(gp("target-size"));
  await tryIt(page).getByLabel("버튼 크기 (CSS px)").selectOption("44");
  await tryIt(page).getByLabel("버튼 사이 간격").selectOption("8");
  await inside("target-size 44");
  await page.goto(gp("use-of-color"));
  await pick(page, "색 + 모양·글");
  await inside("use-of-color 모양·글");
});

// T-10 묶음 5: 다크 패턴 9개 — 같은 과업을 속이는 화면·정직한 화면으로 나란히 해 보고, 결과는 role=status 글로도 알린다
const side = (page: Page, honest: boolean) => tryIt(page).getByRole("region", { name: honest ? "정직한 화면" : "속이는 화면" });
const saidIn = (page: Page, honest: boolean, text: string | RegExp) => expect(side(page, honest).getByRole("status").filter({ hasText: text })).toBeVisible();

test("새 작은 분류 '다크 패턴': 분류 탐색기 칩으로 17개가 나온다", async ({ page }) => {
  await page.goto("/?c=ux-principles");
  const chip = page.getByRole("navigation", { name: "분류" }).getByRole("link", { name: "다크 패턴 17" });
  await expect(chip).toBeVisible();
  await chip.click();
  await expect(page).toHaveURL("/?c=ux-principles&s=deceptive-pattern");
  await expect(page.locator("a[data-term]")).toHaveCount(17);
});

test("다크 패턴: 장면마다 유형을 고르고 채점한다", async ({ page }) => {
  await page.goto(gp("dark-pattern"));
  const t = tryIt(page);
  for (const [i, v] of [[1, "1"], [2, "5"], [3, "8"], [4, "3"], [5, "4"]] as const) await t.getByLabel(`장면 ${i}의 유형`).selectOption(v);
  await btnIn(page, "채점하기").click();
  await said(page, "5개 중 5개를 맞혔어요");
  await t.getByLabel("장면 5의 유형").selectOption("7");
  await btnIn(page, "채점하기").click();
  await said(page, "5개 중 4개");
});

test("해지 방해: 속이는 화면은 숨긴 메뉴·설문·할인·확인을 지나 5번, 정직한 화면은 2번에 해지된다(키보드로)", async ({ page }) => {
  await page.goto(gp("hard-to-cancel"));
  const d = side(page, false);
  await expect(d.getByRole("button", { name: "구독 해지" })).toHaveCount(0);
  for (const name of ["도움말·기타", "구독 해지 안내", "잘 안 써요", "그래도 해지할래요", "해지 확정"]) {
    await d.getByRole("button", { name }).focus();
    await page.keyboard.press("Enter");
  }
  await saidIn(page, false, "해지 완료 — 누른 횟수 5번");
  const h = side(page, true);
  await h.getByRole("button", { name: "구독 해지" }).click();
  await expect(h.getByRole("button", { name: "해지하기" })).toBeVisible();
  await h.getByRole("button", { name: "해지하기" }).click();
  await saidIn(page, true, "해지 완료 — 누른 횟수 2번");
  await btnIn(page, "처음부터").click();
  await expect(side(page, true).getByRole("button", { name: "구독 해지" })).toBeVisible();
});

test("해지 방해: 붙잡는 할인을 누르면 처음 화면으로 돌아간다", async ({ page }) => {
  await page.goto(gp("hard-to-cancel"));
  const d = side(page, false);
  for (const name of ["도움말·기타", "구독 해지 안내", "가격이 비싸요", "할인 받고 계속 쓰기"]) await d.getByRole("button", { name }).click();
  await saidIn(page, false, "구독이 유지됐어요");
  await expect(d.getByRole("button", { name: "도움말·기타" })).toBeVisible();
});

test("시각적 방해: 작게 낮춘 '필수만 허용'도 Tab으로 닿고, 그 전에 다른 버튼을 누른 횟수를 알린다", async ({ page }) => {
  await page.goto(gp("visual-interference"));
  const d = side(page, false);
  await d.getByRole("button", { name: "모두 허용" }).click();
  await saidIn(page, false, "과업은 '필수만 허용'");
  await page.keyboard.press("Tab");
  await expect(d.getByRole("button", { name: "필수만 허용" })).toBeFocused();
  await page.keyboard.press("Enter");
  await saidIn(page, false, "다른 버튼을 1번 눌렀어요");
  await side(page, true).getByRole("button", { name: "필수만 허용" }).click();
  await saidIn(page, true, "다른 버튼을 0번 눌렀어요");
});

test("반복 간섭: '나중에'만 있으면 넘길 때마다 3번 끼어들고, '다시 묻지 않기'는 1번이다", async ({ page }) => {
  await page.goto(gp("nagging"));
  const d = side(page, false);
  for (let i = 0; i < 3; i++) {
    await d.getByRole("button", { name: "다음 글" }).click();
    await expect(d.getByRole("group", { name: "알림 요청" })).toBeFocused();
    await d.getByRole("button", { name: "나중에" }).click();
  }
  await saidIn(page, false, "알림 요청이 3번 끼어들었어요");
  const h = side(page, true);
  await h.getByRole("button", { name: "다음 글" }).click();
  await h.getByRole("button", { name: "아니요, 다시 묻지 않기" }).click();
  await expect(h.getByRole("button", { name: "다음 글" })).toBeFocused();
  await h.getByRole("button", { name: "다음 글" }).click();
  await expect(h.getByRole("group", { name: "알림 요청" })).toHaveCount(0);
  await h.getByRole("button", { name: "다음 글" }).click();
  await saidIn(page, true, "알림 요청이 1번 끼어들었어요");
});

test("사전 선택: 그대로 두면 속이는 화면은 보험·광고 수신이 들어가고, 정직한 화면은 빈 칸이다", async ({ page }) => {
  await page.goto(gp("preselection"));
  const d = side(page, false);
  await expect(d.getByRole("checkbox", { name: /여행자 보험/ })).toBeChecked();
  await d.getByRole("button", { name: "결제 금액 확인" }).click();
  await saidIn(page, false, "결제 금액 125,000원 · 보험 추가됨 · 광고 수신 동의함 (처음 상태 그대로)");
  await d.getByRole("checkbox", { name: /여행자 보험/ }).uncheck();
  await d.getByRole("button", { name: "결제 금액 확인" }).click();
  await saidIn(page, false, "결제 금액 120,000원 · 보험 없음");
  const h = side(page, true);
  await expect(h.getByRole("checkbox", { name: /광고/ })).not.toBeChecked();
  await h.getByRole("button", { name: "결제 금액 확인" }).click();
  await saidIn(page, true, "결제 금액 120,000원 · 보험 없음 · 광고 수신 동의 안 함");
});

test("숨은 비용: 속이는 화면은 처음 본 값보다 5,500원 많고, 정직한 화면은 처음부터 총액이다", async ({ page }) => {
  await page.goto(gp("hidden-costs"));
  for (const honest of [false, true]) {
    const s = side(page, honest);
    await s.getByRole("button", { name: "구매하기" }).click();
    await expect(s.locator("[tabindex='-1']")).toBeFocused();
    await expect(s.getByText("단계 2 / 3")).toBeVisible();
    await s.getByRole("button", { name: "다음" }).click();
    await s.getByRole("button", { name: "결제하기" }).click();
  }
  await saidIn(page, false, "처음 본 값 19,000원 → 결제 금액 24,500원 (5,500원 더 많음)");
  await saidIn(page, true, "처음 본 값 24,500원 → 결제 금액 24,500원 (같음)");
});

test("숨은 구독: 자동 결제가 약관 속에만 있으면 8일 뒤 결제되고, 정직한 화면은 자동 갱신 토글을 보여 준다", async ({ page }) => {
  await page.goto(gp("hidden-subscription"));
  const d = side(page, false);
  await d.getByRole("button", { name: "무료 체험 시작" }).click();
  await d.getByRole("button", { name: "8일 뒤로 넘겨 보기" }).click();
  await saidIn(page, false, "알림 없이 9,900원이 결제됐어요");
  await d.getByText("약관 보기").click();
  await expect(d.getByText(/자동 결제됩니다/)).toBeVisible();
  const h = side(page, true);
  const sw = h.getByRole("switch", { name: /자동 갱신/ });
  await expect(sw).toHaveAttribute("aria-checked", "true"); // 안내문 '이후 매달 자동 결제'와 같은 처음 상태
  await h.getByRole("button", { name: "무료 체험 시작" }).click();
  await h.getByRole("button", { name: "8일 뒤로 넘겨 보기" }).click();
  await saidIn(page, true, "3일 전에 알림을 받았고");
  await sw.click();
  await expect(sw).toHaveAttribute("aria-checked", "false");
  await h.getByRole("button", { name: "8일 뒤로 넘겨 보기" }).click();
  await saidIn(page, true, "결제 없이 체험이 끝났어요");
});

test("몰래 장바구니 담기: 속이는 화면엔 담지 않은 양말 세트가 들어 있고 빼면 사라진다, 정직한 화면은 추천으로 따로", async ({ page }) => {
  await page.goto(gp("sneak-into-basket"));
  const d = side(page, false);
  await d.getByRole("button", { name: "장바구니 담기" }).click();
  await saidIn(page, false, "장바구니 2개 · 합계 62,000원 · 담지 않은 양말 세트가 들어 있어요");
  await d.getByRole("button", { name: "양말 세트 빼기" }).click();
  await saidIn(page, false, /^장바구니 1개 · 합계 59,000원$/);
  const h = side(page, true);
  await h.getByRole("button", { name: "장바구니 담기" }).click();
  await saidIn(page, true, /^장바구니 1개 · 합계 59,000원$/);
  await h.getByRole("button", { name: "양말 세트 담기" }).click();
  await saidIn(page, true, /^장바구니 2개 · 합계 62,000원$/);
});

test("거절 망신 주기: 거절 문구를 누르고 불편했는지 답한다", async ({ page }) => {
  await page.goto(gp("confirmshaming"));
  const d = side(page, false);
  await d.getByRole("button", { name: "아니요, 저는 돈 아끼는 게 싫어요" }).click();
  await d.locator("label").filter({ has: page.getByRole("radio", { name: "예", exact: true }) }).click();
  await saidIn(page, false, "거절했어요 · 불편했나요? 예");
  await side(page, true).getByRole("button", { name: "괜찮아요" }).click();
  await saidIn(page, true, "'괜찮아요'를 눌러 거절했어요");
});

test("390 폭: 다크 패턴 조작 UI를 펼쳐도 가로로 넘치지 않는다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const inside = async (label: string) => {
    const r = (await tryIt(page).boundingBox())!;
    const widest = await tryIt(page).evaluate((s) => [...s.querySelectorAll("*")].map((e) => [e.getBoundingClientRect().right, e.outerHTML.slice(0, 80)] as const).sort((a, b) => b[0] - a[0])[0]);
    expect(widest[0], `${label} ${widest[1]}`).toBeLessThanOrEqual(r.x + r.width + 1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), label).toBeLessThanOrEqual(0);
  };
  const cases: [string, string[]][] = [
    ["dark-pattern", ["채점하기"]],
    ["hard-to-cancel", ["도움말·기타", "구독 해지 안내", "잘 안 써요"]],
    ["visual-interference", ["모두 허용"]],
    ["nagging", ["다음 글"]],
    ["preselection", ["결제 금액 확인"]],
    ["hidden-costs", ["구매하기", "다음", "결제하기"]],
    ["hidden-subscription", ["무료 체험 시작", "8일 뒤로 넘겨 보기"]],
    ["sneak-into-basket", ["장바구니 담기"]],
    ["confirmshaming", ["아니요, 저는 돈 아끼는 게 싫어요"]],
  ];
  for (const [slug, clicks] of cases) {
    await page.goto(gp(slug));
    await inside(slug);
    for (const name of clicks) {
      await tryIt(page).getByRole("button", { name, exact: true }).first().click();
      await inside(`${slug} ${name}`);
    }
  }
});

// T-10 묶음 6: 다크 패턴 8개 — 묶음 5와 같은 '속이는 화면 vs 정직한 화면' 체험
test("헷갈리는 문구: 속이는 화면은 칸마다 체크 뜻이 반대라 둘 다 바꿔야 하고, 정직한 화면은 그대로 저장하면 된다", async ({ page }) => {
  await page.goto(gp("trick-wording"));
  const d = side(page, false);
  await expect(d.getByRole("checkbox", { name: /받고 싶지 않으시면/ })).toBeChecked();
  await d.getByRole("button", { name: "저장" }).click();
  await saidIn(page, false, "소식 메일 받음 · 제휴 광고 메일 받음 · 과업과 달라요");
  await d.getByRole("checkbox", { name: /받고 싶지 않으시면/ }).uncheck();
  await d.getByRole("checkbox", { name: /받지 않으려면 체크/ }).focus();
  await page.keyboard.press("Space");
  await d.getByRole("button", { name: "저장" }).click();
  await saidIn(page, false, "소식 메일 안 받음 · 제휴 광고 메일 안 받음 ✓ 과업대로예요");
  await side(page, true).getByRole("button", { name: "저장" }).click();
  await saidIn(page, true, "✓ 과업대로예요");
});

test("강제 행동: 속이는 화면은 가입·묶음 동의를 거쳐야 주문되고, 정직한 화면은 비회원 주문이 2번에 끝난다", async ({ page }) => {
  await page.goto(gp("forced-action"));
  const d = side(page, false);
  await d.getByRole("button", { name: "주문하기" }).click();
  await expect(d.getByRole("button", { name: /비회원/ })).toHaveCount(0);
  await d.getByRole("button", { name: "가입하고 계속" }).click();
  await d.getByRole("button", { name: /모두 동의하고 가입/ }).click();
  await saidIn(page, false, "주문 완료 — 가입함 · 마케팅 수신 동의함(묶음 동의) · 누른 횟수 3번");
  const h = side(page, true);
  await h.getByRole("button", { name: "주문하기" }).click();
  await expect(h.getByRole("button", { name: "비회원으로 주문" })).toBeVisible();
  await h.getByRole("button", { name: "비회원으로 주문" }).click();
  await saidIn(page, true, "주문 완료 — 가입 안 함 · 마케팅 수신 동의 안 함 · 누른 횟수 2번");
});

test("가짜 긴급성: 타이머가 0이 되면 다시 10초부터 돌고, 멈출 수 있으며, 정직한 화면은 정해진 마감이다", async ({ page }) => {
  await page.clock.install();
  await page.goto(gp("fake-urgency"));
  const d = side(page, false);
  await expect(d.getByRole("timer")).toHaveText("00:00:10");
  await page.clock.runFor(11000);
  await expect(d.getByText("다시 시작한 횟수: 1번")).toBeVisible();
  await d.getByRole("button", { name: "타이머 멈춤" }).click();
  const t = await d.getByRole("timer").textContent();
  await page.clock.runFor(3000);
  await expect(d.getByRole("timer")).toHaveText(t!);
  await d.getByRole("button", { name: "지금 사기" }).click();
  await saidIn(page, false, "1번 다시 시작했어요. 이 특가에는 실제 마감이 없어요");
  await btnIn(page, "처음부터").click();
  await expect(side(page, false).getByRole("timer")).toHaveText("00:00:10");
  await side(page, true).getByRole("button", { name: "지금 사기" }).click();
  await saidIn(page, true, "12월 31일 23:59로 정해져 있어요");
});

test("가짜 긴급성: 움직임 줄이기 설정이면 타이머가 멈춘 채 시작한다", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.goto(gp("fake-urgency"));
  const d = side(page, false);
  await expect(d.getByRole("button", { name: "타이머 움직이기" })).toBeVisible();
  await page.clock.runFor(3000);
  await expect(d.getByRole("timer")).toHaveText("00:00:10");
});

test("가짜 희소성: 며칠이 지나도 속이는 화면은 '2개 남음', 정직한 화면은 실제 재고가 준다", async ({ page }) => {
  await page.goto(gp("fake-scarcity"));
  for (const honest of [false, true]) for (let i = 0; i < 2; i++) await side(page, honest).getByRole("button", { name: "하루 뒤 다시 와 보기" }).click();
  await saidIn(page, false, "3일째: 여전히 '2개 남음' — 실제 재고는 114개예요");
  await saidIn(page, true, "3일째: 재고 114개 — 실제 재고 그대로예요");
});

test("가짜 사회적 증거: 다시 열 때마다 속이는 화면은 사람·시간이 바뀌고, 정직한 화면은 같은 기록이다", async ({ page }) => {
  await page.goto(gp("fake-social-proof"));
  const d = side(page, false);
  await expect(d.getByText("회원 A님(부산)이 2분 전에 샀어요")).toBeVisible();
  await d.getByRole("button", { name: "상품 페이지 다시 열기" }).click();
  await saidIn(page, false, "2번째로 열었어요: '회원 B님(대전)이 5분 전에 샀어요' — 열 때마다 사람·시간이 바뀌어요");
  await side(page, true).getByRole("button", { name: "상품 페이지 다시 열기" }).click();
  await saidIn(page, true, "'최근 7일 구매 23건 (주문 기록에서 셈)' — 같은 기록이라 같은 값이에요");
});

test("위장 광고: 큰 '다운로드'는 광고라 세고, 진짜 버튼은 작아도 Tab으로 닿는다. 정직한 화면의 광고는 '광고' 영역에 따로", async ({ page }) => {
  await page.goto(gp("disguised-ads"));
  const d = side(page, false);
  await d.getByRole("button", { name: "다운로드", exact: true }).click();
  await saidIn(page, false, "광고를 눌렀어요");
  await page.keyboard.press("Tab");
  await expect(d.getByRole("button", { name: "사진 편집기 내려받기" })).toBeFocused();
  await page.keyboard.press("Enter");
  await saidIn(page, false, "그 전에 광고를 1번 눌렀어요");
  const h = side(page, true);
  await expect(h.getByRole("complementary", { name: "광고" })).toBeVisible();
  await h.getByRole("button", { name: "사진 편집기 내려받기" }).click();
  await saidIn(page, true, "그 전에 광고를 0번 눌렀어요");
});

test("비교 방해: 단위가 섞인 화면에서 B를 고르면 1년에 더 비싼 쪽이라고 알리고, 정직한 화면은 표로 총액을 보여 준다", async ({ page }) => {
  await page.goto(gp("comparison-prevention"));
  await side(page, false).getByRole("button", { name: "B 고르기" }).click();
  await saidIn(page, false, "1년 총액 A 150,800원 · B 157,080원 → 6,280원 더 비싼 쪽이에요");
  const h = side(page, true);
  await expect(h.getByRole("rowheader", { name: /1년/ })).toBeVisible();
  await h.getByRole("button", { name: "A 고르기" }).click();
  await saidIn(page, true, "더 싼 쪽이에요");
});

test("슬러지: 속이는 화면은 거부까지 7번(허용은 1번), 정직한 화면은 거부도 1번", async ({ page }) => {
  await page.goto(gp("sludge"));
  const d = side(page, false);
  await expect(d.getByRole("button", { name: "모두 거부" })).toHaveCount(0);
  await d.getByRole("button", { name: "설정" }).click();
  for (const k of ["분석", "광고", "맞춤 추천"]) {
    const sw = d.getByRole("switch", { name: `${k} 쿠키`, exact: true }) // 상태는 aria-checked로만 — 이름에 겹치지 않는다;
    await expect(sw).toHaveAttribute("aria-checked", "true");
    await sw.click();
    await expect(sw).toHaveAttribute("aria-checked", "false");
    await d.getByRole("button", { name: /^(다음|저장)$/ }).click();
  }
  await saidIn(page, false, "누른 횟수 7번 (허용은 1번) · 모두 거부됐어요");
  await side(page, true).getByRole("button", { name: "모두 거부" }).click();
  await saidIn(page, true, "모두 거부했어요 — 누른 횟수 1번");
});

test("390 폭: 다크 패턴(묶음 6) 조작 UI를 펼쳐도 가로로 넘치지 않는다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const inside = async (label: string) => {
    const r = (await tryIt(page).boundingBox())!;
    const widest = await tryIt(page).evaluate((s) => [...s.querySelectorAll("*")].map((e) => [e.getBoundingClientRect().right, e.outerHTML.slice(0, 80)] as const).sort((a, b) => b[0] - a[0])[0]);
    expect(widest[0], `${label} ${widest[1]}`).toBeLessThanOrEqual(r.x + r.width + 1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), label).toBeLessThanOrEqual(0);
  };
  const cases: [string, string[]][] = [
    ["trick-wording", ["저장"]],
    ["forced-action", ["주문하기", "가입하고 계속", "약관·개인정보·마케팅 수신 모두 동의하고 가입"]],
    ["fake-urgency", ["지금 사기"]],
    ["fake-scarcity", ["하루 뒤 다시 와 보기"]],
    ["fake-social-proof", ["상품 페이지 다시 열기"]],
    ["disguised-ads", ["다운로드"]],
    ["comparison-prevention", ["B 고르기"]],
    ["sludge", ["설정", "다음", "다음", "저장"]],
  ];
  for (const [slug, clicks] of cases) {
    await page.goto(gp(slug));
    await inside(slug);
    for (const name of clicks) {
      await tryIt(page).getByRole("button", { name, exact: true }).first().click();
      await inside(`${slug} ${name}`);
    }
  }
});

test.describe("첫 화면 소개 (T-12)", () => {
  const nav = (page: Page) => page.getByRole("navigation", { name: "분류" });
  const cards = (page: Page) => page.locator("[data-sub] a[data-term]");
  const intro = (page: Page) => page.getByRole("heading", { name: "이렇게 쓰세요" });
  const catCard = (page: Page, slug: string) => page.locator(`a[data-cat="${slug}"]`);

  test("목적·이용 방법·분류 카드 5개(개수는 데이터)가 있고 헷갈리는 짝·카드 목록은 없다", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");
    await expect(page.getByText("디자이너·프론트엔드 개발자, 바이브코딩 속 AI까지 같은 말로 이야기하도록, UI 컴포넌트·UX 원리·스타일(색·타이포그래피·간격) 442개의 이름과 뜻을 모았어요.")).toBeVisible();
    await expect(intro(page)).toBeVisible();
    const steps = page.getByRole("region", { name: "이렇게 쓰세요" }).getByRole("listitem");
    await expect(steps).toHaveCount(3);
    await expect(steps.getByRole("heading", { level: 3 })).toHaveText(["1찾기", "2만져 보기", "3AI에게 말하기"]);
    await expect(page.locator("a[data-cat]")).toHaveCount(5);
    let sum = 0;
    for (const [slug, name] of [["components", "컴포넌트"], ["layout-patterns", "레이아웃·패턴"], ["motion", "모션"], ["ux-principles", "UX 원리"], ["style", "스타일·비주얼"]]) {
      // 카드의 개수 = 분류 나무의 개수(둘 다 데이터에서)
      const n = Number((await nav(page).getByRole("button", { name: new RegExp(`^${name}`) }).textContent())!.match(/\d+/)![0]);
      await expect(catCard(page, slug)).toContainText(new RegExp(`^${name}\\s*${n}`));
      sum += n;
    }
    expect(sum).toBe(442);
    await expect(page.getByRole("link", { name: "전체 442개 보기 →" })).toHaveAttribute("href", "/?c=all");
    await expect(page.getByRole("region", { name: "헷갈리는 짝" })).toHaveCount(0); // 대장님: 소개에서 뺌
    await expect(cards(page)).toHaveCount(0);
    await expect(nav(page).locator("[aria-current]")).toHaveText(["홈"]); // 소개에서는 고른 분류가 없고 '홈'만 현재 위치
  });

  test("분류 카드 → 그 분류 목록, 뒤로 가기 → 소개, 키보드로도", async ({ page }) => {
    await page.goto("/");
    await catCard(page, "motion").click();
    await expect(page).toHaveURL("/?c=motion");
    await expect(cards(page)).toHaveCount(55);
    await expect(intro(page)).toHaveCount(0);
    await page.goBack();
    await expect(page).toHaveURL("/");
    await expect(intro(page)).toBeVisible();
    await catCard(page, "ux-principles").focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL("/?c=ux-principles");
    await expect(cards(page)).toHaveCount(80);
    await page.reload();
    await expect(cards(page)).toHaveCount(80);
    // 머리줄 이름을 누르면 소개로
    await page.getByRole("banner").getByRole("link", { name: "UI · UX Dex" }).click();
    await expect(page).toHaveURL("/");
    await expect(intro(page)).toBeVisible();
    await expect(cards(page)).toHaveCount(0);
  });

  test("'전체 442개 보기' → 442개, 새로고침·뒤로 가기에도 유지", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "전체 442개 보기 →" }).click();
    await expect(page).toHaveURL("/?c=all");
    await expect(cards(page)).toHaveCount(442);
    await expect(nav(page).getByRole("link", { name: /^전체/ })).toHaveAttribute("aria-current", "true");
    await page.reload();
    await expect(cards(page)).toHaveCount(442);
    await page.goBack();
    await expect(intro(page)).toBeVisible();
  });

  test("스크립트가 늦어도 주소에 맞는 쪽만 보인다(소개가 목록 주소에서 비치지 않는다)", async ({ page }) => {
    await page.route(/\/_next\/static\/chunks\/.*\.js/, (r) => r.abort()); // 하이드레이션 없이 서버 HTML + <head> 스크립트만
    (page as Page & { errors?: string[] }).errors = []; // 막은 스크립트의 불러오기 오류는 이 시험에서 따지지 않는다
    page.removeAllListeners("console");
    page.removeAllListeners("pageerror");
    await page.goto("/?c=all");
    await expect(intro(page)).toBeHidden();
    await expect(cards(page).first()).toBeVisible();
    await page.goto("/");
    await expect(intro(page)).toBeVisible();
    await expect(cards(page).first()).toBeHidden();
  });

  test("보던 화면을 떠나는 링크는 새 창(↗ + '(새 창)'), 사전 안 이동은 같은 창", async ({ page }) => {
    const expectNewTab = async (link: ReturnType<Page["locator"]>) => {
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", "noopener noreferrer");
      await expect(link).toHaveAccessibleName(/\(새 창\)$/);
      await expect(link.locator('svg[aria-hidden="true"] path[d^="M4 2.5"]')).toHaveCount(1); // ↗
    };
    await page.goto("/");
    await expectNewTab(page.getByRole("link", { name: /^\/llms\.txt/ }));
    await expectNewTab(page.getByRole("contentinfo").getByRole("link", { name: /GitHub/ }));
    await expect(page.locator("a[data-cat]").first()).not.toHaveAttribute("target");

    await page.goto("/components/toggle");
    await expectNewTab(page.getByRole("link", { name: /^마크다운으로 보기/ }));
    const sources = page.getByRole("region", { name: "출처" }).getByRole("link");
    expect(await sources.count()).toBeGreaterThan(0);
    for (const s of await sources.all()) await expectNewTab(s);
    await expect(page.getByRole("link", { name: "체크박스 자세히 보기 →" })).not.toHaveAttribute("target");
    await expect(page.getByRole("link", { name: "← 전체 용어" })).toHaveAttribute("href", "/?c=all");
  });
});

test("누를 수 있는 곳은 손가락 커서, 단서를 일부러 숨긴 체험·누를 수 없는 글자는 화살표 (T-12)", async ({ page }) => {
  const cursor = (l: ReturnType<Page["locator"]>) => l.evaluate((el) => getComputedStyle(el).cursor);
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "분류" });
  expect(await cursor(nav.getByRole("button", { name: /^컴포넌트/ }))).toBe("pointer");
  expect(await cursor(page.locator('a[data-cat="motion"]'))).toBe("pointer");
  expect(await cursor(page.getByRole("button", { name: /모드/ }))).toBe("pointer");

  await page.goto("/components/toggle");
  expect(await cursor(page.getByRole("switch", { name: "푸시 알림" }))).toBe("pointer");
  expect(await cursor(page.locator("summary").first())).toBe("pointer");
  await page.goto("/components/radio-button");
  expect(await cursor(page.getByRole("radio").first())).toBe("pointer");
  await page.goto("/components/slider");
  expect(await cursor(page.getByRole("slider").first())).toBe("pointer");
  await page.goto("/components/menu-button");
  expect(await cursor(page.getByRole("button", { name: "더보기" }))).toBe("pointer");

  await page.goto("/ux-principles/affordance");
  expect(await cursor(page.getByRole("button", { name: "메모 저장" }))).toBe("pointer");
  expect(await cursor(page.getByRole("button", { name: /장보기 목록/ }))).toBe("default"); // 숨은 어포던스: 단서 없음
  expect(await cursor(page.getByText("자세히", { exact: true }))).not.toBe("pointer"); // 거짓 어포던스: 링크가 아님
});

/* ───────── T-13 묶음 1: 스타일·비주얼 ───────── */

test.describe("스타일·비주얼 (T-13 묶음 1)", () => {
  const sp = (slug: string) => `/style/${slug}`;
  const range = (page: Page, name: string | RegExp) => tryIt(page).getByRole("slider", { name });
  const codeText = (page: Page) => tryIt(page).locator("code").first();

  test("큰 분류 '스타일·비주얼'로 거르면 작은 분류 7개 모두에 69개(T-17 아이콘 반영)가 나온다", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");
    await page.locator('a[data-cat="style"]').click();
    await expect(page).toHaveURL("/?c=style");
    await expect(page.locator("[data-sub] a[data-term]")).toHaveCount(69);
    const nav = page.getByRole("navigation", { name: "분류" });
    await expect(nav.getByRole("link", { name: /^시각 스타일 6/ })).toBeVisible();
    await expect(nav.getByRole("link", { name: /^깊이·모양 8/ })).toBeVisible();
    await expect(nav.getByRole("link", { name: /^색 16/ })).toBeVisible(); // T-13 묶음 2
    await expect(nav.getByRole("link", { name: /^타이포그래피 22/ })).toBeVisible(); // T-13 묶음 3
    await expect(nav.getByRole("link", { name: /^간격·구성 8/ })).toBeVisible(); // T-13 묶음 5
    await expect(nav.getByRole("link", { name: /^아이콘·이미지 5/ })).toBeVisible(); // T-17 아이콘
    await expect(nav.getByRole("link", { name: /^토큰·테마 4/ })).toBeVisible();
  });

  test("글래스모피즘: 흐림·불투명도를 바꾸면 판의 backdrop-filter와 설명이 바뀐다", async ({ page }) => {
    await page.goto(sp("glassmorphism"));
    await range(page, /배경 흐림/).fill("0");
    await range(page, "바탕 불투명도").fill("20");
    await said(page, "또렷이 비쳐요");
    await expect(codeText(page)).toContainText("blur(0px)");
    await range(page, /배경 흐림/).fill("36");
    await said(page, "형태가 섞여요");
    await expect(codeText(page)).toContainText("blur(36px)");
  });

  test("뉴모피즘·플랫·미니멀: 스타일을 고르면 설명이 바뀐다", async ({ page }) => {
    await page.goto(sp("neumorphism"));
    await pick(page, "눌린");
    await said(page, "inset 그림자로 배경 안으로 눌린 듯");
    await page.goto(sp("flat-design"));
    await said(page, "플랫(완전히 평평)");
    await pick(page, "플랫 2.0");
    await said(page, "단순함과 단서를 함께");
    await page.goto(sp("brutalism"));
    await said(page, "네오 브루탈리즘");
    await pick(page, "미니멀");
    await said(page, "꼭 필요한 것만");
  });

  test("엘리베이션·그림자: 단계와 흐림을 바꾸면 카드 그림자가 커진다", async ({ page }) => {
    await page.goto(sp("elevation"));
    await pick(page, "default");
    const cardEl = tryIt(page).getByText("할 일 카드").locator("..");
    await expect(cardEl).toHaveCSS("box-shadow", "none");
    await pick(page, "overlay");
    await said(page, "overlay(가장 높음)");
    await expect(cardEl).not.toHaveCSS("box-shadow", "none");
    await page.goto(sp("shadow"));
    await range(page, "흐림").fill("40");
    await said(page, "크고 부드러운 그림자라 더 멀리");
    await expect(codeText(page)).toContainText("box-shadow: 0 8px 40px");
  });

  test("모서리 반경·알약: 값을 바꾸면 반경이 바뀌고, 안쪽 반경은 바깥 − 여백", async ({ page }) => {
    await page.goto(sp("corner-radius"));
    await range(page, /모서리 반경/).fill("40");
    await said(page, "40 − 12 = 28px");
    await tryIt(page).getByRole("checkbox", { name: /안쪽 반경/ }).uncheck();
    await said(page, "같은 40px라");
    await page.goto(sp("pill-shape"));
    const btn = tryIt(page).getByText("구독하기");
    await expect(btn).toHaveCSS("border-radius", "999px");
    await pick(page, "50%");
    await said(page, "타원이 돼요");
  });

  test("테두리·재질·블렌드·필터: 상태·재질·모드·함수를 고르면 바로 바뀐다", async ({ page }) => {
    await page.goto(sp("border"));
    await pick(page, "고름+초점");
    await said(page, "둘 다 보여요");
    await page.goto(sp("material"));
    await pick(page, "Smoke");
    await said(page, "이 사전의 백드롭");
    await page.goto(sp("blend-mode"));
    await tryIt(page).getByRole("combobox", { name: "mix-blend-mode" }).selectOption("screen");
    await said(page, "대개 더 밝아져요");
    await expect(tryIt(page).getByText("BLEND", { exact: true })).toHaveCSS("mix-blend-mode", "screen");
    await page.goto(sp("css-filter"));
    await tryIt(page).getByRole("combobox", { name: "필터 함수" }).selectOption("blur");
    await expect(codeText(page)).toHaveText("filter: blur(4px);");
  });

  test("새 연결: 글래스모피즘 ↔ 백드롭, 엘리베이션 ↔ 그림자가 양쪽 상세에 있다", async ({ page }) => {
    await page.goto(sp("glassmorphism"));
    await expect(page.locator('a[href="/components/backdrop"]').first()).toBeVisible();
    await page.goto("/components/backdrop");
    await expect(page.locator('a[href="/style/glassmorphism"]').first()).toBeVisible();
    await page.goto(sp("elevation"));
    await expect(page.locator('a[href="/style/shadow"]').first()).toBeVisible();
  });
});

/* ───────── T-13 묶음 2: 색 ───────── */

test.describe("색 (T-13 묶음 2)", () => {
  const sp = (slug: string) => `/style/${slug}`;
  const range = (page: Page, name: string | RegExp) => tryIt(page).getByRole("slider", { name });
  const codeText = (page: Page) => tryIt(page).locator("code").first();

  test("색 역할: 테마를 바꾸면 역할 이름은 그대로, 값만 바뀐다", async ({ page }) => {
    await page.goto(sp("color-role"));
    await said(page, "primary = #3a50c8");
    await pick(page, "다크");
    await said(page, "primary = #b9c3ff");
    await expect(codeText(page)).toContainText("--color-primary: #b9c3ff;");
  });

  test("시맨틱 색·중립색: 색만 남기면 경고하고, 회색 단계를 올리면 대비를 다시 잰다", async ({ page }) => {
    await page.goto(sp("semantic-color"));
    await pick(page, "오류");
    await said(page, "저장하지 못했어요");
    await tryIt(page).getByRole("checkbox", { name: /색만 남기기/ }).check();
    await said(page, "색만 남았어요");
    await page.goto(sp("neutral-color"));
    await range(page, /보조 글자 회색 단계/).fill("4");
    await said(page, "기준 미달");
    await range(page, /보조 글자 회색 단계/).fill("7");
    await said(page, "본문 글자 통과");
  });

  test("강조색: 누구의 강조색인지 고르면 칠하는 곳이 바뀐다", async ({ page }) => {
    await page.goto(sp("accent-color"));
    await tryIt(page).getByRole("combobox", { name: /누구의/ }).selectOption("css");
    await said(page, "폼 컨트롤만");
    await expect(tryIt(page).getByRole("checkbox", { name: "알림 받기" })).toHaveCSS("accent-color", "rgb(194, 65, 12)");
  });

  test("HSL·배색·60-30-10: 손잡이를 움직이면 색과 비율이 바뀐다", async ({ page }) => {
    await page.goto(sp("hsl"));
    await range(page, "S 채도").fill("0");
    await said(page, "회색이에요");
    await expect(codeText(page)).toContainText("hsl(220 0% 50%)");
    await page.goto(sp("color-harmony"));
    await range(page, "기준 색조").fill("10");
    await said(page, "10°, 190°"); // 보색 = 색조 ± 180 (MDN)
    await page.goto(sp("60-30-10-rule"));
    await range(page, "보조색").fill("10");
    await said(page, "강조색 30%");
    await said(page, "너무 넓어");
    // 칸 너비 = 조절값(검증 지적: 안쪽 여백 때문에 80/20/0이 75/19/6으로 그려지던 것)
    await range(page, "주된 색(바탕)").fill("80");
    await range(page, "보조색").fill("20");
    await said(page, "강조색 0%");
    const bars = tryIt(page).locator("[data-bars]");
    await expect(bars.locator('[data-band="accent"]')).toHaveCount(0);
    const total = (await bars.boundingBox())!.width;
    const mainW = (await bars.locator('[data-band="main"]').boundingBox())!.width;
    expect(Math.abs(mainW / total - 0.8)).toBeLessThan(0.01);
  });

  test("불투명도·그라디언트·고대비: 방법·종류·설정을 고르면 바로 바뀐다", async ({ page }) => {
    await page.goto(sp("opacity"));
    await pick(page, "요소 전체 (opacity)");
    await said(page, "글자가 함께 흐려져요");
    await expect(codeText(page)).toHaveText("opacity: 0.6;");
    await page.goto(sp("gradient"));
    await pick(page, "원뿔");
    await expect(codeText(page)).toContainText("conic-gradient(from 135deg");
    await page.goto(sp("high-contrast-mode"));
    await pick(page, "강제 색");
    await said(page, "그림자가 사라져요");
  });

  test("새 연결: 색상 선택기 ↔ 색 팔레트, 명도 대비 ↔ 고대비 모드가 양쪽 상세에 있다", async ({ page }) => {
    await page.goto(sp("color-palette"));
    await expect(page.locator('a[href="/components/color-picker"]').first()).toBeVisible();
    await page.goto(sp("high-contrast-mode"));
    await expect(page.locator('a[href="/ux-principles/color-contrast"]').first()).toBeVisible();
  });
});

/* ───────── T-13 묶음 3: 타이포그래피 1 ───────── */

test.describe("타이포그래피 (T-13 묶음 3)", () => {
  const sp = (slug: string) => `/style/${slug}`;
  const range = (page: Page, name: string | RegExp) => tryIt(page).getByRole("slider", { name });
  const codeText = (page: Page) => tryIt(page).locator("code").first();

  test("타입 스케일: 비율을 고르면 단계를 다시 계산한다", async ({ page }) => {
    await page.goto(sp("type-scale"));
    await said(page, "12.8 · 16 · 20 · 25 · 31.3 · 39.1px");
    await tryIt(page).getByRole("combobox", { name: "비율" }).selectOption("1.5");
    await said(page, "제목이 확 튀어요");
    await expect(codeText(page)).toContainText("--step-0: 1rem;");
  });

  test("행간·자간: 슬라이더를 움직이면 문단과 판정이 바뀐다", async ({ page }) => {
    await page.goto(sp("line-height"));
    await range(page, /행간/).fill("1");
    await said(page, "너무 빽빽해요");
    await expect(codeText(page)).toContainText("line-height: 1;");
    await page.goto(sp("letter-spacing"));
    await range(page, /자간/).fill("0.08");
    await said(page, "대문자 라벨에 알맞은 범위");
  });

  test("커닝·굵기·줄 길이: 켜고 끄거나 값을 바꾸면 바로 바뀐다", async ({ page }) => {
    await page.goto(sp("kerning"));
    await pick(page, "none (끔)");
    await said(page, "커닝 끔");
    await expect(tryIt(page).getByText("WAVE Tokyo")).toHaveCSS("font-kerning", "none");
    await page.goto(sp("font-weight"));
    await range(page, /굵기/).fill("100");
    await said(page, "100 = Thin");
    await page.goto(sp("line-length"));
    await range(page, /최대 줄 길이/).fill("55");
    const para = tryIt(page).locator("[data-measure-box] p");
    const w55 = (await para.boundingBox())!.width;
    await range(page, /최대 줄 길이/).fill("110");
    await said(page, "길어서 줄 끝에서");
    // 검증 지적: 패널 폭에 막혀 ~50자에 고정되던 것 — 110ch가 55ch의 두 배 폭으로 실제 그려진다
    expect(Math.abs((await para.boundingBox())!.width / w55 - 2)).toBeLessThan(0.02);
  });

  test("가변 글꼴·광학 크기: 파일 종류와 글꼴 지원에 따라 결과가 다르다", async ({ page }) => {
    await page.goto(sp("variable-font"));
    await range(page, /고른 굵기/).fill("560");
    await said(page, "파일 하나에서 560");
    await pick(page, "정적 400·700 두 개");
    await said(page, "따라 700으로");
    await range(page, /고른 굵기/).fill("510"); // MDN: 500 초과는 위쪽 굵기부터
    await said(page, "따라 700으로");
    await range(page, /고른 굵기/).fill("500");
    await said(page, "따라 400으로");
    await page.goto(sp("optical-size"));
    await pick(page, "Pretendard");
    await said(page, "굵기 축(wght)만");
  });

  test("새 연결: 자간 ↔ 커닝, 타입 스케일 ↔ 시각적 위계가 양쪽 상세에 있다", async ({ page }) => {
    await page.goto(sp("kerning"));
    await expect(page.locator('a[href="/style/letter-spacing"]').first()).toBeVisible();
    await page.goto("/ux-principles/visual-hierarchy");
    await expect(page.locator('a[href="/style/type-scale"]').first()).toBeVisible();
  });
});

/* ───────── T-13 묶음 4: 타이포그래피 2 ───────── */

test.describe("타이포그래피 2 (T-13 묶음 4)", () => {
  const sp = (slug: string) => `/style/${slug}`;
  const range = (page: Page, name: string | RegExp) => tryIt(page).getByRole("slider", { name });
  const codeText = (page: Page) => tryIt(page).locator("code").first();

  test("고정폭 숫자·고정폭 글꼴: 숫자 폭과 글꼴을 바꾸면 설명과 CSS가 바뀐다", async ({ page }) => {
    await page.goto(sp("tabular-numbers"));
    await pick(page, "고정폭 숫자");
    await said(page, "폭이 같아");
    await expect(codeText(page)).toHaveText("font-variant-numeric: tabular-nums;");
    await page.goto(sp("monospaced-font"));
    await pick(page, "비례 (Pretendard)");
    await said(page, "줄 끝이 크게 어긋나요");
  });

  test("rem·유동 타이포그래피: 기본 크기와 화면 폭을 바꾸면 계산이 바뀐다", async ({ page }) => {
    await page.goto(sp("rem-font-size"));
    await range(page, /브라우저 기본 글자 크기/).fill("24");
    await said(page, "rem 글자는 24px로 따라가고");
    await page.goto(sp("fluid-typography"));
    await range(page, /화면 폭/).fill("320");
    await said(page, "= 16.8px");
    await range(page, /화면 폭/).fill("1600");
    await said(page, "= 32px(최댓값에 닿음)");
  });

  test("글줄 균형·드롭 캡·베이스라인: 값을 고르면 설명이 바뀐다", async ({ page }) => {
    await page.goto(sp("text-wrap-balance"));
    await pick(page, "balance");
    await said(page, "줄마다 글자 수를 고르게");
    await expect(codeText(page)).toContainText("text-wrap: balance;");
    await page.goto(sp("drop-cap"));
    await range(page, /차지할 줄 수/).fill("2");
    await said(page, /2줄에 걸쳐|지원하지 않아/);
    await page.goto(sp("baseline-grid"));
    await pick(page, "제각각");
    await said(page, "격자에서 어긋나요");
  });

  test("★ 판독성·폰트 스택·글꼴 조합·올캡스", async ({ page }) => {
    await page.goto(sp("legibility"));
    await tryIt(page).getByRole("checkbox", { name: "대비 낮게" }).check();
    await said(page, "문제 1개");
    await page.goto(sp("font-stack"));
    await pick(page, "글꼴 하나만");
    await said(page, "브라우저 기본 글꼴로 보여요");
    await page.goto(sp("font-pairing"));
    await pick(page, "넷");
    await said(page, "넷 이상은 거의 못 견딘다");
    await page.goto(sp("all-caps"));
    await pick(page, "문단까지");
    await said(page, "읽기 어려워요");
  });

  test("새 연결: 고정폭 숫자 ↔ 카운트 업, 글줄 균형 ↔ 줄 길이가 양쪽 상세에 있다", async ({ page }) => {
    await page.goto(sp("tabular-numbers"));
    await expect(page.locator('a[href="/motion/count-up"]').first()).toBeVisible();
    await page.goto(sp("line-length"));
    await expect(page.locator('a[href="/style/text-wrap-balance"]').first()).toBeVisible();
  });
});

/* ───────── T-13 묶음 5: 간격·구성, 아이콘·이미지, 토큰·테마 ───────── */

test.describe("간격·아이콘·토큰 (T-13 묶음 5)", () => {
  const sp = (slug: string) => `/style/${slug}`;
  const range = (page: Page, name: string | RegExp) => tryIt(page).getByRole("slider", { name });

  test("간격 스케일·기본 단위·여백·밀도·반응형 간격", async ({ page }) => {
    await page.goto(sp("spacing-scale"));
    await pick(page, "제각각 (7·13·22)");
    await said(page, "단계 밖 값은 피하라");
    await page.goto(sp("base-unit"));
    await pick(page, "4px (플루언트)");
    await said(page, "모두 4의 배수");
    await page.goto(sp("whitespace"));
    await range(page, "여백").fill("0");
    await said(page, "붙어 보여요");
    await page.goto(sp("density"));
    await pick(page, "-3");
    await said(page, "줄 높이 40px");
    await page.goto(sp("responsive-spacing"));
    await range(page, /화면 폭/).fill("400");
    await said(page, "작은 화면(640px 기준): 구역 여백(단위 8) 30px");
  });

  test("균형·대비(시각 원리)·황금비", async ({ page }) => {
    await page.goto(sp("balance"));
    await pick(page, "쏠림");
    await said(page, "균형이 깨졌어요");
    await page.goto(sp("visual-contrast"));
    await pick(page, "크기+색");
    await said(page, "대비 원리");
    await page.goto(sp("golden-ratio"));
    await said(page, "593 : 367");
  });

  test("외곽선·채움 아이콘·획 굵기·광학 정렬", async ({ page }) => {
    await page.goto(sp("outlined-filled-icons"));
    await tryIt(page).getByRole("tab", { name: "홈" }).click();
    await expect(tryIt(page).getByRole("tab", { name: "홈" })).toHaveAttribute("aria-selected", "true");
    await pick(page, "색만");
    await said(page, "색만 바뀌어요");
    await page.goto(sp("icon-stroke-weight"));
    await range(page, /아이콘 획 굵기/).fill("0.8");
    await said(page, "흐려 보여요");
    await page.goto(sp("optical-alignment"));
    await range(page, "오른쪽으로 옮기기").fill("3");
    await said(page, "광학 정렬");
  });

  test("토큰·테마·다크 모드: 다크 모드 조작 UI는 사이트 모드를 실제로 바꾼다", async ({ page }) => {
    await page.goto(sp("token-tiers"));
    await pick(page, "초록");
    await said(page, "버튼까지 따라 바뀌었어요");
    await page.goto(sp("theme"));
    await pick(page, "조밀");
    await said(page, "간격 값만 줄였어요");
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto(sp("dark-mode"));
    await pick(page, "다크");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await said(page, "직접 고른 다크를 기억해요");
    await pick(page, "시스템 따르기");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await said(page, "시스템 설정을 따라요");
  });

  test("새 연결: 균형 ↔ 대칭성, 대비(시각 원리) ↔ 명도 대비가 양쪽 상세에 있다", async ({ page }) => {
    await page.goto(sp("balance"));
    await expect(page.locator('a[href="/ux-principles/symmetry"]').first()).toBeVisible();
    await page.goto("/ux-principles/color-contrast");
    await expect(page.locator('a[href="/style/visual-contrast"]').first()).toBeVisible();
  });
});
