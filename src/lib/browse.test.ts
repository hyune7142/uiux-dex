import { describe, expect, it } from "vitest";
import { categories, terms } from "@/content";
import { browseHref, isList, listScript, parseBrowse } from "./browse";
import { koPath, localePath } from "./i18n";

const parse = (s: string) => parseBrowse(s, categories, terms);

describe("거르기 주소", () => {
  it("큰 분류·작은 분류·검색어를 읽는다", () => {
    expect(parse("?c=components&s=input&q=토글")).toEqual({ c: "components", s: "input", q: "토글" });
    expect(parse("")).toEqual({ c: null, s: null, q: "" });
  });

  it("잘못된 값은 무시한다", () => {
    expect(parse("?c=nope&s=input")).toEqual({ c: null, s: null, q: "" });
    expect(parse("?c=motion&s=input")).toEqual({ c: "motion", s: null, q: "" }); // 다른 큰 분류의 작은 분류
    expect(parse("?s=input")).toEqual({ c: null, s: null, q: "" }); // 큰 분류 없이 작은 분류만
  });

  it("항목이 없는 분류는 고를 수 없다", () => {
    const few = terms.filter((t) => t.category === "motion");
    expect(parseBrowse("?c=components", categories, few).c).toBeNull();
    expect(parseBrowse("?c=motion&s=easing", categories, few.filter((t) => t.subcategory !== "easing")).s).toBeNull();
  });

  it("상태를 주소로 만들고 빈 값은 뺀다", () => {
    expect(browseHref({ c: null, s: null, q: "" })).toBe("/?c=all"); // "/"는 소개 화면
    expect(parse("?c=all")).toEqual({ c: null, s: null, q: "" });
    expect(browseHref({ c: "components", s: "input", q: "" })).toBe("/?c=components&s=input");
    expect(browseHref({ c: null, s: "input", q: "a b" })).toBe("/?q=a+b");
  });

  it("c·s·q가 하나라도 있으면 목록, 없으면(다른 값만 있어도) 소개", () => {
    for (const s of ["?c=all", "?c=motion", "?q=", "?q=%ED%86%A0", "?s=input", "?utm_source=x&c=nope"]) expect(isList(s), s).toBe(true);
    for (const s of ["", "?", "?utm_source=x", "?cc=1", "?abc=1"]) expect(isList(s), s).toBe(false);
  });

  it("만든 주소를 다시 읽으면 같은 상태", () => {
    const b = { c: "ux-principles", s: "ux-law", q: "ㅍㅊ" };
    expect(parse(browseHref(b).slice(1))).toEqual(b);
  });
});

describe("언어별 주소(T-20)", () => {
  it("영어 목록 주소는 /en?…", () => {
    expect(browseHref({ c: null, s: null, q: "" }, "en")).toBe("/en?c=all");
    expect(browseHref({ c: "motion", s: null, q: "fade" }, "en")).toBe("/en?c=motion&q=fade");
  });

  it("한국어↔영어 주소를 서로 바꾼다", () => {
    for (const [ko, en] of [["/", "/en"], ["/?c=all", "/en?c=all"], ["/components/toggle", "/en/components/toggle"], ["/compare", "/en/compare"]]) {
      expect(localePath("en", ko)).toBe(en);
      expect(koPath(en)).toBe(ko);
    }
    expect(localePath("ko", "/compare")).toBe("/compare");
    expect(koPath("/english")).toBe("/english"); // /en 으로 시작해도 /en 아래가 아니면 그대로
  });

  it("목록 표시 스크립트는 첫 화면(/, /en)에서만 목록 주소를 본다", () => {
    const run = (pathname: string, search: string) => {
      const doc = { documentElement: { dataset: {} as Record<string, string> } };
      new Function("location", "document", listScript)({ pathname, search }, doc);
      return "list" in doc.documentElement.dataset;
    };
    expect(run("/", "?c=all")).toBe(true);
    expect(run("/en", "?q=x")).toBe(true);
    expect(run("/en", "")).toBe(false);
    expect(run("/en/components", "?c=all")).toBe(false);
    expect(run("/compare", "?c=all")).toBe(false);
  });
});
