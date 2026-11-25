import type { Term } from "../schema";

const term: Term = {
  slug: "fade-in",
  nameKo: "페이드 인",
  nameEn: "Fade in",
  category: "motion",
  subcategory: "enter-exit",
  aliases: ["페이드인", "서서히 나타나기", "fade in", "fade-in", "fadeIn", "opacity 전환", "디졸브"],
  tagline: "제자리에서 투명도만 바뀌며 나타나는 등장",
  summary: "요소가 제자리에서 투명한 상태부터 서서히 보이게 되는 등장 효과. 움직임이 없어 가장 차분하고, 움직임 줄이기 설정에서도 쓸 수 있다.",
  usage: [
    "그림·내용이 불러와진 뒤 갑자기 '툭' 나타나지 않게 할 때.",
    "겹침 창의 어두운 배경처럼 위치는 그대로이고 존재만 알릴 때.",
    "짧게(150~300ms). 길면 느리게 느껴진다.",
  ],
  confusables: [
    { slug: "scale-in", diff: "스케일 인은 투명도와 함께 크기가 바뀐다(예: 95%→100%). 페이드 인은 제자리에서 투명도만 바뀐다." },
    { slug: "fade-up", diff: "페이드 인은 투명도만 바뀌고, 페이드 업은 투명도와 함께 아래에서 조금 올라온다." },
    { slug: "slide-up", diff: "페이드 인은 제자리에서 나타나고, 슬라이드 업은 투명도 변화 없이 아래에서 밀려 들어온다." },
    { slug: "stagger", diff: "페이드 인은 효과 이름, 스태거는 여러 요소를 시간차로 차례 등장시키는 순서 규칙이다." },
    { slug: "ease-in", diff: "이즈 인은 '어떤 속도로' 움직이나(천천히 출발해 빨라짐)를 말하는 곡선이고, 페이드 인은 '나타나는' 효과 이름이다. '인'이 같아 헷갈린다." },
    { slug: "fade-out", diff: "페이드 아웃은 같은 opacity를 반대로(보임 → 투명) 움직여 사라진다." },
    { slug: "crossfade", diff: "크로스페이드는 이전 것이 사라지는 동안 새 것이 같은 자리에서 페이드 인해 '바뀐다'. 페이드 인은 나타나기만 한다." },
  ],
  prompts: {
    ko: "상품 사진이 불러와지면 페이드 인으로 나타나게 해 줘. 위치는 그대로, opacity 0→1, 250ms, ease-out. 움직임 줄이기 설정이어도 투명도 변화는 짧게 유지해도 돼.",
    en: "Fade product photos in once they load: no movement, opacity 0→1 over 250ms with ease-out. Keeping the short opacity change is fine even with prefers-reduced-motion.",
    wrong: [
      { text: "부드럽게 나타나게", slug: "fade-up", why: "위로 올라오는 페이드 업이 붙기 쉽다. 제자리면 '페이드 인, 이동 없음'이라고 말한다." },
      { text: "스르륵 나오게 해 줘", slug: "slide-up", why: "밀려 들어오는 슬라이드가 나올 수 있다." },
    ],
  },
  anatomy: {
    markup: ["opacity만 움직인다 — 화면 배치를 다시 계산하지 않아 가장 가볍다.", "visibility·display를 바꿔 숨기면 전환이 안 보이니 opacity로."],
    aria: ["ARIA 속성은 필요 없다. 투명한 동안에도 화면 낭독기는 읽으므로, 숨겨야 하는 내용이면 따로 처리한다."],
    keyboard: ["키 조작은 없다. 투명한 상태의 요소가 초점을 받지 않게 한다."],
  },
  sources: [
    { title: "MDN — Web Animations API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API" },
    { title: "Nielsen Norman Group — Executing UX Animations: Duration and Motion Characteristics", url: "https://www.nngroup.com/articles/animation-duration/" },
    { title: "MDN — prefers-reduced-motion", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion" },
  ],
};

export default term;
