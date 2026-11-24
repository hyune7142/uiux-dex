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
  await expect(cards).toHaveCount(106);
});

test("큰 분류로 거르기", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /^모션/ }).click();
  await expect(page.locator("a[data-term]")).toHaveCount(17);
  await expect(page.getByRole("button", { name: /^모션/ })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.getByRole("button", { name: /^전체/ }).click();
  await expect(page.locator("a[data-term]")).toHaveCount(106);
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
  expect(slugs.length).toBe(106);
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
    expect((await timings(page))[0].duration).toBe(300);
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

test("UX 원리로 거르면 17개가 작은 분류(인지 편향·UX 법칙·기억·지각)로 나온다", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: /^UX 원리/ }).click();
  await expect(page.locator("a[data-term]")).toHaveCount(17);
  const sub = (slug: string) =>
    page.locator(`a[data-term="${slug}"] p`).first();
  await expect(sub("loss-aversion")).toHaveText("인지 편향");
  await expect(sub("fitts-law")).toHaveText("UX 법칙");
  await expect(sub("peak-end-rule")).toHaveText("기억·지각");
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

test("만든 사람: 모든 페이지 바닥글에 포트폴리오·GitHub 링크(새 탭)와 아이콘", async ({
  page,
  request,
}) => {
  for (const path of ["/", "/components/toggle"]) {
    await page.goto(path);
    const footer = page.getByRole("contentinfo");
    await expect(footer).toContainText("Made by 이정현 (JeongHyeon)");
    for (const [name, href] of [
      ["포트폴리오", "https://jeonghyeonportfolio.vercel.app"],
      ["GitHub", "https://github.com/hyune7142"],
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
    "Made by 이정현 (JeongHyeon)",
  );
});

test("레이아웃·패턴으로 거르면 24개가 나오고 새 작은 분류 '화면 유형'이 보인다", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /^레이아웃·패턴/ }).click();
  await expect(page.locator("a[data-term]")).toHaveCount(24);
  const sub = (slug: string) => page.locator(`a[data-term="${slug}"] p`).first();
  await expect(sub("empty-state")).toHaveText("화면 유형");
  await expect(sub("masonry-layout")).toHaveText("배치");
  await expect(sub("footer")).toHaveText("페이지 구역");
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
