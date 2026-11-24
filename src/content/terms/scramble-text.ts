import type { Term } from "../schema";

const term: Term = {
  slug: "scramble-text",
  nameKo: "스크램블 텍스트",
  nameEn: "Scramble text",
  category: "motion",
  subcategory: "text-effect",
  aliases: ["스크램블", "글자 뒤섞임 효과", "텍스트 스크램블", "해독 효과", "디코딩 효과", "글자 섞이며 나타나기", "scramble", "text scramble", "scramble text", "decode effect", "decrypt effect", "shuffle text"],
  tagline: "뒤섞인 글자가 하나씩 제 글자로 맞춰지는 효과",
  summary:
    "제목 자리에 아무 글자·기호가 빠르게 바뀌며 깜빡이다가, 앞에서부터 한 자씩 진짜 글자로 확정되는 효과. 영화 속 암호 해독 화면처럼 '맞춰지는 중'이라는 기술적인 느낌을 준다. 글자 수는 처음부터 같고 내용만 뒤섞여 있다가 풀린다는 점이 타이핑 효과(글자가 하나씩 늘어남)와 다르다. 마우스를 올릴 때 메뉴 이름을 한 번 섞는 장식으로도 쓴다.",
  usage: [
    "포트폴리오·기술 제품의 짧은 제목, 숫자·코드 같은 한 줄에. 긴 문장에는 쓰지 않는다 — 다 풀릴 때까지 읽을 수 없다.",
    "0.5~1.5초 안에 끝낸다. 반복하거나 5초 넘게 계속 섞이면 멈춤 수단이 필요하다(WCAG 2.2.2).",
    "화면 낭독기에는 완성된 글만 한 번 읽히게 하고, 움직임 줄이기 설정이면 처음부터 완성된 글을 보인다.",
  ],
  confusables: [
    { slug: "typing-effect", diff: "타이핑 효과는 빈자리에서 글자가 하나씩 늘어나며 써진다. 스크램블은 글자 수가 처음부터 다 있고, 뒤섞인 글자가 제 글자로 하나씩 풀린다." },
    { slug: "count-up", diff: "카운트 업은 숫자가 작은 값부터 순서대로 올라간다. 스크램블은 아무 글자가 무작위로 바뀌다가 답으로 확정된다 — 숫자에 쓰면 '돌아가는 슬롯' 같은 느낌이다." },
  ],
  prompts: {
    ko: "히어로 제목에 스크램블 텍스트 효과를 넣어 줘. 처음엔 같은 글자 수의 무작위 영문·기호가 빠르게 바뀌다가 1초 동안 왼쪽부터 한 자씩 진짜 글자로 확정. 움직이는 글자는 aria-hidden, 완성된 제목은 화면 낭독기용 글로 한 번, 움직임 줄이기 설정이면 처음부터 완성된 제목.",
    en: "Add a scramble text effect to the hero headline: start with random letters and symbols of the same length that change rapidly, then lock in the real characters left to right over 1 second. Mark the animating text aria-hidden, expose the final headline once as screen-reader text, and under prefers-reduced-motion show the final headline immediately.",
    wrong: [
      { text: "제목이 한 글자씩 나오게", slug: "typing-effect", why: "빈자리에 한 자씩 써지는 타이핑 효과가 나온다. 뒤섞였다 풀리면 '스크램블'이나 '디코딩 효과'라고 말한다." },
      { text: "글리치 효과 넣어 줘", why: "화면이 찢어지고 색이 어긋나는 '글리치'가 나온다. 글자가 무작위로 바뀌다 맞춰지는 것은 스크램블이다." },
    ],
  },
  anatomy: {
    markup: [
      "requestAnimationFrame마다 진행률 p를 구해 앞의 p × 글자 수만큼은 제 글자, 나머지 자리는 무작위 글자로 다시 쓴다(textContent).",
      "글 폭이 흔들리지 않게 고정폭 글꼴(font-variant-numeric: tabular-nums·monospace)을 쓰거나, 한글 자리는 한글 음절끼리만 바꾼다.",
    ],
    aria: [
      "바뀌는 글자는 aria-hidden=\"true\", 완성된 글은 화면 낭독기용 글(sr-only)로 — 무작위 글자가 읽히지 않게.",
      "prefers-reduced-motion: reduce면 완성된 글을 바로 보인다(WCAG 2.3.3). 1초에 3번 넘게 크게 깜빡이는 밝은 면이 생기지 않게 한다(WCAG 2.3.1).",
    ],
    keyboard: ["키 조작은 없다. 반복하는 경우 멈춤 버튼을 Tab으로 닿게 둔다."],
  },
  sources: [
    { title: "MDN — aria-hidden", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-hidden" },
    { title: "WCAG 2.2 — Understanding 2.2.2 Pause, Stop, Hide", url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html" },
    { title: "WCAG 2.2 — Understanding 2.3.3 Animation from Interactions", url: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html" },
    { title: "MDN — prefers-reduced-motion", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion" },
  ],
};

export default term;
