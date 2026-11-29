import { describe, expect, it } from "vitest";
import { ballFrames } from "./AnimationPrinciples";
import { normalizePhone, strictPhone } from "./Postel";

describe("애니메이션 12원칙 공 (T-19)", () => {
  const all = { anticipation: true, slow: true, arc: true, squash: true };
  const none = { anticipation: false, slow: false, arc: false, squash: false };
  const offsets = (f: Keyframe[]) => f.map((k) => k.offset);

  it("키프레임 시점은 0에서 1까지 늘어나기만 한다", () => {
    for (const on of [all, none, { ...none, anticipation: true }, { ...none, squash: true }]) {
      const o = offsets(ballFrames(on)) as number[];
      expect(o[0]).toBe(0);
      expect(o.at(-1)).toBe(1);
      expect(o.every((x, i) => i === 0 || x > o[i - 1])).toBe(true);
    }
  });

  it("원칙을 끄면 직선(세로 이동 없음)·모양 그대로, 켜면 뒤로 물러나고 휜 길로 가며 착지 때 눌린다", () => {
    expect(ballFrames(none).map((k) => k.transform)).toEqual(["translate(0px, 0px) scale(1, 1)", "translate(100px, 0px) scale(1, 1)", "translate(200px, 0px) scale(1, 1)"]);
    const t = ballFrames(all).map((k) => k.transform);
    expect(t[1]).toContain("translate(-14px, 0px)"); // 예비 동작
    expect(t[2]).toContain("-60px"); // 아크
    expect(t[3]).toContain("scale(1.25, 0.75)"); // 스쿼시 — 가로는 늘고 세로는 줄어 부피를 지킨다
  });
});

describe("포스텔의 법칙 체험 — 전화번호 받기 (T-19)", () => {
  it("너그럽게: 띄어쓰기·하이픈·괄호·+82를 받아 숫자 11자리로 내보낸다", () => {
    for (const s of ["010-1234-5678", "010 1234 5678", "(010)1234-5678", "+82 10-1234-5678", "+82 010 1234 5678", "01012345678", " 010.1234.5678 ", "010–1234–5678"]) {
      expect(normalizePhone(s)).toBe("01012345678");
    }
  });

  it("너그럽게 받아도 경계는 있다: 자리 수가 틀리거나 글자가 섞이면 받지 않는다", () => {
    for (const s of ["", "010-1234-567", "010-1234-56789", "011-1234-5678", "010-12a4-5678", "+1 010 1234 5678"]) {
      expect(normalizePhone(s)).toBeNull();
    }
  });

  it("엄격하게: 010-0000-0000 한 형식만 받는다", () => {
    expect(strictPhone("010-1234-5678")).toBe("01012345678");
    expect(strictPhone("010 1234 5678")).toBeNull();
    expect(strictPhone("01012345678")).toBeNull();
  });
});
