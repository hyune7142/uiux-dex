import { describe, expect, it } from "vitest";
import { terms } from "@/content";
import { matches, normalize, toChosung } from "./search";

const find = (q: string) => terms.filter((t) => matches(t, q)).map((t) => t.slug);

describe("검색", () => {
  it("빈 검색어는 모두 보여 준다", () => {
    expect(find("  ")).toHaveLength(terms.length);
  });

  it("한글 이름으로 찾는다", () => {
    expect(find("토글")).toEqual(["toggle-vs-checkbox"]);
  });

  it("영문은 대소문자·공백·하이픈을 가리지 않는다", () => {
    expect(find("Bottom-Sheet")).toEqual(["modal-vs-bottom-sheet"]);
    expect(find("bottomsheet")).toEqual(["modal-vs-bottom-sheet"]);
  });

  it("풀어 쓴 별칭으로 찾는다", () => {
    expect(find("아래서 올라오는")).toContain("modal-vs-bottom-sheet");
  });

  it("초성으로 찾는다", () => {
    expect(find("ㅌㄱ")).toEqual(["toggle-vs-checkbox"]);
    expect(find("ㅂㅌㅅㅌ")).toEqual(["modal-vs-bottom-sheet"]);
  });

  it("없는 말은 결과가 없다", () => {
    expect(find("캐러셀슬라이더없음")).toEqual([]);
  });

  it("보조 함수", () => {
    expect(normalize("Fade-Up ·x")).toBe("fadeupx");
    expect(toChosung("토글 a")).toBe("ㅌㄱ a");
  });
});
