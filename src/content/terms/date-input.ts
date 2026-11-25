import type { Term } from "../schema";

const term: Term = {
  slug: "date-input",
  nameKo: "날짜 입력",
  nameEn: "Date input",
  category: "components",
  subcategory: "input",
  aliases: ["날짜 입력칸", "날짜 필드", "생년월일 입력", "date input", "date field", "input type date", "연월일 입력", "날짜 직접 입력"],
  tagline: "연·월·일을 칸에 직접 쳐서 넣는 날짜 입력",
  summary:
    "날짜를 연·월·일 칸(또는 날짜 형식 칸 하나)에 숫자로 직접 쳐서 넣는 입력. 생년월일·발급일처럼 사용자가 이미 아는 날짜를 가장 빨리 넣는 방법이다. 영국 정부 디자인 시스템(GOV.UK)은 아는 날짜에 세 칸짜리 날짜 입력을 권하고, 달력 피커는 가까운 날짜를 고를 때 쓰라고 한다.",
  usage: [
    "생년월일·카드 유효 기간·서류 발급일처럼 사용자가 외우고 있거나 종이를 보고 옮겨 적는 날짜.",
    "칸마다 무엇을 치는지(연 4자리·월·일)와 예시('예: 1990 3 7')를 칸 밖에 늘 보이게 둔다.",
    "2월 30일처럼 없는 날짜, 미래의 생일 같은 오류는 어느 칸이 틀렸는지 글로 알린다.",
  ],
  confusables: [
    { slug: "date-picker", diff: "데이트 피커는 달력을 열어 보며 고르고, 날짜 입력은 숫자를 직접 친다. 먼 날짜는 날짜 입력, 가까운 날짜(예약)는 데이트 피커가 빠르다." },
    { slug: "text-field", diff: "텍스트 필드는 아무 글자나 받는 칸 하나다. 날짜 입력은 연·월·일을 나눠 숫자만 받고, 실제로 있는 날짜인지 검사한다." },
    { slug: "otp-input", diff: "인증번호 입력도 칸이 나뉘지만 모두 같은 숫자 한 자리이고 한 덩어리 값이다. 날짜 입력의 칸은 연·월·일로 뜻이 다르다." },
    { slug: "time-input", diff: "시간 입력은 같은 방식(칸에 직접 치기)으로 시·분을 넣는다. 날짜 입력은 연·월·일을 넣는다." },
    { slug: "calendar", diff: "캘린더는 날짜별 일정을 보는 격자이고 입력이 아니다. 날짜 입력은 연·월·일 숫자를 직접 친다." },
  ],
  prompts: {
    ko: "회원가입 폼에 생년월일 날짜 입력을 만들어 줘. <fieldset>과 legend '생년월일', 힌트 '예: 1990 3 7', 연(4자리)·월·일 세 칸은 inputmode=\"numeric\"과 autocomplete=\"bday-year/bday-month/bday-day\". 확인을 누르면 빈 칸·없는 날짜·미래 날짜를 각각 다른 오류 문장으로 알리고 틀린 칸에 aria-invalid를 줘.",
    en: "Add a date-of-birth date input to the sign-up form: a <fieldset> with legend 'Date of birth', hint 'For example, 1990 3 7', and three fields — year (4 digits), month, day — with inputmode=\"numeric\" and autocomplete=\"bday-year/bday-month/bday-day\". On submit, report empty, impossible and future dates with distinct messages and set aria-invalid on the wrong fields.",
    wrong: [
      { text: "생년월일 데이트 피커 붙여 줘", slug: "date-picker", why: "달력이 열려 먼 해까지 넘겨 가야 해 번거롭다. 아는 날짜는 칸에 치는 날짜 입력이 빠르다(카본: 쉽게 기억하는 날짜는 단순 입력)." },
      { text: "생년월일 입력칸 하나 만들어 줘", slug: "text-field", why: "형식이 정해지지 않은 글자 칸이 나와 '90.3.7', '1990/03/07'이 뒤섞인다." },
    ],
  },
  anatomy: {
    markup: [
      "<fieldset> + <legend>로 세 칸을 한 질문으로 묶고, 칸마다 <label>(연·월·일)을 붙인다.",
      "type=\"number\" 대신 type=\"text\" + inputmode=\"numeric\" — 숫자 자판은 뜨고, 앞의 0이 사라지거나 휠로 값이 바뀌는 문제가 없다.",
      "한 칸짜리가 필요하면 <input type=\"date\">(브라우저가 형식·피커를 맡음).",
    ],
    aria: [
      "힌트·오류 글은 aria-describedby로 묶음에 연결하고, 틀린 칸에만 aria-invalid=\"true\"(WCAG 3.3.1).",
      "자동 완성(autocomplete=\"bday-day\" 등)으로 다시 치지 않게 한다.",
    ],
    keyboard: ["Tab으로 연 → 월 → 일 칸을 차례로 오간다. 다 치면 다음 칸으로 저절로 넘기는 동작은 고치기 어렵게 만들 수 있어 피한다."],
  },
  sources: [
    { title: "GOV.UK Design System — Date input", url: "https://design-system.service.gov.uk/components/date-input/" },
    { title: "GOV.UK Design System — Dates (pattern)", url: "https://design-system.service.gov.uk/patterns/dates/" },
    { title: "Nielsen Norman Group — Date-Input Form Fields: UX Design Guidelines", url: "https://www.nngroup.com/articles/date-input/" },
    { title: "MDN — <input type=\"date\">", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/date" },
    { title: "WCAG 2.2 — Understanding 3.3.1 Error Identification", url: "https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html" },
  ],
};

export default term;
