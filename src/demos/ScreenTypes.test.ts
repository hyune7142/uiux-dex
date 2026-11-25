import { describe, expect, it } from "vitest";
import { eulReul } from "./ScreenTypes";

describe("받침에 따른 을/를", () => {
  it("받침이 있으면 '을', 없으면 '를'", () => {
    expect(eulReul("모아 텀블러")).toBe("를");
    expect(eulReul("수저 2벌")).toBe("을");
    expect(eulReul("흰색")).toBe("을");
    expect(eulReul("ABC")).toBe("를"); // 한글이 아니면 받침 없음으로 본다
  });
});
