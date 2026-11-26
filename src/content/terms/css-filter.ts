import type { Term } from "../schema";

const term: Term = {
  slug: "css-filter",
  nameKo: "CSS 필터",
  nameEn: "CSS filter",
  category: "style",
  subcategory: "depth-shape",
  aliases: ["CSS 필터", "필터 효과", "흐림 효과", "블러", "흑백 효과", "그레이스케일", "CSS filter", "filter", "blur()", "grayscale()", "drop-shadow()"],
  tagline: "요소 자신을 흐리거나 색을 바꾸는 효과",
  summary:
    "요소에 흐림·밝기·흑백 같은 그래픽 효과를 거는 CSS 속성. MDN은 filter가 '흐림이나 색 이동 같은 그래픽 효과를 요소에 적용한다'며 이미지·배경·테두리의 그리기를 조정하는 데 흔히 쓴다고 한다. web.dev는 '흐림과 불투명도는 여러 필터 중 둘'이라며 하나씩 소개한다 — blur()는 가우시안 흐림으로 반지름 하나만 받고, grayscale()은 1(100%)이면 완전히 흑백, drop-shadow()는 투명한 그림의 윤곽을 따라가는 그림자다. 요소 뒤 영역에 거는 것은 backdrop-filter로 따로 있다(MDN).",
  table: {
    head: ["함수", "하는 일 (web.dev·MDN)"],
    rows: [
      ["blur(길이)", "가우시안 흐림 — 반지름 하나, 길이 단위만(퍼센트 안 됨)"],
      ["brightness() / contrast()", "밝기·대비 조정"],
      ["grayscale() / sepia()", "흑백 / 세피아 톤 — 1이면 완전히, 일부만도 가능"],
      ["hue-rotate(각도)", "색상환에서 모든 색을 돌린다"],
      ["drop-shadow()", "윤곽을 따라가는 그림자 — box-shadow와 거의 같지만 inset·퍼짐 없음"],
      ["여러 개", "함수를 이어 쓰면 적힌 순서대로 적용된다(MDN) — 하나를 잘못 쓰면 나머지도 동작하지 않는다(web.dev)"],
    ],
  },
  usage: [
    "비활성·과거 항목을 흑백으로, 사진 위 글자를 위해 사진만 흐리게(이 사전의 설명 — 흔한 쓰임).",
    "투명 PNG·SVG 아이콘의 모양을 따라 그림자를 줄 때 drop-shadow()(web.dev: 오려 낸 그림에 유용).",
    "web.dev는 필터가 지원되지 않을 때도 이미지 위 글자를 읽을 수 있는지 살피라고 한다.",
  ],
  confusables: [
    { slug: "glassmorphism", diff: "filter는 요소 자신(안의 글자까지)을 흐리게 한다. 글래스모피즘처럼 판 뒤를 흐리게 하려면 backdrop-filter다 — web.dev: backdrop-filter는 filter와 같은 함수를 받지만 배경에만 적용한다." },
    { slug: "blend-mode", diff: "필터는 요소 혼자의 색을 바꾸고, 블렌드 모드는 요소와 뒤의 색을 섞는다." },
    { slug: "shadow", diff: "filter: drop-shadow()는 알파 마스크(그림의 실제 윤곽)를 따라 그림자를 주고 box-shadow와 거의 같지만 inset·퍼짐 값이 없다(web.dev). box-shadow가 요소의 네모 상자 둘레에 그려진다는 비교는 이 사전의 설명." },
  ],
  prompts: {
    ko: "품절 상품 카드의 사진만 filter: grayscale(1)로 흑백 처리하고, '품절' 글자는 흑백 처리하지 말고 따로 표시해 줘. 투명 PNG 상품 이미지는 box-shadow 대신 filter: drop-shadow(0 4px 8px rgb(0 0 0 / 0.2))로 그림자를 줘.",
    en: "Make only the photo in sold-out product cards grayscale with filter: grayscale(1), and show a 'Sold out' label separately without the filter. Give transparent PNG product images filter: drop-shadow(0 4px 8px rgb(0 0 0 / 0.2)) instead of box-shadow.",
    wrong: [
      { text: "모달 뒤를 filter: blur로 흐리게", slug: "glassmorphism", why: "모달 뒤 화면 전체에 filter를 주면 그 화면 자체가 흐려진다. 판 뒤를 흐리는 효과는 backdrop-filter다." },
      { text: "카드 전체에 grayscale 걸어서 품절 표시", slug: "use-of-color", why: "흑백만으로 상태를 알리면 색으로만 전하는 셈이고, 카드 안 글자·버튼까지 바뀐다. '품절' 글자를 함께 둔다." },
    ],
  },
  anatomy: {
    markup: ["filter: blur(4px) grayscale(0.8); — 여러 함수는 적힌 순서대로 적용된다(MDN). 요소 뒤 영역(배경)에는 backdrop-filter(web.dev)."],
    aria: ["필터는 보이는 모양만 바꾼다. 흐리게·흑백으로 처리한 상태의 뜻(비활성·품절)은 글자나 속성(disabled 등)으로 따로 알린다(이 사전의 설명)."],
    keyboard: ["스타일이라 키보드 동작은 바뀌지 않는다. 흐리게 처리한 내용이 실제로 막혀 있다면 초점도 받지 않게 한다(이 사전의 설명)."],
  },
  sources: [
    { title: "MDN — filter", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/filter" },
    { title: "web.dev — Learn CSS: Filters", url: "https://web.dev/learn/css/filters" },
  ],
};

export default term;
