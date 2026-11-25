import type { Term } from "../schema";

const term: Term = {
  slug: "cubic-bezier",
  nameKo: "큐빅 베지어(사용자 지정 이징)",
  nameEn: "Cubic Bézier easing / Custom easing",
  category: "motion",
  subcategory: "easing",
  aliases: ["큐빅 베지어", "큐빅베지어", "베지어 곡선", "3차 베지어", "사용자 지정 이징", "커스텀 이징", "cubic-bezier()", "cubic-bezier", "cubic bezier", "custom easing", "bezier curve"],
  tagline: "조절점 두 개, 숫자 네 개로 직접 만드는 속도 곡선",
  summary:
    "조절점 두 개(P1·P2)의 좌표 숫자 네 개로 속도 곡선을 직접 정하는 CSS 함수 cubic-bezier(x1, y1, x2, y2). 시작점은 (0, 0), 끝점은 (1, 1)로 고정이고 가로(x)는 시간 진행, 세로(y)는 값 진행이다. x 두 개는 0~1 안이어야 하고 벗어나면 잘못된 값이 된다(W3C 명세). y는 0~1을 벗어날 수 있고, 그러면 값이 끝 상태를 지나쳤다 돌아와 '튕기는' 듯한 효과가 난다(MDN). ease·ease-in·ease-out·ease-in-out 키워드도 미리 정해 둔 큐빅 베지어다.",
  usage: [
    "키워드 곡선을 닮되 강조할 곳을 바꾸고 싶을 때 — web.dev(Paul Lewis·Sam Thorogood)의 예 cubic-bezier(0.465, 0.183, 0.153, 0.946)는 ease-in-out을 닮았지만 출발 부분이 짧고 끝의 감속이 길다.",
    "조절점을 읽는 법(web.dev): 첫 점이 오른쪽 아래면 느린 출발, 왼쪽 위면 빠른 출발. 둘째 점이 오른쪽 아래면 빠른 끝, 왼쪽 위면 느린 끝.",
    "디자인 시스템은 이름 붙인 곡선을 cubic-bezier 값으로 준다(머티리얼·카본·애틀래시안 — 표준 이징 항목). 닐슨 노먼 그룹은 CSS는 cubic-Bezier, iOS·안드로이드는 이름 붙인 곡선을 쓰니 개발 팀이 옮기기 쉬운 형식을 미리 맞추라고 한다.",
    "y를 넘겨도 색처럼 범위가 정해진 값은 잘린다 — rgb()의 255 넘는 값은 255로(MDN). 여러 번 튀는 탄성·바운스는 큐빅 베지어 하나로 어려워 web.dev는 자바스크립트 사용을 권했다(2014년 글). 지금은 linear() 함수로 점을 이어 흉내 낼 수도 있다(MDN, 스프링 항목).",
  ],
  confusables: [
    { slug: "spring", diff: "스프링은 감쇠·강성 같은 물리 값으로 움직여 여러 번 출렁일 수 있고, 중간에 다시 잡아도 속도가 이어진다. 큐빅 베지어는 시간에 묶인 곡선 하나라 y를 1보다 크게 해도 한 번 넘치는 정도까지만 흉내 낸다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "알림 카드가 오른쪽에서 들어오게 해 줘. translateX(100%)→0, 400ms, 이징은 cubic-bezier(0.22, 1, 0.36, 1)(빠르게 출발해 길게 감속). 움직임 줄이기 설정이면 이동 없이 투명도만 바꿔 줘.",
    en: "Slide the notification card in from the right: translateX(100%)→0 over 400ms with cubic-bezier(0.22, 1, 0.36, 1) (fast start, long deceleration). With prefers-reduced-motion, fade only, without movement.",
    wrong: [
      { text: "쫀득하게 튕기는 곡선으로", slug: "spring", why: "물리 기반 스프링이 나올 수 있다. 시간에 묶인 곡선 하나면 cubic-bezier 숫자 네 개를 직접 적는다." },
      { text: "ease보다 좀 더 부드럽게", why: "'부드럽게'는 사람마다 다르다. 원하는 곡선의 숫자(cubic-bezier 값)나 참고하는 디자인 시스템 곡선 이름을 함께 준다." },
    ],
  },
  anatomy: {
    markup: [
      "CSS: transition-timing-function: cubic-bezier(x1, y1, x2, y2). 곡선이 잘못되면(x가 0~1 밖) 그 속성 전체가 무시된다(MDN).",
      "자바스크립트: element.animate(frames, { duration: 400, easing: \"cubic-bezier(0.22, 1, 0.36, 1)\" }).",
    ],
    aria: ["곡선 자체에는 ARIA가 없다. 끝을 지나쳤다 돌아오는 곡선은 움직임 줄이기 설정에서 넘침 없는 곡선이나 투명도 변화로 바꾼다 — 이 사전의 설명."],
    keyboard: ["키 조작은 없다. 이 사전의 체험은 선택 상자로 곡선을 고르면 조절점과 곡선 그림이 바뀌고 공이 그 곡선으로 한 번 움직인다."],
  },
  sources: [
    { title: "MDN — cubic-bezier()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function/cubic-bezier" },
    { title: "MDN — <easing-function>", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function" },
    { title: "W3C — CSS Easing Functions Level 1", url: "https://www.w3.org/TR/css-easing-1/" },
    { title: "web.dev — Custom easing", url: "https://web.dev/articles/custom-easing" },
    { title: "Nielsen Norman Group — Executing UX Animations: Duration and Motion Characteristics", url: "https://www.nngroup.com/articles/animation-duration/" },
  ],
};

export default term;
