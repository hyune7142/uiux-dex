import type { Term } from "../schema";

const term: Term = {
  slug: "gradient",
  nameKo: "그라디언트",
  nameEn: "Gradient",
  category: "style",
  subcategory: "color",
  aliases: ["그라디언트", "그러데이션", "그라데이션", "점점 바뀌는 색", "선형 그라디언트", "원형 그라디언트", "원뿔 그라디언트", "gradient", "gradation", "linear-gradient", "radial-gradient", "conic-gradient"],
  tagline: "두 색 이상이 점점 이어지는 이미지",
  summary:
    "두 가지 이상의 색이 점점 바뀌며 이어지는 면. MDN은 그라디언트를 '두 개 이상의 색 사이를 점진적으로 옮겨 가는 특별한 종류의 <image>'라 하고, 고유한 크기가 없어 적용된 요소의 크기를 따른다고 쓴다. web.dev도 '그라디언트는 이미지이고 이미지를 쓸 수 있는 곳이면 어디든 쓸 수 있다'며 이미지 파일 없이 CSS 색·숫자·각도로 만든다고 한다. CSS-Tricks는 선형·원형·원뿔 세 종류와 반복 그라디언트를 다룬다. 그래서 background-color가 아니라 background(-image)에 쓴다.",
  kinds: {
    parent: "그라디언트 (MDN)",
    children: [
      { name: "선형 (linear-gradient)", note: "가상의 선을 따라 색이 바뀐다 — 각도·방향(to right 등)" },
      { name: "원형 (radial-gradient)", note: "가운데 한 점에서 밖으로 퍼지며 바뀐다 — 원·타원" },
      { name: "원뿔 (conic-gradient)", note: "가운데 점을 둘러 원을 돌며 바뀐다 — 파이 차트 모양" },
      { name: "반복 (repeating-…)", note: "그라디언트를 영역이 찰 때까지 되풀이한다 — 줄무늬" },
    ],
  },
  usage: [
    "히어로 배경, 이미지 위 글자를 읽히게 하는 어두운 막(투명→검정), 진행 막대·차트 같은 곳에 쓴다(이 사전의 설명).",
    "CSS-Tricks: 그라디언트도 background-color처럼 글자와 바탕의 대비를 고려해야 한다 — 그라디언트에 쓰인 모든 색과 그 사이 전환이 위 내용의 읽기에 영향을 주지 않게.",
    "MDN: 색과 불투명도가 함께 바뀔 때 엉뚱한 회색이 끼지 않도록 그라디언트는 알파 미리 곱한 색 공간에서 계산된다(오래된 브라우저의 transparent는 예외).",
    "출처마다 쓰임이 갈린다: GOV.UK는 일러스트에서 물체의 특징이나 겹침을 보일 때가 아니면 그림자·그라디언트를 피하라고 하고, NN/g는 네오 브루탈리즘이 두꺼운 테두리·선으로 그라디언트나 그림자에 기대지 않고 구조를 만든다고 한다(그림자를 쓸 때는 흐림 없는 단색 그림자). 반대로 NN/g는 글래스모피즘에 선과 그라디언트를 더해 깊이와 대비를 줄 수 있다고 한다.",
  ],
  confusables: [
    { slug: "glassmorphism", diff: "글래스모피즘은 뒤가 흐리게 비치는 반투명 판 스타일이고, 그라디언트는 색이 이어지는 이미지다. NN/g는 유리 판이 그라디언트나 복잡한 배경 앞에 놓일 때 깊이가 살아난다고 하고, 판 자체에 선·그라디언트를 더해 깊이와 대비를 줄 수도 있다고 한다." },
    { slug: "hsl", diff: "HSL은 색 하나를 적는 방법이고, 그라디언트는 여러 색을 이어 칠한 이미지다. 그라디언트의 양 끝 색을 HSL로 적을 수 있다." },
  ],
  prompts: {
    ko: "히어로 배경을 135도 선형 그라디언트로 해 줘: 남색(#1e3a8a)에서 보라(#6d28d9)로. 위의 흰 제목·버튼 글자가 그라디언트의 가장 밝은 지점에서도 4.5:1 넘게 하고, 배경 이미지를 못 그릴 때를 위해 background-color도 비슷한 색으로 깔아 줘.",
    en: "Make the hero background a 135deg linear gradient from navy (#1e3a8a) to purple (#6d28d9). Keep the white heading and button text at 4.5:1 or more even at the lightest point, and set a similar background-color as a fallback.",
    wrong: [
      { text: "background-color: linear-gradient(…)", why: "그라디언트는 색이 아니라 이미지다(MDN·web.dev). background-color에는 들어가지 않고 background나 background-image에 쓴다." },
      { text: "알록달록하게 그라데이션 넣어 줘", why: "종류(선형·원형·원뿔)·방향·색·위 글자 대비가 빠져 읽기 어려운 배경이 나오기 쉽다(CSS-Tricks: 모든 색과 전환에서 대비)." },
    ],
  },
  anatomy: {
    markup: [
      "background-image: linear-gradient(135deg, #1e3a8a, #6d28d9) / radial-gradient(circle at top, …) / conic-gradient(from 0deg, …).",
      "색 멈춤점(color stop)으로 위치를 정한다: linear-gradient(red 0%, blue 70%) — 멈춤점을 겹치면 경계가 딱 끊긴다(이 사전의 설명).",
    ],
    aria: ["그라디언트 위 글자는 가장 불리한 지점의 대비로 확인한다(CSS-Tricks). CSS-Tricks는 그라디언트를 움직일 때도 움직임에 민감한 사람을 염두에 두라고 한다 — prefers-reduced-motion에서 멈추는 것은 이 사전의 설명."],
    keyboard: ["배경 이미지라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "MDN — <gradient>", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient" },
    { title: "web.dev Learn CSS — Gradients", url: "https://web.dev/learn/css/gradients" },
    { title: "CSS-Tricks — A Complete Guide to CSS Gradients", url: "https://css-tricks.com/a-complete-guide-to-css-gradients/" },
    { title: "GOV.UK Design System — Images (illustrations)", url: "https://design-system.service.gov.uk/styles/images/" },
    { title: "NN/g — Neobrutalism", url: "https://www.nngroup.com/articles/neobrutalism/" },
    { title: "NN/g — Glassmorphism", url: "https://www.nngroup.com/articles/glassmorphism/" },
  ],
};

export default term;
