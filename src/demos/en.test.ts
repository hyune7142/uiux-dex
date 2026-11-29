import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { termsEn } from "@/content/en";
import { demos } from ".";

// 영어판 항목의 조작 데모는 locale="en"으로 그리면 한글이 없어야 한다(T-20). 처음 그린 화면만 본다(누른 뒤 글자는 데모 소스의 ko/en 글자 객체로 맞춘다).
describe("영어 데모(T-20)", () => {
  it.each(termsEn.map((t) => t.slug))("%s: 영어 화면에 한글 없음", (slug) => {
    const html = renderToStaticMarkup(createElement(demos[slug], { locale: "en" }));
    expect(html.match(/[가-힣][^<"]{0,20}/g)).toBeNull();
  });
});
