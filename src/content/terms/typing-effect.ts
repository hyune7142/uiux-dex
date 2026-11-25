import type { Term } from "../schema";

const term: Term = {
  slug: "typing-effect",
  nameKo: "타이핑 효과",
  nameEn: "Typing effect",
  category: "motion",
  subcategory: "text-effect",
  aliases: ["타자기 효과", "타이핑 애니메이션", "글자 써지는 효과", "한 글자씩 나타나기", "typing effect", "typewriter effect", "typewriter", "typing animation", "타이프라이터"],
  tagline: "글자가 한 자씩 써지며 나타나는 타자기 효과",
  summary:
    "글이 왼쪽부터 한 글자씩 써지며 나타나고, 끝에 깜빡이는 글자 표시(커서)가 붙는 효과. 타자기·채팅 답변처럼 '지금 쓰고 있다'는 느낌을 준다. 히어로 제목에서 '디자이너를 위한 / 개발자를 위한'처럼 단어를 바꿔 쓰는 데 흔하다. 화면 낭독기에는 한 글자씩이 아니라 완성된 문장이 한 번에 읽혀야 한다.",
  usage: [
    "히어로 제목의 바뀌는 단어 하나, AI 답변처럼 '쓰는 중'이 뜻을 가질 때.",
    "긴 글에는 쓰지 않는다 — 다 써질 때까지 기다리게 된다. 한 글자 30~60ms, 한 문장 2초 안쪽.",
    "단어를 계속 바꿔 쓰거나 커서가 5초 넘게 깜빡이면 멈춤 수단이 필요하다(WCAG 2.2.2). 움직임 줄이기 설정이면 완성된 글을 바로.",
  ],
  confusables: [
    { slug: "step-easing", diff: "스텝 이징은 시간을 칸으로 나눠 뚝뚝 건너뛰게 하는 곡선이고, 타이핑 효과는 글자가 한 자씩 써지는 결과다. CSS로는 steps(글자 수)로 만들 수 있다 — 이 사전의 설명." },
    { slug: "marquee", diff: "마키는 다 써진 글 띠가 옆으로 흘러가고, 타이핑 효과는 제자리에서 글자가 한 자씩 써진다." },
    { slug: "count-up", diff: "카운트 업은 같은 자리의 숫자 값이 올라가고, 타이핑 효과는 글자 수가 늘어나며 문장이 완성된다." },
    { slug: "scramble-text", diff: "스크램블은 글자 수가 처음부터 다 있고 뒤섞인 글자가 제 글자로 풀린다. 타이핑 효과는 빈자리에 한 자씩 늘어난다." },
  ],
  prompts: {
    ko: "히어로 제목 끝의 '디자이너를 위한' 부분에 타이핑 효과를 넣어 줘. 글자당 60ms로 한 자씩 써지고 끝에 깜빡이는 커서. 움직이는 글자와 커서는 aria-hidden, 완성된 문장은 화면 낭독기용 글로 한 번만, 움직임 줄이기 설정이면 처음부터 다 써진 글을 보여 주고 커서도 깜빡이지 않게.",
    en: "Add a typing effect to the 'for designers' part of the hero headline: reveal one character every 60ms with a blinking caret at the end. Mark the animating text and caret aria-hidden, expose the complete sentence once as screen-reader text, and under prefers-reduced-motion show the full text immediately without blinking.",
    wrong: [
      { text: "제목이 흘러가게 해 줘", slug: "marquee", why: "글 띠가 옆으로 계속 흘러가는 마키가 나온다. 한 자씩 써지려면 '타이핑 효과'라고 말한다." },
      { text: "제목이 서서히 나타나게", slug: "fade-in", why: "문장 전체가 투명도로 한꺼번에 나타난다. 글자 단위로 써지는 게 아니다." },
    ],
  },
  anatomy: {
    markup: [
      "자바스크립트: 타이머·requestAnimationFrame으로 보여 줄 글자 수를 늘린다(한글은 조합 전 자모가 아닌 완성 글자 단위).",
      "CSS만: 고정폭 글꼴 + width를 ch 단위로 steps(글자 수) 애니메이션. 커서는 border-right 깜빡임.",
    ],
    aria: [
      "써지는 글자와 커서는 aria-hidden=\"true\", 완성된 문장은 화면 낭독기용 글(sr-only)로 한 번 — 한 자씩 읽히지 않는다.",
      "prefers-reduced-motion: reduce면 완성된 글을 바로 보이고 커서 깜빡임도 끈다(WCAG 2.2.2·2.3.3).",
    ],
    keyboard: ["키 조작은 없다. 계속 반복되는 타이핑이면 멈춤 버튼을 Tab으로 닿게 둔다."],
  },
  sources: [
    { title: "MDN — <easing-function> (steps())", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function" },
    { title: "MDN — aria-hidden", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-hidden" },
    { title: "WCAG 2.2 — Understanding 2.2.2 Pause, Stop, Hide", url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html" },
    { title: "MDN — prefers-reduced-motion", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion" },
  ],
};

export default term;
