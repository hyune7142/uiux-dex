import type { Term } from "../schema";

const term: Term = {
  slug: "change-blindness",
  nameKo: "변화 맹시",
  nameEn: "Change blindness",
  category: "ux-principles",
  subcategory: "attention",
  aliases: ["변화 맹시", "change blindness"],
  tagline: "주의 밖에서 바뀐 것은 커도 못 알아챈다",
  summary:
    "주의의 초점에서 먼 곳에서 일어난 변화를 알아채지 못하는 경향(NN/g 정의). The Decision Lab은 '시야의 크고 작은 변화가 — 특히 시각적 끊김과 겹칠 때 — 눈에 보이는데도 알아채지 못하는 인지 현상'이라고 쓴다. 1990년대 렌싱크·오리건·클라크(Rensink, O'Regan, Clark)가 이름을 정식으로 쓰고, 두 장면 사이에 빈 화면을 끼워 번갈아 보여 주는 '깜빡임 실험(flicker paradigm)'을 만들었다(The Decision Lab).",
  usage: [
    "핵심은 움직임 단서다. 변화는 보통 움직임을 동반하고, 주변 시야가 움직임을 잡아 눈을 그리로 돌린다. 장면 사이의 끊김(빈 화면·영화의 장면 전환·새 화면 불러오기)이나 눈 깜빡임·시선 이동이 그 움직임을 지우면, 앞뒤 장면을 하나하나 비교하지 않고는 무엇이 바뀌었는지 모른다(NN/g). 미리 알려 줘도 놓칠 만큼 강하다(NN/g).",
    "화면에서는 사용자가 누른 곳 근처만 바뀌리라 기대하는데 변화가 화면 여러 곳에 흩어질 때 생긴다. NN/g 예: 햄버거 메뉴를 열자 오른쪽 위 버튼이 검색 아이콘으로 바뀐 것을 못 봄, 움직이는 히어로 그림과 겹쳐 멀리 뜬 검색창, 스크롤에 묻혀 못 보는 위로 스크롤할 때 나타나는 내비게이션 바. 오류 메시지·알림, 너무 빨리 나타난 결과도 같은 이유로 놓친다(NN/g).",
    "막는 법(NN/g): 한 번에 하나만 바꾼다, 함께 바뀌는 것은 한 구역에 모은다, 애니메이션으로 변화를 알리되 서로 겨루는 애니메이션은 줄인다, 바뀌지 않는 곳은 흐리게 한다, 스크롤 중 띄우는 요소는 사용자가 보는 곳 가까이 대비되는 색으로.",
  ],
  confusables: [
    { slug: "inattentional-blindness", diff: "무주의 맹시는 바뀐 것이 없어도 주의가 다른 데 있어 거기 있는 것을 못 보는 것이고, 변화 맹시는 무언가가 바뀐 것을 못 알아채는 것이다(The Decision Lab)." },
    { slug: "selective-attention", diff: "선택적 주의는 목표와 관련된 것만 골라 보는 과정이고, 변화 맹시는 그 주의 밖의 변화를 놓치는 현상이다(Laws of UX — 선택적 주의의 예)." },
    { slug: "inline-error", diff: "인라인 오류 메시지는 틀린 칸 바로 곁에 뜨는 오류 문구 UI이고, 변화 맹시는 멀리 뜬 오류·알림을 못 알아채는 현상이다(NN/g). 이 사전의 설명: 사용자가 보고 있는 칸 곁에 띄우는 것이 변화 맹시를 피하는 한 방법이다." },
    { slug: "toast", diff: "토스트는 화면 귀퉁이에 잠깐 떴다 사라지는 알림 UI이고, 변화 맹시는 주의 밖에서 생긴 그런 변화를 놓치는 현상이다. NN/g는 알림도 변화 맹시로 무시될 수 있다고 쓴다." },
  ],
  prompts: {
    ko: "장바구니 담기 결과가 변화 맹시에 묻히지 않게 해 줘. '담기'를 누르면 화면 오른쪽 위 장바구니 숫자만 바꾸지 말고, 누른 버튼 바로 아래에 '장바구니에 담았어요 · 장바구니 보기' 확인 문구를 띄워 줘. 그 순간 다른 곳(배너 슬라이드 등)은 움직이지 않게 하고, 변화는 role=status로도 알려 줘.",
    en: "Keep the add-to-cart result from being lost to change blindness: when 'Add to cart' is pressed, don't only update the cart count at the top right — show 'Added to cart · View cart' right under the button that was pressed. Keep everything else (e.g. banner carousels) still at that moment, and announce the change via role=status too.",
    wrong: [
      { text: "담으면 오른쪽 위 장바구니 숫자만 바꿔 줘", why: "사용자는 누른 버튼을 보고 있어 멀리 바뀐 숫자를 놓치기 쉽다(NN/g — 변화가 누른 곳 밖에 흩어질 때)." },
      { text: "알림을 화면 귀퉁이 토스트로 잠깐 띄워 줘", slug: "toast", why: "주의 밖 귀퉁이에서 잠깐 뜨는 알림은 못 볼 수 있다(NN/g)." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 지각 현상이다. 화면에서는 변화를 사용자가 보고 있는 곳 가까이에 두기, 한 번에 하나만 바꾸기, 바뀌지 않는 곳 흐리게 하기로 나타난다."],
    aria: [
      "보이는 변화는 화면 낭독기에 전해지지 않으니 결과는 role=status(또는 aria-live)로도 알린다(WCAG 4.1.3 상태 메시지).",
      "변화를 알리려고 깜빡이게 할 때는 1초에 3번을 넘지 않는다(WCAG 2.3.1). 움직임은 움직임 줄이기 설정을 따른다.",
    ],
    keyboard: ["키 조작은 없다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Change Blindness in UX: Definition", url: "https://www.nngroup.com/articles/change-blindness-definition/" },
    { title: "The Decision Lab — Change Blindness", url: "https://thedecisionlab.com/reference-guide/psychology/change-blindness" },
    { title: "Laws of UX — Selective Attention", url: "https://lawsofux.com/selective-attention/" },
    { title: "W3C — Understanding SC 4.1.3: Status Messages", url: "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html" },
    { title: "W3C — Understanding SC 2.3.1: Three Flashes or Below Threshold", url: "https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html" },
  ],
};

export default term;
