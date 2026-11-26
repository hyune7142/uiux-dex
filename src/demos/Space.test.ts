import { describe, expect, it } from "vitest";
import { govukSpacing } from "./Space";

describe("GOV.UK 반응형 간격 스케일", () => {
  it("640px 넘으면 큰 화면 값, 이하면 작은 화면 값", () => {
    expect(govukSpacing(6, 1024)).toBe(30);
    expect(govukSpacing(6, 640)).toBe(20); // 640은 '넓다'가 아니다
    expect(govukSpacing(9, 320)).toBe(40);
    expect(govukSpacing(9, 1440)).toBe(60);
  });
  it("가장 작은 단위 0~3은 화면과 상관없이 같다", () => {
    for (const u of [0, 1, 2, 3]) expect(govukSpacing(u, 320)).toBe(govukSpacing(u, 1440));
  });
});
