import type { Term } from "../schema";

const term: Term = {
  slug: "calendar",
  nameKo: "캘린더",
  nameEn: "Calendar (schedule view)",
  category: "components",
  subcategory: "content",
  aliases: ["달력", "일정 달력", "월간 달력", "일정표", "스케줄 보기", "월 보기", "주 보기", "캘린더 뷰", "calendar", "calendar view", "month view", "schedule view", "event calendar"],
  tagline: "날짜 칸 격자 위에 일정을 얹어 보여 주는 달력",
  summary:
    "한 달(또는 한 주)을 요일 × 주 격자로 펼치고 칸마다 그날의 일정을 얹어 보여 주는 달력. 날짜를 '고르는' 입력이 아니라 무엇이 언제 있는지 '보는' 화면이다 — 회의 일정, 예약 현황, 수업 시간표가 그렇다. 칸 사이를 키보드로 다니는 방식은 WAI-ARIA APG의 날짜 선택 대화 상자 예제와 같다: 칸 격자는 role=\"grid\", ←/→ 하루, ↑/↓ 한 주, PageUp/PageDown 한 달, Enter로 그날을 연다. 날짜 하나·기간을 골라 칸에 넣는 것은 데이트 피커·날짜 범위 선택이고, 캘린더는 그 결과(일정)를 늘어놓는 쪽이다.",
  usage: [
    "회의·예약·근무표처럼 여러 일정을 날짜 단위로 훑고 빈 날을 찾을 때.",
    "칸이 좁은 휴대폰에서는 일정 제목 대신 점·개수만 보이고, 날짜를 누르면 아래에 그날 일정 목록을 펼친다.",
    "칸 이름은 '12월 3일 목요일, 일정 2개'처럼 날짜 + 요일 + 일정 수를 함께 읽히게.",
  ],
  confusables: [
    { slug: "date-range-picker", diff: "날짜 범위 선택은 달력 칸을 두 번 눌러 시작·끝 날짜 값을 입력한다. 캘린더는 칸에 일정을 얹어 보여 주는 화면이다." },
    { slug: "date-picker", diff: "데이트 피커는 날짜 하나를 골라 입력칸에 넣고 닫힌다. 캘린더는 늘 펼쳐진 채 일정을 보여 준다." },
    { slug: "date-input", diff: "날짜 입력은 연·월·일 숫자를 직접 치는 칸이다. 캘린더는 입력이 아니라 날짜별 일정을 보는 격자다." },
    { slug: "timeline", diff: "타임라인은 사건을 한 줄로 시간순에 늘어놓는다. 캘린더는 요일·주 격자 칸에 놓아 '어느 날이 바쁜지'를 보게 한다." },
    { slug: "gantt-chart", diff: "간트 차트는 작업이 줄, 시간이 가로축인 기간 막대 차트다. 캘린더는 날짜 칸 안에 일정을 넣어 본다." },
    { slug: "heatmap", diff: "캘린더 히트맵은 날짜 칸을 색 진하기로 칠해 양의 패턴을 보이는 차트다. 캘린더는 날짜 칸에 일정을 적어 보는 화면." },
  ],
  prompts: {
    ko: "팀 일정 화면에 월간 캘린더를 만들어 줘. 7열 요일 격자(role=\"grid\"), 칸마다 날짜 숫자와 일정 점(최대 3개 + '+2'), 칸 이름은 '12월 3일 목요일, 일정 2개'. 로빙 tabindex로 ←/→ 하루, ↑/↓ 한 주, PageUp/PageDown 한 달, Enter로 그날 일정 목록을 아래에 펼쳐 줘. 오늘은 테두리 + 숨은 글 '오늘'.",
    en: "Build a monthly calendar for the team schedule: a 7-column weekday grid (role=\"grid\"), each cell with the date and event dots (up to 3 plus '+2'), named like 'Thursday, December 3, 2 events'. Use roving tabindex: ←/→ a day, ↑/↓ a week, PageUp/PageDown a month, Enter expands that day's event list below. Mark today with a border and hidden text 'Today'.",
    wrong: [
      { text: "일정 데이트 피커 넣어 줘", slug: "date-picker", why: "날짜 하나를 고르고 닫히는 입력이 나와 일정이 보이지 않는다. 일정을 보는 달력이면 '캘린더(월 보기)'." },
      { text: "기간 선택 달력으로 일정 보여 줘", slug: "date-range-picker", why: "두 번 눌러 기간을 고르는 입력이 나온다." },
    ],
  },
  anatomy: {
    markup: ["<table role=\"grid\" aria-labelledby=\"달 제목\"> + 요일 <th scope=\"col\"> + 날짜 칸 role=\"gridcell\".", "칸 안 일정 점은 aria-hidden, 개수는 칸 이름에. 고른 날의 일정은 격자 밖 <ul>로."],
    aria: ["칸 이름: '12월 3일 목요일, 일정 2개'. 오늘은 aria-current=\"date\".", "달을 바꾸면 달 제목(aria-live=\"polite\")이 새 달을 알린다."],
    keyboard: ["격자에 Tab 한 번, 안에서 ←/→ 하루, ↑/↓ 한 주, Home/End 주의 처음·끝, PageUp/PageDown 한 달, Enter로 그날 열기."],
  },
  sources: [
    { title: "WAI-ARIA APG — Date Picker Dialog Example", url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/" },
    { title: "WAI-ARIA APG — Grid Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/grid/" },
    { title: "MDN — <time>: The (Date) Time element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/time" },
  ],
};

export default term;
