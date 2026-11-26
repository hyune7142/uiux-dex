import type { Term } from "../schema";

const term: Term = {
  slug: "opacity",
  nameKo: "불투명도",
  nameEn: "Opacity / Alpha",
  category: "style",
  subcategory: "color",
  aliases: ["불투명도", "투명도", "알파", "알파 값", "반투명", "오퍼시티", "opacity", "alpha", "alpha channel", "alpha colors", "transparency", "rgba"],
  tagline: "뒤가 얼마나 가려지는지, 0부터 1까지",
  summary:
    "요소나 색이 뒤를 얼마나 가리는지의 정도. MDN은 opacity를 '요소 뒤의 내용이 가려지는 정도로, 투명도의 반대'라 하고 0(완전히 투명)~1(완전히 불투명) 값을 쓴다. USWDS는 '불투명도 토큰은 항목의 불투명도(또는 투명도)를 10% 단위로 정한다'(0, 0.1 … 1)고 하고, 애틀래시안은 '알파 색은 투명도가 저마다 다르며, 투명함은 UI가 여러 바탕 색과 높이에 맞춰지게 돕는다'고 한다. 머티리얼 3는 상태를 같은 색의 반투명 막(상태 레이어, 호버 +8% 등)으로 나타낸다.",
  kinds: {
    parent: "불투명도를 주는 두 방법 (MDN)",
    children: [
      { name: "요소 전체 — opacity", note: "글자·자식까지 함께 투명해진다(자식이 따로 더 불투명해질 수 없다)" },
      { name: "색에만 — 알파 채널", note: "background: rgb(0 0 0 / 40%)처럼 배경만 투명하게, 글자는 그대로" },
    ],
  },
  usage: [
    "바탕만 비치게 하려면 opacity 대신 알파가 있는 색을 쓴다 — MDN: opacity는 내용까지 포함한 요소 전체에 적용된다.",
    "글래스모피즘·스크림(백드롭)·상태 레이어처럼 뒤를 살짝 비추거나 덮는 면에 쓴다.",
    "MDN: opacity가 0이어도 요소는 DOM에 남아 포인터 이벤트를 받고, 탭 순서에 있으면 초점도 받는다 — 숨기려면 다른 방법도 함께 쓴다.",
    "애틀래시안 토큰 목록: opacity.disabled는 '비활성 상태의 이미지에', opacity.loading은 '불러오는 중 표시 아래 있는 내용에' 적용한다.",
  ],
  confusables: [
    { slug: "glassmorphism", diff: "글래스모피즘은 불투명도에 배경 흐림(backdrop-filter)을 더한 스타일이다. 불투명도만 낮추면 뒤가 또렷이 비쳐 유리처럼 보이지 않는다(NN/g: 두 가지가 함께 필요)." },
    { slug: "color-contrast", diff: "불투명도를 낮추면 글자와 바탕이 섞여 명도 대비가 떨어진다. MDN은 글자 불투명도를 바꿨다면 '불투명도가 적용된' 색으로 대비를 다시 재라고 한다." },
    { slug: "interaction-state-color", diff: "상호작용 상태 색은 조작에 따라 색이 바뀌는 규칙이고, 불투명도는 그 규칙을 구현하는 재료 중 하나다(머티리얼 3 상태 레이어)." },
  ],
  prompts: {
    ko: "카드 배경만 반투명하게 해 줘: background: rgb(255 255 255 / 70%)로 하고 opacity는 쓰지 마(글자까지 흐려지니까). 반투명 위 글자 대비가 4.5:1 넘는지 실제 섞인 색으로 확인해 줘.",
    en: "Make only the card background translucent with background: rgb(255 255 255 / 70%) — don't use opacity, which fades the text too. Check text contrast against the actual blended color reaches 4.5:1.",
    wrong: [
      { text: "카드에 opacity 0.7 줘서 반투명하게", why: "MDN: opacity는 요소 전체(글자 포함)에 적용된다. 배경만 투명하게 하려면 알파가 있는 배경 색을 말한다." },
      { text: "opacity 0으로 숨겨 줘", why: "MDN: 보이지 않아도 포인터 이벤트를 받고, 탭 순서에 있으면 키보드 초점도 받는다. 정말 숨기려면 hidden·display: none을 함께 말한다." },
    ],
  },
  anatomy: {
    markup: ["opacity: 0.4 (요소 전체) / background: rgb(0 0 0 / 40%) (배경만) / color-mix(in srgb, 색 40%, transparent)(이 사전의 설명). USWDS 토큰은 0.1 단위."],
    aria: ["MDN: 글자 불투명도를 바꾸면 그 결과 색으로 대비를 재야 하며, WCAG는 본문 4.5:1, 큰 글자 3:1을 요구한다."],
    keyboard: ["opacity: 0인 요소도 탭 순서에 있으면 초점을 받는다(MDN) — 보이지 않는 곳에 초점이 가지 않게 한다."],
  },
  sources: [
    { title: "MDN — opacity", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/opacity" },
    { title: "USWDS — Opacity tokens", url: "https://designsystem.digital.gov/design-tokens/opacity/" },
    { title: "Atlassian Design — Color (Alpha colors)", url: "https://atlassian.design/foundations/color" },
    { title: "Atlassian Design — All tokens (opacity)", url: "https://atlassian.design/components/tokens/all-tokens" },
    { title: "NN/g — Glassmorphism", url: "https://www.nngroup.com/articles/glassmorphism/" },
    { title: "Material Design 3 — States: State layers", url: "https://m3.material.io/foundations/interaction/states/state-layers" },
  ],
};

export default term;
