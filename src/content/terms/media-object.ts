import type { Term } from "../schema";

const term: Term = {
  slug: "media-object",
  nameKo: "미디어 객체",
  nameEn: "Media object",
  category: "layout-patterns",
  subcategory: "arrangement",
  aliases: ["미디어 오브젝트", "미디어 객체", "그림 옆 글", "사진 옆 글", "썸네일 옆 글", "이미지 옆 텍스트", "media object", "media-object", "media objects", "image with text"],
  tagline: "한쪽에 그림, 다른 쪽에 글을 두는 두 칸 상자",
  summary:
    "한쪽에 그림(사진·아이콘·아바타), 다른 쪽에 설명 글을 둔 두 칸 상자. MDN 레이아웃 쿡북(Media objects)은 웹 곳곳에서 보이는 패턴으로 소셜 미디어 게시물을 예로 들고, 휴대폰에서는 쌓고 데스크톱에서는 두 칸, 그림은 왼쪽이나 오른쪽, 작거나 클 수 있음, 안에 또 넣을 수 있음, 어느 쪽이 더 길어도 다음 내용과 겹치지 않음을 요구 사항으로 든다. 예제는 격자로 만들고, 그림 칸을 fit-content(200px)로 두어 작은 아이콘이면 그 크기만, 큰 그림은 200px에서 멈추고 줄어들게 하며, 화면이 500px 넘을 때 두 칸으로 놓고 media-flip 클래스로 좌우를 뒤집는다. 세일즈포스 라이트닝 디자인 시스템(1판, Media Objects 유틸리티)도 그림 칸(slds-media__figure)과 본문 칸(slds-media__body)을 나누고, 그림을 반대쪽에 두는 변형과 좁은 화면에서 두 칸을 쌓는 변형을 둔다.",
  usage: [
    "그림 하나와 글을 나란히 두는 항목이 되풀이될 때 — MDN은 소셜 미디어 게시물을 예로 든다.",
    "좁은 화면에서는 그림 위·글 아래로 쌓는다(MDN·SLDS).",
    "그림이 꾸밈이면 alt=\"\", 뜻이 있으면 그 뜻을 대체 글로 — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "card", diff: "카드는 한 대상의 사진·제목·요약을 담은 판 한 장이다. 미디어 객체는 그림 칸 + 글 칸이라는 배치로, 카드 안에도, 카드 없이 목록 줄에도 쓸 수 있다 — 이 사전의 설명." },
    { slug: "comment", diff: "댓글은 작성자·시간·본문·답글처럼 내용이 정해진 부품이다. 그 겉모양(아바타 옆 글, 답글은 안에 또 하나)은 미디어 객체 배치로 만들 수 있다 — MDN은 미디어 객체를 안에 또 넣을 수 있다고 한다." },
    { slug: "list", diff: "목록은 같은 모양의 줄을 위아래로 늘어놓은 묶음(ul·ol)이다. 미디어 객체는 그 줄 하나의 안쪽 배치(그림 + 글)로, 목록 줄마다 쓸 수 있다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "알림 목록의 각 줄을 미디어 객체로 만들어 줘. 왼쪽에 48px 아바타 <img>(대체 글은 사람 이름), 오른쪽에 이름·시간·본문. CSS grid로 grid-template-columns: fit-content(48px) 1fr, 글이 길어도 그림 아래로 흘러 들어가지 않게, 30rem보다 좁으면 그림 위·글 아래로 쌓아. 'flip'이면 그림을 오른쪽에 두되 문서 순서는 그대로.",
    en: "Build each notification row as a media object: a 48px avatar <img> on the left (alt = the person's name) and name, time and message on the right. Use CSS grid with grid-template-columns: fit-content(48px) 1fr so long text never wraps under the image, and stack image above text below 30rem. With a 'flip' modifier put the image on the right without changing the source order.",
    wrong: [
      { text: "카드로 만들어 줘", slug: "card", why: "테두리 있는 판이 나오고 그림이 위로 가기 쉽다. 그림 옆에 글을 두는 배치는 '미디어 객체'라고 말한다." },
      { text: "이미지 float: left 하고 글로 감싸 줘", why: "글이 그림 아래로 흘러 감싸는 배치가 나온다. 그림 칸과 글 칸을 나누려면 '미디어 객체'." },
    ],
  },
  anatomy: {
    markup: [
      "감싸는 요소 → 그림 칸(<img>) + 본문 칸(제목·글, 선택: 바닥글). display: grid; grid-template-columns: fit-content(200px) 1fr(MDN 예제).",
      "좌우를 바꿀 때는 grid-template-areas만 뒤집는다(MDN media-flip).",
    ],
    aria: ["배치 자체에 필요한 ARIA는 없다. 이 사전의 체험: 그림을 오른쪽으로 옮겨도 문서 순서(그림 → 글)는 그대로 둔다."],
    keyboard: ["배치 자체에 키 조작은 없다. 체험의 선택들은 라디오(←/→)와 체크 상자(Space)."],
  },
  sources: [
    { title: "MDN — Layout cookbook: Media objects", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/How_to/Layout_cookbook/Media_objects" },
    { title: "Salesforce Lightning Design System 1 — Media Objects", url: "https://v1.lightningdesignsystem.com/utilities/media-objects/" },
  ],
};

export default term;
