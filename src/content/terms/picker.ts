import type { Term } from "../schema";

const term: Term = {
  slug: "picker",
  nameKo: "피커",
  nameEn: "Picker",
  category: "components",
  subcategory: "input",
  aliases: ["피커", "picker", "휠 피커", "wheel picker", "타임 피커", "time picker", "시간 선택기", "날짜 휠", "돌려서 고르는 휠", "원통 목록", "picker wheel", "UIPickerView"],
  tagline: "위아래로 돌리는 휠 칸에서 값을 골라 넣는 입력",
  summary:
    "시·분, 오전·오후처럼 정해진 보기를 위아래로 돌리는 원통 모양 칸(휠)에서 골라 넣는 입력. 칸 여러 개를 나란히 두어 '오후 2:30'처럼 한 값을 이룬다. 애플 HIG는 피커를 '값 목록 하나 이상을 스크롤해 고르는 것'이라 하고 그 모양의 하나로 휠(wheels)을 두며, UIKit 문서는 휠을 돌려 고른 값을 '선택 표시줄'에 맞춘다고 설명한다. 아이오닉(Ionic)도 날짜·시간 입력을 달력 대신 휠 피커로 보여 주는 설정(preferWheel)과 칸(열) 여러 개로 된 Picker 부품을 둔다. 안드로이드 NumberPicker의 머티리얼 모양은 고른 값을 가운데에 두고 위아래에 앞뒤 값을 보인다. 달력 격자에서 날짜를 누르는 것은 데이트 피커, 숫자를 직접 치는 것은 시간 입력·날짜 입력으로 따로 둔다.",
  usage: [
    "알람 시각, 타이머 길이처럼 보기가 정해져 있고 손가락으로 굴려 고르는 게 편한 값(휴대폰 화면).",
    "요일을 보며 날짜를 골라야 하면 데이트 피커(달력), 키보드로 빨리 넣어야 하면 시간 입력·날짜 입력을 쓴다.",
    "웹에서는 <input type=\"time\">가 브라우저 기본 고르기 화면을 띄운다. 휠을 직접 만들면 키보드·화면 낭독기 지원까지 만들어야 한다.",
  ],
  confusables: [
    { slug: "date-picker", diff: "데이트 피커는 달력 격자에서 요일을 보며 날짜를 누른다. 피커(휠)는 원통 칸을 돌려 값을 고른다." },
    { slug: "dropdown", diff: "드롭다운은 글자 보기 하나짜리 목록에서 고른다. 피커는 시·분처럼 칸 여러 개를 나란히 두고 휠을 돌려 고른다." },
    { slug: "color-picker", diff: "색상 선택기는 견본·색 판에서 색을 고르는 전용 입력이다. 피커는 시간 같은 값을 휠에서 돌려 고른다." },
    { slug: "time-input", diff: "시간 입력은 시·분 숫자를 직접 쳐서 넣는다. 피커의 시간 휠은 돌려서 고른다." },
  ],
  prompts: {
    ko: "알람 시간을 고르는 휠 피커를 만들어 줘. 오전/오후·시·분 세 칸을 나란히 두고 가운데 줄이 선택된 값. 칸마다 role=\"listbox\"와 aria-label(\"시\" 등)을 주고 ↑/↓로 한 칸씩, Home/End로 처음·끝으로 옮기며, 아래에 '고른 시간: 오후 2:30'을 보여 줘.",
    en: "Build a wheel picker for an alarm time: three side-by-side columns (AM/PM, hour, minute) with the centre row as the selected value. Give each column role=\"listbox\" with an aria-label (\"Hour\", etc.), move one step with ↑/↓ and to the ends with Home/End, and show 'Selected: 2:30 PM' below.",
    wrong: [
      { text: "시간 고르는 드롭다운 만들어 줘", slug: "dropdown", why: "00:00부터 23:59까지 한 줄로 길게 늘어선 목록이 나올 수 있다. 시·분을 칸으로 나눠 돌리려면 '휠 피커'라고 말한다." },
      { text: "알람 시간 달력 피커 넣어 줘", slug: "date-picker", why: "날짜 달력이 나온다. 시·분을 돌려 고르려면 '휠 피커'." },
    ],
  },
  anatomy: {
    markup: [
      "기본: <input type=\"time\"> — 브라우저가 고르기 화면을 그리고 접근성도 맡는다. showPicker()로 버튼에서 열 수도 있다.",
      "직접 만든 휠: 칸마다 목록 하나, 고른 줄을 가운데 표시줄에 맞춘다. 아이오닉은 고른 항목 밑 강조와 안 고른 항목을 덮는 흐림을 둔다.",
    ],
    aria: [
      "WAI-ARIA APG에 휠 전용 패턴은 없다. 아이오닉 Picker는 칸마다 role=\"slider\"를 쓴다. 이 사전의 체험은 칸마다 role=\"listbox\" + aria-label, 줄은 role=\"option\" + aria-selected로 만들었다.",
      "칸 묶음 전체에 role=\"group\"과 이름('알람 시간')을 준다.",
    ],
    keyboard: [
      "아이오닉 Picker: 칸에 초점이 있으면 화살표로 한 칸, PageUp/PageDown으로 크게, Home/End로 처음·끝.", "이 사전의 체험: ↑/↓·Home/End, Tab으로 다음 칸.",
    ],
  },
  sources: [
    { title: "Apple HIG — Pickers", url: "https://developer.apple.com/design/human-interface-guidelines/pickers" },
    { title: "Apple UIKit — UIPickerView", url: "https://developer.apple.com/documentation/uikit/uipickerview" },
    { title: "Ionic Framework — ion-datetime (wheel pickers, preferWheel)", url: "https://ionicframework.com/docs/api/datetime" },
    { title: "Ionic Framework — ion-picker", url: "https://ionicframework.com/docs/api/picker" },
    { title: "Android — NumberPicker", url: "https://developer.android.com/reference/android/widget/NumberPicker" },
    { title: "WAI-ARIA APG — Listbox Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/listbox/" },
    { title: "MDN — HTMLInputElement: showPicker()", url: "https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/showPicker" },
  ],
};

export default term;
