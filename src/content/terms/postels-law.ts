import type { Term } from "../schema";

const term: Term = {
  slug: "postels-law",
  nameKo: "포스텔의 법칙",
  nameEn: "Postel's law",
  category: "ux-principles",
  subcategory: "ux-law",
  aliases: ["포스텔 법칙", "견고성 원칙", "강건성 원칙", "Postel's law", "robustness principle", "be liberal in what you accept"],
  tagline: "받을 때는 너그럽게, 내보낼 때는 엄격하게",
  summary:
    "'받는 것은 너그럽게, 보내는 것은 엄격하게(Be liberal in what you accept, and conservative in what you send)'라는 원칙. 견고성 원칙(Robustness Principle)이라고도 한다(Laws of UX). 인터넷 초기 개척자 존 포스텔(Jon Postel)이 1980년 1월 IP 명세(RFC 760)와 TCP 명세(RFC 761)에 적었다 — IAB의 RFC 9413은 RFC 시리즈에서 가장 이른 형태를 IP 명세(RFC 760)의 '구현은 보내는 동작은 보수적으로, 받는 동작은 너그럽게 해야 한다'로 든다. TCP 명세(RFC 761)의 문장은 'TCP 구현은 견고성의 일반 원칙을 따라야 한다: 하는 일은 보수적으로, 남에게서 받는 것은 너그럽게.' Laws of UX는 이것을 UX로 옮겨, 사용자가 할 수 있는 여러 행동과 입력에 공감하고 유연하며 너그럽게 대하되, 받은 입력을 요구에 맞게 바꾸고, 입력의 경계를 정하고, 분명한 피드백을 주라고 한다.",
  usage: [
    "IETF RFC 1122(1989): 프로토콜의 모든 층에 적용되는 일반 규칙이며, 소프트웨어는 아무리 드물어도 생각할 수 있는 모든 오류를 다루게 써야 한다.",
    "같은 실천을 이름 없이 권하는 예 — GOV.UK 디자인 시스템: 전화번호는 사용자에게 익숙한 아무 형식으로나 적게 하고 띄어쓰기·하이픈·대시·괄호를 허용한다. 날짜 입력은 달 이름을 전체나 줄임말로 적어도(예: 'january', 'jan') 받는다.",
    "반론·한계: IAB의 RFC 9413(2023)은 이 원칙이 여러 방식으로 해석돼 왔고, 어떤 해석은 시간이 지나며 상호 운용성을 해친다고 적는다. GOV.UK도 사용자가 낸 전화번호를 다른 모양으로 바꿔 보여 주면(예: +44를 붙여) 헷갈려하는 사용자가 있었다며 바꿔 보여 주기를 피하라고 한다.",
    "UI에서는 '받는 쪽'이 입력 칸, '보내는 쪽'이 서버에 저장하는 값이다 — 여러 모양을 받아 한 가지 모양으로 저장하고, 받을 수 없는 것은 무엇이 틀렸는지 알려 준다 — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "teslers-law", diff: "테슬러의 법칙은 줄일 수 없는 복잡성을 사용자와 시스템 중 누가 떠안느냐의 원리이고, 포스텔의 법칙은 입력을 너그럽게 받고 내보내는 것은 엄격하게 하라는 원리다. 여러 형식의 전화번호를 받아 주는 것은 형식 맞추기라는 복잡성을 시스템이 떠안는 한 방법이다 — 이 사전의 설명." },
    { slug: "inline-error", diff: "인라인 오류 메시지는 받을 수 없는 입력을 그 칸 옆에서 알리는 부품이고, 포스텔의 법칙은 입력을 너그럽게 받으라는 원리라 오류로 돌려보낼 입력이 줄어든다 — 이 사전의 설명. Laws of UX도 입력의 경계를 정하고 분명한 피드백을 주라고 하므로, 너그럽게 받는다고 오류 메시지가 없어지지는 않는다." },
  ],
  prompts: {
    ko: "휴대폰 번호 칸이 '010-1234-5678', '010 1234 5678', '(010)1234-5678', '+82 10-1234-5678', '01012345678'을 모두 받게 해 줘(포스텔의 법칙). 저장은 숫자만 '01012345678'로 하고, 사용자가 친 모양은 칸에 그대로 둬. 010으로 시작하는 11자리가 아니면 '휴대폰 번호 11자리를 적어 주세요'라고 칸 아래에 알려 줘.",
    en: "Make the mobile number field accept '010-1234-5678', '010 1234 5678', '(010)1234-5678', '+82 10-1234-5678' and '01012345678' alike (Postel's law). Store digits only, as '01012345678', and leave what the user typed as is in the field. If it is not an 11-digit number starting with 010, say 'Enter your 11-digit mobile number' below the field.",
    wrong: [
      { text: "전화번호 형식이 틀리면 오류 띄워 줘", slug: "inline-error", why: "하이픈·띄어쓰기만 달라도 오류로 막는 엄격한 검사가 나올 수 있다. 여러 모양을 받아 정규화하고, 정말 받을 수 없을 때만 오류를 띄우라고 말한다." },
      { text: "입력할 때 하이픈을 강제로 넣어 줘", why: "입력 마스크로 사용자가 친 글자를 바꾸면 GOV.UK가 경고한 '바꿔 보여 주기' 혼란이 생길 수 있다. 받은 모양은 두고 저장할 때만 맞추라고 말한다 — 이 사전의 설명." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 설계 원리다. 화면에서는 여러 형식을 받는 입력 칸, 저장 전 정규화(띄어쓰기·하이픈·괄호 빼기), 받을 수 없을 때의 오류 메시지로 나타난다 — 이 사전의 설명.",
      "전화번호 칸: <input type=\"tel\" autocomplete=\"tel\"> — GOV.UK는 autocomplete로 브라우저가 대신 채우게 하라고 한다.",
    ],
    aria: ["받을 수 없는 입력이면 aria-invalid와 aria-describedby로 칸과 오류 글을 잇는다. 받아 준 입력에는 오류 표시를 하지 않는다 — 이 사전의 설명."],
    keyboard: ["입력 중에 글자를 지우거나 끼워 넣지 않아 커서가 튀지 않게 한다 — 정규화는 저장할 때 한다 — 이 사전의 설명."],
  },
  sources: [
    { title: "Laws of UX — Postel's Law", url: "https://lawsofux.com/postels-law/" },
    { title: "IETF RFC 760 — DoD Standard Internet Protocol (3.2 Discussion)", url: "https://www.rfc-editor.org/rfc/rfc760.txt" },
    { title: "IETF RFC 761 — Transmission Control Protocol (2.10 Robustness Principle)", url: "https://www.rfc-editor.org/rfc/rfc761.txt" },
    { title: "IETF RFC 1122 — Requirements for Internet Hosts (1.2.2 Robustness Principle)", url: "https://www.rfc-editor.org/rfc/rfc1122.txt" },
    { title: "IAB RFC 9413 — Maintaining Robust Protocols", url: "https://www.rfc-editor.org/rfc/rfc9413.txt" },
    { title: "GOV.UK Design System — Telephone numbers", url: "https://design-system.service.gov.uk/patterns/telephone-numbers/" },
    { title: "GOV.UK Design System — Date input", url: "https://design-system.service.gov.uk/components/date-input/" },
  ],
};

export default term;
