import type { Term } from "../schema";

const term: Term = {
  slug: "page-indicator",
  nameKo: "페이지 표시점",
  nameEn: "Page indicator (dots)",
  category: "components",
  subcategory: "navigation",
  aliases: ["페이지 점", "점 표시", "점 인디케이터", "도트 인디케이터", "캐러셀 점", "슬라이드 점", "동그라미 페이지 표시", "page indicator", "page control", "pagination dots", "dots indicator", "carousel dots"],
  tagline: "넘기는 화면에서 '몇 번째 장'인지 알려 주는 작은 점들",
  summary:
    "옆으로 넘기는 화면(캐러셀, 온보딩 카드, 사진 넘기기) 아래에 장 수만큼 작은 점을 늘어놓고 지금 장의 점만 진하게 칠한 표시. 애플 HIG는 '페이지 컨트롤'이라 부르며, 순서대로 넘기는 같은 종류 화면에만 쓰고 점이 너무 많아지지 않게 하라고 한다. 점은 아주 작아 누르기 어렵기 때문에 '이전·다음' 버튼이나 '2 / 5' 글을 함께 두는 편이 좋다. 점을 누를 수 있게 만들면 APG 캐러셀처럼 '3번째 슬라이드' 같은 이름을 붙인 버튼(또는 탭)이 된다.",
  usage: [
    "캐러셀·온보딩·사진 넘기기처럼 장 수가 적고(대략 10장 안쪽) 차례로 넘기는 화면.",
    "점은 위치만 알리고 이동은 밀기·이전/다음 버튼이 맡는다. 점을 누르게 하면 누르는 영역을 24px 이상으로 넓힌다.",
    "장이 많거나 순서가 없는 목록이면 점 대신 '2 / 20' 글이나 페이지네이션을 쓴다.",
  ],
  confusables: [
    { slug: "carousel", diff: "캐러셀은 내용을 옆으로 넘기는 위젯 전체다. 페이지 표시점은 그 아래 붙어 '몇 번째 장'인지만 알리는 작은 부품이다." },
    { slug: "pagination", diff: "페이지네이션은 긴 목록을 페이지 번호 버튼(1 2 3 … 10)으로 오간다. 페이지 표시점은 번호 없는 점으로 짧은 넘김 화면의 위치를 보인다." },
    { slug: "onboarding", diff: "온보딩은 첫 실행 안내 흐름 전체다. 페이지 표시점은 그 카드 아래에서 몇 번째 안내인지 보여 주는 점이다." },
    { slug: "step-indicator", diff: "단계 표시기는 단계마다 이름과 끝냄·현재 상태가 있는 절차 표시다. 페이지 표시점은 이름 없이 위치만 알린다." },
    { slug: "scrollbar", diff: "스크롤 막대는 이어지는 스크롤에서 위치를 막대로 보이고, 페이지 표시점은 한 장씩 넘기는 화면에서 몇 번째 장인지 점으로 보인다(HIG: 페이지 단위 스크롤엔 페이지 컨트롤)." },
  ],
  prompts: {
    ko: "상품 사진 캐러셀 아래에 페이지 표시점을 넣어 줘. 사진 5장이면 점 5개, 지금 장의 점만 길쭉한 파란 알약 모양. 점은 각각 '3번째 사진' 이름이 붙은 버튼(지금 것은 aria-current=\"true\"), 누르는 영역은 24px. 옆에 '3 / 5' 글과 이전·다음 버튼도 함께.",
    en: "Add a page indicator under the product photo carousel: five dots for five photos, the current one as a longer blue pill. Each dot is a button named 'Photo 3' (current gets aria-current=\"true\"), with a 24px hit area. Also show '3 / 5' text and previous/next buttons.",
    wrong: [
      { text: "사진 아래 페이지네이션 넣어 줘", slug: "pagination", why: "'‹ 1 2 3 4 5 ›' 번호 버튼 줄이 나온다. 작은 점 표시면 '페이지 표시점(dots)'." },
      { text: "사진 슬라이드 만들어 줘", slug: "carousel", why: "넘기는 위젯 전체가 나오고 점 표시는 있을 수도 없을 수도 있다. 점이 필요하면 따로 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "보기 전용이면 점은 aria-hidden 장식 + 숨은 글 '5장 중 3번째'. 누를 수 있으면 점마다 <button>.",
      "지금 점은 색만이 아니라 모양(길쭉함)·크기로도 다르게.",
    ],
    aria: [
      "누를 수 있는 점: 버튼 이름 '3번째 사진', 지금 것에 aria-current=\"true\". APG 탭 캐러셀처럼 tablist/tab으로 만들기도 한다.",
      "장이 바뀌어도 자동 넘김 중에는 매번 읽지 않게 한다(aria-live=\"off\").",
    ],
    keyboard: ["점이 버튼이면 Tab으로 닿고 Enter·Space로 그 장으로. 탭 방식이면 ←/→로 옮긴다."],
  },
  sources: [
    { title: "Apple HIG — Page controls", url: "https://developer.apple.com/design/human-interface-guidelines/page-controls" },
    { title: "WAI-ARIA APG — Carousel Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/carousel/" },
  ],
};

export default term;
