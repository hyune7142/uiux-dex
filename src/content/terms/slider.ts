import type { Term } from "../schema";

const term: Term = {
  slug: "slider",
  nameKo: "슬라이더",
  nameEn: "Slider",
  category: "components",
  subcategory: "input",
  aliases: ["슬라이드 바", "레인지", "범위 입력", "값 막대", "slider", "range", "range input", "끌어서 값 고르기"],
  tagline: "막대 위 손잡이를 끌어 범위 안의 값을 고르는 입력",
  summary:
    "정해진 범위(최소~최대) 위의 손잡이를 끌거나 화살표 키로 움직여 값을 고르는 입력. 정확한 숫자보다 '대략 이만큼'을 빠르게 맞출 때 좋고, 바뀌는 결과를 바로 보여 줄 때 가장 잘 맞는다.",
  usage: [
    "음량·밝기·가격 범위처럼 대략의 값을 끌어서 맞추고 결과를 즉시 볼 때.",
    "정확한 숫자를 넣어야 하면(수량 3개, 나이 34) 스테퍼나 숫자 입력칸이 낫다. 슬라이더만으로는 정확히 맞추기 어렵다.",
    "지금 값을 숫자로 옆에 보여 주고, 단위가 있으면 aria-valuetext로 '70%'처럼 읽히게 한다.",
  ],
  confusables: [
    { slug: "stepper", diff: "슬라이더는 범위 위를 끌어 대략의 값을 맞추고, 스테퍼는 −/+ 버튼으로 1씩 정확히 바꾼다." },
    { slug: "progress-bar", diff: "진행 막대는 생김새가 비슷하지만 작업이 얼마나 됐는지 보여 주기만 하고 사용자가 움직일 수 없다." },
    { slug: "carousel", diff: "캐러셀은 여러 장을 넘겨 보는 위젯이다. 현업에서 '슬라이더'라고 부르기도 해 AI가 헷갈린다 — 값을 고르는 입력이면 'range 슬라이더'라고 말한다." },
    { slug: "star-rating", diff: "별점은 다섯 칸 중 하나를 눌러 고르는 정수 점수다. 슬라이더는 손잡이를 끌어 넓은 범위의 값을 고른다." },
    { slug: "range-slider", diff: "범위 슬라이더는 손잡이 두 개로 최소~최대 구간을 고른다. 슬라이더는 손잡이 하나로 값 하나를 고른다." },
    { slug: "meter", diff: "미터는 범위 안의 값을 보여 주기만 하고 키 조작이 없다(APG). 슬라이더는 손잡이로 값을 바꾸는 입력이다." },
    { slug: "splitter", diff: "분할 조절 막대도 aria-valuenow로 위치를 알리지만 그 값이 곧 두 칸의 크기다(role=\"separator\", APG). 슬라이더는 값을 고르는 입력이다." },
  ],
  prompts: {
    ko: "화면 밝기를 0~100%로 고르는 슬라이더를 만들어 줘. <input type=\"range\" min=\"0\" max=\"100\" step=\"5\">에 <label>을 연결하고, 지금 값을 옆에 '70%'로 보여 주며 aria-valuetext도 '70%'로. 끌거나 ←/→로 바꾸면 미리보기 밝기가 즉시 바뀌게.",
    en: "Build a brightness slider from 0 to 100%. Use <input type=\"range\" min=\"0\" max=\"100\" step=\"5\"> with a connected <label>, show the current value as '70%' next to it and set aria-valuetext to match. Dragging or pressing ←/→ updates the preview brightness immediately.",
    wrong: [
      { text: "밝기 슬라이드 넣어 줘", slug: "carousel", why: "'슬라이드'는 여러 장을 넘기는 캐러셀로 알아듣기 쉽다. 값을 고르는 입력이면 '슬라이더(range input)'." },
      { text: "밝기 진행 바 만들어 줘", slug: "progress-bar", why: "보여 주기만 하는 진행 막대가 나와 끌어서 바꿀 수 없다." },
    ],
  },
  anatomy: {
    markup: ["<input type=\"range\" min max step value> + <label for>. 지금 값은 <output>으로 옆에 보여 준다.", "직접 만들면 손잡이에 role=\"slider\"와 aria-valuemin·aria-valuemax·aria-valuenow."],
    aria: ["단위나 말로 읽혀야 하면 aria-valuetext(예: '70%', '보통').", "손잡이 테두리·막대는 바탕과 3:1 이상 대비(WCAG 1.4.11)."],
    keyboard: ["←/↓: 한 단계 줄이기, →/↑: 한 단계 늘리기.", "Home/End: 최소·최대, PageUp/PageDown: 크게 한 번에(선택)."],
  },
  sources: [
    { title: "WAI-ARIA APG — Slider Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/slider/" },
    { title: "MDN — <input type=\"range\">", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/range" },
    { title: "Material Design 3 — Sliders", url: "https://m3.material.io/components/sliders/overview" },
    { title: "Apple HIG — Sliders", url: "https://developer.apple.com/design/human-interface-guidelines/sliders" },
  ],
};

export default term;
