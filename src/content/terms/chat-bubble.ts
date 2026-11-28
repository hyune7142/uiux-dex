import type { Term } from "../schema";

const term: Term = {
  slug: "chat-bubble",
  nameKo: "채팅 말풍선",
  nameEn: "Chat bubble / Message",
  category: "components",
  subcategory: "content",
  aliases: ["채팅 말풍선", "메시지 말풍선", "대화 말풍선", "채팅 메시지", "메시지 버블", "chat bubble", "message bubble", "bubble", "message", "chat message"],
  tagline: "대화 속 메시지 하나를 보낸 쪽에 붙여 보이는 둥근 상자",
  summary:
    "채팅 대화에서 메시지 하나를 둥근 상자에 담아, 내가 보낸 것은 끝 쪽(왼쪽에서 오른쪽으로 쓰는 글이면 오른쪽)·받은 것은 시작 쪽에 붙여 보인다. 섀드씨엔은 Bubble('대화 내용을 말풍선에 보임')과, 아바타·머리글·바닥글·정렬을 갖춘 Message를 나눠 두고, 정렬 end는 '사용자 메시지에 쓰라'고 한다. 앤트 디자인 X는 Bubble('채팅용 말풍선 부품')에 placement(start·end), avatar, loading, typing(글자가 찍히는 효과)을 둔다. 섀드씨엔은 색만으로 뜻을 전하지 말고 글·정렬·아이콘과 함께 쓰라고 한다.",
  usage: [
    "1:1 채팅, 고객 상담, AI 대화처럼 메시지가 차례로 쌓이는 화면(앤트 디자인 X '채팅 장면').",
    "아바타·이름·시간·메시지 동작은 말풍선이 아니라 Message 쪽에 둔다(섀드씨엔).",
    "보낸 쪽 구분을 색에만 맡기지 않는다(섀드씨엔).",
  ],
  confusables: [
    { slug: "tooltip", diff: "툴팁도 우리말로 '말풍선'이라 부르기도 하지만, 버튼에 올리거나 초점을 두면 잠깐 뜨는 설명이다. 채팅 말풍선은 대화 기록에 남는 메시지 하나다." },
    { slug: "comment", diff: "댓글은 글·이슈 같은 대상 아래에 작성자·시간과 함께 달리고 답글이 들여쓰기로 이어진다. 채팅 말풍선은 두 사람(또는 AI)이 주고받는 대화가 시간 순서로 양쪽에 쌓인다." },
    { slug: "chat-screen", diff: "채팅 화면은 말풍선이 쌓이는 기록·입력 줄·머리까지 담은 화면 한 장이고, 채팅 말풍선은 그 안 메시지 한 개의 모양이다." },
  ],
  prompts: {
    ko: "상담 채팅 화면을 만들어 줘. 대화 기록은 role=\"log\"에 aria-label, 내 메시지는 오른쪽 끝 파란 말풍선, 상담원은 왼쪽 회색 말풍선에 이름. 보내면 내 말풍선이 아래에 붙고, 상담원이 쓰는 동안 '입력 중' 말풍선을 보여 줘. 보낸 쪽은 색만이 아니라 숨긴 '나:'·이름 글로도.",
    en: "Build a support chat screen. The conversation is a role=\"log\" with an aria-label; my messages are blue bubbles aligned to the end, the agent's are grey bubbles on the start side with a name. Sending appends my bubble at the bottom, and a 'typing' bubble shows while the agent writes. Identify the sender with visually hidden 'Me:' or the name, not color alone.",
    wrong: [
      { text: "메시지를 말풍선 툴팁으로 띄워 줘", slug: "tooltip", why: "올리면 잠깐 뜨는 툴팁이 나온다. 대화 기록에 쌓이는 메시지면 '채팅 말풍선'." },
      { text: "메시지를 댓글처럼 달아 줘", slug: "comment", why: "작성자·답글 들여쓰기가 있는 댓글 목록이 나온다. 주고받는 대화면 '채팅 말풍선'." },
    ],
  },
  anatomy: {
    markup: [
      "말풍선(Bubble) + 그것을 감싸는 메시지(Message: 아바타·머리글·바닥글·정렬) (섀드씨엔).",
      "같은 사람이 이어 보낸 말풍선은 묶는다(섀드씨엔 BubbleGroup).",
    ],
    aria: [
      "섀드씨엔 Bubble·Message는 보이는 모양만 맡는다 — 대화 단위의 뜻(역할)은 둘러싼 대화 목록에 준다.",
      "MDN은 role=\"log\"를 '새 정보가 의미 있는 순서로 더해지는 실시간 영역'이라 하고 예로 채팅 기록을 든다. 기본 aria-live는 polite.",
      "누를 수 있는 말풍선은 실제 <button>·<a>로 만든다(섀드씨엔).",
    ],
    keyboard: [
      "말풍선 자체는 조작하지 않는다.",
      "이 사전의 체험: 입력칸에서 Enter로 보내면 내 말풍선이 붙고 초점은 입력칸에 남는다.",
    ],
  },
  sources: [
    { title: "shadcn/ui — Bubble", url: "https://ui.shadcn.com/docs/components/base/bubble" },
    { title: "shadcn/ui — Message", url: "https://ui.shadcn.com/docs/components/base/message" },
    { title: "Ant Design X — Bubble", url: "https://x.ant.design/components/bubble" },
    { title: "MDN — ARIA: log role", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/log_role" },
  ],
};

export default term;
