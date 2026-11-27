import type { Term } from "../schema";

const term: Term = {
  slug: "hover-card",
  nameKo: "호버 카드",
  nameEn: "Hover card",
  category: "components",
  subcategory: "overlay",
  aliases: ["미리보기 카드", "프로필 미리보기", "마우스 올리면 뜨는 카드", "호버카드", "hover card", "hovercard", "preview card", "link preview"],
  tagline: "링크에 마우스를 올리면 뜨는 미리보기 카드",
  summary:
    "사용자 이름·링크에 마우스를 올리거나 초점이 가면 잠깐 뒤에 그 옆에 뜨는 작은 카드. 프로필 사진·소개·팔로워 수처럼 '눌러서 가 보기 전에 미리 볼' 내용을 담는다. 툴팁보다 크고 사진·링크가 들어가지만, 마우스를 올려야 뜨는 부가 정보라 휴대폰·화면 낭독기 사용자는 못 볼 수 있다 — 그래서 꼭 필요한 정보는 담지 않고, 링크 자체를 누르면 같은 내용으로 가게 한다. 뜬 카드는 위로 마우스를 옮겨도 유지되고 Esc로 닫혀야 한다(WCAG 1.4.13).",
  usage: [
    "글 속 사람 이름·저장소·문서 링크를 눌러 이동하기 전에 미리 보여 줄 때(깃허브·슬랙의 프로필 카드).",
    "빨리 지나가는 마우스에 마구 뜨지 않게 열 때 0.5초쯤, 닫을 때 0.3초쯤 기다린다.",
    "담긴 내용은 '있으면 좋은' 것만. 꼭 봐야 하면 링크 너머 페이지에도 둔다.",
  ],
  confusables: [
    { slug: "tooltip", diff: "툴팁은 버튼 이름 같은 글 한 줄이고 안에 누를 것이 없다. 호버 카드는 사진·소개·링크가 든 큰 미리보기 카드이고, 위로 마우스를 옮겨 안의 링크를 누를 수 있다." },
    { slug: "popover", diff: "팝오버는 눌러서 열고 바깥을 누르면 닫는다. 호버 카드는 누르지 않고 마우스를 올리거나 초점만 가도 뜬다(누르면 링크로 이동)." },
    { slug: "avatar", diff: "아바타는 사람을 나타내는 작은 동그란 사진이다. 호버 카드는 그 아바타·이름에 마우스를 올리면 뜨는 프로필 미리보기다." },
    { slug: "card", diff: "카드는 페이지 안에 늘 놓여 있는 내용 판이다. 호버 카드는 링크에 올렸을 때만 잠깐 떠오른다." },
    { slug: "toggletip", diff: "토글팁은 버튼을 눌러야 열리고 다시 눌러야 닫힌다. 호버 카드는 마우스를 올리거나 초점만 가도 뜬다." },
    { slug: "hover-state", diff: "호버 상태는 포인터를 올린 요소 자신의 모습이 바뀌는 것이고, 호버 카드는 그때 새로 뜨는 미리보기 카드다." },
  ],
  prompts: {
    ko: "댓글의 작성자 이름 링크에 마우스를 올리거나 초점이 가면 0.5초 뒤 호버 카드를 띄워 줘. 아바타·이름·소개 한 줄·'프로필 보기' 링크를 담고, 카드 위로 마우스를 옮겨도 유지, 둘 다 벗어나면 0.3초 뒤 닫기, Esc로 바로 닫기(WCAG 1.4.13). 이름 링크 자체는 프로필 페이지로 간다.",
    en: "When the commenter's name link is hovered or focused, show a hover card after 0.5s with avatar, name, one-line bio and a 'View profile' link. Keep it open while the pointer moves onto the card, close 0.3s after leaving both, and close immediately on Esc (WCAG 1.4.13). The name link itself goes to the profile page.",
    wrong: [
      { text: "이름에 툴팁 달아 줘", slug: "tooltip", why: "글 한 줄 상자가 나와 사진·링크를 담을 수 없고, 안을 누를 수도 없다." },
      { text: "이름 누르면 팝오버", slug: "popover", why: "눌러야 열리는 창이 되어 이름을 눌러 프로필로 가는 동작과 부딪힌다. 올리면 미리 보이는 거면 '호버 카드'." },
    ],
  },
  anatomy: {
    markup: ["여는 쪽은 진짜 링크 <a href>. 카드는 그 옆에 붙는 겹침(popover=\"hint\"/\"manual\" 또는 절대 위치 상자).", "열고 닫을 때 지연(열기 약 500ms, 닫기 약 300ms)을 둔다."],
    aria: ["마우스로만 보는 부가 정보라 핵심 내용은 링크 너머에도 둔다.", "카드 안에 링크가 있으면 role=\"tooltip\"이 아니라 일반 영역으로 두고, 링크에 aria-describedby로 짧은 요약을 이을 수 있다."],
    keyboard: ["링크에 초점이 가면 뜬다. Esc로 카드만 닫는다.", "Tab으로 카드 안 링크로 들어갈 수 있게 순서를 링크 바로 뒤에 둔다."],
  },
  sources: [
    { title: "Radix Primitives — Hover Card", url: "https://www.radix-ui.com/primitives/docs/components/hover-card" },
    { title: "WCAG 2.2 — Understanding 1.4.13 Content on Hover or Focus", url: "https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html" },
  ],
};

export default term;
