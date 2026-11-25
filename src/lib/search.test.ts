import { describe, expect, it } from "vitest";
import { getTerm, terms } from "@/content";
import { matches, normalize, toChosung } from "./search";

const find = (q: string) => terms.filter((t) => matches(t, q)).map((t) => t.slug);

describe("검색", () => {
  it("빈 검색어는 모두 보여 준다", () => {
    expect(find("  ")).toHaveLength(terms.length);
  });

  it("한글 이름으로 찾는다", () => {
    expect(find("토글").sort()).toEqual(["button-group", "toggle", "toggle-button-group", "toggletip", "toolbar"]); // 토글 버튼 그룹·토글팁도 "토글"을 품고, 툴바 설명에 "토글 버튼", 버튼 그룹 설명에 "토글 그룹"이 나온다
    expect(find("체크박스").sort()).toEqual(["checkbox", "multi-select"]); // 멀티 셀렉트의 별칭 "체크박스 드롭다운"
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
    // 초성은 부분 일치라 '시간 선택기'(피커)·'날짜 선택기'(데이트 피커)·'해시태그'(칩·태그 입력)·'선택 과부하'·'색상 선택기'·'기간 선택기'도 걸린다
    expect(find("ㅅㅌㄱ").sort()).toEqual(["chip", "choice-overload", "color-picker", "date-picker", "date-range-picker", "highlight", "language-switcher", "picker", "stagger", "tag-input"]); // 언어 전환의 별칭 '언어 선택기', 하이라이트의 '(텍)스트 강(조)'
    expect(find("ㄹㄷㅇㅂㅌ").sort()).toEqual(["radio-button", "split-button"]); // (드)롭다운 버튼 — 분할 버튼의 별칭
    expect(find("ㅂㅌㅅㅌ").sort()).toEqual(["bottom-sheet", "button-group", "scramble-text"]); // 스크램(블 텍스트)·버튼 세트(버튼 그룹) — 초성은 부분 일치
  });

  it("다른 항목과 겹치는 말은 둘 다 찾는다", () => {
    expect(find("dialog")).toContain("modal");
    expect(find("alertdialog").sort()).toEqual(["alert", "confirm"]); // 위험한 컨펌도 알럿 대화 상자로 만든다
    expect(find("알림").sort()).toEqual(["alert", "badge", "banner", "callout", "cookie-banner", "notification-center", "snackbar", "toast"]); // 콜아웃의 "알림 상자", 알림 센터, 쿠키 동의 배너의 별칭 "쿠키 알림"
  });

  it("옮긴 별칭은 새 항목에서 찾는다 (T-07)", () => {
    expect(find("date picker")).toEqual(["date-picker"]); // 피커는 휠 방식만 남김
    expect(getTerm("picker")!.aliases).not.toContain("date picker");
    expect(getTerm("toggle-button-group")!.aliases).not.toContain("button group");
    expect(find("button group").sort()).toEqual(["button-group", "toggle-button-group"]); // 'toggle button group'이 'button group'을 품는다
    expect(find("collapsible")).toEqual(["disclosure"]); // 묶음 2: 하나짜리 펼치기는 디스클로저로 옮김
    expect(find("details summary")).toEqual(["disclosure"]);
    expect(getTerm("accordion")!.aliases).not.toContain("collapsible");
    expect(find("첨부 파일")).toEqual(["attachment"]); // 묶음 3: 붙은 파일 표시는 첨부 파일로, 파일 업로드에는 '파일 첨부'(동작)만 남김
    expect(getTerm("file-upload")!.aliases).not.toContain("첨부 파일");
  });

  it("없는 말은 결과가 없다", () => {
    expect(find("캐러셀슬라이더없음")).toEqual([]);
  });

  it("보조 함수", () => {
    expect(normalize("Fade-Up ·x")).toBe("fadeupx");
    expect(toChosung("토글 a")).toBe("ㅌㄱ a");
  });
});
