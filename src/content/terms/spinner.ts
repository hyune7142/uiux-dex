import type { Term } from "../schema";

const term: Term = {
  slug: "spinner",
  nameKo: "스피너",
  nameEn: "Spinner",
  category: "components",
  subcategory: "feedback",
  aliases: ["로딩 스피너", "로딩 아이콘", "뱅글뱅글", "빙글빙글 도는 거", "로더", "spinner", "loading spinner", "loader", "activity indicator", "loading indicator", "inline loading"],
  tagline: "언제 끝날지 모를 때 빙글 도는 '처리 중' 표시",
  summary:
    "얼마나 남았는지 모르는 작업이 진행 중임을 빙글 도는 원으로 보여 주는 표시. 끝을 모르는 '불확정' 진행 표시의 대표 모양이다. 몇 초 안의 기다림에 맞고, 길어지면 얼마나 남았는지 보여 주는 진행 막대가 낫다.",
  usage: [
    "버튼 저장·새로고침처럼 2~10초 안팎이고 남은 양을 알 수 없을 때(Nielsen Norman Group). 1초 안에 끝나면 아무것도 띄우지 않는다.",
    "10초를 넘거나 남은 양을 알면 진행 막대, 화면 전체 내용을 불러오면 스켈레톤이 낫다.",
    "돌기만 하면 멈춘 건지 알 수 없다 — '불러오는 중…' 글을 함께 두고 화면 낭독기에도 알린다.",
  ],
  confusables: [
    { slug: "spin", diff: "스핀은 도는 움직임 자체이고, 스피너는 그 움직임으로 '처리 중'을 알리는 부품(도는 원 + 알림 글)이다." },
    { slug: "linear", diff: "리니어는 빠르기가 변하지 않는 곡선이고, 스피너는 그렇게 계속 도는 '처리 중' 표시다. 플루언트 2는 리니어를 회전처럼 일정한 속도가 필요한 곳에 쓰라고 한다." },
    { slug: "skeleton", diff: "스켈레톤은 불러올 내용의 모양을 회색 틀로 먼저 보여 주고, 스피너는 모양 없이 도는 원 하나로 '처리 중'만 알린다." },
    { slug: "progress-bar", diff: "진행 막대는 몇 % 됐는지 채워 보여 줄 수 있고, 스피너는 끝을 모를 때 돌기만 한다." },
    { slug: "doherty-threshold", diff: "도허티 임계는 스피너가 필요 없을 만큼(약 0.4초 안쪽) 빨리 응답하자는 기준이고, 스피너는 그보다 늦을 때 기다림을 알리는 표시다." },
    { slug: "empty-state", diff: "빈 상태는 기다림이 끝나고 결과가 0개일 때 보이는 결과 화면이다. 스피너는 아직 기다리는 중이라는 표시다." },
    { slug: "circular-progress", diff: "원형 진행 표시는 고리가 0→100%로 채워져 얼마나 남았는지 알려 준다(확정). 스피너는 끝을 모를 때 돌기만 한다(불확정)." },
    { slug: "pull-to-refresh", diff: "당겨서 새로고침은 목록을 당겼다 놓는 몸짓과 새로 불러오기 전체다. 스피너는 그 불러오는 동안 띄울 수 있는 도는 표시 하나다." },
    { slug: "loading-state", diff: "로딩 상태는 버튼·영역이 일하는 중인 상태와 그 규칙이고, 스피너는 그때 쓰는 도는 표시(모양)다." },
  ],
  prompts: {
    ko: "'새로고침' 버튼을 누르면 목록 자리에 스피너와 '불러오는 중…' 글을 보여 줘. 감싼 영역은 role=\"status\"로 화면 낭독기에 알리고 목록에 aria-busy=\"true\", 움직임 줄이기 설정이면 회전을 멈추고 글만 보이게. 1초 안에 끝나면 스피너를 띄우지 마.",
    en: "When 'Refresh' is pressed, show a spinner with the text 'Loading…' in place of the list. Wrap it in role=\"status\" so screen readers announce it, set aria-busy=\"true\" on the list, stop the rotation under prefers-reduced-motion and keep only the text. Don't show the spinner if loading finishes within a second.",
    wrong: [
      { text: "로딩 화면 만들어 줘", slug: "skeleton", why: "회색 틀의 스켈레톤이 나올 수도, 화면 가득 가리는 로딩 창이 나올 수도 있다. 작은 원 표시면 스피너라고 말한다." },
      { text: "로딩 바 넣어 줘", slug: "progress-bar", why: "가로로 채워지는 진행 막대가 나온다." },
    ],
  },
  anatomy: {
    markup: ["회전하는 SVG 원(aria-hidden) + 보이는 글 '불러오는 중…'. 회전은 CSS transform: rotate 애니메이션.", "불러오는 영역에는 aria-busy=\"true\"를 두었다가 끝나면 뺀다."],
    aria: ["role=\"status\"(조용히 알리는 영역)로 '불러오는 중'·'다 불러왔어요'를 알린다(WCAG 4.1.3).", "prefers-reduced-motion이면 회전을 멈춘다. 끝없이 도는 움직임은 5초 넘으면 멈출 수 있어야 한다는 기준(2.2.2)도 참고."],
    keyboard: ["키 조작은 없다. 불러오는 동안 초점이 사라지지 않게 누른 버튼에 그대로 두거나, 다 불러오면 결과로 옮긴다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Progress Indicators Make a Slow System Less Insufferable", url: "https://www.nngroup.com/articles/progress-indicators/" },
    { title: "Material Design 3 — Progress indicators", url: "https://m3.material.io/components/progress-indicators/overview" },
    { title: "WCAG 2.2 — Understanding 4.1.3 Status Messages", url: "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html" },
    { title: "Apple HIG — Progress indicators", url: "https://developer.apple.com/design/human-interface-guidelines/progress-indicators" },
  ],
};

export default term;
