import type { Term } from "../schema";

const term: Term = {
  slug: "card-flip",
  nameKo: "카드 뒤집기",
  nameEn: "Card flip",
  category: "motion",
  subcategory: "transition",
  aliases: ["카드 플립", "뒤집기 전환", "뒷면 보기", "card flip", "flip card", "flip transition", "card flip animation", "backface-visibility"],
  tagline: "카드를 돌려 뒷면의 다른 내용을 보여 주기",
  summary:
    "카드가 뒤집히는 것처럼 돌아 앞면에서 뒷면 내용으로 바뀌는 전환. 안드로이드: 뷰를 보이고 숨길 때 흔한 세 가지 애니메이션은 리빌·크로스페이드·카드 뒤집기이며, '카드 뒤집기는 카드가 뒤집히는 모습을 흉내 내 내용의 보기를 바꾼다.' 애플 UIKit transitionFlipFromLeft: 뷰를 세로축을 중심으로 왼쪽에서 오른쪽으로 뒤집는 전환.",
  usage: [
    "같은 자리에서 앞·뒤 두 면의 정보를 오갈 때(예: 단어 카드의 뜻 보기).",
    "웹에서는 rotateY(180deg)와 backface-visibility: hidden으로 앞·뒷면을 겹쳐 만든다(이 사전의 설명).",
    "뒷면이 길면 뒤집기보다 펼치기·새 화면이 낫다. 움직임 줄이기 설정에서는 크로스페이드로 바꾼다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "layout-animation", diff: "FLIP 기법(레이아웃 애니메이션)은 First·Last·Invert·Play의 머리글자로, 자리가 바뀐 요소를 옛 자리에서 새 자리로 옮기는 기법이다. 카드 뒤집기는 카드를 3D로 돌려 뒷면을 보이는 효과 — 이름만 같다." },
    { slug: "crossfade", diff: "크로스페이드는 한 내용이 사라지며 다른 내용이 겹쳐 나타나는 전환(디졸브)이고, 카드 뒤집기는 카드를 돌려 뒷면으로 바꾼다. 안드로이드는 둘을 같은 글에서 나란히 다룬다." },
  ],
  prompts: {
    ko: "단어 카드를 누르면 세로축으로 0.4초 뒤집혀 뒷면의 뜻이 보이게 해 줘(rotateY 180도, 앞·뒷면 backface-visibility: hidden). 버튼으로 만들어 aria-pressed로 '뜻 보기' 상태를 알리고, 움직임 줄이기면 크로스페이드로 바꿔 줘.",
    en: "Flip the flashcard around its vertical axis in 0.4s to reveal the meaning on the back (rotateY 180deg, backface-visibility: hidden on both faces). Make it a button with aria-pressed for 'show meaning', and crossfade instead under reduced motion.",
    wrong: [
      { text: "카드에 플립 애니메이션 넣어 줘", slug: "layout-animation", why: "FLIP(자리 이동 기법)으로 알아들을 수 있다. 뒷면을 보이는 거면 '카드 뒤집기(rotateY)'라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["바깥 틀에 perspective, 안쪽에 transform-style: preserve-3d와 rotateY. 앞·뒷면 각각 backface-visibility: hidden(이 사전의 설명)."],
    aria: ["뒷면 내용도 화면 낭독기가 읽게 — 보이지 않는 면은 aria-hidden 또는 inert로 숨긴다(이 사전의 설명)."],
    keyboard: ["Enter·Space로 뒤집는다. 초점은 카드(버튼)에 그대로 둔다(이 사전의 설명)."],
  },
  sources: [
    { title: "Android Developers — Reveal or hide a view using animation (card flip)", url: "https://developer.android.com/develop/ui/views/animations/reveal-or-hide-view" },
    { title: "Apple Developer — transitionFlipFromLeft (UIView 애니메이션 옵션)", url: "https://developer.apple.com/documentation/uikit/uiview/animationoptions/transitionflipfromleft" },
  ],
};

export default term;
