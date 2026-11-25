import type { Term } from "../schema";

const term: Term = {
  slug: "status-dot",
  nameKo: "상태 표시점",
  nameEn: "Status dot (status indicator)",
  category: "components",
  subcategory: "feedback",
  aliases: ["상태 점", "상태 표시등", "온라인 표시", "접속 중 표시", "초록 점", "프레즌스 표시", "서버 상태 점", "status dot", "status indicator", "presence indicator", "online indicator"],
  tagline: "색 점 + 이름으로 '켜짐·꺼짐·오류' 같은 상태를 알리는 표시",
  summary:
    "이름 옆의 작은 색 점으로 그 대상의 지금 상태(접속 중·자리 비움·오프라인, 정상·점검 중·장애)를 알리는 표시. 프로필 사진 귀퉁이의 초록 점, 서버 목록의 '● 정상'이 이것이다. 카본 디자인 시스템은 상태를 색만으로 알리면 색을 구별하기 어려운 사람이 놓치므로 색·모양·기호 중 둘 이상을 섞고 글 이름을 붙이라고 하며, 한 화면에 상태 종류는 5~6개를 넘기지 말라고 한다. 숫자·새 소식을 알리는 배지와 달리, 상태 표시점은 '지금 어떤 상태인가'를 늘 보여 준다.",
  usage: [
    "메신저·협업 도구의 접속 상태, 서버·서비스·기기 목록의 동작 상태, 주문·작업 목록의 처리 상태.",
    "점 옆에 '정상'·'장애' 같은 글을 함께. 글을 못 두는 좁은 자리면 모양(채운 원·빈 원·세모)을 다르게 하고 숨은 글로 이름을 준다.",
    "빨강=오류, 노랑=주의, 초록=정상, 회색=꺼짐처럼 뜻을 화면 전체에서 같게 쓴다.",
  ],
  confusables: [
    { slug: "badge", diff: "배지는 '새 알림 3'·'NEW'처럼 확인하면 없어지는 소식을 알린다. 상태 표시점은 '접속 중'·'장애'처럼 대상의 지금 상태를 늘 보여 준다." },
    { slug: "avatar", diff: "아바타는 사람을 나타내는 사진·이니셜이다. 상태 표시점은 그 아바타 귀퉁이에 붙어 그 사람이 접속 중인지 알린다." },
    { slug: "tag", diff: "태그는 '디자인'처럼 바뀌지 않는 분류를 알리는 이름표다. 상태 표시점은 지금 상태를 색 점 + 글로 알린다." },
    { slug: "use-of-color", diff: "색에만 의존하지 않기(WCAG 1.4.1)는 색 점만으로 상태를 전하지 말고 모양·글을 함께 두라는 근거다." },
  ],
  prompts: {
    ko: "서버 목록 각 줄에 상태 표시점을 붙여 줘. 정상=초록 채운 원, 점검 중=노란 반쪽 원, 장애=빨간 세모, 꺼짐=회색 빈 원 — 모양도 다르게 하고 옆에 '정상' 같은 글을 꼭 같이. 상태가 바뀌면 role=\"status\" 영역에 '결제 서버가 장애로 바뀌었어요'라고 한 번만 알려 줘.",
    en: "Add a status indicator to each row of the server list: OK = filled green circle, Maintenance = yellow half circle, Outage = red triangle, Off = hollow gray circle — distinct shapes plus a text label like 'OK' next to each. When a status changes, announce it once in a role=\"status\" region, e.g. 'Payment server changed to Outage'.",
    wrong: [
      { text: "서버 이름 옆에 빨간 점 달아 줘", slug: "badge", why: "새 소식 배지처럼 보이고, 색만으로 상태를 알려 색을 구별하기 어려운 사람이 놓친다. '상태 표시점 + 글 이름'이라고 말한다." },
      { text: "프로필 사진에 접속 표시해 줘", slug: "avatar", why: "아바타만 꾸며지고 상태 이름이 빠지기 쉽다. '아바타 귀퉁이 상태 표시점 + 숨은 글 \"접속 중\"'." },
    ],
  },
  anatomy: {
    markup: ["점(<span aria-hidden> 또는 svg) + 글 이름. 점만 둘 때는 숨은 글(sr-only)로 '접속 중'.", "점은 바탕과 3:1 이상 대비, 아바타 위면 흰 테두리를 둘러 떼어 보이게."],
    aria: ["보여 주기만 하는 표시라 역할을 붙이지 않는다. 이름은 글로.", "실시간으로 바뀌면 바뀐 사실만 role=\"status\"(polite)로 알린다."],
    keyboard: ["키 조작은 없다. 상태에 설명이 더 필요하면 점이 아니라 줄 전체를 링크·버튼으로."],
  },
  sources: [
    { title: "Carbon Design System — Status indicators", url: "https://carbondesignsystem.com/patterns/status-indicator-pattern/" },
    { title: "WCAG 2.2 — Understanding 1.4.1 Use of Color", url: "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html" },
  ],
};

export default term;
