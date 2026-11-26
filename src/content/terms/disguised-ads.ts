import type { Term } from "../schema";

const term: Term = {
  slug: "disguised-ads",
  nameKo: "위장 광고",
  nameEn: "Disguised ads",
  category: "ux-principles",
  subcategory: "deceptive-pattern",
  aliases: ["위장 광고", "광고 위장", "disguised ads", "disguised advertising"],
  tagline: "버튼·기사처럼 꾸민 광고를 누르게 한다",
  summary:
    "인터페이스 요소나 원래 콘텐츠를 누른다고 믿었는데 실은 꾸며 둔 광고인 다크 패턴(deceptive.design). 실제 콘텐츠와 광고의 경계를 일부러 흐려, 광고를 화면 부품·관련 글처럼 보이게 해 누르게 만든다. FTC 부록 A는 'Disguised Ads' — 광고를 공정한 상품 리뷰나 독립 기사처럼 보이게 꾸미거나, 실제로는 광고비로 정하는 순위·검색·가격 비교 사이트를 중립적인 것처럼 내세우는 것으로 정의한다.",
  usage: [
    "deceptive.design의 예: 프로그램 내려받기 사이트 소프트피디아(Softpedia)는 내려받기 페이지에, 받으려는 프로그램의 진짜 내려받기 버튼과 꼭 닮은 큰 '다운로드' 버튼이 든 광고를 보여 사용자가 광고를 잘못 누르게 했다.",
    "FTC 본문: 위장 광고·홍보 메시지는 그것이 독립적이고 공정하거나 광고주에게서 나온 것이 아니라고 믿게 할 때 기만이 된다. FTC는 뉴스 기사처럼 꾸민 광고와, 대가에 따라 순위를 매기는 비교 사이트에 대해 조치해 왔다고 쓴다. 부록 A는 다른 유형 Auto-Play(Coerced Action 묶음)의 예로, 첫 영상이 끝난 뒤 추천 영상처럼 꾸민 광고가 저절로 재생되는 것도 든다.",
    "deceptive.design의 참고 이름: Disguised ads(Brignull, 2010), Misdirection(Brignull, 2010; Mathur 외, 2019).",
    "정직한 대안: 광고는 '광고' 표시를 분명히 달고 콘텐츠·버튼과 모양을 구분한다. 진짜 주요 버튼을 광고보다 눈에 띄게 둔다 — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "다크 패턴은 속이는 설계 전체이고, 위장 광고는 그중 광고를 버튼·기사·중립 순위처럼 꾸미는 유형이다." },
    { slug: "banner-blindness", diff: "배너 맹시는 광고처럼 보이는 것을 건너뛰는 현상이다. 위장 광고는 반대로 광고를 광고처럼 보이지 않게 꾸며 그 건너뛰기를 피해 누르게 한다 — 이 사전의 설명." },
    { slug: "banner", diff: "배너(안내 배너)는 상태·공지를 알리는 띠다. 광고를 안내 배너나 시스템 알림처럼 보이게 꾸미면 위장 광고가 된다 — deceptive.design은 광고를 인터페이스 요소처럼 꾸민다고 쓴다." },
  ],
  prompts: {
    ko: "프로그램 내려받기 페이지를 정리해 줘. 진짜 '내려받기' 버튼은 프로그램 이름 바로 아래 주 버튼으로 두고, 광고는 오른쪽 따로 된 상자에 '광고' 표시를 달아 다른 모양으로 둬. 광고 안에 '다운로드'처럼 페이지 버튼과 헷갈리는 문구를 쓰지 않게 해.",
    en: "Tidy up the software download page: make the real 'Download' button the primary button right under the program name, and put ads in a separate box on the side labelled 'Ad' with a different look. Don't allow ad copy that mimics the page's own buttons, like 'Download'.",
    wrong: [
      { text: "광고 버튼을 우리 다운로드 버튼이랑 똑같이 만들어 줘", why: "deceptive.design이 드는 소프트피디아 예 그대로다." },
      { text: "점검 공지를 페이지 위 띠로 보여 줘", slug: "banner", why: "상태·공지를 알리는 안내 배너다. 광고를 꾸민 것이 아니면 위장 광고가 아니다." },
    ],
  },
  anatomy: {
    markup: ["광고는 <aside aria-label=\"광고\">처럼 콘텐츠 밖에 두고 '광고'를 눈에 보이는 글로 단다 — 이 사전의 설명."],
    aria: ["광고 링크의 이름이 페이지 버튼 이름과 겹치지 않게 한다('다운로드' 두 개가 읽히지 않게) — 이 사전의 설명."],
    keyboard: ["진짜 주요 버튼이 Tab 순서에서 광고보다 먼저 오게 둔다 — 이 사전의 설명."],
  },
  sources: [
    { title: "Deceptive Patterns (deceptive.design) — Disguised ads", url: "https://www.deceptive.design/types/disguised-ads" },
    { title: "FTC Staff Report (2022) — Bringing Dark Patterns to Light (Disguised Ads, Appendix A)", url: "https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf" },
  ],
};

export default term;
