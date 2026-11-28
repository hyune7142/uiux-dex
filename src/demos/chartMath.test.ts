import { describe, expect, it } from "vitest";
import { bins, boxStats, niceTicks, sliceDice, stackValues, waterfall } from "./chartMath";

describe("차트 계산 (T-18)", () => {
  it("눈금은 1·2·2.5·5 × 10ⁿ 간격으로 최댓값을 덮는다", () => {
    expect(niceTicks(180, 4)).toEqual([0, 50, 100, 150, 200]);
    expect(niceTicks(415, 4)).toEqual([0, 200, 400, 600]);
    expect(niceTicks(9, 4)).toEqual([0, 2.5, 5, 7.5, 10]);
    expect(niceTicks(180, 4, 54)).toEqual([50, 100, 150, 200]); // 0에서 시작하지 않는 축
  });

  it("누적은 범주마다 차례로 쌓고, 100% 누적은 범주 합이 100이다. 빈 값은 0", () => {
    expect(stackValues([[1, 2], [3, null]])).toEqual([[[0, 1], [0, 2]], [[1, 4], [2, 2]]]);
    const pct = stackValues([[1, 1], [3, 1]], true);
    expect(pct[1].map((s) => s[1])).toEqual([100, 100]);
    expect(pct[0][0]).toEqual([0, 25]);
  });

  it("히스토그램 구간: 같은 너비, 최댓값은 마지막 구간에 든다", () => {
    expect(bins([100, 149, 150, 300], 50, 100).map((b) => b.count)).toEqual([2, 1, 0, 0, 1]);
    expect(bins([100, 200], 100, 100)).toEqual([
      { from: 100, to: 200, count: 1 },
      { from: 200, to: 300, count: 1 },
    ]);
  });

  it("박스 플롯: 사분위(선형 보간)와 1.5×IQR 밖의 튀는 값", () => {
    const b = boxStats([180, 195, 200, 210, 220, 230, 240, 250, 260, 275, 300, 520]);
    expect([b.q1, b.median, b.q3]).toEqual([207.5, 235, 263.75]);
    expect([b.low, b.high]).toEqual([180, 300]);
    expect(b.outliers).toEqual([520]);
  });

  it("트리맵: 넓이 합이 상자 넓이와 같고 값에 비례한다", () => {
    const r = sliceDice([{ value: 1 }, { value: 3 }], { x: 0, y: 0, w: 100, h: 40 });
    expect(r[0]).toMatchObject({ value: 3, x: 0, w: 75, h: 40 });
    expect(r[1]).toMatchObject({ value: 1, x: 75, w: 25 });
  });

  it("워터폴: 시작값에서 증감을 차례로 더한다", () => {
    const w = waterfall(100, [{ name: "a", delta: 30 }, { name: "b", delta: -50 }]);
    expect(w.bars.map((b) => [b.from, b.to])).toEqual([[100, 130], [130, 80]]);
    expect(w.end).toBe(80);
  });
});
