import type { Term } from "../schema";

const term: Term = {
  slug: "range-slider",
  nameKo: "범위 슬라이더",
  nameEn: "Range slider (multi-thumb)",
  category: "components",
  subcategory: "input",
  aliases: ["양쪽 슬라이더", "손잡이 두 개 슬라이더", "가격 범위 슬라이더", "최소 최대 슬라이더", "듀얼 슬라이더", "range slider", "dual slider", "multi-thumb slider", "double slider", "min max slider"],
  tagline: "손잡이 두 개로 최소~최대 구간을 고르는 막대",
  summary:
    "막대 하나에 손잡이가 두 개 있어 '최소 ~ 최대' 구간을 한 번에 고르는 슬라이더. 쇼핑의 가격 거르기에서 흔하다. 두 손잡이는 서로를 넘을 수 없고(아래 손잡이의 최대 = 위 손잡이의 값), 각각이 따로 Tab에 멈추는 슬라이더다.",
  usage: [
    "가격·면적·시간대처럼 '얼마부터 얼마까지'를 거를 때.",
    "정확한 값이 중요하면 옆에 최소·최대 숫자 칸을 함께 둔다.",
    "손잡이마다 이름('최소 가격'·'최대 가격')을 따로 붙인다. 둘 다 '가격'이면 화면 낭독기로 구별이 안 된다.",
  ],
  confusables: [
    { slug: "slider", diff: "슬라이더는 손잡이 하나로 값 하나를 고른다. 범위 슬라이더는 손잡이 둘로 구간(최소~최대)을 고른다." },
    { slug: "date-range-picker", diff: "날짜 범위 선택도 시작~끝을 고르지만 달력에서 날짜 두 개를 누른다. 범위 슬라이더는 숫자 막대 위의 손잡이 두 개를 끈다." },
    { slug: "chart-zoom", diff: "브러시(확대·이동)는 차트의 볼 구간을 고르는 장치로, 손잡이 뒤에 작은 전체 그림이 있다. 범위 슬라이더는 가격 같은 값 범위를 고르는 입력." },
  ],
  prompts: {
    ko: "상품 목록에 가격 범위 슬라이더를 만들어 줘. 0~50만 원 막대에 손잡이 두 개(WAI-ARIA APG 멀티 썸 슬라이더), 각각 role=\"slider\"에 '최소 가격'·'최대 가격' 이름과 aria-valuetext='10만 원'. 서로 넘을 수 없게 aria-valuemin·max를 맞물리고, ←/→는 1만 원, PageUp/Down은 5만 원씩.",
    en: "Add a price range slider to the product list: a 0–500,000 won track with two thumbs (WAI-ARIA APG multi-thumb slider), each role=\"slider\" named 'Minimum price' / 'Maximum price' with aria-valuetext like '100,000 won'. Thumbs cannot cross — link their aria-valuemin/max — ←/→ step 10,000, PageUp/Down 50,000.",
    wrong: [
      { text: "가격 슬라이더 넣어 줘", slug: "slider", why: "손잡이 하나짜리가 나와 '최대 가격'만 고르게 된다. 구간이면 '범위 슬라이더(손잡이 두 개)'." },
      { text: "가격 범위 달력처럼 골라", slug: "date-range-picker", why: "날짜가 아니면 달력 모양은 맞지 않는다." },
    ],
  },
  anatomy: {
    markup: ["막대 + 채운 구간 + 손잡이 두 개. 네이티브로는 <input type=\"range\"> 두 개를 겹쳐 만들기도 한다.", "옆에 지금 구간을 글로('10만 ~ 30만 원')."],
    aria: ["손잡이마다 role=\"slider\", aria-label, aria-valuenow·min·max, aria-valuetext.", "아래 손잡이의 aria-valuemax = 위 손잡이 값, 위 손잡이의 aria-valuemin = 아래 손잡이 값."],
    keyboard: ["Tab: 최소 → 최대 손잡이. ←/→: 한 단계, PageUp/PageDown: 크게, Home/End: 움직일 수 있는 끝까지."],
  },
  sources: [
    { title: "WAI-ARIA APG — Multi-Thumb Slider Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/" },
    { title: "Material Design 3 — Sliders (range slider)", url: "https://m3.material.io/components/sliders/overview" },
    { title: "Radix UI — Slider (multiple thumbs)", url: "https://www.radix-ui.com/primitives/docs/components/slider" },
  ],
};

export default term;
