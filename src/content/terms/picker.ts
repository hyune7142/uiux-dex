import type { Term } from "../schema";

const term: Term = {
  slug: "picker",
  nameKo: "피커",
  nameEn: "Picker",
  category: "components",
  subcategory: "input",
  aliases: ["피커", "picker", "휠 피커", "wheel picker", "데이트 피커", "date picker", "타임 피커", "time picker", "날짜 선택기", "시간 선택기", "달력 선택", "돌려서 고르는 휠"],
  tagline: "휠·달력 같은 패널에서 보며 골라 값을 넣는 입력",
  summary:
    "날짜·시간·숫자·색처럼 정해진 형식의 값을 글자로 치지 않고, 돌리는 휠이나 달력·격자 패널에서 보면서 골라 넣는 입력 UI. 애플 HIG는 휠·작게 접힌 모양·펼친 모양으로, 머티리얼 디자인은 날짜 피커·시간 피커로 나눈다. 칸이 여러 개(시·분)이거나 달력처럼 구조가 있는 것이 보통의 목록(드롭다운)과 다르다.",
  kinds: {
    parent: "피커 — 패널에서 보며 골라 값을 넣는 입력",
    children: [
      { name: "휠 피커", note: "위아래로 돌리는 원통 목록. 시·분처럼 칸을 나란히 둔다(iOS)." },
      { name: "날짜 피커(달력)", note: "달력 격자에서 날짜를 누른다. 가까운 날짜·기간 고르기에 알맞다." },
      { name: "시간 피커", note: "시계판이나 시·분 칸에서 시간을 고른다(머티리얼)." },
    ],
  },
  usage: [
    "예약일·출발 시간처럼 '언제쯤'을 눈으로 보며 고르는 게 빠른 값(요일·주말이 보여야 할 때).",
    "생일처럼 잘 아는 먼 날짜는 피커로 수십 년을 넘기게 하지 말고 날짜 입력(칸에 직접 치기)을 쓴다.",
    "웹에서는 <input type=\"date\">·<input type=\"time\">가 브라우저 기본 피커를 띄운다. 직접 만들면 키보드·화면 낭독기 지원까지 만들어야 한다.",
  ],
  confusables: [
    { slug: "date-input", diff: "날짜 입력은 연·월·일 칸에 숫자를 직접 치고, 피커는 달력이나 휠에서 골라 넣는다. 둘을 함께 두기도 한다(칸 + 달력 버튼)." },
    { slug: "dropdown", diff: "드롭다운은 글자 보기 하나짜리 목록에서 고른다. 피커는 날짜·시간처럼 형식이 있는 값을 휠 여러 칸이나 달력 격자에서 고른다." },
    { slug: "color-picker", diff: "색상 선택기는 견본·색 판에서 색을 고르는 전용 입력이다. 피커는 주로 날짜·시간을 휠이나 달력에서 고른다." },
    { slug: "time-input", diff: "시간 입력은 시·분 숫자를 직접 쳐서 넣는다. 피커의 시간 휠은 돌려서 고른다." },
    { slug: "date-range-picker", diff: "날짜 범위 선택은 같은 달력에서 두 번 눌러 시작일과 끝날을 고른다. 데이트 피커는 날짜 하나를 고른다." },
    { slug: "calendar", diff: "캘린더는 늘 펼쳐진 채 날짜별 일정을 보여 준다. 데이트 피커는 날짜 하나를 골라 넣고 닫힌다." },
  ],
  prompts: {
    ko: "알람 시간을 고르는 휠 피커를 만들어 줘. 오전/오후·시·분 세 칸을 나란히 두고 가운데 줄이 선택된 값. 칸마다 role=\"listbox\"와 aria-label(\"시\" 등)을 주고 ↑/↓로 한 칸씩, Home/End로 처음·끝으로 옮기며, 아래에 '고른 시간: 오후 2:30'을 보여 줘.",
    en: "Build a wheel picker for an alarm time: three side-by-side columns (AM/PM, hour, minute) with the centre row as the selected value. Give each column role=\"listbox\" with an aria-label (\"Hour\", etc.), move one step with ↑/↓ and to the ends with Home/End, and show 'Selected: 2:30 PM' below.",
    wrong: [
      { text: "시간 고르는 드롭다운 만들어 줘", slug: "dropdown", why: "00:00부터 23:59까지 한 줄로 길게 늘어선 목록이 나올 수 있다. 시·분을 칸으로 나눠 돌리려면 '휠 피커'라고 말한다." },
      { text: "생년월일 달력 피커 넣어 줘", slug: "date-input", why: "1990년까지 달력을 수백 번 넘겨야 한다. 잘 아는 날짜면 연·월·일 칸에 치는 날짜 입력이 빠르다." },
    ],
  },
  anatomy: {
    markup: [
      "기본: <input type=\"date\">·<input type=\"time\"> — 브라우저가 피커를 그리고 접근성도 맡는다. showPicker()로 버튼에서 열 수도 있다.",
      "직접 만든 휠: 칸마다 목록 하나, 선택된 줄을 가운데 고정. 넘치는 줄은 잘라 위아래만 흐리게 보인다.",
    ],
    aria: [
      "휠 칸은 role=\"listbox\" + aria-label, 줄은 role=\"option\" + aria-selected. 지금 줄은 aria-activedescendant로 알린다.",
      "달력은 표(grid) 구조로, 오늘·선택한 날을 글로도 알린다(aria-current=\"date\", aria-selected).",
    ],
    keyboard: [
      "휠 칸: ↑/↓로 한 칸, Home/End로 처음·끝, Tab으로 다음 칸.",
      "달력: 화살표로 날짜, PageUp/PageDown으로 달을 옮기고 Enter로 고른다.",
    ],
  },
  sources: [
    { title: "Apple HIG — Pickers", url: "https://developer.apple.com/design/human-interface-guidelines/pickers" },
    { title: "Material Design 3 — Date pickers", url: "https://m3.material.io/components/date-pickers/overview" },
    { title: "Material Design 3 — Time pickers", url: "https://m3.material.io/components/time-pickers/overview" },
    { title: "WAI-ARIA APG — Listbox Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/listbox/" },
    { title: "MDN — HTMLInputElement: showPicker()", url: "https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/showPicker" },
  ],
};

export default term;
