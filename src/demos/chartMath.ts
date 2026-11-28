// T-18 차트 체험들이 함께 쓰는 계산(그리기와 분리해 단위 시험한다). 외부 차트 라이브러리 없이 SVG로 그린다.

export const fmt = (n: number) => n.toLocaleString("ko-KR", { maximumFractionDigits: 1 });

/** 눈금 값: 0, 50, 100처럼 익숙한 간격(1·2·2.5·5 × 10ⁿ)으로 min~max를 덮는다. */
export function niceTicks(max: number, count = 4, min = 0): number[] {
  const raw = (max - min) / count || 1;
  const p = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * p).find((s) => s >= raw - 1e-9)!;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const out: number[] = [];
  for (let v = lo; v <= hi + step / 1e6; v += step) out.push(Number(v.toFixed(6)));
  return out;
}

/** 누적: 범주마다 계열 값을 차례로 쌓은 [아래, 위]. percent면 범주 합을 100으로. 빈 값은 0. */
export function stackValues(rows: (number | null)[][], percent = false): [number, number][][] {
  const n = rows[0]?.length ?? 0;
  const totals = Array.from({ length: n }, (_, ci) => rows.reduce((a, r) => a + (r[ci] ?? 0), 0));
  const base = new Array(n).fill(0);
  return rows.map((r) =>
    r.map((v, ci) => {
      const h = percent ? ((v ?? 0) / (totals[ci] || 1)) * 100 : (v ?? 0);
      const seg: [number, number] = [base[ci], base[ci] + h];
      base[ci] += h;
      return seg;
    }),
  );
}

/** 히스토그램: 같은 너비 구간으로 나눠 센다. 마지막 구간은 최댓값을 포함한다. */
export function bins(values: number[], width: number, start = 0): { from: number; to: number; count: number }[] {
  const max = Math.max(...values);
  const n = Math.max(1, Math.ceil((max - start) / width + 1e-9));
  const out = Array.from({ length: n }, (_, i) => ({ from: start + i * width, to: start + (i + 1) * width, count: 0 }));
  for (const v of values) out[Math.min(n - 1, Math.floor((v - start) / width))].count++;
  return out;
}

/** 사분위(선형 보간)와 수염(1.5×IQR 안의 가장 먼 값), 그 밖의 튀는 값. */
export function boxStats(values: number[]) {
  const s = [...values].sort((a, b) => a - b);
  const q = (p: number) => {
    const i = (s.length - 1) * p;
    const lo = Math.floor(i);
    return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo);
  };
  const [q1, median, q3] = [q(0.25), q(0.5), q(0.75)];
  const iqr = q3 - q1;
  const inside = s.filter((v) => v >= q1 - 1.5 * iqr && v <= q3 + 1.5 * iqr);
  return { q1, median, q3, low: inside[0], high: inside[inside.length - 1], outliers: s.filter((v) => !inside.includes(v)) };
}

export type Rect = { x: number; y: number; w: number; h: number };

/** 트리맵(줄 나눠 쌓기): 값 크기에 비례한 넓이로 사각형을 나눈다. 긴 변을 따라 자르고 남은 곳에 이어 놓는다. */
export function sliceDice<T extends { value: number }>(items: T[], box: Rect): (T & Rect)[] {
  const out: (T & Rect)[] = [];
  let rest = { ...box };
  let total = items.reduce((a, b) => a + b.value, 0);
  for (const it of [...items].sort((a, b) => b.value - a.value)) {
    const share = total ? it.value / total : 0;
    if (rest.w >= rest.h) {
      const w = rest.w * share;
      out.push({ ...it, x: rest.x, y: rest.y, w, h: rest.h });
      rest = { ...rest, x: rest.x + w, w: rest.w - w };
    } else {
      const h = rest.h * share;
      out.push({ ...it, x: rest.x, y: rest.y, w: rest.w, h });
      rest = { ...rest, y: rest.y + h, h: rest.h - h };
    }
    total -= it.value;
  }
  return out;
}

/** 워터폴: 시작값에서 증감을 차례로 더한 막대 구간과 끝값. */
export function waterfall(start: number, steps: { name: string; delta: number }[]) {
  let level = start;
  const bars = steps.map((s) => {
    const from = level;
    level += s.delta;
    return { ...s, from, to: level };
  });
  return { bars, end: level };
}
