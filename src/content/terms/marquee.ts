import type { Term } from "../schema";

const term: Term = {
  slug: "marquee",
  nameKo: "마키",
  nameEn: "Marquee",
  category: "motion",
  subcategory: "text-effect",
  aliases: ["마퀴", "마키", "marquee", "흐르는 글자", "흐르는 텍스트", "전광판 글자", "티커", "ticker", "무한 흐름 띠", "infinite scroll text", "<marquee>"],
  tagline: "글자·로고 띠가 옆으로 끝없이 흘러가는 효과",
  summary:
    "한 줄짜리 글자나 로고 띠가 옆으로 끊김 없이 계속 흘러가는 효과. 전광판·뉴스 속보 띠에서 온 표현으로, 랜딩 페이지의 고객사 로고 띠나 강조 문구에 흔하다. 옛 <marquee> 태그는 표준에서 빠졌으므로 CSS 애니메이션으로 만든다. 5초 넘게 저절로 움직이므로 멈춤 수단이 필수다(WCAG 2.2.2).",
  usage: [
    "고객사 로고 띠, 캠페인 문구처럼 '많다·살아 있다'는 분위기만 주면 되는 장식적 내용.",
    "꼭 읽어야 하는 정보(공지·가격)에는 쓰지 않는다 — 움직이는 글은 읽기 어렵고 놓친다.",
    "멈춤 버튼(또는 마우스 올리기·초점 시 멈춤)을 두고, 움직임 줄이기 설정이면 멈춘 채 보여 준다.",
  ],
  confusables: [
    { slug: "reduced-motion", diff: "움직임 줄이기는 기기 설정에 따라 움직임을 빼거나 바꾸는 것이다. 마키는 설정과 별개로, 저절로 시작해 5초 넘게 움직이면 멈춤·정지·숨기기 수단이 있어야 한다(WCAG 2.2.2)." },
    { slug: "linear", diff: "리니어는 같은 빠르기로 움직이게 하는 곡선이고, 마키는 그 곡선으로 글 띠가 계속 흘러가는 효과다 — 이 사전의 마키 체험도 linear." },
    { slug: "carousel", diff: "캐러셀은 한 장씩 넘기며 몇 번째인지 알리고 직접 넘길 수 있다. 마키는 한 줄 띠가 쉬지 않고 흘러가기만 한다." },
    { slug: "typing-effect", diff: "타이핑 효과는 글자가 제자리에서 한 자씩 써지고, 마키는 다 써진 글 띠가 옆으로 흘러간다." },
    { slug: "logo-wall", diff: "로고 띠는 고객사 로고를 모아 보이는 구역(무엇)이고, 마키는 그런 띠를 옆으로 끝없이 흘려보내는 움직임(어떻게)이다. 로고 띠의 기본은 멈춰 있는 줄이다." },
  ],
  prompts: {
    ko: "고객사 로고 8개를 마키 띠로 만들어 줘. 같은 목록을 두 번 이어 붙이고 translateX(0→-50%)를 20초 linear로 무한 반복해 끊김 없이. 두 번째 목록은 aria-hidden, 마우스를 올리거나 초점이 가면 멈추고, 옆에 '멈춤' 버튼(WCAG 2.2.2), 움직임 줄이기 설정이면 처음부터 멈춰 둬.",
    en: "Turn the 8 client logos into a marquee strip: duplicate the list, animate translateX(0 → -50%) linearly over 20s on an infinite loop for a seamless scroll. Mark the duplicate aria-hidden, pause on hover and focus, add a visible 'Pause' button (WCAG 2.2.2), and keep it still when prefers-reduced-motion is set.",
    wrong: [
      { text: "로고를 캐러셀로 돌려 줘", slug: "carousel", why: "한 장씩 넘어가는 슬라이드와 이전·다음 버튼이 나온다. 띠가 계속 흐르려면 '마키'라고 말한다." },
      { text: "<marquee> 태그 써 줘", why: "표준에서 빠진 옛 태그라 멈춤·속도 조절·움직임 줄이기 대응이 안 된다. CSS 애니메이션으로 만든다." },
    ],
  },
  anatomy: {
    markup: [
      "띠(overflow: hidden) 안에 같은 목록 두 벌 → 안쪽 줄을 translateX(0 → -50%) linear infinite로 움직이면 이음매가 없다.",
      "transform만 움직이고 left·margin은 움직이지 않는다(배치 재계산 없음).",
    ],
    aria: [
      "두 번째 벌은 aria-hidden=\"true\" — 화면 낭독기는 목록을 한 번만 읽는다. 흐르는 글이 아니라 멈춘 목록처럼 읽힌다.",
      "5초 넘게 움직이므로 멈춤 수단 필수(WCAG 2.2.2). prefers-reduced-motion: reduce면 animation: none.",
      "ARIA role=\"marquee\"는 시세처럼 계속 바뀌는 정보용이다 — 장식 띠에는 쓰지 않는다.",
    ],
    keyboard: ["멈춤 버튼은 Tab으로 닿고 Enter·Space로 멈추고 다시 흐르게 한다. 띠 안 링크에 초점이 가면 흐름을 멈춘다."],
  },
  sources: [
    { title: "WCAG 2.2 — Understanding 2.2.2 Pause, Stop, Hide", url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html" },
    { title: "MDN — <marquee> (Deprecated)", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/marquee" },
    { title: "WAI-ARIA 1.2 — marquee role", url: "https://www.w3.org/TR/wai-aria-1.2/#marquee" },
    { title: "MDN — prefers-reduced-motion", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion" },
  ],
};

export default term;
