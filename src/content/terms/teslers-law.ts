import type { Term } from "../schema";

const term: Term = {
  slug: "teslers-law",
  nameKo: "테슬러의 법칙",
  nameEn: "Tesler's law",
  category: "ux-principles",
  subcategory: "ux-law",
  aliases: ["테슬러의 법칙", "테슬러 법칙", "Tesler's law", "복잡성 보존의 법칙", "law of conservation of complexity"],
  tagline: "줄일 수 없는 복잡성은 시스템이나 사용자가 떠안는다",
  summary:
    "어떤 시스템에든 더 줄일 수 없는 복잡성이 있다는 법칙. '복잡성 보존의 법칙'이라고도 한다(Laws of UX). 1980년대 중반 제록스 PARC에서 일한 래리 테슬러(Larry Tesler)가 정리했고, 댄 사퍼(Dan Saffer)의 책 『Designing for Interaction』에 실린 테슬러 인터뷰로 알려졌다. 테슬러 본인 사이트가 옮긴 원 정의(1984년경)는 '모든 애플리케이션에는 고유한, 더 줄일 수 없는 복잡성이 있다. 남은 질문은 누가 그것을 다루느냐 — 사용자인가, 애플리케이션 개발자인가, 플랫폼 개발자인가 — 다'(Larry Tesler). 그 복잡성은 없어지지 않으니 누가 떠안을지의 문제가 된다.",
  usage: [
    "테슬러의 주장: 대개는 엔지니어가 일주일 더 들여 애플리케이션의 복잡성을 줄이는 편이, 그 복잡성 때문에 수백만 사용자가 1분씩 더 쓰게 하는 것보다 낫다(Laws of UX).",
    "설계에서는(Laws of UX): 피할 수 없는 복잡성은 설계·개발 단계에서 최대한 시스템이 처리해 사용자의 짐을 덜고, 사람이 늘 합리적으로 움직인다고 가정하지 않으며, 도움말(예: 툴팁)을 쓰는 자리에서 바로 볼 수 있게 둔다. NN/g 영상의 제목도 '복잡성을 옮겨 UX를 단순하게(Shift Complexity to Simplify UX)'다.",
    "반론: 브루스 토그나치니(Bruce Tognazzini)는 사람들이 삶의 복잡성이 줄어드는 것에 저항해, 앱이 단순해지면 더 복잡한 일을 하기 시작한다고 본다(Laws of UX).",
    "예(이 사전의 설명): 우편번호 찾기로 주소를 채우거나 전화번호의 하이픈을 알아서 넣는 것은, 사라지지 않는 복잡성(정확한 주소·형식)을 사용자 대신 시스템이 떠안는 방법이다.",
  ],
  confusables: [
    { slug: "progressive-disclosure", diff: "점진적 공개는 덜 쓰는 기능을 뒤로 미뤄 '지금' 보이는 양을 줄이는 화면 패턴이고, 테슬러의 법칙은 그래도 남는 복잡성은 누군가 떠안아야 한다는 원리다. 접어 둔 복잡성은 없어진 것이 아니다 — 이 사전의 설명." },
    { slug: "default-effect", diff: "디폴트 효과는 사람들이 기본값을 그대로 두는 경향이고, 테슬러의 법칙은 복잡성을 누가 떠안느냐의 원리다. 알맞은 기본값은 결정 하나를 시스템이 대신 떠안는 방법이다 — 이 사전의 설명." },
    { slug: "occams-razor", diff: "오컴의 면도날은 필요 없는 가정·요소를 덜어 내라는 원리이고, 테슬러의 법칙은 덜어 낼 수 없는 복잡성이 남는다는 원리다. 덜 것은 덜고, 남은 것은 시스템이 떠안는다 — 이 사전의 설명." },
    { slug: "postels-law", diff: "포스텔의 법칙은 입력을 너그럽게 받고 내보내는 것은 엄격하게 하라는 원리다. 여러 형식의 입력을 받아 주는 것은 형식 맞추기라는 복잡성을 시스템이 떠안는 한 방법이다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "배송지 입력 폼에서 복잡성을 시스템이 떠안게 바꿔 줘. '주소 찾기'로 우편번호와 도로명 주소를 한 번에 채우고 상세 주소만 직접 적게 하고, 연락처는 숫자만 쳐도 하이픈을 알아서 넣어 줘. 지난번 배송지가 있으면 기본으로 채워 줘.",
    en: "Make the shipping form carry the complexity instead of the user: a 'Find address' lookup fills the postal code and street address in one go so only the detail line is typed, the phone field accepts bare digits and inserts hyphens itself, and the last used address is prefilled when there is one.",
    wrong: [
      { text: "고급 옵션을 '더 보기' 뒤로 접어 줘", slug: "progressive-disclosure", why: "보이는 양을 나누는 점진적 공개다. 복잡성 자체는 사용자에게 그대로 남는다." },
      { text: "칸을 다 빼서 이름만 받게 해 줘", why: "꼭 필요한 정보까지 빼면 복잡성이 다음 단계나 고객 문의로 옮겨 갈 뿐이다 — 이 사전의 설명." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 설계 원리다. 화면에서는 자동 채우기, 입력 형식 자동 맞춤, 알맞은 기본값, 쓰는 자리 옆 도움말로 나타난다.",
      "사용자 정보를 받는 칸에는 autocomplete 값(postal-code, street-address, tel 등)을 달아 브라우저가 채울 수 있게 한다.",
    ],
    aria: [
      "autocomplete로 칸의 목적을 밝히는 것은 WCAG 1.3.5(입력 목적 식별)의 방법이기도 하다.",
      "시스템이 채운 값도 보이는 라벨이 있는 칸에 넣어 사용자가 확인·고칠 수 있게 한다.",
    ],
    keyboard: ["'주소 찾기' 결과는 버튼 목록으로 두어 Tab·Enter로 고르게 하고, 고른 뒤에는 다음에 칠 칸(상세 주소)으로 초점을 옮긴다."],
  },
  sources: [
    { title: "Laws of UX — Tesler's Law", url: "https://lawsofux.com/teslers-law/" },
    { title: "Larry Tesler — The Law of Conservation of Complexity (Original Formulation, ca. 1984)", url: "https://www.nomodes.com/larry-tesler-consulting/complexity-law" },
    { title: "Nielsen Norman Group — Tesler's Law: Shift Complexity to Simplify UX (영상)", url: "https://www.nngroup.com/videos/teslers-law/" },
    { title: "W3C — Understanding SC 1.3.5: Identify Input Purpose", url: "https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html" },
    { title: "Wikipedia — Law of conservation of complexity (보조 읽을거리)", url: "https://en.wikipedia.org/wiki/Law_of_conservation_of_complexity" },
  ],
};

export default term;
