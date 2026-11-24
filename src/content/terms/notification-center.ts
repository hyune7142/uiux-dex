import type { Term } from "../schema";

const term: Term = {
  slug: "notification-center",
  nameKo: "알림 센터",
  nameEn: "Notification center (inbox)",
  category: "components",
  subcategory: "feedback",
  aliases: ["알림함", "알림 목록", "알림 패널", "알림 서랍", "종 아이콘 알림", "받은 알림", "notification center", "notification inbox", "notifications panel", "notification drawer", "activity inbox"],
  tagline: "지나간 알림을 모아 두고 읽음·안 읽음을 관리하는 목록",
  summary:
    "종(🔔) 버튼을 누르면 열리는 목록으로, 그동안 온 알림(댓글·승인 요청·배송 소식)을 최신순으로 모아 두고 읽음·안 읽음을 구분해 보여 준다. 토스트처럼 잠깐 떴다 사라진 알림도 여기 남아 나중에 다시 볼 수 있다. 종 버튼에는 안 읽은 수 배지를 달고, 목록에는 '모두 읽음' 버튼과 날짜·종류 묶음을 둔다. 패턴플라이는 이것을 '알림 서랍(notification drawer)'이라 부르며 머리줄에 '안 읽음 3'을 보이고 묶음을 접고 펴게 한다. 애플 기기의 '알림 센터'도 같은 생각이다.",
  usage: [
    "협업 도구·쇼핑·커뮤니티처럼 알림이 쌓이고 나중에 다시 찾아볼 일이 있는 서비스.",
    "항목을 누르면 그 내용으로 이동하며 읽음 처리. '모두 읽음'과 설정(알림 끄기) 길을 함께.",
    "안 읽음은 굵은 글 + 점 + 숨은 글 '안 읽음'으로 — 색만으로 구분하지 않는다.",
  ],
  confusables: [
    { slug: "toast", diff: "토스트는 지금 일어난 일을 잠깐 알리고 사라진다. 알림 센터는 그런 알림들을 모아 두는 보관함이라 나중에 다시 열어 본다." },
    { slug: "badge", diff: "배지는 종 버튼 위 '3'처럼 안 읽은 수만 알린다. 알림 센터는 그 버튼을 눌러 열리는 알림 목록 자체다." },
    { slug: "popover", diff: "팝오버는 버튼 곁에 뜨는 작은 겹침 창이라는 '그릇'이다. 알림 센터는 흔히 그 그릇(또는 사이드 시트)에 담기는 알림 목록 '내용'이다." },
  ],
  prompts: {
    ko: "헤더 오른쪽에 알림 센터를 만들어 줘. 종 아이콘 버튼(aria-label=\"알림, 안 읽음 3개\", aria-expanded)에 숫자 배지, 누르면 아래로 팝오버가 열려 알림 목록(최신순, 안 읽음은 굵게 + 파란 점 + 숨은 글 '안 읽음'). 위쪽에 '모두 읽음' 버튼, 항목을 누르면 읽음 처리. Esc로 닫고 종 버튼으로 초점을 돌려줘.",
    en: "Build a notification center at the right of the header: a bell icon button (aria-label=\"Notifications, 3 unread\", aria-expanded) with a count badge that opens a popover listing notifications newest first; unread items are bold with a blue dot and hidden 'unread' text. A 'Mark all as read' button at the top, clicking an item marks it read. Esc closes and returns focus to the bell.",
    wrong: [
      { text: "알림 띄워 줘", slug: "toast", why: "몇 초 뒤 사라지는 토스트가 나와 나중에 다시 볼 수 없다. 모아 보는 목록이면 '알림 센터(알림함)'." },
      { text: "종 아이콘에 숫자 달아 줘", slug: "badge", why: "숫자 배지만 생기고 눌러서 볼 목록은 없다." },
    ],
  },
  anatomy: {
    markup: [
      "종 <button aria-expanded aria-controls> + 숫자 배지. 열리는 판(팝오버·사이드 시트) 안에 제목 · '모두 읽음' · <ul> 알림 목록.",
      "알림 하나 = 종류 아이콘 · 한 줄 요약 · 시간 · 안 읽음 점. 누르면 해당 화면으로 가는 링크.",
    ],
    aria: [
      "버튼 이름에 안 읽은 수를 넣는다('알림, 안 읽음 3개'). 새 알림이 오면 role=\"status\"로 한 번 알릴 수 있다.",
      "안 읽음은 숨은 글로도. 판이 대화 상자 모양이면 role=\"dialog\" + 제목 연결.",
    ],
    keyboard: ["Enter·Space로 열면 판의 첫 요소로 초점. Tab으로 '모두 읽음'·알림 링크를 지나고 Esc로 닫으면 종 버튼으로."],
  },
  sources: [
    { title: "PatternFly — Notification drawer", url: "https://www.patternfly.org/components/notification-drawer" },
    { title: "Nielsen Norman Group — Indicators, Validations, and Notifications", url: "https://www.nngroup.com/articles/indicators-validations-notifications/" },
    { title: "Apple HIG — Notifications", url: "https://developer.apple.com/design/human-interface-guidelines/notifications" },
  ],
};

export default term;
