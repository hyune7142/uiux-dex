// 접근성 원리 체험이 쓰는 계산 (WCAG 2.2 정의 원문대로)

/** sRGB 8비트 한 채널 → 선형 값 (WCAG 2.2 relative luminance 정의, 경계 0.04045) */
const channel = (v: number) => {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

/** "#rrggbb" → 상대 휘도 0~1 */
export function luminance(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}

/** 대비 비율 (L1 + 0.05) / (L2 + 0.05), L1이 밝은 쪽. 판정 때 반올림하지 않는다. */
export function contrastRatio(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** 표시용: 반올림 없이 소수 둘째 자리에서 자른다 (4.499 → "4.49") */
export const ratioText = (r: number) => `${(Math.floor(r * 100) / 100).toFixed(2)}:1`;

/**
 * 같은 크기 정사각형 대상이 한 줄에 간격 gap으로 늘어선 경우의 WCAG 2.5.8 / 2.5.5 판정.
 * 2.5.8 간격 예외: 24px보다 작은 대상마다 가운데에 지름 24px 원을 놓았을 때 이웃 대상·이웃 원과 겹치지 않으면 통과.
 * 한 줄 배치에서는 이웃 원과의 조건(중심 거리 size+gap ≥ 24)이 이웃 대상과의 조건(size/2+gap ≥ 12)보다 엄격하다.
 */
export function targetSizeCheck(size: number, gap: number) {
  const minimum = size >= 24 ? "size" : size + gap >= 24 ? "spacing" : "fail";
  return { minimum, enhanced: size >= 44 } as const;
}
