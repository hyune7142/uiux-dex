import { expect, test, type Page } from "@playwright/test";

// T-18 차트 종류·차트 구성 체험: 같은 작은 데이터 한 벌을 SVG로 직접 그리고, 표시마다 이름·키보드·차트 툴팁·데이터 표를 준다.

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
const go = (page: Page, slug: string) => page.goto(`/components/${slug}`);

test("막대 차트: 막대마다 이름, ←/→·↑/↓로 옮기면 차트 툴팁이 따라가고 Esc로 닫힌다. 데이터 표도 연다", async ({ page }) => {
  await go(page, "bar-chart");
  const d = demo(page);
  await expect(d.getByRole("img", { name: /명$/ })).toHaveCount(18);
  await d.getByRole("img", { name: "1월 웹 120명" }).focus();
  await expect(d.locator("[data-tooltip]")).toContainText("1월");
  await page.keyboard.press("ArrowRight");
  await expect(d.getByRole("img", { name: "2월 웹 135명" })).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(d.getByRole("img", { name: "2월 앱 96명" })).toBeFocused();
  await expect(d.locator("[data-tooltip]")).toContainText("앱");
  await page.keyboard.press("Escape");
  await expect(d.locator("[data-tooltip]")).toHaveCount(0);
  await d.getByText("100% 누적").click();
  await expect(d.getByRole("status")).toContainText("합계 대신");
  await expect(d.getByRole("img", { name: "1월 웹 120명 (전체의 46.2%)" })).toHaveCount(1);
  await d.getByRole("button", { name: "데이터 표 보기" }).click();
  await expect(d.getByRole("table").getByRole("row")).toHaveCount(7);
});

test("선 차트: 같은 데이터를 막대로 바꾸고, 빠진 값이면 선을 끊는다", async ({ page }) => {
  await go(page, "line-chart");
  const d = demo(page);
  await d.getByLabel("웹 4월 값 빠짐").check();
  await expect(d.getByRole("img", { name: /^4월 웹/ })).toHaveCount(0);
  await expect(d.getByRole("status")).toContainText("선을 끊어요");
  await d.getByText("막대", { exact: true }).click();
  await expect(d.getByRole("group", { name: "채널별 월 가입자 막대 차트" })).toBeVisible();
});

test("영역 차트: 겹친 영역으로 바꾸면 주의 글이 바뀐다", async ({ page }) => {
  await go(page, "area-chart");
  const d = demo(page);
  await d.getByText("겹친 영역").click();
  await expect(d.getByRole("status")).toContainText("서로 가려요");
});

test("원·도넛 차트: 조각을 ←/→로 옮기고, 7개로 늘리면 5개 이하 권고를 알린다", async ({ page }) => {
  await go(page, "pie-chart");
  const d = demo(page);
  await expect(d.getByRole("img", { name: /전체의/ })).toHaveCount(3);
  await d.getByRole("img", { name: "웹 180명, 전체의 43%" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(d.getByRole("img", { name: "앱 165명, 전체의 40%" })).toBeFocused();
  await d.getByText("7개").click();
  await expect(d.getByRole("img", { name: /전체의/ })).toHaveCount(7);
  await expect(d.getByRole("status")).toContainText("5개 이하");
});

test("산점도: 추세선과 버블(크기 = 세 번째 값)을 켠다", async ({ page }) => {
  await go(page, "scatter-plot");
  const d = demo(page);
  await d.getByLabel("추세선").check();
  await expect(d.locator("[data-trend]")).toHaveCount(1);
  await d.getByLabel(/버블/).check();
  await expect(d.getByRole("img", { name: /객단가/ })).toHaveCount(9);
});

test("콤보 차트: 한 축으로 바꾸면 비율 선이 바닥에 눌린다고 알린다", async ({ page }) => {
  await go(page, "combo-chart");
  const d = demo(page);
  await expect(d.getByRole("status")).toContainText("이중 축");
  await d.getByText("한 축").click();
  await expect(d.getByRole("status")).toContainText("바닥에 붙어요");
});

test("히트맵: 방향키로 칸을 옮기고, 범례를 끄면 범례가 사라진다", async ({ page }) => {
  await go(page, "heatmap");
  const d = demo(page);
  await d.getByRole("img", { name: /^목요일 12시/ }).focus();
  await page.keyboard.press("ArrowDown");
  await expect(d.getByRole("img", { name: /^금요일 12시/ })).toBeFocused();
  await d.getByLabel("색 범례").uncheck();
  await expect(d.locator("[data-heat-legend]")).toHaveCount(0);
  await expect(d.getByRole("status")).toContainText("범례가 꼭 필요");
});

test("히스토그램: 구간 너비를 바꾸면 구간 수가 바뀐다", async ({ page }) => {
  await go(page, "histogram");
  const d = demo(page);
  await d.getByLabel("구간(bin) 너비").selectOption("100");
  await expect(d.getByRole("status")).toContainText("구간 7개");
  await expect(d.getByRole("img", { name: /건$/ })).toHaveCount(7);
});

test("박스 플롯: 상자 이름에 다섯 숫자, 점 모두 보기로 원래 값을 겹친다", async ({ page }) => {
  await go(page, "box-plot");
  const d = demo(page);
  await expect(d.getByRole("img", { name: /^웹: 중앙값 235초/ })).toHaveAttribute("aria-label", /튀는 값 520초/);
  await d.getByLabel("점 모두 보기").check();
  await expect(d.locator("[data-raw]")).toHaveCount(36);
});

test("트리맵: 세부 항목으로 나누면 사각형이 8개가 된다", async ({ page }) => {
  await go(page, "treemap");
  const d = demo(page);
  await expect(d.getByRole("img", { name: /억 원, 전체의/ })).toHaveCount(3);
  await d.getByText("세부 항목").click();
  await expect(d.getByRole("img", { name: /억 원, 전체의/ })).toHaveCount(8);
});

test("레이더 차트: 같은 데이터를 막대로 바꿔 본다", async ({ page }) => {
  await go(page, "radar-chart");
  const d = demo(page);
  await expect(d.getByRole("img", { name: "디자인: 우리 앱 5점, 경쟁 앱 3점" })).toHaveCount(1);
  await d.getByText("막대", { exact: true }).click();
  await expect(d.getByRole("group", { name: "앱 평가 막대 차트" })).toBeVisible();
});

test("불릿 차트: 실적을 목표 위로 올리면 목표선을 넘었다고 알리고, 목표선을 끌 수 있다", async ({ page }) => {
  await go(page, "bullet-chart");
  const d = demo(page);
  await d.getByRole("slider").focus();
  await page.keyboard.press("End");
  await expect(d.getByRole("status")).toContainText("목표선을 넘었어요");
  await d.getByLabel("목표선").uncheck();
  await expect(d.locator("[data-target]")).toHaveCount(0);
});

test("간트 차트: ↓로 다음 작업, 오늘 선을 끌 수 있다", async ({ page }) => {
  await go(page, "gantt-chart");
  const d = demo(page);
  await d.getByRole("img", { name: /^기획:/ }).focus();
  await page.keyboard.press("ArrowDown");
  await expect(d.getByRole("img", { name: "디자인: 2주차~4주차, 진행 100%" })).toBeFocused();
  await d.getByLabel("오늘 선").uncheck();
  await expect(d.locator("[data-today]")).toHaveCount(0);
});

test("차트 분류: 차트 종류 17(차트 우산 항목 포함)·차트 구성 13", async ({ page }) => {
  await page.goto("/?c=components&s=data-viz");
  await expect(page.locator("a[data-term]")).toHaveCount(17);
  await expect(page.locator('a[data-term="chart"]')).toHaveCount(1);
  await page.goto("/?c=components&s=chart-parts");
  await expect(page.locator("a[data-term]")).toHaveCount(13);
});

/* ───────── 묶음 2: 차트 구성 + 스파크라인·워터폴·생키 ───────── */

test("축: 세로축을 잘라 시작하면 과장된다고 알리고, 축 제목을 붙인다", async ({ page }) => {
  await go(page, "chart-axis");
  const d = demo(page);
  await d.getByText("잘라서", { exact: true }).click();
  await expect(d.getByRole("status")).toContainText("몇 배나 길어 보여요");
  await expect(d.getByRole("group", { name: /잘라서 시작/ })).toBeVisible();
  await d.getByLabel("축 제목").check();
  await expect(d.getByText("가입자(명)")).toHaveCount(1);
});

test("격자선: 줄 수를 고르면 그 뜻을 알린다", async ({ page }) => {
  await go(page, "gridlines");
  const d = demo(page);
  await d.getByLabel("가로 격자선").selectOption("10");
  await expect(d.getByRole("status")).toContainText("최대 10줄");
  await d.getByLabel("가로 격자선").selectOption("0");
  await expect(d.getByRole("status")).toContainText("어림하기 어려워요");
});

test("범례: 항목을 누르면 계열이 숨고(aria-pressed), 직접 이름으로 바꿀 수 있다", async ({ page }) => {
  await go(page, "chart-legend");
  const d = demo(page);
  const app = d.getByRole("button", { name: "앱" });
  await expect(app).toHaveAttribute("aria-pressed", "true");
  await app.click();
  await expect(app).toHaveAttribute("aria-pressed", "false");
  await expect(d.getByRole("img", { name: /^1월 앱/ })).toHaveCount(0);
  await expect(d.getByRole("status")).toContainText("앱 숨김");
  await d.getByText("선 끝에 직접").click();
  await expect(d.getByRole("list", { name: "범례" })).toHaveCount(0);
});

test("데이터 레이블: 막대 위 값을 끄고 켠다", async ({ page }) => {
  await go(page, "data-label");
  const d = demo(page);
  await expect(d.getByRole("status")).toContainText("막대 위에 적으면");
  await d.getByLabel("막대 위에 값").uncheck();
  await expect(d.getByRole("status")).toContainText("레이블이 없으면");
});

test("차트 툴팁: 축 툴팁은 십자선과 같은 달 세 계열, 항목 툴팁은 하나. 누르면 고정, Esc로 닫힘", async ({ page }) => {
  await go(page, "chart-tooltip");
  const d = demo(page);
  await d.getByRole("img", { name: "3월 웹 150명" }).focus();
  await expect(d.locator("[data-crosshair]")).toHaveCount(1);
  await expect(d.locator("[data-tooltip] p")).toHaveCount(4); // 제목 + 세 계열
  await page.keyboard.press("Enter");
  await d.getByRole("img", { name: "3월 웹 150명" }).click();
  await expect(d.locator("[data-tooltip]")).toContainText("고정됨");
  await page.keyboard.press("Escape");
  await expect(d.locator("[data-tooltip]")).toHaveCount(0);
  await d.getByText("항목 하나").click();
  await d.getByRole("img", { name: "3월 앱 110명" }).focus();
  await expect(d.locator("[data-tooltip] p")).toHaveCount(2);
});

test("주석: 점·선·범위 주석을 켜면 그림과 화면 낭독기용 글이 함께 붙는다", async ({ page }) => {
  await go(page, "chart-annotation");
  const d = demo(page);
  await d.getByLabel(/선 주석/).check();
  await d.getByLabel(/범위 주석/).check();
  await expect(d.locator("[data-vline]")).toHaveCount(1);
  await expect(d.locator("[data-band]")).toHaveCount(1);
  await expect(d.getByText("주석: 3월 앱 개편")).toHaveCount(1);
});

test("기준선: 목표를 바꾸면 넘은 달 수가 바뀌고 평균선을 켠다", async ({ page }) => {
  await go(page, "reference-line");
  const d = demo(page);
  await expect(d.getByRole("status")).toContainText("목표 150명을 넘은 달 3개");
  await d.getByRole("slider").focus();
  await page.keyboard.press("End");
  await expect(d.getByRole("status")).toContainText("목표 190명을 넘은 달 0개");
  await d.getByLabel("평균선").check();
  await expect(d.locator("[data-avg]")).toHaveCount(1);
});

test("차트 색 팔레트: 순차형·발산형·강조로 바꾼다", async ({ page }) => {
  await go(page, "chart-color-palette");
  const d = demo(page);
  await d.getByText("순차형").click();
  await expect(d.locator("[data-seq]")).toHaveCount(6);
  await d.getByText("발산형").click();
  await expect(d.locator('[data-div="down"]')).toHaveCount(1); // 4월만 줄었다
  await d.getByText("강조", { exact: true }).click();
  await expect(d.getByRole("status")).toContainText("나머지는 회색");
});

test("차트 대체 설명: 짧은 설명을 끄면 이름 없는 그림, 긴 설명은 aria-describedby, 표를 켠다", async ({ page }) => {
  await go(page, "chart-text-alternative");
  const d = demo(page);
  const chart = d.locator("[data-alt-chart]");
  await expect(chart).toHaveAttribute("aria-label", /6월까지 웹과 앱은 늘고/);
  await expect(chart).toHaveAttribute("aria-describedby", /long/);
  await d.getByLabel(/짧은 설명/).uncheck();
  await expect(chart).not.toHaveAttribute("aria-label", /./);
  await expect(d.getByRole("status")).toContainText("이름 없는 그림");
  await d.getByLabel("데이터 표").check();
  await expect(d.getByRole("table").getByRole("row")).toHaveCount(7);
});

test("확대·이동: 시작·끝을 옮기면 보는 구간이 바뀌고 전체 보기로 돌아온다", async ({ page }) => {
  await go(page, "chart-zoom");
  const d = demo(page);
  await d.getByLabel(/^시작/).focus();
  for (let i = 0; i < 2; i++) await page.keyboard.press("ArrowRight");
  await d.getByLabel(/^끝/).focus();
  for (let i = 0; i < 4; i++) await page.keyboard.press("ArrowLeft");
  await expect(d.getByRole("status")).toContainText("6개월 보는 중");
  await expect(d.getByRole("group", { name: /3월~8월/ })).toBeVisible();
  await d.getByRole("button", { name: "전체 보기" }).click();
  await expect(d.getByRole("status")).toContainText("12개월 보는 중");
});

test("오차 막대: 점 이름에 범위, 신뢰 띠로 바꾼다", async ({ page }) => {
  await go(page, "error-bars");
  const d = demo(page);
  await expect(d.getByRole("img", { name: "매장 만족도 69점, 95% 신뢰 구간 60~78점" })).toHaveCount(1);
  await d.getByText("신뢰 띠(선)").click();
  await expect(d.locator("[data-band]")).toHaveCount(1);
});

test("스파크라인: 그림 이름에 추세, 축을 켜면 축이 붙는다", async ({ page }) => {
  await go(page, "sparkline");
  const d = demo(page);
  await expect(d.getByRole("img", { name: /^주간 가입자 최근 12주 추세: 120명에서 204명/ })).toHaveCount(1);
  await expect(d.locator("[data-axes]")).toHaveCount(0);
  await d.getByLabel("축 보기").check();
  await expect(d.locator("[data-axes]")).toHaveCount(3);
});

test("작은 배수: 네 칸으로 나누고, 같은 축을 끄면 비교가 어렵다고 알린다", async ({ page }) => {
  await go(page, "small-multiples");
  const d = demo(page);
  await expect(d.locator("[data-panels] > li")).toHaveCount(4);
  await d.getByLabel("모든 칸 같은 세로축", { exact: true }).uncheck();
  await expect(d.getByRole("status")).toContainText("축이 다르면");
  await d.getByText("한 차트").click();
  await expect(d.locator("[data-panels]")).toHaveCount(0);
});

test("워터폴: 막대 이름에 증감과 누계, 연결선을 끌 수 있다", async ({ page }) => {
  await go(page, "waterfall-chart");
  const d = demo(page);
  await d.getByRole("img", { name: "매출 500백만 원" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(d.getByRole("img", { name: "원가 -200백만 원, 누계 300" })).toBeFocused();
  await expect(d.getByRole("img", { name: "영업이익 150백만 원" })).toHaveCount(1);
  await d.getByLabel("연결선").uncheck();
  await expect(d.locator("[data-connector]")).toHaveCount(0);
});

test("생키: 띠마다 흐름 이름, ←/→로 옮긴다", async ({ page }) => {
  await go(page, "sankey-diagram");
  const d = demo(page);
  await expect(d.getByRole("img", { name: /→/ })).toHaveCount(9);
  await d.getByRole("img", { name: "검색 → 가입: 200명" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(d.getByRole("img", { name: "검색 → 둘러보고 떠남: 200명" })).toBeFocused();
});

test("드릴다운: Enter로 분기에서 달로 내려가 경로가 바뀌고, '올해'로 돌아온다", async ({ page }) => {
  await go(page, "drill-down");
  const d = demo(page);
  await d.getByRole("button", { name: "2분기 1,110명 — 달별로 보기" }).focus();
  await page.keyboard.press("Enter");
  await expect(d.getByRole("img", { name: "5월 370명" })).toHaveCount(1);
  await expect(d.getByRole("navigation", { name: "파고든 경로" })).toContainText("2분기");
  await expect(d.getByText("2분기 달별")).toBeFocused();
  await d.getByRole("button", { name: "올해" }).click();
  await expect(d.getByRole("button", { name: /달별로 보기$/ })).toHaveCount(4);
});

for (const slug of ["bar-chart", "line-chart", "area-chart", "pie-chart", "scatter-plot", "combo-chart", "heatmap", "histogram", "box-plot", "treemap", "radar-chart", "bullet-chart", "gantt-chart", "chart-axis", "gridlines", "chart-legend", "data-label", "chart-tooltip", "chart-annotation", "reference-line", "chart-color-palette", "chart-zoom", "error-bars", "sparkline", "small-multiples", "waterfall-chart", "sankey-diagram", "drill-down"]) {
  test(`390 폭 다크: ${slug} 가로 넘침 없음, 데이터 표를 열어도`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ colorScheme: "dark" });
    await go(page, slug);
    await demo(page).getByRole("button", { name: "데이터 표 보기" }).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}

test("390 폭 다크: chart-text-alternative 가로 넘침 없음, 표를 켜도", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ colorScheme: "dark" });
  await go(page, "chart-text-alternative");
  await demo(page).getByLabel("데이터 표").check();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});

// 검증 지적(T-18): SVG가 통째로 줄어 390 폭에서 축 글자가 7px 안팎이던 것 — 화면 기준 11px 이상인지 잰다
const CHARTS = ["bar-chart", "line-chart", "area-chart", "pie-chart", "scatter-plot", "combo-chart", "heatmap", "histogram", "box-plot", "treemap", "radar-chart", "bullet-chart", "gantt-chart", "chart-axis", "gridlines", "chart-legend", "data-label", "chart-tooltip", "chart-annotation", "reference-line", "chart-zoom", "error-bars", "small-multiples", "waterfall-chart", "sankey-diagram", "drill-down"];
const minTextPx = (page: Page) =>
  demo(page).evaluate((root) => {
    const sizes = [...root.querySelectorAll("svg text")]
      .filter((t) => (t as SVGTextElement).getBoundingClientRect().width > 0)
      .map((t) => {
        const svg = (t as SVGTextElement).ownerSVGElement!;
        const vb = svg.viewBox.baseVal.width || svg.getBoundingClientRect().width;
        return (parseFloat(getComputedStyle(t).fontSize) * svg.getBoundingClientRect().width) / vb;
      });
    return sizes.length ? Math.min(...sizes) : 99;
  });
for (const width of [390, 1280]) {
  test(`${width} 폭: 차트 SVG 글자는 화면 기준 11px 이상`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const slug of CHARTS) {
      await go(page, slug);
      if (slug === "data-label" || slug === "bar-chart") await demo(page).getByRole("checkbox").first().check();
      await expect.poll(() => minTextPx(page), { message: slug }).toBeGreaterThanOrEqual(10.9);
    }
  });
}
