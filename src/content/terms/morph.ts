import type { Term } from "../schema";

const term: Term = {
  slug: "morph",
  nameKo: "모핑",
  nameEn: "Morph / Morphing",
  category: "motion",
  subcategory: "transition",
  aliases: ["모프", "모핑 아이콘", "아이콘 변형", "모양 바뀌기", "morph", "morphing", "morphing icon", "morphing controls"],
  tagline: "한 모양이 다른 모양으로 이어져 바뀜",
  summary:
    "아이콘·버튼 같은 한 요소가 다른 모양으로 이어지며 바뀌는 움직임. 닐슨 노먼 그룹은 연필 아이콘이 누른 뒤 디스크로 바뀌는(모핑) 것이 아이콘을 즉시 갈아 끼우는 것보다 편집에서 저장 모드로 바뀌었음을 더 분명히 알린다고 설명하고, 햄버거 아이콘이 X로 모핑하는 예(위·아래 줄은 돌아 X가 되고 가운데 줄은 사라짐)를 든다. ui-patterns.com의 '모핑 컨트롤'은 지금 모드에서 쓸 수 있는 조작만 보이도록 한 컨트롤이 모드에 따라 모습을 바꾸는 패턴이다(팔로우 → 팔로잉, 재생 ↔ 멈춤).",
  usage: [
    "켜기/끄기·좋아요/취소·팔로우/언팔로우처럼 두 상태를 오가는 조작(ui-patterns.com).",
    "ui-patterns.com: 바뀌는 두 모습 사이의 생김새를 일관되게 — 글꼴·글자 크기는 같게, 색은 달라도 된다.",
    "닐슨 노먼 그룹: 모드 바뀜은 알리기 어려운 개념이라, 애니메이션이 바뀜을 눈에 띄게 하고 바뀌는 과정을 비유로 보여 준다.",
  ],
  confusables: [
    { slug: "toggle", diff: "토글은 켜기/끄기 부품이고, 모핑은 그 상태가 바뀔 때 모양이 이어져 바뀌는 움직임이다. 토글 손잡이가 미끄러지는 것은 자리 이동이지 모양이 바뀌는 모핑은 아니다." },
    { slug: "hamburger-menu", diff: "햄버거 메뉴는 세 줄 아이콘으로 메뉴를 여는 부품이다. 열 때 세 줄이 X로 바뀌는 움직임이 모핑이다." },
  ],
  prompts: {
    ko: "햄버거 메뉴 버튼을 누르면 세 줄 아이콘이 X로 모핑되게 해 줘. 위·아래 줄은 가운데로 모이며 45°·-45° 돌고, 가운데 줄은 투명해지게, 200ms. 버튼에는 aria-expanded를 붙이고, 움직임 줄이기 설정이면 바로 X로 바꿔 줘.",
    en: "Morph the hamburger icon into an X when the menu button is pressed: the top and bottom bars move to the center and rotate 45° and -45° while the middle bar fades out, over 200ms. Set aria-expanded on the button, and under prefers-reduced-motion swap to the X instantly.",
    wrong: [
      { text: "아이콘을 X로 바꿔 줘", why: "아이콘이 툭 바뀌는 교체만 나온다. 모양이 이어져 바뀌게 하려면 '모핑'이라고 말한다." },
      { text: "버튼이 바뀌는 애니메이션", slug: "crossfade", why: "두 아이콘을 겹쳐 투명도로 바꾸는 크로스페이드가 나오기 쉽다. 선이 움직여 다른 모양이 되면 모핑이다." },
    ],
  },
  anatomy: {
    markup: [
      "아이콘을 줄(span·SVG 선)로 나눠 각각 transform(옮기기·돌리기)과 opacity를 바꾼다.",
      "SVG 경로끼리 모양을 바꿀 때는 점 개수가 같은 경로 사이에서 d 값을 보간한다(이 사전의 설명).",
    ],
    aria: [
      "모양이 아니라 이름·상태가 바뀌어야 화면 낭독기가 안다 — aria-expanded(메뉴), aria-pressed(좋아요·팔로우), 또는 바뀐 버튼 글.",
      "움직임 줄이기 설정이면 모핑 없이 바로 바꾼다(이 사전의 설명).",
    ],
    keyboard: ["버튼이라 Enter·Space로 누른다. 이 사전의 체험은 '바꾸는 방식'에서 모핑과 즉시 교체를 비교한다."],
  },
  sources: [
    { title: "Nielsen Norman Group — The Role of Animation and Motion in UX", url: "https://www.nngroup.com/articles/animation-purpose-ux/" },
    { title: "Nielsen Norman Group — Executing UX Animations: Duration and Motion Characteristics", url: "https://www.nngroup.com/articles/animation-duration/" },
    { title: "UI-Patterns.com — Morphing Controls", url: "https://ui-patterns.com/patterns/morphing-controls" },
  ],
};

export default term;
