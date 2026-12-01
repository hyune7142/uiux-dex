import { describe, expect, it } from "vitest";
import { enKoPaths, enMissing } from "./en-paths";

describe("enMissing (언어 전환이 받는 영어판 없는 주소)", () => {
  it("바이브 코딩 안내를 담고, 영어판이 있는 주소는 담지 않는다", () => {
    expect(enMissing).toContain("/vibe-coding");
    expect(enMissing.filter((p) => enKoPaths.has(p))).toEqual([]);
  });
});
