import type { Term } from "../schema";

const term: Term = {
  slug: "timeline",
  nameKo: "타임라인",
  nameEn: "Timeline",
  category: "components",
  subcategory: "content",
  aliases: ["타임 라인", "시간순 목록", "이력", "활동 내역", "변경 이력", "배송 조회 단계", "연혁", "히스토리", "timeline", "activity feed", "activity log", "history"],
  tagline: "일어난 일을 시간 순서로 세로선에 이어 붙인 기록",
  summary:
    "배송 조회의 '주문 → 출고 → 배송 중', 회사 연혁, 이슈의 활동 기록처럼 일어난 일을 시간 순서대로 세로선과 점으로 이어 보여 주는 목록. 사건마다 시각(<time>)과 한 줄 설명이 붙고, 최근 것이 위인지 아래인지를 화면 안에서 하나로 정한다. 깃허브의 프라이머 디자인 시스템은 타임라인을 세로선으로 이은 항목들로 정의하고, 순서 있는 목록(<ol>)·목록 항목으로 그리도록 바꾸고 있다. 앞으로 할 단계를 알려 주는 단계 표시기와 달리 타임라인은 이미 일어난 일의 기록이다.",
  usage: [
    "배송·주문·신청의 처리 기록, 문서·이슈의 변경 이력, 회사·제품 연혁.",
    "최신이 위(활동 기록)인지 아래(연혁)인지 정하고, 시각은 '3분 전'과 정확한 날짜를 함께(정확한 값은 <time datetime>).",
    "점 색으로만 상태를 나누지 말고 '배송 완료' 같은 글을 함께 쓴다.",
  ],
  confusables: [
    { slug: "step-indicator", diff: "단계 표시기는 '앞으로 할' 단계와 지금 위치를 보여 주고 끝낸 단계로 돌아갈 수 있다. 타임라인은 '이미 일어난' 일과 그 시각을 기록할 뿐이다." },
    { slug: "list", diff: "목록은 순서가 없어도 되는 항목 묶음이다. 타임라인은 시간 순서가 핵심이라 <ol>에 시각을 붙이고 세로선으로 잇는다." },
    { slug: "calendar", diff: "캘린더는 날짜 칸 격자에 일정을 얹어 '언제 비어 있나'를 보게 한다. 타임라인은 사건을 한 줄로 늘어놓아 '무슨 순서로 일어났나'를 보게 한다." },
    { slug: "comment", diff: "댓글은 사람들이 대상 아래 의견을 남기고 답글을 들여 잇는다. 타임라인은 일어난 일을 시간 순서의 점과 선으로 잇는다." },
    { slug: "uniform-connectedness", diff: "연결성은 선으로 이어진 것을 한 묶음으로 보는 지각 원리다. 이 사전의 설명: 타임라인의 줄이 사건들을 한 흐름으로 보이게 한다." },
    { slug: "feed", diff: "피드는 여러 출처의 글을 모아 계속 이어 보여 주는 흐름이고, 타임라인은 한 대상의 일을 시간 순서로 줄 세운 기록이다." },
    { slug: "gantt-chart", diff: "간트 차트는 작업마다 시작~끝 기간 막대를 시간축에 그려 겹침과 진행을 보인다. 타임라인은 일어난 일을 시간순으로 늘어놓은 목록." },
  ],
  prompts: {
    ko: "주문 상세에 배송 타임라인을 넣어 줘. <ol>로 최신이 위, 줄마다 왼쪽 점 + 세로선, 굵은 상태('배송 중')와 <time datetime>으로 '12월 3일 오후 2:10', 아래 회색 위치 설명. 지금 상태 점만 진하게 하고 글로도 '현재' 표시.",
    en: "Add a delivery timeline to the order detail: an <ol> with the newest on top, each row with a dot and vertical line on the left, a bold status ('Out for delivery'), a <time datetime> like 'Dec 3, 2:10 PM', and a gray location note. Fill only the current status dot and also mark it 'Current' in text.",
    wrong: [
      { text: "배송 단계를 스텝으로 보여 줘", slug: "step-indicator", why: "'주문 → 결제 → 배송'처럼 앞으로 할 단계 표시기가 나와 실제 시각 기록이 빠진다. 지난 기록이면 '타임라인'." },
      { text: "배송 기록을 달력에 표시해 줘", slug: "calendar", why: "날짜 칸 격자에 점만 찍혀 하루 안의 순서·시각이 안 보인다." },
    ],
  },
  anatomy: {
    markup: ["<ol> 안에 <li>: 점·선(꾸밈, aria-hidden) + 상태 글 + <time datetime=\"2026-12-03T14:10\">.", "세로선은 ::before로 그린다."],
    aria: ["목록 이름: aria-label=\"배송 기록\". 지금 상태 줄에는 aria-current=\"step\"을 쓰거나 '현재'를 글로 넣는다.", "새 기록이 실시간으로 붙으면 role=\"status\"로 한 번 알린다."],
    keyboard: ["키 조작은 없다. 줄 안의 링크(송장 보기)만 Tab으로 닿는다."],
  },
  sources: [
    { title: "Primer — Timeline", url: "https://primer.style/product/components/timeline/" },
    { title: "Ant Design — Timeline", url: "https://ant.design/components/timeline" },
    { title: "MDN — <time>: The (Date) Time element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/time" },
    { title: "MDN — <ol>: The Ordered List element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ol" },
  ],
};

export default term;
