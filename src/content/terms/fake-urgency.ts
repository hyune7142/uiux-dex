import type { Term } from "../schema";

const term: Term = {
  slug: "fake-urgency",
  nameKo: "가짜 긴급성",
  nameEn: "Fake urgency",
  category: "ux-principles",
  subcategory: "deceptive-pattern",
  aliases: ["가짜 긴급성", "가짜 카운트다운", "가짜 마감", "fake urgency", "countdown timer", "baseless countdown timer", "limited time message", "false limited time message"],
  tagline: "끝나지 않는 마감으로 서두르게 한다",
  summary:
    "가짜 시간 제한을 보여 줘 행동을 서두르게 하는 다크 패턴(deceptive.design). 시간에 쫓기면 보이는 정보를 따져 볼 여유가 줄고 불안·스트레스를 느낄 수 있어, 사용자에게 이롭지 않을 수 있는 행동으로 밀기 쉽다. FTC 부록 A는 'Urgency' 아래에 'Baseless Countdown Timer'(시간이 다 되면 그냥 사라지거나 다시 시작하는 가짜 카운트다운 시계)와 'False Limited Time Message'(마감이 없거나, 닿으면 다시 시작하는 의미 없는 마감으로 '곧 끝난다'고 말하는 것)를 둔다.",
  usage: [
    "FTC 부록 A의 예: '특가 종료까지 00:59:48'. FTC 본문은 워크숍 패널이 실제로는 기한이 없는 할인에 붙은 카운트다운 타이머를 논의했다고 쓰고, 영국 CMA 보고서의 '다시 시작하는 카운트다운 시계' 같은 거짓 희소성 주장이 소비자에게 부당한 압력을 줄 수 있다는 대목을 인용한다.",
    "deceptive.design의 예: 쇼핑몰 앱 'Hurrify'는 눈에 띄게 움직이며 0이 되면 할인이 끝난다고 말하는 타이머를 만들었는데, 판매자 설정의 기본값이 '캠페인을 처음부터 다시 실행'이라 0이 되면 그냥 다시 시작했다(2023년 4월 Shopify 앱 장터에서 퇴출된(banned) 것으로 보인다고 덧붙임).",
    "deceptive.design의 참고 이름: Countdown timer, limited time message(Mathur 외, 2019).",
    "희소성 효과와의 관계: 마감이 진짜면 남은 시간을 알리는 것은 정보다. NN/g는 남은 객실 수 같은 희소성 표시가 진짜면 설득, 꾸몄다면 속임이라고 가른다. 그 기준을 마감 표시에 옮기면 가짜 긴급성은 '꾸민' 쪽이다 — 이 사전의 설명.",
    "정직한 대안: 실제 마감 날짜·시각을 적고, 지나면 정말 끝낸다. 남은 시간 표시는 그 실제 마감에서 계산하고 다시 늘리지 않는다 — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "다크 패턴은 속이는 설계 전체이고, 가짜 긴급성은 그중 없는 마감으로 서두르게 하는 유형이다." },
    { slug: "scarcity-effect", diff: "희소성 효과는 곧 없어질 것을 더 값지게 보는 판단 경향이다. 가짜 긴급성은 그 경향을 꾸민 마감(다시 시작하는 타이머)으로 건드리는 다크 패턴이다(deceptive.design·FTC Urgency)." },
    { slug: "count-up", diff: "카운트 업은 숫자가 목표값까지 올라가는 움직임이다. 가짜 긴급성의 카운트다운은 거꾸로 줄어드는 시간 표시이고, 문제는 움직임이 아니라 그 마감이 가짜라는 데 있다 — 이 사전의 설명." },
    { slug: "fake-scarcity", diff: "가짜 희소성은 '얼마 안 남았다'(재고·수요)를 꾸미고, 가짜 긴급성은 '곧 끝난다'(시간)를 꾸민다. FTC는 Scarcity와 Urgency로 따로 묶는다." },
  ],
  prompts: {
    ko: "기간 할인 배너를 정직하게 만들어 줘. '12월 31일 23:59까지'처럼 실제 마감 일시를 적고, 남은 시간은 그 일시에서 계산해 보여 줘. 새로고침하거나 0이 되어도 다시 늘리지 말고, 마감이 지나면 배너를 내리고 정가로 돌아가. 숫자는 aria-live로 매초 읽게 하지 마.",
    en: "Make the limited-time sale banner honest: state the real end date and time (e.g. 'until Dec 31, 23:59') and compute the remaining time from it. Never reset it on reload or when it hits zero; once the deadline passes, remove the banner and restore the regular price. Don't announce the ticking number every second via aria-live.",
    wrong: [
      { text: "타이머가 0이 되면 다시 1시간부터 돌게 해 줘", why: "FTC 부록 A가 Baseless Countdown Timer로 정의하는 '다시 시작하는 가짜 카운트다운'이다." },
      { text: "숫자가 0부터 올라가는 효과 넣어 줘", slug: "count-up", why: "값이 올라가는 카운트 업 움직임이다. 마감을 꾸미지 않으면 가짜 긴급성과 관계없다." },
    ],
  },
  anatomy: {
    markup: ["마감은 <time datetime=\"…\">로 실제 일시를 적고, 남은 시간은 그 옆에 덧붙인다 — 이 사전의 설명."],
    aria: ["매초 바뀌는 숫자는 role=\"timer\"(기본으로 낭독하지 않음)에 두고, 실제 마감 일시를 글로 함께 둔다 — 이 사전의 설명."],
    keyboard: ["키 조작은 없다. 움직이는 타이머를 둔다면 멈출 수 있게 하고 움직임 줄이기 설정을 존중한다 — 이 사전의 설명."],
  },
  sources: [
    { title: "Deceptive Patterns (deceptive.design) — Fake urgency", url: "https://www.deceptive.design/types/fake-urgency" },
    { title: "FTC Staff Report (2022) — Bringing Dark Patterns to Light (Baseless Countdown Timer, False Limited Time Message)", url: "https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf" },
    { title: "Nielsen Norman Group — Deceptive Patterns in UX (persuasive vs deceptive)", url: "https://www.nngroup.com/articles/deceptive-patterns/" },
  ],
};

export default term;
