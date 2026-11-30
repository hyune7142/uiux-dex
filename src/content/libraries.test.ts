import { describe, expect, it } from "vitest";
import { getTerm, librariesOf, librarySearchNames, terms, validateLibraries } from ".";
import { LIBS, libraryRefs } from "./libraries";

const ok = { slug: "toggle", lib: "shadcn", name: "Switch", url: "https://ui.shadcn.com/docs/components/radix/switch", verdict: "same" };

describe("라이브러리 이름 대조 (T-14)", () => {
  it("조사 표의 모든 줄이 스키마와 slug 연결을 통과한다", () => {
    expect(validateLibraries(libraryRefs, terms)).toHaveLength(553);
    const web = libraryRefs.filter((r) => LIBS[r.lib].group === "web");
    expect(web).toHaveLength(361); // t14-libs-web.md 합계(shadcn 없음 재대조 10줄 포함) + T-17 후보 표 16줄 + T-18 묶음 1 28줄·묶음 2 33줄(검증 반영: MUI 레이블 둘로 나눔·ChartsGrid)
    expect(libraryRefs.length - web.length).toBe(192); // SwiftUI 90 + Compose 83 + T-17 후보 표 6줄 + T-18 Swift Charts 8줄·5줄
    expect(new Set(web.map((r) => r.slug)).size).toBe(153); // 조사 파일 120개 + 재대조로 붙은 로딩 상태 + T-17 6개 + T-18 묶음 1 12개·묶음 2 14개(미터 게이지 포함)
  });

  it("shadcn 없음 재대조: 아이콘 버튼·로딩 상태 등 문서에 있는 변형을 붙였다", () => {
    expect(librariesOf("icon-button").find((r) => r.lib === "shadcn")).toMatchObject({ name: 'Button (size="icon")', verdict: "variant" });
    expect(librariesOf("loading-state").find((r) => r.lib === "shadcn")?.name).toBe("Button + Spinner");
    expect(librariesOf("chip").some((r) => r.lib === "shadcn")).toBe(false); // 문서에 없으면 그대로 '없음'
  });

  it("이름에 한글이 든 줄은 영어 이름(nameEn)이 있다 — 영어 상세에 한글 이름이 나오지 않게(T-20)", () => {
    const ko = libraryRefs.filter((r) => /[가-힣]/.test(r.name));
    expect(ko).toHaveLength(7);
    for (const r of ko) expect(r.nameEn, r.name).toMatch(/^[^가-힣]+$/);
    expect(libraryRefs.filter((r) => r.nameEn && !ko.includes(r))).toEqual([]);
  });

  it("항목에 없는 slug를 거부한다", () => {
    expect(() => validateLibraries([{ ...ok, slug: "not-yet" }], terms)).toThrow(/not-yet/);
    expect(() => validateLibraries([{ ...ok, verdict: "homonym", note: "x", see: "not-yet" }], terms)).toThrow(/not-yet/);
  });

  it("주소는 https만, 판정은 네 값만, 모르는 필드는 거부한다", () => {
    expect(() => validateLibraries([{ ...ok, url: "http://ui.shadcn.com" }], terms)).toThrow();
    expect(() => validateLibraries([{ ...ok, verdict: "similar" }], terms)).toThrow();
    expect(() => validateLibraries([{ ...ok, lib: "chakra" }], terms)).toThrow();
    expect(() => validateLibraries([{ ...ok, quote: "x" }], terms)).toThrow();
    for (const r of libraryRefs) expect(r.url.startsWith("https://"), r.name).toBe(true);
  });

  it("'이름 같고 뜻 다름'은 차이 설명이 있어야 하고, see는 그 판정에만 쓴다", () => {
    expect(() => validateLibraries([{ ...ok, verdict: "homonym" }], terms)).toThrow(/note/);
    expect(() => validateLibraries([{ ...ok, see: "checkbox" }], terms)).toThrow(/see/);
    expect(libraryRefs.filter((r) => r.verdict === "homonym")).toHaveLength(15 + 9); // 웹 15건(T-18 일반 Tooltip 2 포함) + 앱 9건
  });

  it("차트 툴팁: 일반 Tooltip은 뜻 다름(see 툴팁), 차트용은 ChartTooltip·ChartsTooltip (T-18)", () => {
    const refs = librariesOf("chart-tooltip");
    expect(refs.filter((r) => r.verdict === "homonym").map((r) => [r.lib, r.name, r.see])).toEqual([["shadcn", "Tooltip", "tooltip"], ["mui", "Tooltip", "tooltip"]]);
    expect(librarySearchNames("chart-tooltip")).toEqual(expect.arrayContaining(["ChartTooltip + ChartTooltipContent", "ChartsTooltip"]));
    expect(librarySearchNames("chart-tooltip")).not.toContain("Tooltip");
    expect(librariesOf("treemap").some((r) => r.lib === "mui")).toBe(false); // MUI Treemap은 아직 준비 중이라 넣지 않음
  });

  it("대표 항목: 알럿·토글·바텀시트", () => {
    const alert = librariesOf("alert");
    expect(alert.find((r) => r.lib === "shadcn" && r.verdict === "same")?.name).toBe("AlertDialog");
    expect(alert.find((r) => r.lib === "shadcn" && r.verdict === "homonym")).toMatchObject({ name: "Alert", see: "callout" });
    expect(librariesOf("toggle").filter((r) => r.verdict === "homonym").map((r) => r.lib)).toEqual(["shadcn", "radix"]);
    expect(librariesOf("bottom-sheet").map((r) => r.name)).toContain("ModalBottomSheet");
    expect(librariesOf("hero")).toEqual([]); // 대응이 없으면 빈 목록(화면 구역 숨김)
  });

  it("검색 이름: 뜻 다름은 그 항목이 아니라 실제 뜻의 항목에 붙고, 변형은 넣지 않는다", () => {
    expect(librarySearchNames("toggle")).toContain("Switch");
    expect(librarySearchNames("toggle")).not.toContain("Toggle");
    expect(librarySearchNames("toggle-button-group")).toContain("Toggle");
    expect(librarySearchNames("drawer")).toEqual(["Drawer", "ModalNavigationDrawer + ModalDrawerSheet"]); // MUI Drawer(같음) + Compose
    expect(librarySearchNames("bottom-sheet")).toContain("Drawer"); // shadcn Drawer = 바텀시트
    expect(librarySearchNames("bottom-sheet")).not.toContain('Drawer (direction="bottom")');
    expect(librarySearchNames("notification-center")).toEqual([]);
    for (const t of terms) for (const n of librarySearchNames(t.slug)) expect(getTerm(t.slug), n).toBeDefined();
  });
});
