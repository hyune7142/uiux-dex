import type { Term } from "../schema";

const term: Term = {
  slug: "chat-screen",
  nameKo: "채팅 화면",
  nameEn: "Chat screen",
  category: "layout-patterns",
  subcategory: "screen-type",
  aliases: ["대화 화면", "메신저 화면", "챗봇 화면", "상담 채팅", "메시지 화면", "chat", "chat screen", "chat UI", "chatbot", "messaging", "direct messaging", "conversation view"],
  tagline: "말풍선이 쌓이는 기록과 아래 입력 줄로 주고받는 화면",
  summary:
    "사람끼리 또는 사람과 봇이 글로 주고받는 화면 한 장. 위에서 아래로 쌓이는 대화 기록, 맨 아래 입력 줄(메시지 바)이 뼈대다. ui-patterns.com: 글 메시지로 그룹·개인·시스템과 주고받게 한다(받은 편지함·보낸 메시지·새 메시지 화면). 패턴플라이 ChatBot: 컨테이너·머리(Header)·지난 대화(History menu)·메시지·메시지 바가 든 바닥(Footer)·여닫기 버튼(Toggle)으로 이뤄진다. 카본(v10) 챗봇: 사용자가 봇과 이야기하고 있다는 걸 알게 하고 봇의 목적을 밝힌다.",
  kinds: {
    parent: "채팅 화면",
    children: [
      { name: "사람끼리 메시지", note: "대화 목록(받은 편지함) → 한 대화 → 새 메시지(ui-patterns.com)" },
      { name: "챗봇", note: "봇 메시지에 'AI' 라벨·이름·빠른 응답 버튼, 여닫는 버튼으로 띄우는 창(패턴플라이)" },
    ],
  },
  usage: [
    "고객 상담·사람 사이 메시지·AI 도우미.",
    "봇이면 처음에 봇이라는 것과 무엇을 도울 수 있는지 말한다(카본). 패턴플라이는 봇 메시지에 'AI' 라벨을 붙인다.",
    "빠른 응답(Quick responses) 버튼으로 다음 대답을 골라 누르게 한다(패턴플라이).",
  ],
  confusables: [
    { slug: "chat-bubble", diff: "채팅 말풍선은 메시지 한 개의 모양(부품)이고, 채팅 화면은 말풍선이 쌓이는 기록·입력 줄·머리까지 담은 화면 한 장이다." },
    { slug: "comment", diff: "댓글은 글·게시물 아래 달리는 의견 목록이고, 채팅 화면은 둘(또는 봇)이 실시간으로 주고받는 대화다." },
  ],
  prompts: {
    ko: "고객 상담 챗봇 화면을 만들어 줘: 머리에 봇 이름과 'AI' 표시·닫기 버튼, 가운데 대화 기록(role=\"log\", 새 메시지가 아래에 붙고 맨 아래로 스크롤), 아래에 메시지 입력 줄과 보내기 버튼. 첫 메시지에서 봇이라는 것과 도울 수 있는 일을 말하고 빠른 응답 버튼 3개를 보여 줘.",
    en: "Build a support chatbot screen: header with the bot name, an 'AI' label and a close button; a conversation log in the middle (role=\"log\", new messages appended at the bottom with auto-scroll); a message bar with a send button at the bottom. The first message says it is a bot and what it can help with, plus three quick-response buttons.",
    wrong: [
      { text: "말풍선 만들어 줘", slug: "chat-bubble", why: "메시지 한 개 모양만 나온다. 기록·입력 줄·머리까지 화면 전체면 '채팅 화면'." },
      { text: "댓글 창 만들어 줘", slug: "comment", why: "글 아래 의견 목록이 나온다. 실시간으로 주고받는 대화면 '채팅 화면'." },
    ],
  },
  anatomy: {
    markup: ["머리(이름·닫기) + 대화 기록(목록) + 바닥(입력 칸 + 보내기 버튼). 보내기는 <form>으로 감싸 Enter로 보낸다(이 사전의 설명)."],
    aria: ["대화 기록에 role=\"log\" — MDN: 새 정보가 순서대로 붙는 라이브 영역이며 예로 채팅 기록·메시지 기록을 든다. 입력 칸에는 보이는 이름(또는 aria-label)."],
    keyboard: ["Enter로 보내고(Shift+Enter 줄바꿈은 이 사전의 설명), 보낸 뒤에도 초점은 입력 칸에 남긴다. 빠른 응답은 Tab으로 닿는 버튼."],
  },
  sources: [
    { title: "UI-Patterns — Chat (Direct messaging)", url: "https://ui-patterns.com/patterns/direct-messaging" },
    { title: "PatternFly — ChatBot design guidelines", url: "https://www.patternfly.org/extensions/chatbot/overview/design-guidelines" },
    { title: "Carbon (v10) — Chatbot usage", url: "https://v10.carbondesignsystem.com/community/patterns/chatbot/usage/" },
    { title: "MDN — ARIA: log role", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/log_role" },
  ],
};

export default term;
