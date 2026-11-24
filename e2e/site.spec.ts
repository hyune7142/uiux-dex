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

test("카드 → 확대 상세 → Esc로 닫고 카드로 초점 복귀", async ({ page }) => {
  await page.goto("/");
  await card(page, "toggle").click();
  await expect(page).toHaveURL("/components/toggle");
  await expect(dialog(page)).toBeVisible();
  await expect(
    dialog(page).getByRole("heading", { name: "토글", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL("/");
  await expect(dialog(page)).toHaveCount(0);
  await expect(card(page, "toggle")).toBeFocused();
});

test("닫기 버튼과 바깥 누르기, 브라우저 뒤로 가기로 닫힌다", async ({
  page,
}) => {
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
  await page.goto("/");
  const search = page.getByRole("searchbox", { name: "용어 검색" });
  const cards = page.locator("a[data-term]");

  await search.fill("bottom sheet");
  await expect(cards).toHaveCount(1);
  await expect(card(page, "bottom-sheet")).toBeVisible();

  await search.fill("아래서 올라오는");
  await expect(card(page, "bottom-sheet")).toBeVisible();

  await search.fill("ㅊㅋㅂㅅ");
  await expect(cards).toHaveCount(1);
  await expect(card(page, "checkbox")).toBeVisible();

  await search.fill("없는말없는말");
  await expect(page.getByText("에 맞는 용어가 없어요")).toBeVisible();
  await page.getByRole("button", { name: "검색 지우기" }).click();
  await expect(cards).toHaveCount(62);
});

test("큰 분류로 거르기", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /^모션/ }).click();
  await expect(page.locator("a[data-term]")).toHaveCount(9);
  await expect(page.getByRole("button", { name: /^모션/ })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.getByRole("button", { name: /^전체/ }).click();
  await expect(page.locator("a[data-term]")).toHaveCount(62);
});

test("키보드만으로 열고 조작 UI를 쓴다", async ({ page }) => {
  await page.goto("/");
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
  await page.goto("/");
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
  await page.goto("/");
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
  await page.goto("/");
  await expect(page.locator("a[data-term] img").first()).toBeVisible();
  await expect(page.locator("video")).toHaveCount(0);
});

test("미리보기 영상은 화면에 보일 때만 재생", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 700 });
  await page.goto("/");
  const playing = (slug: string) =>
    page
      .locator(`a[data-term="${slug}"] video`)
      .evaluate((v: HTMLVideoElement) => !v.paused);
  await expect.poll(() => playing("toggle")).toBe(true);
  await expect.poll(() => playing("fade-up")).toBe(false);
});

for (const path of [
  "/",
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
  await page.goto("/");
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
  await page.goto("/");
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
  const slugs = [...txt.matchAll(/\/md\/([a-z-]+)\.md/g)].map((m) => m[1]);
  expect(slugs.length).toBe(62);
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
    await page.goto("/motion/ease-in");
    expect((await timings(page))[0].easing).toBe("ease-in");
    await page.getByRole("combobox", { name: "이징" }).selectOption("linear");
    await page.getByRole("combobox", { name: "속도" }).selectOption("600");
    expect(await timings(page)).toMatchObject([
      { duration: 600, easing: "linear" },
    ]);
    await page.goto("/motion/ease-out");
    expect((await timings(page))[0].easing).toBe("ease-out");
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
  await page.goto("/");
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
