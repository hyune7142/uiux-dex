import type { Term } from "../schema";

const term: Term = {
  slug: "carousel",
  nameKo: "캐러셀",
  nameEn: "Carousel",
  category: "components",
  subcategory: "content",
  aliases: ["캐로셀", "슬라이더 배너", "이미지 슬라이드", "슬라이드 쇼", "carousel", "slideshow", "image slider", "넘기는 배너"],
  tagline: "여러 장을 한 자리에서 넘겨 보는 슬라이드",
  summary: "같은 자리에서 여러 장(그림·카드)을 차례로 넘겨 보는 위젯. 이전·다음 버튼과 몇 번째인지 표시가 있고, 자동으로 넘어가면 멈춤 버튼이 꼭 있어야 한다.",
  usage: [
    "상품 사진 여러 장, 비슷한 무게의 소개 카드 몇 장을 좁은 자리에 담을 때.",
    "첫 장 뒤는 잘 안 본다 — 중요한 내용은 첫 장이나 캐러셀 밖에 둔다.",
    "자동 넘김은 읽는 중에 바뀌어 불편하다. 쓰면 멈춤 버튼과 초점·마우스가 있을 때 멈춤이 필수.",
  ],
  confusables: [
    { slug: "hero", diff: "히어로는 첫 화면의 고정된 소개 구역이고, 캐러셀은 여러 장을 넘기는 위젯이다. 히어로 안에 캐러셀을 넣기도 한다." },
    { slug: "tabs", diff: "탭은 이름이 붙은 패널을 골라 보고, 캐러셀은 순서대로 넘겨 본다." },
  ],
  prompts: {
    ko: "상품 사진 3장을 넘겨 보는 캐러셀을 만들어 줘. 이전·다음 버튼과 '1 / 3' 표시, 자동 넘김을 켜고 끄는 버튼을 넣어 줘. 감싼 요소는 aria-roledescription=\"carousel\", 각 장은 role=\"group\"과 aria-roledescription=\"slide\". 자동 넘김은 기본 꺼짐, 초점이나 마우스가 있으면 멈춰.",
    en: "Build a carousel for three product photos with previous/next buttons, a '1 / 3' indicator and a button to start/stop auto-rotation. Use aria-roledescription=\"carousel\" on the container and role=\"group\" with aria-roledescription=\"slide\" on each slide. Auto-rotation is off by default and pauses on focus or hover.",
    wrong: [
      { text: "메인에 슬라이드 배너 넣어 줘", slug: "hero", why: "히어로·배너와 섞여 무엇이 넘어가는지 정해지지 않는다. 넘겨 보는 위젯이면 캐러셀이라고 말한다." },
      { text: "슬라이더 넣어 줘", why: "값을 끌어 고르는 입력 슬라이더(range)가 나올 수 있다." },
    ],
  },
  anatomy: {
    markup: ["<section aria-roledescription=\"carousel\" aria-label=\"상품 사진\">", "각 장: role=\"group\" aria-roledescription=\"slide\" aria-label=\"1 / 3\"", "이전·다음·자동 넘김 버튼은 진짜 <button>."],
    aria: [
      "자동 넘김 중에는 aria-live=\"off\", 멈추면 \"polite\" — 바뀔 때마다 읽어 방해하지 않게.",
      "자동 넘김 버튼 이름은 상태에 맞게('자동 넘김 멈추기'/'자동 넘김 시작').",
    ],
    keyboard: ["Tab 순서: 자동 넘김 버튼이 먼저, 그다음 이전·다음과 내용.", "초점이 캐러셀 안에 있으면 자동 넘김을 멈춘다(WCAG 2.2.2)."],
  },
  sources: [
    { title: "WAI-ARIA APG — Carousel Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/carousel/" },
    { title: "Material Design 3 — Carousel", url: "https://m3.material.io/components/carousel/overview" },
    { title: "Nielsen Norman Group — Designing Effective Carousels", url: "https://www.nngroup.com/articles/designing-effective-carousels/" },
    { title: "WCAG 2.2 — Understanding 2.2.2 Pause, Stop, Hide", url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html" },
  ],
};

export default term;
