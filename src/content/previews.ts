import type { Locale } from "@/lib/i18n";

// 미리보기 영상(public/previews)은 한국어 데모를 찍은 것이다(T-20). 장면에 한국어 글자가 보이는 영상은 영어 페이지에 보이지 않는다.
// 1단계 영어 30개를 눈으로 확인한 결과(docs/research/i18n-batches.md "미리보기 영상"): 글자가 든 것 28개, 글자 없는 것은 아래 2개뿐.
// 새로 번역한 항목은 장면을 확인해 여기에 넣기 전까지 영어 페이지에서 숨는다(모르면 숨김).
// shortcut: 영어판 영상이 생기면(다음 단계) 이 목록 대신 영어 영상을 쓴다.
export const TEXT_FREE_PREVIEWS = new Set(["fade-in", "skeleton"]);

/** 그 언어 페이지에 이 항목의 미리보기를 보일까 */
export const showPreview = (slug: string, locale: Locale) => locale === "ko" || TEXT_FREE_PREVIEWS.has(slug);
