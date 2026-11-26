import { describe, expect, it } from "vitest";
import { hslHex, split603010, verdict, wrapHue } from "./Color";

describe("색 체험 계산", () => {
  it("hsl을 hex로 바꾼다 (CSS 공식과 같은 값)", () => {
    expect(hslHex(0, 100, 50)).toBe("#ff0000");
    expect(hslHex(120, 100, 25)).toBe("#008000");
    expect(hslHex(240, 100, 50)).toBe("#0000ff");
    expect(hslHex(220, 0, 50)).toBe("#808080"); // 채도 0%는 회색
    expect(hslHex(40, 70, 100)).toBe("#ffffff"); // 명도 100%는 늘 흰색
    expect(hslHex(360, 100, 50)).toBe("#ff0000"); // 360도 = 0도
  });

  it("보색 계산의 색조를 0~359로 되돌린다", () => {
    expect(wrapHue(220 + 180)).toBe(40);
    expect(wrapHue(10 - 30)).toBe(340);
    expect(wrapHue(360)).toBe(0);
  });

  it("대비 판정은 4.5:1·3:1 경계로 나눈다", () => {
    expect(verdict("#000000", "#ffffff")).toBe("21.00:1 — 본문 글자 통과(4.5:1)");
    expect(verdict("#767676", "#ffffff")).toMatch(/본문 글자 통과/); // 4.54:1
    expect(verdict("#949494", "#ffffff")).toMatch(/큰 글자만 통과/); // 3.03:1
    expect(verdict("#cccccc", "#ffffff")).toMatch(/기준 미달/);
  });

  it("60-30-10 칸 너비는 조절값 그대로, 합이 100을 넘으면 보조색을 자른다", () => {
    expect(split603010(60, 30)).toEqual({ main: 60, sub: 30, accent: 10 });
    expect(split603010(80, 20)).toEqual({ main: 80, sub: 20, accent: 0 }); // 강조 0%면 칸을 그리지 않는다
    expect(split603010(80, 0)).toEqual({ main: 80, sub: 0, accent: 20 });
    expect(split603010(70, 50)).toEqual({ main: 70, sub: 30, accent: 0 });
  });
});
