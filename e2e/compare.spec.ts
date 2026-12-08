import { readFileSync } from "node:fs";
import { expect, test, type Locator, type Page } from "@playwright/test";

// 1차 30쌍(고정 주소) 목록은 데이터 파일에서 읽는다(시험 코드가 따로 목록을 들고 있지 않게)
const first30 = [...readFileSync("src/content/compare.ts", "utf8").matchAll(/\["([a-z0-9-]+)", "([a-z0-9-]+)"\]/g)].map((m) => ({
  a: m[1],
  b: m[2],
  slug: `${m[1]}-vs-${m[2]}`,
}));

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  (page as Page & { errors?: string[] }).errors = errors;
});
test.afterEach(async ({ page }) => {
  expect((page as Page & { errors?: string[] }).errors).toEqual([]);
});

const dialog = (page: Page) => page.locator('[role="dialog"]:visible');

test("비교 페이지: 양쪽 차이 문장·내용·상세 링크, 메타데이터", async ({ page }) => {
  const res = await page.goto("/compare/toast-vs-snackbar");
  expect(res?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("토스트 vs 스낵바");
  await expect(page).toHaveTitle("토스트 vs 스낵바 차이 — UI · UX Dex");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/compare\/toast-vs-snackbar$/);
  await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute("content", "UI · UX Dex");

  const glance = page.getByRole("region", { name: "한눈에 차이" });
  await expect(glance.getByText("토스트 항목의 설명")).toBeVisible();
  await expect(glance.getByText("스낵바 항목의 설명")).toBeVisible();
  await expect(glance.getByRole("listitem")).toHaveCount(2);

  for (const [name, en, href] of [
    ["토스트", "Toast", "/components/toast"],
    ["스낵바", "Snackbar", "/components/snackbar"],
  ]) {
    const side = page.getByRole("region", { name, exact: true });
    await expect(side.getByText(en, { exact: true })).toBeVisible();
    await expect(side.getByRole("heading", { name: "이럴 때" })).toBeVisible();
    await expect(side.getByRole("button", { name: `${name} 한국어 문장 복사` })).toBeVisible();
    const more = side.getByRole("link", { name: `${name} 자세히 보기 →` });
    await expect(more).toHaveAttribute("href", href);
    await expect(more).not.toHaveAttribute("target", /.*/);
    expect(await more.evaluate((a) => getComputedStyle(a).cursor)).toBe("pointer");
  }
  // 공유 이미지
  expect((await page.request.get("/compare/toast-vs-snackbar/opengraph-image")).status()).toBe(200);
});

test("상세 창의 '나란히 비교 →'는 창을 닫고 비교 페이지로 간다(가로채기 없음)", async ({ page }) => {
  await page.goto("/?c=all");
  await page.locator('a[data-term="toggle"]').click();
  await expect(dialog(page)).toBeVisible();
  await dialog(page).getByRole("link", { name: "토글 vs 체크박스 나란히 비교 →" }).click();
  await expect(page).toHaveURL("/compare/toggle-vs-checkbox");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("토글 vs 체크박스");
  await expect(dialog(page)).toHaveCount(0);
  await expect(page.locator("#page")).not.toHaveAttribute("inert", /.*/);
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
  // 뒤로 가면 상세 주소로 돌아간다(전체 이동이라 전체 페이지 상세)
  await page.goBack();
  await expect(page).toHaveURL("/components/toggle");
});

test("상세 페이지: 사전 안 항목으로 이어진 카드마다 '나란히 비교 →'가 있고 누르면 이동", async ({ page }) => {
  await page.goto("/components/toast");
  const section = page.getByRole("region", { name: "헷갈릴 수 있는 UI" });
  // 양방향 연결 짝은 모두 비교 페이지가 있다 = 카드 수와 같다
  await expect(section.getByRole("link", { name: /나란히 비교 →$/ })).toHaveCount(await section.getByRole("link", { name: / 자세히 보기 →$/ }).count());
  await section.getByRole("link", { name: "토스트 vs 알럿 나란히 비교 →" }).click();
  await expect(page).toHaveURL("/compare/toast-vs-alert");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("토스트 vs 알럿");
  await expect(dialog(page)).toHaveCount(0);
});

test("비교 페이지의 '자세히 보기 →'는 같은 탭에서 상세(사이트 공통 상세 창)로 가고, 닫으면 비교 페이지로 돌아온다", async ({ page }) => {
  await page.goto("/compare/toggle-vs-checkbox");
  await page.getByRole("link", { name: "체크박스 자세히 보기 →" }).click();
  await expect(page).toHaveURL("/components/checkbox");
  await expect(dialog(page).getByRole("heading", { name: "체크박스", exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL("/compare/toggle-vs-checkbox");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("토글 vs 체크박스");
});

/** 목록에 보이는 서로 다른 쌍 수(작은 분류 규칙상 한 쌍이 두 묶음에 나올 수 있다) */
const uniquePairs = async (page: Page) =>
  new Set(await page.locator("main section a[href^='/compare/']").evaluateAll((as) => as.map((a) => a.getAttribute("href")))).size;

/** sitemap에 실린 비교 쌍 주소(= 데이터에서 만든 쌍 전부) */
const pairPaths = async (page: Page) =>
  [...(await (await page.request.get("/sitemap.xml")).text()).matchAll(/<loc>https?:\/\/[^/<]+(\/compare\/[^<]+)<\/loc>/g)].map((m) => m[1]);

test("/compare 목록: 큰 분류별 + 분류가 다른 짝 묶음, 쌍 전부·개수가 메뉴와 같다", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  const all = await pairPaths(page);
  expect(all.length).toBeGreaterThanOrEqual(760);
  await page.goto("/compare");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("나란히 비교");
  await expect.poll(() => uniquePairs(page)).toBe(all.length);
  await expect(page.getByRole("heading", { level: 2 })).toHaveText([/^컴포넌트/, /^레이아웃·패턴/, /^모션/, /^UX 원리/, /^스타일·비주얼/, /^분류가 다른 짝/]);
  // 묶음 개수 합 = 전체, 메뉴 개수 = 전체
  const sum = (await page.getByRole("heading", { level: 2 }).allTextContents()).reduce((n, t) => n + Number(t.match(/(\d+)$/)![1]), 0);
  expect(sum).toBe(all.length);
  await expect(page.getByRole("navigation", { name: "분류" }).getByRole("link", { name: /^나란히 비교/ })).toHaveText(new RegExp(`${all.length}$`));
  await page.getByRole("link", { name: /^토스트 vs 스낵바/ }).click();
  await expect(page).toHaveURL("/compare/toast-vs-snackbar");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("토스트 vs 스낵바");
});

test("같은 쌍의 거꾸로 주소는 없다(404)", async ({ page }) => {
  expect((await page.request.get("/compare/checkbox-vs-toggle")).status()).toBe(404);
});

for (const path of ["/compare", "/compare/shared-element-transition-vs-view-transition", "/compare/choice-overload-vs-hicks-law"]) {
  test(`390 폭 가로 넘침 없음: ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}

test("390 폭에서는 두 칸이 위아래로 쌓인다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/compare/toggle-vs-checkbox");
  const a = (await page.getByRole("region", { name: "토글", exact: true }).boundingBox())!;
  const b = (await page.getByRole("region", { name: "체크박스", exact: true }).boundingBox())!;
  expect(b.y).toBeGreaterThan(a.y + a.height - 1);
});

test("다크 모드: 비교 판이 어두운 바탕", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/compare/glassmorphism-vs-neumorphism");
  expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe("dark");
  expect(await page.locator("article").first().evaluate((el) => getComputedStyle(el).backgroundColor)).toBe("rgb(28, 28, 31)");
});

test("표본 쌍(1차 30쌍 + 묶음마다 첫 쌍)이 내용까지 열린다", async ({ page }) => {
  expect(first30).toHaveLength(30);
  await page.goto("/compare");
  const firsts = await page.locator("main section").evaluateAll((ss) => ss.map((s) => s.querySelector("a")!.getAttribute("href")!));
  expect(firsts).toHaveLength(6);
  for (const path of [...first30.map((p) => `/compare/${p.slug}`), ...firsts]) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(200);
    const [a, b] = path.slice("/compare/".length).split("-vs-");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(" vs ");
    await expect(page.getByRole("region", { name: "한눈에 차이" }).getByRole("listitem")).toHaveCount(2);
    await expect(page.locator(`main section a[href$="/${a}"]`).first()).toBeVisible();
    await expect(page.locator(`main section a[href$="/${b}"]`).first()).toBeVisible();
  }
});

test("모든 쌍 주소가 200으로 열린다(빠른 확인)", async ({ page }) => {
  const all = await pairPaths(page);
  test.setTimeout(180_000);
  // 20개씩 함께 요청(전체 시험 중에도 시간 안에 끝나게)
  for (let i = 0; i < all.length; i += 20) {
    const batch = all.slice(i, i + 20);
    const codes = await Promise.all(batch.map(async (path) => [path, (await page.request.get(path)).status()] as const));
    for (const [path, code] of codes) expect(code, path).toBe(200);
  }
});

test.describe("목록 밖 페이지의 왼쪽 분류 메뉴", () => {
  const nav = (page: Page) => page.getByRole("navigation", { name: "분류", exact: true });
  const cards = (page: Page) => page.locator("[data-sub] a[data-term]");
  test.beforeEach(async ({ page }) => page.setViewportSize({ width: 1280, height: 900 }));

  test("비교 페이지: 메뉴가 보이고 '나란히 비교'만 현재 위치, 큰 분류를 누르면 그 분류 페이지(창·404 없음)", async ({ page }) => {
    await page.goto("/compare/toast-vs-snackbar");
    await expect(nav(page)).toBeVisible();
    await expect(nav(page).locator("[aria-current]")).toHaveText([/^나란히 비교\s*\d+$/]);
    await nav(page).getByRole("button", { name: /^모션/ }).click();
    await expect(page).toHaveURL("/motion");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/^모션 용어/);
    await expect(dialog(page)).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 1, name: "404" })).toHaveCount(0);
    // 분류 페이지에서는 그 큰 분류가 현재 위치
    await expect(nav(page).getByRole("button", { name: /^모션/ })).toHaveAttribute("aria-current", "page");
  });

  test("상세 전체 페이지: 메뉴에 현재 위치 없음, 그 큰 분류만 펼침, 작은 분류 페이지·전체 목록으로 이동", async ({ page }) => {
    await page.goto("/components/toast");
    await expect(nav(page)).toBeVisible();
    await expect(nav(page).locator("[aria-current]")).toHaveCount(0);
    await expect(nav(page).getByRole("button", { name: /^컴포넌트/ })).toHaveAttribute("aria-expanded", "true");
    await expect(nav(page).getByRole("button", { name: /^모션/ })).toHaveAttribute("aria-expanded", "false");
    const feedback = nav(page).getByRole("link", { name: /^피드백 \d+$/ });
    const n = Number((await feedback.textContent())!.match(/\d+/)![0]);
    await feedback.click();
    await expect(page).toHaveURL("/components/feedback");
    await expect(page.locator('section[aria-labelledby^="sub-"] li > a')).toHaveCount(n);
    await expect(dialog(page)).toHaveCount(0);
    await page.goto("/components/toast");
    await nav(page).getByRole("link", { name: /^전체/ }).click();
    await expect(page).toHaveURL("/?c=all");
    await expect(cards(page)).toHaveCount(442);
  });

  test("메뉴의 '나란히 비교' → /compare (소개·목록·상세에서)", async ({ page }) => {
    for (const from of ["/", "/?c=all", "/components/toggle"]) {
      await page.goto(from);
      await nav(page).getByRole("link", { name: /^나란히 비교/ }).click();
      await expect(page).toHaveURL("/compare");
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("나란히 비교");
      await expect(nav(page).locator("[aria-current]")).toHaveText([/^나란히 비교/]);
    }
  });

  test("위쪽 경로 글자: 비교 페이지는 분류 페이지·나란히 비교로, 상세 전체 페이지는 큰·작은 분류 페이지로", async ({ page }) => {
    await page.goto("/compare/toast-vs-snackbar");
    const article = page.locator("article");
    await article.getByRole("link", { name: "컴포넌트", exact: true }).click();
    await expect(page).toHaveURL("/components");
    await expect(dialog(page)).toHaveCount(0);
    await page.goto("/compare/toast-vs-snackbar");
    await article.getByRole("link", { name: "나란히 비교", exact: true }).click();
    await expect(page).toHaveURL("/compare");
    await page.goto("/components/toast");
    await page.locator("article").getByRole("link", { name: "피드백", exact: true }).click();
    await expect(page).toHaveURL("/components/feedback"); // 작은 분류 페이지(전체 이동)
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/^피드백 UI 종류/);
    await expect(dialog(page)).toHaveCount(0);
    await page.goto("/?c=all");
    // 목록의 상세 창 안에서는 경로가 링크가 아니다(닫기가 돌아가는 길)
    await page.locator('a[data-term="toast"]').click();
    await expect(dialog(page).getByRole("link", { name: "피드백", exact: true })).toHaveCount(0);
  });

  test("390 폭: 왼쪽 메뉴 없음, 칩 줄에 '나란히 비교' 없음, 넘침 없음", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const path of ["/compare/toast-vs-snackbar", "/components/toast", "/compare"]) {
      await page.goto(path);
      await expect(nav(page)).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    }
    await page.goto("/?c=all");
    await expect(nav(page).getByRole("link", { name: /나란히 비교/ })).toHaveCount(0);
  });
});

test.describe("/compare 목록 검색·분류 칩", () => {
  const cards = (page: Page) => page.locator("main section a[href^='/compare/']");
  // 첫 줄(큰 분류)과 둘째 줄(작은 분류)
  const chips = (page: Page) => page.getByRole("navigation", { name: "비교 거르기" }).locator("ul").first();
  const subChips = (page: Page) => page.getByRole("list", { name: "컴포넌트 작은 분류" });
  const countIn = async (loc: Locator, name: RegExp) => Number((await loc.getByRole("link", { name }).textContent())!.match(/(\d+)$/)![1]);
  const chipCount = (page: Page, name: RegExp) => countIn(chips(page), name);
  const search = (page: Page) => page.getByRole("searchbox", { name: "비교 쌍 검색" });

  test("분류 칩: 고르면 그 분류 짝만, 작은 분류별로 묶이고 개수가 맞는다", async ({ page }) => {
    await page.goto("/compare");
    const n = await chipCount(page, /^모션/);
    await chips(page).getByRole("link", { name: /^모션/ }).click();
    await expect(page).toHaveURL("/compare?c=motion");
    await expect(chips(page).getByRole("link", { name: /^모션/ })).toHaveAttribute("aria-current", "true");
    await expect(page.getByRole("heading", { level: 2 })).toHaveText([/^모션/]);
    await expect.poll(() => uniquePairs(page)).toBe(n);
    // 분류가 다른 짝
    await chips(page).getByRole("link", { name: /^분류가 다른 짝/ }).click();
    await expect(page).toHaveURL("/compare?c=cross");
    await expect(page.getByRole("heading", { level: 2 })).toHaveText([/^분류가 다른 짝/]);
  });

  test("초성 검색 'ㅌㅅㅌ': 토스트 쌍이 나오고 전체보다 줄어든다(초성이 같은 다른 이름·별칭도 나올 수 있다)", async ({ page }) => {
    await page.goto("/compare?q=%E3%85%8C%E3%85%85%E3%85%8C");
    // 다 그려진 뒤에 센다(검색 거르기가 하이드레이션 뒤에 걸림)
    await expect(search(page)).toHaveValue("ㅌㅅㅌ");
    await expect.poll(async () => (await cards(page).allTextContents()).some((t) => t.startsWith("토스트 vs 스낵바"))).toBe(true);
    const total = (await pairPaths(page)).length;
    await expect.poll(() => uniquePairs(page)).toBeLessThan(total);
  });

  for (const [q, want] of [["토스트", "토스트"], ["toast", "토스트"]]) {
    test(`검색 '${q}': 토스트가 들어간 쌍만, 칩 개수도 검색 결과 기준`, async ({ page }) => {
      await page.goto("/compare");
      await search(page).fill(q);
      await expect(page).toHaveURL(`/compare?q=${encodeURIComponent(q)}`);
      await expect(page.getByRole("status")).toContainText(`‘${q}’`); // 검색 데이터를 받아 거른 뒤
      const texts = await cards(page).allTextContents();
      expect(texts.length).toBeGreaterThan(0);
      for (const t of texts) expect(t).toContain(want);
      expect(await chipCount(page, /^전체/)).toBe(await uniquePairs(page));
    });
  }

  test("검색 + 분류 함께, 주소 유지(새로고침·뒤로 가기)", async ({ page }) => {
    await page.goto("/compare?c=components&q=%ED%86%A0%EC%8A%A4%ED%8A%B8");
    await expect(search(page)).toHaveValue("토스트");
    await expect(page.getByRole("status")).toContainText("‘토스트’"); // 검색 데이터를 받아 거른 뒤
    await expect(chips(page).getByRole("link", { name: /^컴포넌트/ })).toHaveAttribute("aria-current", "true");
    const n = await uniquePairs(page);
    expect(n).toBe(await chipCount(page, /^컴포넌트/));
    expect(n).toBeLessThan(await chipCount(page, /^전체/));
    await page.reload();
    await expect(search(page)).toHaveValue("토스트");
    await expect.poll(() => uniquePairs(page)).toBe(n);
    await chips(page).getByRole("link", { name: /^전체/ }).click();
    await expect(page).toHaveURL("/compare?q=%ED%86%A0%EC%8A%A4%ED%8A%B8");
    await page.goBack();
    await expect(page).toHaveURL("/compare?c=components&q=%ED%86%A0%EC%8A%A4%ED%8A%B8");
    await expect.poll(() => uniquePairs(page)).toBe(n);
  });

  test("0개면 다른 분류 결과를 안내하고, 누르면 전체에서 본다", async ({ page }) => {
    await page.goto("/compare?c=style&q=%ED%86%A0%EC%8A%A4%ED%8A%B8");
    await expect(page.getByText("스타일·비주얼에서 ‘토스트’에 맞는 쌍이 없어요")).toBeVisible();
    const total = await chipCount(page, /^전체/);
    await expect(page.getByText(`다른 분류에서 ${total}개를 찾았어요.`)).toBeVisible();
    await page.getByRole("button", { name: `전체에서 ${total}개 보기` }).click();
    await expect(page).toHaveURL("/compare?q=%ED%86%A0%EC%8A%A4%ED%8A%B8");
    await expect.poll(() => uniquePairs(page)).toBe(total);
  });

  for (const width of [1280, 390]) {
    test(`${width} 폭: 칩은 줄바꿈되어 모두 화면 안에 보이고(잘림·가로 스크롤 없음) 페이지 넘침 없음`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/compare?c=components");
      const links = page.getByRole("navigation", { name: "비교 거르기" }).getByRole("link");
      await expect(links).toHaveCount(7 + 10); // 큰 분류 줄 7 + 세부 분류 줄(전체 + 9, T-15 상태·T-18 차트 종류·차트 구성 추가)
      for (const box of await links.evaluateAll((as) => as.map((a) => a.getBoundingClientRect().toJSON()))) {
        expect(box.left).toBeGreaterThanOrEqual(0);
        expect(box.right).toBeLessThanOrEqual(width);
      }
      for (const ul of await page.getByRole("navigation", { name: "비교 거르기" }).locator("ul").evaluateAll((us) => us.map((u) => u.scrollWidth - u.clientWidth)))
        expect(ul).toBeLessThanOrEqual(0);
      await expect(page.getByRole("list", { name: "컴포넌트 작은 분류" }).getByRole("link", { name: "전체", exact: true })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    });
  }

  test("작은 분류 칩: 큰 분류를 고르면 둘째 줄, 고르면 그 묶음 하나만·주소 유지", async ({ page }) => {
    await page.goto("/compare");
    await expect(page.getByRole("list", { name: "컴포넌트 작은 분류" })).toHaveCount(0);
    await chips(page).getByRole("link", { name: /^컴포넌트/ }).click();
    const subs = page.getByRole("list", { name: "컴포넌트 작은 분류" });
    await expect(subs).toBeVisible();
    await expect(subs.getByRole("link", { name: /^전체/ })).toHaveAttribute("aria-current", "true");
    const n = await countIn(subs, /^피드백/);
    await subs.getByRole("link", { name: /^피드백/ }).click();
    await expect(page).toHaveURL("/compare?c=components&s=feedback");
    await expect(page.getByRole("heading", { level: 3 })).toHaveText([`피드백 ${n}`]);
    await expect.poll(() => uniquePairs(page)).toBe(n);
    await page.reload();
    await expect(subs.getByRole("link", { name: /^피드백/ })).toHaveAttribute("aria-current", "true");
    await expect.poll(() => uniquePairs(page)).toBe(n);
    // 검색과 함께
    await search(page).fill("토스트");
    await expect(page).toHaveURL("/compare?c=components&s=feedback&q=%ED%86%A0%EC%8A%A4%ED%8A%B8");
    expect(await countIn(subChips(page), /^피드백/)).toBe(await uniquePairs(page));
    await page.goBack(); // 검색어는 지금 기록을 바꾸므로 뒤로 가면 컴포넌트 전체
    await expect(page).toHaveURL("/compare?c=components");
    // 분류가 다른 짝은 작은 분류 칩이 없다
    await chips(page).getByRole("link", { name: /^분류가 다른 짝/ }).click();
    await expect(page.locator("main [aria-label$='작은 분류']")).toHaveCount(0);
  });

  test("작은 분류가 다른 짝(토스트=피드백, 알럿=겹침 창)은 두 작은 분류에 모두 나온다", async ({ page }) => {
    const pair = "main section a[href='/compare/toast-vs-alert']";
    await page.goto("/compare?c=components&s=feedback");
    await expect(page.locator(pair)).toHaveCount(1);
    await page.goto("/compare?c=components&s=overlay");
    await expect(page.locator(pair)).toHaveCount(1);
    await page.goto("/compare?c=components&s=input");
    await expect(page.locator(pair)).toHaveCount(0);
    // 큰 분류만 고르면 두 묶음에 다 보인다(묶음 개수 = 칩 개수)
    await page.goto("/compare?c=components");
    await expect(page.locator(pair)).toHaveCount(2);
    expect(Number((await page.getByRole("heading", { level: 3, name: /^피드백/ }).textContent())!.match(/(\d+)$/)![1])).toBe(await countIn(subChips(page), /^피드백/));
  });

  test("넓은 화면 왼쪽 메뉴: '나란히 비교'는 분류 나무 다음 맨 끝의 단순 링크, 비교 분류 나무 없음, 거르기 중에도 현재 위치", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    for (const path of ["/?c=all", "/components/toast", "/compare?c=components&s=feedback"]) {
      await page.goto(path);
      const nav = page.getByRole("navigation", { name: "분류" });
      const rows = nav.locator(":scope > ul > li");
      // 홈 / 선 / 전체 / 큰 분류 5 / 선 / 나란히 비교
      await expect(rows).toHaveCount(10);
      await expect(rows.nth(0)).toHaveText("홈");
      await expect(rows.nth(2)).toHaveText(/^전체/);
      await expect(rows.nth(8)).toHaveAttribute("aria-hidden", "true");
      await expect(rows.last()).toHaveText(/^나란히 비교\s*\d+$/);
      await expect(rows.last().getByRole("link")).toHaveAttribute("href", "/compare");
      await expect(rows.last().locator("button, ul")).toHaveCount(0);
    }
    await expect(page.getByRole("navigation", { name: "분류" }).locator("[aria-current]")).toHaveText([/^나란히 비교/]);
  });

  test("Navigation API가 없는 브라우저(흉내)에서도 왼쪽 '나란히 비교' 줄을 누르면 거르기가 풀린다", async ({ page }) => {
    await page.addInitScript(() => Object.defineProperty(window, "navigation", { value: undefined, configurable: true }));
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/compare?c=components&s=feedback&q=%ED%86%A0%EC%8A%A4%ED%8A%B8");
    expect(await page.evaluate(() => (window as { navigation?: unknown }).navigation)).toBeUndefined();
    // 검색어로 거른 개수가 칩에 반영된 뒤에 읽는다
    await expect(search(page)).toHaveValue("토스트");
    const total = (await pairPaths(page)).length;
    await expect.poll(() => chipCount(page, /^전체/)).toBeLessThan(total);
    const all = await chipCount(page, /^전체/);
    await page.getByRole("navigation", { name: "분류" }).getByRole("link", { name: /^나란히 비교/ }).click();
    await expect(page).toHaveURL("/compare");
    await expect(search(page)).toHaveValue("");
    await expect(chips(page).getByRole("link", { name: /^전체/ })).toHaveAttribute("aria-current", "true");
    await expect.poll(() => chipCount(page, /^전체/)).toBeGreaterThan(all);
    await expect.poll(() => uniquePairs(page)).toBe((await pairPaths(page)).length);
    await page.goBack();
    await expect(page).toHaveURL("/compare?c=components&s=feedback&q=%ED%86%A0%EC%8A%A4%ED%8A%B8");
  });

  test("스크립트가 없어도 전체 목록이 보인다", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    const all = (await pairPaths(page)).length;
    await page.goto("/compare?c=motion");
    expect(await uniquePairs(page)).toBe(all);
    await ctx.close();
  });
});
