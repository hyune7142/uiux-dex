import { describe, expect, it } from "vitest";
import { contrastRatio, luminance, ratioText, targetSizeCheck } from "./a11y";

describe("명도 대비 (WCAG 2.2 공식)", () => {
  it("검정·흰색은 21:1, 같은 색은 1:1, 순서는 상관없다", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBe(21);
    expect(contrastRatio("#ffffff", "#000000")).toBe(21);
    expect(contrastRatio("#5aa2ff", "#5aa2ff")).toBe(1);
  });

  it("휘도 경계 0.04045 아래는 12.92로 나눈다", () => {
    expect(luminance("#0a0a0a")).toBeCloseTo(10 / 255 / 12.92, 10); // 10/255 = 0.0392 ≤ 0.04045
    expect(luminance("#ffffff")).toBeCloseTo(1, 10);
  });

  it("#767676은 흰 바탕에서 4.5:1을 넘고 #777777은 못 넘는다 (반올림하지 않음)", () => {
    expect(contrastRatio("#767676", "#ffffff")).toBeGreaterThanOrEqual(4.5);
    const r = contrastRatio("#777777", "#ffffff");
    expect(r).toBeLessThan(4.5);
    expect(ratioText(r)).toBe("4.47:1"); // 4.478… 를 자르고 반올림하지 않는다
  });
});

describe("터치 영역 (WCAG 2.5.8·2.5.5)", () => {
  it("24px 이상은 크기로, 작으면 간격으로, 둘 다 아니면 실패", () => {
    expect(targetSizeCheck(24, 0).minimum).toBe("size");
    expect(targetSizeCheck(16, 8).minimum).toBe("spacing"); // 중심 거리 24 — 원이 겹치지 않음
    expect(targetSizeCheck(16, 7).minimum).toBe("fail");
    expect(targetSizeCheck(16, 0).minimum).toBe("fail");
  });

  it("44px 이상만 강화 기준을 통과한다 (간격 예외 없음)", () => {
    expect(targetSizeCheck(44, 0).enhanced).toBe(true);
    expect(targetSizeCheck(24, 100).enhanced).toBe(false);
  });
});
