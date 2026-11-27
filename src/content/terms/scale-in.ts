import type { Term } from "../schema";

const term: Term = {
  slug: "scale-in",
  nameKo: "스케일 인·아웃(확대 등장)",
  nameEn: "Scale in / out",
  category: "motion",
  subcategory: "enter-exit",
  aliases: ["스케일 인", "스케일 아웃", "확대 등장", "커지며 나타나기", "줌 인 등장", "scale in", "scale out", "scale-in", "scale-out", "scale.in", "scale.out"],
  tagline: "조금 작은(또는 큰) 크기에서 제 크기로 커지며 나타남",
  summary:
    "요소가 제 크기보다 조금 작은(또는 큰) 크기에서 제 크기가 되며 나타나고(스케일 인), 사라질 때는 조금 줄며 사라지는(스케일 아웃) 등장·퇴장 효과. 애틀래시안은 스케일을 '커지며 강조하기 또는 줄며 닫기'로 설명하고 모달·스포트라이트가 들어올 때 95→100%, 나갈 때 100→95% 키프레임을 쓴다. 머티리얼 디자인 2의 'Fade' 패턴은 대화 상자·메뉴·스낵바가 들어올 때 페이드와 함께 80%→100%로 커지고 나갈 때는 페이드만 한다. 0%가 아니라 80%에서 시작하는 것은 전환에 지나친 눈길이 가지 않게 하려는 것이라고 적는다.",
  table: {
    head: ["출처", "들어올 때", "나갈 때"],
    rows: [
      ["애틀래시안", "95% → 100% (모달·스포트라이트)", "100% → 95%"],
      ["머티리얼 디자인 2 (Fade)", "투명도 + 80% → 100%", "투명도만"],
      ["머티리얼 디자인 3", "iOS: 고르게 커지며 들어옴. 안드로이드: x·y축으로 펼침(스케일·z축 움직임은 고도(깊이) 바뀜을 뜻해 피함)", "iOS: 페이드 아웃"],
      ["web.dev (Paul Lewis, 2014)", "115% → 100% — 화면에 살짝 '내려앉는' 느낌, 0.3초", "같은 곡선으로 0.1초"],
    ],
  },
  usage: [
    "가운데 뜨는 모달·대화 상자·메뉴·팝오버처럼 화면 경계 안에서 나타나는 요소(머티리얼 디자인 2·애틀래시안).",
    "애틀래시안: 제자리에서 바뀌는(자리 옮김·크기 바꿈) 요소에는 ease-in-out을 쓴다.",
    "닐슨 노먼 그룹은 확대(zoom in)·축소(zoom out) 애니메이션이 정보 구조에서 더 깊이 들어가는지 위로 나오는지 알려 줄 수 있다고 설명한다(iOS 사진 앱의 연·월·일).",
    "MDN은 큰 물체를 확대하거나 옮기는 애니메이션이 전정 장애가 있는 사람에게 불편을 줄 수 있다고 적는다 — 움직임 줄이기 설정이면 크기 변화 없이 투명도만.",
    "클라우드스케이프: 크기를 키우며 들여오는 움직임은 움직이는 대상에 주의를 끈다 — 모달은 커지며 나타난다.",
  ],
  confusables: [
    { slug: "modal", diff: "모달은 뒤를 막는 창(부품)이고, 스케일 인은 그 창이 커지며 나타나는 움직임이다. 애틀래시안·머티리얼 디자인 2가 모달·대화 상자 등장에 쓴다." },
    { slug: "popover", diff: "팝오버는 누른 요소 옆에 뜨는 작은 창이다. 스케일 인으로 열 때는 화면 가운데가 아니라 누른 요소 쪽에서 커지게 한다(transform-origin — 이 사전의 설명)." },
    { slug: "fade-in", diff: "페이드 인은 제자리에서 투명도만 바뀐다. 스케일 인은 크기가 함께 바뀐다(대개 투명도와 함께)." },
  ],
  prompts: {
    ko: "확인 창이 열릴 때 스케일 인으로 나타나게 해 줘. opacity 0→1과 scale 0.95→1을 함께 250ms 감속 곡선, 닫을 때는 scale 1→0.95와 opacity 1→0을 200ms로 더 짧게. 움직임 줄이기 설정이면 크기 변화 없이 투명도만.",
    en: "Open the confirmation dialog with a scale-in: animate opacity 0→1 and scale 0.95→1 together over 250ms with a decelerating curve; on close, scale 1→0.95 and fade out over a shorter 200ms. Under prefers-reduced-motion keep only the fade.",
    wrong: [
      { text: "창이 툭 튀어나오게", slug: "spring", why: "목표를 지나쳤다 돌아오는 튕김이 붙기 쉽다. 작은 크기에서 제 크기로 조용히 커지면 '스케일 인'이다." },
      { text: "확대되며 나오게", why: "0%에서 커지는 과한 줌이 나오기 쉽다. 시작 크기(95%·80%)를 숫자로 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "opacity와 transform: scale()만 움직인다(width·height를 움직이면 매 프레임 배치를 다시 계산한다 — 애틀래시안).",
      "커지는 기준점은 transform-origin — 팝오버·메뉴는 누른 요소 쪽(이 사전의 설명).",
    ],
    aria: ["효과 자체엔 ARIA가 없다. 창이면 role=\"dialog\"와 초점 옮기기는 애니메이션이 시작할 때 한다(애틀래시안: 초점·낭독 알림은 애니메이션 시작 때)."],
    keyboard: ["키 조작은 없다. 이 사전의 체험은 '시작 크기'에서 출처별 값(95%·80%·115%)과 비교용 0%, 나가기(100→95%)를 고른다."],
  },
  sources: [
    { title: "Atlassian Design — Applying motion", url: "https://atlassian.design/foundations/motion/applying-motion" },
    { title: "Material Design 2 — The motion system (Fade)", url: "https://m2.material.io/design/motion/the-motion-system.html" },
    { title: "Material Design 3 — Transition patterns", url: "https://m3.material.io/styles/motion/transitions/transition-patterns" },
    { title: "web.dev — Animating modal views", url: "https://web.dev/articles/animating-modal-views" },
    { title: "Nielsen Norman Group — The Role of Animation and Motion in UX", url: "https://www.nngroup.com/articles/animation-purpose-ux/" },
    { title: "MDN — prefers-reduced-motion", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion" },
    { title: "Cloudscape Design System — Motion", url: "https://cloudscape.design/foundation/visual-foundation/motion/" },
  ],
};

export default term;
