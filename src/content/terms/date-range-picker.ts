import type { Term } from "../schema";

const term: Term = {
  slug: "date-range-picker",
  nameKo: "날짜 범위 선택",
  nameEn: "Date range picker",
  category: "components",
  subcategory: "input",
  aliases: ["기간 선택", "기간 선택기", "날짜 범위 선택기", "체크인 체크아웃 달력", "시작일 종료일 선택", "레인지 달력", "date range picker", "date range", "range calendar", "period picker"],
  tagline: "달력에서 시작일과 끝날을 눌러 기간을 고르는 입력",
  summary:
    "달력에서 날짜를 두 번 눌러 '시작일 ~ 끝날' 기간을 고르는 입력. 첫 번째 누름이 시작, 두 번째가 끝이고, 그 사이 날짜가 띠로 칠해져 기간이 한눈에 보인다. 숙소 예약(체크인~체크아웃), 통계 기간에서 흔하다. 시작·끝 칸에 날짜를 직접 칠 수도 있게 함께 둔다.",
  usage: [
    "숙소·렌터카 예약, 보고서·통계의 조회 기간.",
    "'최근 7일·이번 달' 같은 자주 쓰는 기간은 버튼으로 먼저 준다.",
    "끝날을 시작일보다 앞에 누르면 새 시작일로 받는다. 고르는 중인지(끝날 고르는 차례) 글로 알려 준다.",
  ],
  confusables: [
    { slug: "date-picker", diff: "데이트 피커는 날짜 하나를 고른다. 날짜 범위 선택은 같은 달력에서 두 번 눌러 시작과 끝, 두 값을 고른다." },
    { slug: "range-slider", diff: "범위 슬라이더는 숫자 막대 위 손잡이 두 개로 구간을 고른다. 날짜 범위 선택은 달력 칸을 눌러 기간을 고른다." },
    { slug: "calendar", diff: "캘린더는 칸에 일정을 얹어 보여 주는 화면이다. 날짜 범위 선택은 달력 칸을 눌러 시작·끝 날짜 값을 입력한다." },
  ],
  prompts: {
    ko: "숙소 예약 화면에 날짜 범위 선택을 만들어 줘. 체크인·체크아웃 칸을 누르면 달력이 열리고, 첫 번째 누른 날이 체크인, 두 번째가 체크아웃, 사이는 띠로 칠해 줘. 달력은 WAI-ARIA APG 날짜 선택 대화 상자 예제처럼 grid와 ←/→/↑/↓·PageUp/PageDown 이동, 고른 날은 aria-selected, '체크아웃 날짜를 골라 주세요' 같은 안내를 role=\"status\"로.",
    en: "Add a date range picker to the booking screen: tapping check-in/check-out opens a calendar; the first tapped day is check-in, the second check-out, days between get a highlight band. Follow the WAI-ARIA APG date picker dialog example — a grid with arrow keys and PageUp/PageDown, aria-selected on chosen days, and a role=\"status\" hint like 'Choose a check-out date'.",
    wrong: [
      { text: "체크인 체크아웃 데이트 피커 두 개 넣어 줘", slug: "date-picker", why: "달력이 두 개 따로 열려 기간이 한눈에 안 보이고, 체크아웃을 앞날로 고르는 실수가 생긴다. '날짜 범위 선택' 하나로 말한다." },
      { text: "기간을 슬라이더로 고르게", slug: "range-slider", why: "날짜가 막대 위 숫자처럼 늘어서 요일·주말이 안 보인다." },
    ],
  },
  anatomy: {
    markup: ["시작·끝 날짜 칸(또는 버튼 하나) + 달력 대화 상자(<table role=\"grid\">).", "시작일·끝날·사이 날짜는 모양을 다르게(양 끝 둥근 칸 + 연한 띠)."],
    aria: ["날짜 칸마다 전체 날짜 이름('12월 24일 수요일'), 고른 날 aria-selected.", "지금 차례(시작/끝)와 고른 기간을 role=\"status\"로 알린다."],
    keyboard: ["←/→: 하루, ↑/↓: 한 주, PageUp/PageDown: 한 달. Enter: 그 날 고르기. Esc: 달력 닫기."],
  },
  sources: [
    { title: "WAI-ARIA APG — Date Picker Dialog Example", url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/" },
    { title: "Material Design 3 — Date pickers (date range)", url: "https://m3.material.io/components/date-pickers/overview" },
    { title: "Carbon Design System — Date picker (range)", url: "https://carbondesignsystem.com/components/date-picker/usage/" },
  ],
};

export default term;
