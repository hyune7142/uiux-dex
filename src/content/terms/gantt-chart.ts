import type { Term } from "../schema";

const term: Term = {
  slug: "gantt-chart",
  nameKo: "간트 차트",
  nameEn: "Gantt chart",
  category: "components",
  subcategory: "data-viz",
  aliases: ["간트 차트", "간트", "일정 막대 차트", "프로젝트 일정표", "gantt chart", "gantt"],
  tagline: "작업마다 가로 막대로 시작과 끝을 그린 일정",
  summary:
    "작업 목록을 세로로 늘어놓고, 작업마다 시간축 위에 시작~끝 가로 막대를 그린 일정 차트. 카본: 정해진 기간 동안 프로젝트 작업을 시간축에 그려 계획된 일, 일정, 진행을 보인다. DVC: 활동(작업) 목록과 그 기간을 시간에 따라 보여 각 활동이 언제 시작하고 끝나는지 보이며, 차트를 가로지르는 세로선으로 오늘 날짜를 강조한다.",
  usage: [
    "기획·디자인·개발·시험처럼 겹치고 이어지는 작업의 일정과 진행을 한눈에 볼 때.",
    "차트를 가로지르는 세로선으로 오늘 날짜를 강조한다(DVC). 그 선으로 늦어진 작업과 진행 중인 작업이 갈린다(이 사전의 설명).",
    "막대 안을 진행률만큼 칠하거나, 작업 사이 선행 관계를 화살표로 잇기도 한다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "timeline", diff: "타임라인은 일어난 일을 시간순으로 늘어놓은 목록이다. 간트 차트는 작업마다 기간 막대를 시간축에 그려 겹침과 진행을 보인다." },
    { slug: "kanban-board", diff: "칸반 보드는 작업 카드를 상태(할 일·진행·완료) 칸으로 옮긴다 — 날짜 축이 없다. 간트 차트는 날짜 축 위의 기간이 주인공." },
    { slug: "calendar", diff: "캘린더는 날짜 칸 안에 일정을 넣어 보는 달력 화면이다. 간트 차트는 작업이 줄, 시간이 가로축인 막대 차트다." },
  ],
  prompts: {
    ko: "앱 출시 일정을 간트 차트로 그려 줘. 왼쪽에 작업 이름(기획·디자인·개발·시험·출시), 위에 1~10주차, 작업마다 시작~끝 가로 막대를 진행률만큼 진하게 칠하고, 오늘 주차에 주황 세로선과 '오늘' 글. 막대마다 '개발: 4주차~8주차, 진행 40%' 이름.",
    en: "Draw the app launch schedule as a Gantt chart: task names on the left (planning, design, build, testing, launch), weeks 1–10 across the top, one horizontal bar per task filled by its progress, and an orange vertical 'Today' line. Name each bar like 'Build: weeks 4–8, 40% done'.",
    wrong: [
      { text: "프로젝트 타임라인 만들어 줘", slug: "timeline", why: "일어난 일을 시간순 목록으로 늘어놓은 '타임라인'이 나올 수 있다. 작업별 기간 막대면 '간트 차트'." },
      { text: "작업 보드로 일정 보여 줘", slug: "kanban-board", why: "상태 칸으로 카드를 나누는 '칸반 보드'가 나온다. 날짜 축이 필요하면 '간트 차트'." },
    ],
  },
  anatomy: {
    markup: ["<svg> 줄마다 작업 이름 + 기간 막대(<rect>), 위쪽 시간 눈금, 세로 격자, 오늘 선(이 사전의 체험)."],
    aria: ["작업 막대마다 '개발: 4주차~8주차, 진행 40%' 이름(role=img)(이 사전의 체험)."],
    keyboard: ["이 사전의 체험: 막대 묶음에 Tab 한 번, ↑/↓(또는 ←/→)로 다음 작업."],
  },
  sources: [
    { title: "Carbon Design System — Gantt charts", url: "https://carbondesignsystem.com/data-visualization/gantt-charts/" },
    { title: "Data Viz Catalogue — Gantt Chart", url: "https://datavizcatalogue.com/methods/gantt_chart.html" },
  ],
};

export default term;
