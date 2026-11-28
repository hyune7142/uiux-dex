import type { Term } from "../schema";

const term: Term = {
  slug: "language-switcher",
  nameKo: "언어 전환",
  nameEn: "Language switcher",
  category: "components",
  subcategory: "navigation",
  aliases: ["언어 전환", "언어 선택", "언어 바꾸기", "언어 선택기", "다국어 메뉴", "language switcher", "language selector", "language navigation", "language toggle"],
  tagline: "같은 서비스를 다른 언어로 바꿔 보는 링크 묶음",
  summary:
    "같은 서비스·페이지를 다른 언어로 바꿔 보게 하는 부품. GOV.UK '언어 내비게이션'(Language navigation, 시험 단계)은 지금 언어를 aria-current=\"true\"인 글로, 다른 언어를 그 언어 판으로 가는 링크로 둔 <nav> 목록이고, 언어 이름을 그 언어로 쓰라고 한다(웨일스어는 Cymraeg). 패턴플라이(v3) '언어 선택기'도 모든 언어를 그 언어 이름으로 보이고(독일어는 Deutsch) 머리줄 사용자 메뉴에서 늘 열 수 있게 둔다. 미국 정부 USWDS에도 '언어 선택기'가 있다.",
  usage: [
    "서비스를 둘 이상의 언어로 제공할 때. 다른 언어로도 페이지의 핵심 정보를 모두 줄 수 없으면 쓰지 않는다(GOV.UK).",
    "언어 이름은 그 언어로 쓴다 — 한국어·English·日本語(GOV.UK·패턴플라이).",
    "자리는 한 곳으로 정해 서비스 전체, 모든 언어에서 같게 둔다(GOV.UK).",
  ],
  confusables: [
    { slug: "dropdown", diff: "드롭다운(<select>)은 폼 값 하나를 고르는 입력이라, 고른 언어로 페이지를 옮기는 처리를 따로 붙여야 한다. GOV.UK 언어 내비게이션은 언어마다 그 언어 판으로 가는 링크라 누르면 바로 간다." },
    { slug: "listbox", diff: "설정 화면의 '표시 언어' 리스트박스는 설정값을 고르는 입력이다. 언어 전환은 지금 보는 서비스를 다른 언어 판으로 바꿔 보는 링크 묶음이다." },
    { slug: "rtl-layout", diff: "양방향 배치(RTL)는 아랍어·히브리어 같은 언어를 골랐을 때 화면 전체를 뒤집는 규칙이고, 언어 전환은 언어를 고르는 부품이다." },
  ],
  prompts: {
    ko: "머리줄 오른쪽에 언어 전환을 넣어 줘. <nav aria-label=\"언어\"> 안 목록에 지금 언어 '한국어'는 링크가 아닌 글(aria-current=\"true\"), 'English'·'日本語'는 그 언어 판으로 가는 링크(lang·hreflang, rel=\"alternate\"). 언어 이름은 그 언어로 쓰고, 모든 페이지에서 같은 자리에.",
    en: "Add a language switcher on the right of the header: a list inside <nav aria-label=\"Language\"> where the current language '한국어' is plain text with aria-current=\"true\", and 'English' and '日本語' are links to those versions (lang, hreflang, rel=\"alternate\"). Write each name in its own language and keep it in the same place on every page.",
    wrong: [
      { text: "언어 선택 드롭다운 만들어 줘", slug: "dropdown", why: "<select> 폼 입력이 나와, 고른 언어로 페이지를 옮기는 처리를 따로 붙여야 한다. 링크로 바로 가려면 '언어 전환 링크'." },
      { text: "언어 설정 목록 만들어 줘", slug: "listbox", why: "계정 설정값을 고르는 리스트박스가 나온다. 지금 페이지를 다른 언어로 바꿔 보려면 '언어 전환'." },
    ],
  },
  anatomy: {
    markup: [
      "<nav aria-label> 안 <ul>. 지금 언어는 링크가 아닌 <span>, 다른 언어는 lang·hreflang·rel=\"alternate\"를 단 <a>(GOV.UK 예시 코드).",
      "언어 이름은 그 언어의 이름으로(GOV.UK 'Cymraeg', 패턴플라이 'Deutsch').",
    ],
    aria: [
      "지금 언어에 aria-current=\"true\"(GOV.UK 예시 코드).",
      "다른 언어로 쓴 글에는 lang을 단다(GOV.UK 예시 코드, USWDS).",
    ],
    keyboard: ["Tab으로 언어 링크를 옮기고 Enter로 그 언어 판으로 간다."],
  },
  sources: [
    { title: "GOV.UK Design System — Language navigation", url: "https://design-system.service.gov.uk/components/language-navigation/" },
    { title: "PatternFly 3 — Language Selector", url: "https://pf3.patternfly.org/v3/pattern-library/forms-and-controls/language-selector" },
    { title: "U.S. Web Design System — Language selector", url: "https://designsystem.digital.gov/components/language-selector/" },
  ],
};

export default term;
