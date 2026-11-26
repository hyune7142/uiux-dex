import type { Term } from "../schema";

const term: Term = {
  slug: "banner-blindness",
  nameKo: "배너 맹시",
  nameEn: "Banner blindness",
  category: "ux-principles",
  subcategory: "attention",
  aliases: ["배너 맹시", "배너 블라인드니스", "banner blindness"],
  tagline: "광고처럼 보이면 진짜 내용이어도 건너뛴다",
  summary:
    "광고라고 여겨지는(맞든 틀리든) 화면 요소를 무시하는 경향(NN/g). Laws of UX는 '웹사이트 방문자가 의식적으로든 무의식적으로든 배너 같은 정보를 무시하는' 선택적 주의의 한 예라고 정의한다. NN/g는 1997년 사용성 시험에서 처음 기록하고 2007년 시선 추적 연구와 2018년 글의 새 시선 추적 연구로 다시 확인해 세 연대(1990·2000·2010년대)에 걸쳐 기록된 강한 현상이라고 쓴다.",
  usage: [
    "광고라는 신호는 세 가지다: 광고처럼 생김, 광고 가까이 있음, 전통적으로 광고 자리(페이지 맨 위·오른쪽 단)에 있음(NN/g, Laws of UX). 이 셋에 해당하면 진짜 콘텐츠도 건너뛴다.",
    "같은 구역에 광고가 하나 섞여 있으면 구역 전체를 광고로 여기고 다시 보지 않는다. NN/g 예: 오른쪽 단에 후원 기사와 함께 도움이 될 만들기 영상이 있었지만, 사용자는 오른쪽 단을 한 번 보고 모두 광고라 여겨 다시 보지 않았다. 다른 예에서는 콘텐츠 영역의 25%인 오른쪽 단에 콘텐츠 영역 시선 132번 중 1번(0.8%)만 머물렀다 — 한 번 데이면 그 자리를 피하는 '뜨거운 감자' 현상.",
    "눈에 띄게 하려고 사이트의 나머지와 다르게 꾸미면 오히려 광고로 보여 역효과가 나기 쉽다(NN/g). 지침: 콘텐츠를 광고처럼 만들지 않는다(색·글꼴·바탕), 광고와 같은 구역에 두지 않는다, 위 배너 자리나 오른쪽 단에 둔 중요한 내용은 사용성 시험으로 실제로 보는지 확인한다(NN/g, Laws of UX).",
    "휴대폰에서는 본문 사이 광고가 화면에 비해 커서 완전히 피하지는 못하고, 주변과 달라 보이는 큰 그림을 광고로 알고 넘기기도 한다(NN/g).",
  ],
  confusables: [
    { slug: "selective-attention", diff: "선택적 주의는 목표와 관련된 것만 골라 보는 일반 과정이고, 배너 맹시는 그 결과 광고처럼 보이는 것을 건너뛰는 구체적 현상이다(NN/g, Laws of UX)." },
    { slug: "banner", diff: "배너(안내 배너)는 상태·공지를 알리는 UI 부품 이름이고, 배너 맹시는 광고처럼 보이는 것을 무시하는 현상이다. 이 사전의 설명: 안내 배너가 광고처럼 꾸며지거나 광고 자리에 놓이면 배너 맹시로 지나칠 수 있다." },
    { slug: "von-restorff-effect", diff: "폰 레스토프 효과는 하나만 다른 것이 눈과 기억에 남는다는 것이고, 배너 맹시는 그 '다름'이 광고처럼 보이면 오히려 건너뛴다는 것이다(NN/g — 다르게 꾸미면 역효과)." },
    { slug: "disguised-ads", diff: "위장 광고는 광고를 버튼·기사처럼 꾸며 광고로 알아보지 못하게 하는 다크 패턴이다 — 배너 맹시로 건너뛰지 않게 꾸민다는 연결은 이 사전의 설명." },
  ],
  prompts: {
    ko: "배송 지연 안내가 배너 맹시에 걸리지 않게 해 줘. 광고 자리인 맨 위 띠나 오른쪽 단이 아니라 주문 목록 바로 위 본문 흐름 안에, 본문과 같은 글꼴·바탕으로 '배송이 2일 늦어져요 — 11월 30일 도착 예정' 한 줄과 '자세히' 링크를 넣어 줘. 화려한 그림 상자나 번쩍이는 효과는 쓰지 마.",
    en: "Keep the delivery-delay notice from falling into banner blindness: instead of the top strip or the right rail (ad locations), put one line in the content flow right above the order list, in the same typeface and background as the body ('Delivery delayed by 2 days — arriving Nov 30') with a 'Details' link. No flashy image box or blinking effect.",
    wrong: [
      { text: "안내를 눈에 확 띄는 컬러 그림 배너로 맨 위에 걸어 줘", why: "광고처럼 생기고 광고 자리에 있어 건너뛰기 쉽다(NN/g)." },
      { text: "오른쪽 단에 광고랑 같이 관련 글 목록을 넣어 줘", why: "광고와 같은 구역의 콘텐츠는 함께 무시되기 쉽다 — 한 번 보고 다시 보지 않는다(NN/g)." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 사용자 행동 현상이다. 화면에서는 콘텐츠와 광고를 다른 구역에 두고, 콘텐츠를 광고처럼 꾸미지 않는 것으로 나타난다.",
      "이 사전의 설명: 광고는 본문 구조(main) 밖, 따로 이름 붙인 구역(aside 등)에 둔다.",
    ],
    aria: ["화면 낭독기 사용자에게도 광고와 본문이 구별되게 구역(landmark)과 이름으로 나눈다."],
    keyboard: ["키 조작은 없다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Banner Blindness Revisited: Users Dodge Ads on Mobile and Desktop", url: "https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/" },
    { title: "Laws of UX — Selective Attention", url: "https://lawsofux.com/selective-attention/" },
  ],
};

export default term;
