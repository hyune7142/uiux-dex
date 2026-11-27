import type { Term } from "../schema";

const term: Term = {
  slug: "overscroll-bounce",
  nameKo: "오버스크롤 바운스",
  nameEn: "Overscroll bounce",
  category: "motion",
  subcategory: "scroll",
  aliases: ["러버 밴딩", "고무줄 스크롤", "끝에서 튕기는 스크롤", "overscroll bounce", "rubber banding", "rubber-banding", "overscroll-behavior", "bounces"],
  tagline: "스크롤 끝에서 살짝 더 밀렸다가 튕겨 돌아오기",
  summary:
    "스크롤 영역의 끝을 넘어 당기면 내용이 조금 더 밀렸다가 튕겨 돌아오는 움직임. MDN overscroll-behavior: 기본적으로 모바일 브라우저는 페이지(나 다른 스크롤 영역)의 맨 위·맨 아래에 닿으면 '바운스' 효과나 페이지 새로고침을 보여 준다. 애플 UIScrollView.bounces: 스크롤 뷰가 내용 끝을 지나쳤다가 돌아오는 바운스를 할지 정하는 값.",
  table: {
    head: ["overscroll-behavior", "뜻 (MDN)"],
    rows: [
      ["auto", "기본 동작 — 다른 스크롤 컨테이너로 스크롤이 이어질 수 있다"],
      ["contain", "바깥으로 스크롤이 이어지지 않는다 — 바운스는 일어날 수 있다"],
      ["none", "바깥으로 이어지지 않고 바운스도 막는다"],
      ["chain", "바깥으로 이어지지만 바운스는 막는다 — 지원 제한적(MDN 호환 표: 크롬·엣지 150, 파이어폭스 157, 사파리 없음)"],
    ],
  },
  usage: [
    "끝에 닿았음을 알리는 자연스러운 반응 — 대부분 플랫폼이 기본으로 준다(MDN·애플).",
    "겹침 창 안의 목록 끝에서 뒤 페이지가 따라 스크롤되면(스크롤 체이닝) overscroll-behavior: contain으로 막는다(MDN).",
    "직접 만든 당겨서 새로고침과 브라우저 기본 새로고침이 겹치면 none으로 끈다(MDN: 원치 않는 '당겨서 새로고침'류 동작을 없앨 수 있다).",
  ],
  confusables: [
    { slug: "bounce", diff: "바운스(이징)는 공이 바닥에 튀듯 목표에 닿았다 몇 번 튀는 속도 곡선이다. 오버스크롤 바운스는 스크롤 끝을 넘겨 당겼을 때 튕겨 돌아오는 스크롤 반응이다 — 이름만 같다." },
    { slug: "pull-to-refresh", diff: "당겨서 새로고침은 맨 위에서 더 당기면 새로 불러오는 기능이다. MDN은 둘을 같은 문단에서 다룬다 — 모바일 브라우저는 끝에서 바운스나 새로고침을 보여 준다." },
  ],
  prompts: {
    ko: "모달 안 목록을 끝까지 스크롤해도 뒤 페이지가 따라 움직이지 않게 overscroll-behavior: contain을 줘 줘. 목록 끝의 바운스는 그대로 두고, 페이지 전체의 당겨서 새로고침은 건드리지 마.",
    en: "Give the modal's list overscroll-behavior: contain so the page behind doesn't scroll when the list hits its end. Keep the end bounce and leave page-level pull-to-refresh alone.",
    wrong: [
      { text: "스크롤 끝에서 바운스 효과 넣어 줘", slug: "bounce", why: "공이 튀는 바운스 이징(easeOutBounce)이 나올 수 있다. 끝에서 당겼다 돌아오는 거면 '오버스크롤 바운스(러버 밴딩)'라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["CSS overscroll-behavior: auto | contain | none (가로·세로 따로 -x·-y). 스크롤 컨테이너에만 통한다(MDN)."],
    aria: ["눈에 보이는 반응이라 ARIA가 필요 없다."],
    keyboard: ["키보드 스크롤은 끝에서 멈춘다. 바운스는 주로 터치·트랙패드 반응이다(이 사전의 설명)."],
  },
  sources: [
    { title: "MDN — overscroll-behavior", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overscroll-behavior" },
    { title: "Apple Developer — UIScrollView.bounces", url: "https://developer.apple.com/documentation/uikit/uiscrollview/bounces" },
  ],
};

export default term;
