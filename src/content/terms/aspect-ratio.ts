import type { Term } from "../schema";

const term: Term = {
  slug: "aspect-ratio",
  nameKo: "가로세로 비율",
  nameEn: "Aspect ratio",
  category: "layout-patterns",
  subcategory: "layout-foundation",
  aliases: ["화면비", "종횡비", "비율 고정", "16:9", "4:3", "정사각형 비율", "aspect ratio", "aspect-ratio", "ratio box", "AspectRatio"],
  tagline: "폭이 바뀌어도 가로와 세로를 같은 비로 맞추기",
  summary:
    "상자의 폭과 높이의 비(16:9, 4:3, 1:1 등)를 정해 두고, 폭이 바뀌어도 그 비를 지키게 하는 것. MDN: aspect-ratio 속성은 요소 상자의 원하는 폭 대 높이 비를 정한다. web.dev: 폭 대 높이를 일정하게 유지하는 것을 가로세로 비율이라 하며, 반응형 웹과 누적 레이아웃 이동(CLS)을 막는 데 중요하다. 사진은 4:3·3:2, 영상은 16:9가 흔하다.",
  table: {
    head: ["값", "뜻"],
    rows: [
      ["aspect-ratio: 16 / 9", "폭 대 높이 16:9 (web.dev: 영상에 흔함)"],
      ["aspect-ratio: 1", "정사각형 (1 / 1)"],
      ["aspect-ratio: auto", "이미지처럼 원래 비가 있는 요소는 그 비를 쓴다 (MDN)"],
      ["aspect-ratio: auto 3 / 4", "원래 비가 있으면 그것, 없으면 3:4 (MDN)"],
    ],
  },
  usage: [
    "카드 사진·동영상 자리·지도 자리를 이미지가 오기 전부터 같은 모양으로 잡아 두어 내용이 밀리지 않게(web.dev: CLS 방지).",
    "같은 줄 카드들의 사진 높이를 맞춘다. 비가 다른 원본은 object-fit: cover로 잘라 채운다(이 사전의 설명).",
    "애플 HIG: 다른 화면비에서 배경 그림이 잘리거나 레터박스·필러박스가 되면 그림의 비를 바꾸지 말고 화면을 채우도록 크기를 조절한다.",
    "차트에서도 중요하다: GSS는 선 차트의 가로세로 비율이 선의 기울기를 바꿔 오해를 낳을 수 있다고 한다.",
  ],
  confusables: [
    { slug: "video-player", diff: "동영상 재생기는 재생·멈춤 컨트롤이 있는 부품이고, 가로세로 비율은 그 재생기 자리를 16:9 같은 모양으로 잡아 두는 규칙이다." },
    { slug: "image-gallery", diff: "이미지 갤러리는 사진을 모아 보여 주는 부품이고, 가로세로 비율은 그 사진 칸들을 같은 모양으로 맞추는 규칙이다." },
  ],
  prompts: {
    ko: "상품 카드 사진 칸에 aspect-ratio: 4 / 3을 주고 이미지는 object-fit: cover로 채워 줘. 사진이 늦게 와도 카드 높이가 바뀌지 않게, img에 width·height 속성도 넣어 줘.",
    en: "Give the product card image slot aspect-ratio: 4 / 3 and fill it with object-fit: cover. Add width and height attributes to the img so the card height doesn't change when the image loads late.",
    wrong: [
      { text: "사진 높이를 200px로 고정해 줘", why: "폭이 바뀌면 사진이 찌그러지거나 잘리는 정도가 화면마다 달라진다. 폭에 맞춰 높이가 따라오게 하려면 '가로세로 비율(aspect-ratio)'." },
      { text: "padding-top: 56.25%로 비율 상자 만들어 줘", why: "web.dev가 '예전 꼼수(padding-top hack)'라 부르는 방식으로, 값 계산이 직관적이지 않다. 지금은 aspect-ratio 속성 한 줄." },
    ],
  },
  anatomy: {
    markup: ["상자에 aspect-ratio: <폭> / <높이>. <img>에는 width·height 속성을 함께 둬 브라우저가 미리 비율을 알게 한다(이 사전의 설명)."],
    aria: ["모양 규칙이라 ARIA가 필요 없다. 잘려 보이는 사진도 alt는 전체 내용을 설명한다(이 사전의 설명)."],
    keyboard: ["키보드 조작은 없다."],
  },
  sources: [
    { title: "MDN — aspect-ratio", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/aspect-ratio" },
    { title: "web.dev — New aspect-ratio CSS property", url: "https://web.dev/articles/aspect-ratio" },
    { title: "Apple HIG — Layout", url: "https://developer.apple.com/design/human-interface-guidelines/layout" },
    { title: "Analysis Function (GSS) — Data visualisation: charts", url: "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/" },
  ],
};

export default term;
