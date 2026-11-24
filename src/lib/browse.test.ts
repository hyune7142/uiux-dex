import { describe, expect, it } from "vitest";
import { categories, terms } from "@/content";
import { browseHref, parseBrowse } from "./browse";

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
    expect(browseHref({ c: null, s: null, q: "" })).toBe("/");
    expect(browseHref({ c: "components", s: "input", q: "" })).toBe("/?c=components&s=input");
    expect(browseHref({ c: null, s: "input", q: "a b" })).toBe("/?q=a+b");
  });

  it("만든 주소를 다시 읽으면 같은 상태", () => {
    const b = { c: "ux-principles", s: "ux-law", q: "ㅍㅊ" };
    expect(parse(browseHref(b).slice(1))).toEqual(b);
  });
});
