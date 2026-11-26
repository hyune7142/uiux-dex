import type { Term } from "../schema";

const term: Term = {
  slug: "color-picker",
  nameKo: "색상 선택기",
  nameEn: "Color picker",
  category: "components",
  subcategory: "input",
  aliases: ["색 선택기", "컬러 피커", "색상 피커", "색 고르기", "컬러 칩 선택", "팔레트", "color picker", "colour picker", "color input", "color well", "swatches", "color field"],
  tagline: "견본 칸이나 색 판에서 색을 고르는 입력",
  summary:
    "색을 고르는 입력. 흔히 정해 둔 견본(스와치) 몇 개를 보여 주고, 더 필요하면 색 판·색조 막대·#코드 칸이 있는 자세한 선택기를 연다. 브라우저의 <input type=\"color\">는 운영체제의 색 선택 창을 띄운다. 색만으로 구별되지 않게 견본마다 색 이름을 붙인다.",
  usage: [
    "라벨·캘린더 색, 테마 강조색, 그림 도구의 붓 색.",
    "대부분은 견본 6~10개면 충분하다. 아무 색이나 고르게 하면 글자가 안 보이는 조합이 생기기 쉽다.",
    "견본마다 이름('하늘색')을 aria-label로 붙이고, 고른 것은 색이 아니라 ✓ 표시로도 보여 준다(WCAG 1.4.1).",
  ],
  confusables: [
    { slug: "picker", diff: "피커는 시간 같은 값을 돌리는 휠 칸에서 고르는 입력이다. 색상 선택기는 견본·색 판에서 '색'을 고르는 전용 입력이다." },
    { slug: "radio-button", diff: "견본 몇 개 중 하나를 고르는 색상 선택기는 속은 라디오 그룹이다. 라디오 버튼은 동그라미와 글자로, 색상 선택기는 색 칸 자체로 보여 준다." },
    { slug: "color-palette", diff: "색상 선택기는 사용자가 색을 고르는 입력 UI이고(별칭 '팔레트'는 그 견본 칸), 색 팔레트는 디자이너가 제품에 쓰기로 정한 색 모음과 단계다." },
  ],
  prompts: {
    ko: "라벨 편집 창에 색상 선택기를 만들어 줘. 견본 8개를 role=\"radiogroup\"으로, 칸마다 aria-label='하늘색'처럼 색 이름, 고른 칸은 ✓ 표시. 화살표로 옮기면 바로 고르기. 마지막에 '직접 고르기'로 <input type=\"color\">를 열고, 지금 색의 #코드를 옆에 보여 줘.",
    en: "Add a color picker to the label editor: eight swatches as role=\"radiogroup\", each with a color name aria-label like 'Sky blue', the chosen one marked with ✓; arrow keys move and select. End with a 'Custom' option that opens <input type=\"color\"> and show the current hex code beside it.",
    wrong: [
      { text: "색 피커 넣어 줘", slug: "picker", why: "시간 휠 같은 '피커'로 알아듣거나 큰 색 판만 덜렁 나오기 쉽다. 견본이 먼저인지 색 판인지 말한다." },
      { text: "색 라디오 버튼 만들어 줘", slug: "radio-button", why: "동그라미 옆에 '빨강' 글자가 붙은 목록이 나와 색을 눈으로 비교하기 어렵다. 색 칸 모양이면 '색상 선택기(견본)'." },
    ],
  },
  anatomy: {
    markup: ["견본: role=\"radiogroup\" 안의 role=\"radio\" 칸들(또는 <input type=\"radio\"> + 색 라벨).", "자세히: 색 판(채도·명도) + 색조 막대 + #코드 칸. 간단히 <input type=\"color\">."],
    aria: ["칸마다 색 이름(aria-label), 고른 칸 aria-checked.", "고른 상태는 테두리·✓로도 보여 준다. 색만으로 알리지 않는다(WCAG 1.4.1)."],
    keyboard: ["Tab: 견본 묶음으로 한 번. ←/→/↑/↓: 옮기며 바로 고르기. Space: 지금 칸 고르기."],
  },
  sources: [
    { title: "MDN — <input type=\"color\">", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/color" },
    { title: "Apple HIG — Color wells", url: "https://developer.apple.com/design/human-interface-guidelines/color-wells" },
    { title: "WCAG 2.2 — Understanding 1.4.1 Use of Color", url: "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color" },
  ],
};

export default term;
