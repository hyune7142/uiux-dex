import type { Term } from "../schema";

const term: Term = {
  slug: "microinteraction",
  nameKo: "마이크로인터랙션",
  nameEn: "Microinteraction",
  category: "motion",
  subcategory: "feedback-motion",
  aliases: ["마이크로 인터랙션", "미세 상호작용", "작은 반응 애니메이션", "microinteraction", "micro-interaction", "microinteractions", "micro interaction"],
  tagline: "누름 같은 작은 계기에 바로 돌아오는 작은 반응",
  summary:
    "하나의 계기(트리거)에 좁게 맞춘 작은 반응(피드백)이 짝을 이루는 상호작용. 닐슨 노먼 그룹의 정의: 트리거는 사용자의 행동이거나 시스템 상태의 바뀜이고, 피드백은 그 트리거에 좁게 맞춘 반응으로 화면의 작고 맥락에 맞는(대개 눈에 보이는) 변화로 전해진다. 늘 화면에 있는 정적인 요소나 여러 행동으로 이뤄진 흐름은 마이크로인터랙션이 아니다. 카본은 버튼 상태·드롭다운·추가 정보 펼치기 같은 마이크로인터랙션을 생산적 모션으로 설계했다고 적는다.",
  table: {
    head: ["요소", "마이크로인터랙션인가 (닐슨 노먼 그룹 표)", "까닭"],
    rows: [
      ["스크롤 막대", "예", "사용자가 일으킴 — 쪽 안 자리 바뀜을 보여 줌"],
      ["당겨서 새로고침", "예", "사용자가 일으킴 — 행동에 대한 시각 피드백"],
      ["버튼", "경우에 따라", "눌러도 피드백이 없으면 아니다"],
      ["GIF 그림", "아니오", "시스템도 사용자도 일으키지 않음"],
      ["동영상 플레이어", "아니오", "기능이다 — 안의 음량 조절은 마이크로인터랙션"],
    ],
  },
  usage: [
    "좋아요·즐겨찾기 누름, 토글 켜기, 복사 완료, 당겨서 새로고침처럼 한 번의 행동에 대한 즉각적인 반응.",
    "닐슨 노먼 그룹: 마이크로인터랙션은 시스템 상태를 보여 주고, 실수를 막고, 브랜드를 전한다. 화면 조작으로 일어나면 피드백은 대개 그 트리거 가까이에 둔다.",
    "카본 지속 시간 토큰: duration-fast-01(70ms)은 버튼·토글 같은 마이크로인터랙션, duration-fast-02(110ms)는 페이드 같은 마이크로인터랙션.",
    "시간: 카본 점검표는 마이크로인터랙션이 90–120ms 고정 시간 안에 있는지, 사용자 입력에 ease-out을 쓰는지 묻는다. 닐슨 노먼 그룹은 체크박스·토글 같은 단순한 피드백을 약 100ms로 둔다. 애틀래시안은 작은 요소(호버 상태·마이크로인터랙션)는 빠르고 절제되게 하라고 한다.",
  ],
  confusables: [
    { slug: "toggle", diff: "토글은 부품이고, 마이크로인터랙션은 그 토글을 눌렀을 때 손잡이가 미끄러지며 색이 바뀌는 것 같은 '계기 → 반응' 한 쌍이다. 닐슨 노먼 그룹은 머티리얼 디자인의 토글 스위치를 약 100ms 마이크로인터랙션 예로 든다." },
    { slug: "icon-button", diff: "아이콘 버튼은 부품이다. 좋아요(♥) 아이콘 버튼을 눌렀을 때 하트가 차오르며 살짝 커지는 반응이 마이크로인터랙션이다 — 누름에 피드백이 없으면 마이크로인터랙션이 아니다(닐슨 노먼 그룹)." },
    { slug: "shake", diff: "흔들기는 마이크로인터랙션의 반응으로 쓰이는 움직임 하나다 — 닐슨 노먼 그룹은 iOS 아이콘 흔들기를 예로 든다." },
    { slug: "secondary-action", diff: "보조 동작은 주 동작에 곁들여 그것을 받쳐 주는 움직임이고, 마이크로인터랙션은 계기와 피드백 한 쌍이다. 체크 표시가 피드백이라면 둘레로 퍼지는 반짝임이 보조 동작이다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "좋아요 하트 버튼에 마이크로인터랙션을 넣어 줘. 누르면 하트가 채워지며 scale 1→1.2→1로 120ms, ease-out, 숫자는 바로 +1. 버튼에는 aria-pressed를 두고, 움직임 줄이기 설정이면 크기 변화 없이 색만 바뀌게.",
    en: "Add a microinteraction to the like (heart) button: on press the heart fills and scales 1→1.2→1 over 120ms, ease-out, and the count goes up by one immediately. Use aria-pressed on the button, and under prefers-reduced-motion change only the colour without scaling.",
    wrong: [
      { text: "좋아요 버튼에 화려한 애니메이션", why: "화면을 가로지르는 폭죽 같은 긴 효과가 나와 매번 기다리게 만든다. 트리거 가까이, 짧게(100ms 안팎) 반응하는 '마이크로인터랙션'이라고 말한다." },
      { text: "좋아요 누르면 알림 띄워 줘", slug: "toast", why: "화면 구석에 토스트가 따로 뜬다. 누른 버튼 자체가 바로 반응하게 하려면 마이크로인터랙션을 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "트리거(버튼 누름·상태 바뀜) → 규칙 → 피드백(색·크기·아이콘 바뀜)을 한 요소 안에서. 피드백은 transform·opacity·색으로 짧게.",
      "상태는 움직임이 아니라 속성으로 남긴다 — aria-pressed·aria-checked(이 사전의 설명).",
    ],
    aria: [
      "켜고 끄는 아이콘 버튼은 aria-pressed, 스위치는 role=\"switch\"와 aria-checked. 움직임 줄이기 설정이면 크기 변화를 뺀다(이 사전의 설명).",
    ],
    keyboard: ["버튼이라 Enter·Space로 누른다. 이 사전의 체험은 '반응 시간'을 바꿔 70ms·100ms와 느린 반응을 비교한다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Microinteractions in User Experience", url: "https://www.nngroup.com/articles/microinteractions/" },
    { title: "Nielsen Norman Group — Executing UX Animations: Duration and Motion Characteristics", url: "https://www.nngroup.com/articles/animation-duration/" },
    { title: "Carbon Design System — Motion overview", url: "https://carbondesignsystem.com/building-blocks/foundations/motion/overview/" },
    { title: "Atlassian Design — Motion", url: "https://atlassian.design/foundations/motion" },
  ],
};

export default term;
