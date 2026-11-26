import { describe, expect, it } from "vitest";
import { fluidSize } from "./Type2";

describe("유동 글자 크기 계산 — clamp(1rem, 0.75rem + 1.5vw, 2rem)", () => {
  it("가운데 식 = 0.75 × 기본 + 화면 폭의 1.5%", () => {
    expect(fluidSize(800)).toBe(24); // 12 + 12
    expect(fluidSize(1000)).toBe(27);
  });
  it("최솟값(1rem)·최댓값(2rem)에서 멈춘다", () => {
    expect(fluidSize(320)).toBe(16.8);
    expect(fluidSize(200)).toBe(16); // 12 + 3 = 15 → 최소 16
    expect(fluidSize(2000)).toBe(32); // 12 + 30 = 42 → 최대 32
  });
  it("기본 글자 크기를 키우면 rem 부분이 함께 커진다", () => {
    expect(fluidSize(200, 20)).toBe(20); // 최소 1rem = 20px
    expect(fluidSize(800, 20)).toBe(27); // 15 + 12
  });
});
