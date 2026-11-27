import type { Term } from "../schema";

const term: Term = {
  slug: "shake",
  nameKo: "흔들기",
  nameEn: "Shake (wiggle)",
  category: "motion",
  subcategory: "feedback-motion",
  aliases: ["셰이크", "흔들림 효과", "좌우 흔들기", "도리도리", "shake", "shake animation", "wiggle", "jiggle"],
  tagline: "좌우로 짧게 떨어 '여기 문제 있어요'를 알림",
  summary:
    "요소가 제자리에서 좌우로 짧게 떨리는 움직임. 클라우드스케이프(AWS): 오류가 나면 작은 흔들림이 경고로 주의를 끈다 — 폼 필드의 오류 상태에서 좌우 5px, 165ms. 닐슨 노먼 그룹: iOS 홈 화면에서 앱 아이콘을 길게 누르면 시스템이 모든 앱을 살짝 흔들어, 다음 동작(지우기·옮기기)을 기다리고 있음을 알린다. 애플 SF Symbols의 Wiggle은 방향 축을 따라 앞뒤로 움직여, 놓치기 쉬운 변화나 행동 유도를 강조한다.",
  usage: [
    "오류: 틀린 입력칸·비밀번호 상자를 짧게 흔들어 눈을 끈다(클라우드스케이프). 흔들기만으로 알리지 말고 오류 글을 함께 둔다(이 사전의 설명).",
    "편집 모드: 지금 옮기거나 지울 수 있는 상태임을 알린다(닐슨 노먼 그룹 iOS 예).",
    "짧게 한 번 — 오래·반복 흔들면 방해가 된다. 움직임 줄이기 설정에서는 빼고 색·글로만 알린다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "bounce", diff: "바운스는 목표에 닿아 위아래로 튀는 속도 곡선이고, 흔들기는 제자리에서 좌우로 떠는 움직임이다." },
    { slug: "inline-error", diff: "인라인 오류 메시지는 무엇이 틀렸는지 칸 옆에 쓰는 글이고, 흔들기는 그 칸에 눈을 끄는 움직임이다. 흔들기만으로는 무엇이 틀렸는지 알 수 없다." },
    { slug: "microinteraction", diff: "마이크로인터랙션은 계기·규칙·반응을 갖춘 작은 상호작용 전체이고, 흔들기는 그 반응으로 쓰이는 움직임 하나다 — 닐슨 노먼 그룹은 iOS 아이콘 흔들기를 마이크로인터랙션 예로 든다." },
  ],
  prompts: {
    ko: "로그인 실패 때 비밀번호 칸을 좌우 5px로 165ms 동안 한 번 흔들어 줘. 흔들기와 함께 칸 아래 '비밀번호가 맞지 않아요' 오류 글을 aria-describedby로 이어 주고, 움직임 줄이기면 흔들지 말고 글만 보여 줘.",
    en: "On login failure, shake the password field once, 5px each side for 165ms. Pair it with an inline error 'Incorrect password' linked via aria-describedby, and skip the shake under reduced motion.",
    wrong: [
      { text: "틀리면 칸이 통통 튀게 해 줘", slug: "bounce", why: "위아래로 튀는 바운스가 나와 '성공'처럼 보일 수 있다. 오류 표시는 '좌우 흔들기(shake)'라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["@keyframes로 translateX(-5px ↔ 5px)를 짧게 오가고 0으로 끝낸다. 오류 글은 따로 둔다(이 사전의 설명)."],
    aria: ["흔들기는 화면 낭독기에 전해지지 않는다 — aria-invalid와 오류 글로 알린다(이 사전의 설명)."],
    keyboard: ["흔든 뒤 초점은 틀린 칸에 둔다(이 사전의 설명)."],
  },
  sources: [
    { title: "Cloudscape Design System — Motion (State transitions: Getting an error)", url: "https://cloudscape.design/foundation/visual-foundation/motion/" },
    { title: "Nielsen Norman Group — Microinteractions in User Experience", url: "https://www.nngroup.com/articles/microinteractions/" },
    { title: "Apple HIG — SF Symbols (Animations: Wiggle)", url: "https://developer.apple.com/design/human-interface-guidelines/sf-symbols" },
  ],
};

export default term;
