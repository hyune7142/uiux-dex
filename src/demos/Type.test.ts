import { describe, expect, it } from "vitest";
import { fallbackWeight, modularScale } from "./Type";

describe("타입 스케일 계산", () => {
  it("기준에 비율을 거듭 곱하고 나눈다 (A List Apart의 1.618 예와 같은 값)", () => {
    expect(modularScale(10, 1.618, 2, 1)).toEqual([6.2, 10, 16.2, 26.2]); // 10/1.618=6.18, 10×1.618=16.18, ×1.618=26.18
  });
  it("단계 수: 아래 down개 + 기준 + 위 up개", () => {
    const s = modularScale(16, 1.25, 4, 1);
    expect(s).toEqual([12.8, 16, 20, 25, 31.3, 39.1]);
    expect(modularScale(16, 1.25, 0, 0)).toEqual([16]);
  });
});


describe("정적 글꼴 대체 굵기 — MDN font-weight 규칙", () => {
  const two = [400, 700];
  it("400~500: 목표~500 사이 위로, 없으면 아래로, 그래도 없으면 500 넘는 쪽", () => {
    expect(fallbackWeight(500, two)).toBe(400);
    expect(fallbackWeight(450, [300, 700])).toBe(300);
    expect(fallbackWeight(450, [700, 900])).toBe(700);
  });
  it("500 초과: 위로 먼저 — 510은 700", () => {
    expect(fallbackWeight(510, two)).toBe(700);
    expect(fallbackWeight(800, two)).toBe(700);
  });
  it("400 미만: 아래로 먼저, 없으면 위로", () => {
    expect(fallbackWeight(300, two)).toBe(400);
    expect(fallbackWeight(300, [100, 400])).toBe(100);
  });
  it("있는 굵기는 그대로", () => {
    expect(fallbackWeight(700, two)).toBe(700);
  });
});
