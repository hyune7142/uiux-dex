import type { Term } from "../schema";

const term: Term = {
  slug: "date-picker",
  nameKo: "데이트 피커",
  nameEn: "Date picker",
  category: "components",
  subcategory: "input",
  aliases: ["데이트 피커", "날짜 선택기", "달력 선택", "달력 입력", "팝업 달력", "date picker", "datepicker", "calendar picker", "datetime picker"],
  tagline: "칸 옆 달력을 열어 날짜 하나를 골라 넣는 입력",
  summary:
    "날짜 칸을 누르거나 옆 달력 버튼을 누르면 한 달짜리 달력이 열리고, 그 격자에서 날짜 하나를 골라 칸에 넣는 입력. 앤트 디자인은 '날짜를 고르거나 입력한다 — 입력칸을 누르면 떠오른 달력에서 날짜를 고른다'고, 카본은 그날이 다른 날과 어떤 관계인지(무슨 요일인지, 오늘과 얼마나 가까운지) 알아야 할 때 달력 피커를 쓰고, 생년월일처럼 쉽게 기억하는 날짜는 칸에 치는 단순 입력을 쓰라고 한다. 키보드로 달력을 다니는 방법은 WAI-ARIA APG의 날짜 선택 대화 상자 예제가 기준이다.",
  kinds: {
    parent: "데이트 피커",
    children: [
      { name: "팝업 달력", note: "날짜 칸 옆 버튼을 누르면 달력이 떠서 고른다(APG 날짜 선택 대화 상자 예제)" },
      { name: "인라인(펼친) 달력", note: "입력칸·팝업 없이 화면에 펼쳐 둔 달력. 애틀래시안 Calendar: 날짜 선택을 위한 대화형 달력 — 단 대부분은 데이트 피커를 쓰라고 한다" },
    ],
  },
  usage: [
    "예약일·출발일·마감일처럼 가까운 날짜를 요일을 보며 고를 때.",
    "생년월일처럼 잘 아는 먼 날짜는 날짜 입력(칸에 직접 치기)을 쓴다 — 달력으로는 먼 해까지 넘겨 가야 해 번거롭다(카본: 쉽게 기억하는 날짜는 단순 입력).",
    "달력만 두지 말고 칸에 직접 칠 수도 있게 둔다 — APG 예제도 날짜 입력칸 + 달력 여는 버튼 구성이다.",
    "웹 기본 <input type=\"date\">도 날짜를 고르는 화면을 띄우지만, 그 모양은 브라우저와 운영체제마다 다르다(MDN).",
  ],
  confusables: [
    { slug: "picker", diff: "피커(휠 피커)는 시·분 같은 칸을 돌려서 고른다. 데이트 피커는 달력 격자에서 요일을 보며 날짜를 누른다." },
    { slug: "date-input", diff: "날짜 입력은 연·월·일 칸에 숫자를 직접 친다. 데이트 피커는 달력을 열어 보며 고른다. 아는 날짜는 날짜 입력, 가까운 날짜는 데이트 피커가 빠르다." },
    { slug: "date-range-picker", diff: "날짜 범위 선택은 같은 달력을 두 번 눌러 시작일과 끝날, 두 값을 고른다. 데이트 피커는 날짜 하나를 고르고 닫힌다." },
    { slug: "calendar", diff: "캘린더는 늘 펼쳐진 채 칸마다 일정을 보여 주는 화면이다. 데이트 피커는 필요할 때 열어 날짜 하나를 칸에 넣고 닫힌다." },
  ],
  prompts: {
    ko: "예약 폼에 '출발일' 데이트 피커를 만들어 줘. 날짜 칸(YYYY-MM-DD) 옆에 '날짜 고르기' 버튼을 두고, 누르면 아래에 달력(role=\"dialog\")이 열려 지금 고른 날(없으면 오늘)에 초점. 달력은 role=\"grid\", ←/→ 하루, ↑/↓ 한 주, Home/End 주의 처음·끝, PageUp/PageDown 한 달, Shift+PageUp/PageDown 한 해, Enter로 고르면 칸에 넣고 닫은 뒤 버튼으로 초점, Esc는 그냥 닫고 버튼으로. 달 제목은 aria-live=\"polite\"로 알려 줘.",
    en: "Add a 'Departure date' date picker to the booking form: a date field (YYYY-MM-DD) with a 'Choose date' button beside it that opens a calendar (role=\"dialog\") below, focusing the chosen day (or today). The calendar is a role=\"grid\": ←/→ one day, ↑/↓ one week, Home/End start and end of the week, PageUp/PageDown one month, Shift+PageUp/PageDown one year; Enter fills the field, closes and returns focus to the button; Esc just closes. Announce the month heading with aria-live=\"polite\".",
    wrong: [
      { text: "생년월일 데이트 피커 붙여 줘", slug: "date-input", why: "달력이 열려 먼 해까지 넘겨 가야 해 번거롭다. 아는 날짜는 칸에 치는 날짜 입력이 빠르다(카본: 쉽게 기억하는 날짜는 단순 입력)." },
      { text: "출발일 피커 넣어 줘", slug: "picker", why: "'피커'만 말하면 연·월·일을 돌리는 휠이 나올 수 있다. 요일을 보며 고르려면 '데이트 피커(달력)'라고 말한다." },
      { text: "체크인 체크아웃 데이트 피커 두 개 넣어 줘", slug: "date-range-picker", why: "달력이 두 개 따로 열려 기간이 한눈에 안 보인다. 기간은 '날짜 범위 선택' 하나로 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "날짜 입력칸 + '날짜 고르기' 버튼 + 버튼이 여는 대화 상자 안의 달력 표(<table role=\"grid\">) — APG 날짜 선택 대화 상자 예제 구성.",
      "달 제목(<h2>) 양옆에 이전·다음 달 버튼. 웹 기본으로 충분하면 <input type=\"date\">(값은 늘 yyyy-mm-dd, 보이는 형식은 브라우저 언어 설정을 따름 — MDN).",
    ],
    aria: [
      "달력 표에 role=\"grid\", 고른 날 칸에만 aria-selected=\"true\"(APG 예제). 대화 상자는 role=\"dialog\" aria-modal=\"true\".",
      "아이콘 버튼은 aria-label로 이름('다음 달'), 달 제목은 aria-live=\"polite\"로 달이 바뀌면 읽힌다(APG 예제).",
    ],
    keyboard: [
      "달력 버튼: Enter·Space로 연다. 달력: ←/→ 하루, ↑/↓ 한 주, Home/End 그 주의 처음·끝, PageUp/PageDown 한 달, Shift+PageUp/PageDown 한 해.",
      "Enter·Space: 날짜를 고르고 닫은 뒤 버튼으로 초점. Esc: 닫고 버튼으로 초점(APG 예제).",
    ],
  },
  sources: [
    { title: "Ant Design — DatePicker", url: "https://ant.design/components/date-picker" },
    { title: "Atlassian Design — Calendar (usage)", url: "https://atlassian.design/components/calendar/usage" },
    { title: "Carbon Design System — Date picker (usage)", url: "https://carbondesignsystem.com/components/date-picker/usage/" },
    { title: "WAI-ARIA APG — Date Picker Dialog Example", url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/" },
    { title: "component.gallery — Date picker", url: "https://component.gallery/components/datepicker/" },
    { title: "MDN — <input type=\"date\">", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/date" },
    { title: "Material Design 3 — Date pickers", url: "https://m3.material.io/components/date-pickers/overview" },
  ],
};

export default term;
