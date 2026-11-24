import type { Term } from "../schema";

const term: Term = {
  slug: "avatar",
  nameKo: "아바타",
  nameEn: "Avatar",
  category: "components",
  subcategory: "content",
  aliases: ["프로필 사진", "프로필 이미지", "사용자 사진", "프사", "이니셜 아바타", "아바타 그룹", "avatar", "profile picture", "profile image", "user avatar", "avatar group", "avatar stack"],
  tagline: "사람·계정을 나타내는 작은 동그란 사진",
  summary:
    "사람이나 계정을 나타내는 작은 그림. 보통 동그라미 안의 프로필 사진이고, 사진이 없으면 이름 머리글자(이니셜), 그것도 없으면 기본 사람 그림으로 대신한다. 댓글 작성자·담당자·로그인한 나를 보여 줄 때 쓰고, 여러 명이면 살짝 겹쳐 '+5'처럼 줄여 보여 준다(아바타 그룹). 이름이 바로 옆에 적혀 있으면 그림은 장식이라 대체 글을 비우고, 그림만 있으면 이름을 대체 글로 준다.",
  usage: [
    "댓글·메시지 작성자, 할 일 담당자, 함께 편집 중인 사람, 머리글의 내 계정 메뉴.",
    "사진 → 이니셜 → 기본 그림 순으로 대신한다. 이니셜 바탕색은 사람마다 정해 두고(이름으로 계산), 글자 대비는 4.5:1 이상.",
    "아바타 위의 작은 점·숫자(접속 중·알림 수)는 배지다. 색만으로 상태를 알리지 말고 이름이나 글로도 알린다.",
  ],
  confusables: [
    { slug: "badge", diff: "배지는 수·상태를 알리는 작은 표시이고, 아바타는 사람을 나타내는 그림이다. 아바타 모서리에 배지(접속 중 점·알림 수)를 붙이는 일이 많아 헷갈린다." },
    { slug: "hover-card", diff: "호버 카드는 아바타·이름에 마우스를 올리면 뜨는 프로필 미리보기 카드다. 아바타는 사람을 나타내는 작은 사진 자체다." },
    { slug: "status-dot", diff: "상태 표시점은 아바타 귀퉁이에 붙어 그 사람이 접속 중인지 알리는 작은 점이다." },
  ],
  prompts: {
    ko: "댓글 목록에 아바타를 넣어 줘. 40px 동그라미, 사진이 없으면 이름의 머리글자 두 자를 사람마다 정해진 바탕색 위에(대비 4.5:1 이상), 이름도 없으면 기본 사람 그림. 바로 옆에 이름이 있으니 그림은 alt=\"\". 함께 편집 중인 사람은 아바타를 8px씩 겹쳐 3명까지, 나머지는 '+5'로 하고 묶음 전체에 '참여자 8명' 이름을 줘.",
    en: "Add avatars to the comment list: 40px circles, falling back to the person's two-letter initials on a per-person background color (contrast 4.5:1+) when there's no photo, and to a generic person icon when there's no name. The name is shown right next to it, so the image gets alt=\"\". For co-editors, overlap avatars by 8px, show up to 3 and then '+5', and give the whole group an accessible name like '8 collaborators'.",
    wrong: [
      { text: "프로필 배지 달아 줘", slug: "badge", why: "숫자·상태를 알리는 작은 배지가 나온다. 사람 사진 자리는 '아바타'라고 말한다." },
      { text: "프로필 아이콘 넣어 줘", why: "모든 사람에게 같은 사람 모양 아이콘이 나오기 쉽다. 사람마다 다른 사진·이니셜이면 '아바타(사진 → 이니셜 → 기본 그림)'라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "<img src alt width height>를 border-radius: 50%; object-fit: cover;로. 사진을 못 불러오면 onerror에서 이니셜로 바꾼다.",
      "이니셜: <span>에 머리글자. 아바타 그룹: 겹치는 목록(margin-left 음수)과 '+N' 칸.",
    ],
    aria: [
      "옆에 이름이 보이면 alt=\"\"(장식), 아바타만 있으면 alt=\"김하늘\". 이니셜만 있는 칸도 같은 규칙(role=\"img\" + aria-label 또는 aria-hidden).",
      "아바타 그룹은 묶음에 한 번 '참여자 8명: …' 이름을 주고 안의 그림은 숨긴다.",
      "누를 수 있는 아바타(내 계정 메뉴)는 <button aria-label=\"내 계정\">으로 감싼다.",
    ],
    keyboard: ["보여 주기만 하면 키 조작은 없다. 누를 수 있으면 Tab으로 닿고 Enter·Space로 연다."],
  },
  sources: [
    { title: "Atlassian Design System — Avatar", url: "https://atlassian.design/components/avatar" },
    { title: "W3C WAI — Decorative Images (images tutorial)", url: "https://www.w3.org/WAI/tutorials/images/decorative/" },
    { title: "MDN — <img>: alt", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img" },
  ],
};

export default term;
