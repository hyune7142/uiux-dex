import { readdirSync, readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

// 항목 파일에서 slug·분류를 읽어 모든 항목에 같은 검사를 자동으로 만든다(항목이 늘어도 시험 코드는 그대로)
const terms = readdirSync("src/content/terms").map((f) => {
  const src = readFileSync(`src/content/terms/${f}`, "utf8");
  return {
    slug: f.replace(/\.ts$/, ""),
    category: src.match(/category: "([^"]+)"/)![1],
    nameKo: src.match(/nameKo: "([^"]+)"/)![1],
  };
});

for (const t of terms) {
  test(`항목 공통: ${t.nameKo} — 상세가 열리고 조작 UI에 키보드로 닿으며 콘솔 오류가 없다`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));

    const res = await page.goto(`/${t.category}/${t.slug}`);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: t.nameKo, exact: true })).toBeVisible();

    // "직접 해 보기" 제목에서 Tab을 눌러 조작 UI 안의 요소에 초점이 가는지
    const section = page.getByRole("region", { name: "직접 해 보기" });
    await expect(section).toBeVisible();
    await section.getByRole("heading", { name: "직접 해 보기" }).evaluate((h: HTMLElement) => {
      h.tabIndex = -1;
      h.focus();
    });
    let inside = false;
    for (let i = 0; i < 6 && !inside; i++) {
      await page.keyboard.press("Tab");
      inside = await section.evaluate((s) => s.contains(document.activeElement) && document.activeElement !== s);
    }
    expect(inside, "조작 UI 안에 Tab으로 닿는 요소가 있어야 한다").toBe(true);

    // 헷갈릴 수 있는 UI는 모두 사전 안의 항목으로 이어진다
    await expect(page.getByText("사전에 곧 추가돼요")).toHaveCount(0);
    expect(errors).toEqual([]);
  });
}

test("상세 창의 제목은 프로그램 초점을 받아도 테두리가 보이지 않는다(마우스·키보드 모두)", async ({ page }) => {
  await page.goto("/?c=all");
  await page.locator('a[data-term="toggle"]').click();
  const outline = () => page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle);
  await expect.poll(() => page.evaluate(() => document.activeElement?.tagName)).toBe("H2");
  expect(await outline()).toBe("none");
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL("/?c=all");
  await expect(page.locator('a[data-term="toggle"]')).toBeFocused();
  await page.keyboard.press("Enter");
  await expect.poll(() => page.evaluate(() => document.activeElement?.tagName)).toBe("H2");
  expect(await outline()).toBe("none");
  // 바로 앞(Shift+Tab)의 닫기 버튼에는 초점 테두리가 보인다
  await page.keyboard.press("Shift+Tab");
  expect(await page.evaluate(() => document.activeElement?.getAttribute("aria-label"))).toBe("닫기");
  expect(await outline()).not.toBe("none");
});
