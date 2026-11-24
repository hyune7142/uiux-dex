import { describe, expect, it } from "vitest";
import { terms } from "@/content";
import { matches, normalize, toChosung } from "./search";

const find = (q: string) => terms.filter((t) => matches(t, q)).map((t) => t.slug);

describe("검색", () => {
  it("빈 검색어는 모두 보여 준다", () => {
    expect(find("  ")).toHaveLength(terms.length);
  });

  it("한글 이름으로 찾는다", () => {
    expect(find("토글").sort()).toEqual(["toggle", "toggle-button-group"]); // 토글 버튼 그룹도 "토글"을 품는다
    expect(find("체크박스")).toEqual(["checkbox"]);
  });

  it("영문은 대소문자·공백·하이픈을 가리지 않는다", () => {
    expect(find("Bottom-Sheet")).toEqual(["bottom-sheet"]);
    expect(find("bottomsheet")).toEqual(["bottom-sheet"]);
  });

  it("풀어 쓴 별칭으로 찾는다", () => {
    expect(find("아래서 올라오는")).toContain("bottom-sheet");
  });

  it("초성으로 찾는다", () => {
    expect(find("ㅌㄱ")).toContain("toggle");
    // 초성은 부분 일치라 '시간 선택기'(피커)·'해시태그'(칩)·'선택 과부하'도 걸린다
    expect(find("ㅅㅌㄱ").sort()).toEqual(["chip", "choice-overload", "picker", "stagger"]);
    expect(find("ㄹㄷㅇㅂㅌ")).toEqual(["radio-button"]);
    expect(find("ㅂㅌㅅㅌ").sort()).toEqual(["bottom-sheet", "scramble-text"]); // 스크램(블 텍스트) — 초성은 부분 일치
  });

  it("다른 항목과 겹치는 말은 둘 다 찾는다", () => {
    expect(find("dialog")).toContain("modal");
    expect(find("alertdialog").sort()).toEqual(["alert", "confirm"]); // 위험한 컨펌도 알럿 대화 상자로 만든다
    expect(find("알림").sort()).toEqual(["alert", "badge", "banner", "snackbar", "toast"]);
  });

  it("없는 말은 결과가 없다", () => {
    expect(find("캐러셀슬라이더없음")).toEqual([]);
  });

  it("보조 함수", () => {
    expect(normalize("Fade-Up ·x")).toBe("fadeupx");
    expect(toChosung("토글 a")).toBe("ㅌㄱ a");
  });
});
