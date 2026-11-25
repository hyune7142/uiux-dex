import type { Term } from "../schema";

const term: Term = {
  slug: "lightbox",
  nameKo: "라이트박스",
  nameEn: "Lightbox",
  category: "components",
  subcategory: "overlay",
  aliases: ["사진 크게 보기", "이미지 뷰어", "확대 보기", "사진 뷰어", "lightbox", "image viewer", "photo viewer"],
  tagline: "작은 사진을 누르면 어두운 바탕 위에 크게",
  summary:
    "목록의 작은 사진(썸네일)을 누르면 화면을 어둡게 덮고 그 사진을 크게 보여 주는 창. 이전·다음으로 다른 사진을 넘기고, 닫으면 보던 자리로 돌아온다. 사진만 보는 모달 다이얼로그라서 열리면 초점이 창 안으로 가고 Esc로 닫힌다. 원래 사진에 쓰던 말이지만 NN/g 등에서는 화면을 어둡게 덮는 겹침 창 전반을 '라이트박스'라 부르기도 한다 — 여기서는 사진 크게 보기를 뜻한다.",
  usage: [
    "상품·숙소·포트폴리오 사진을 목록에서는 작게, 누르면 크게 보여 줄 때.",
    "크게 볼 때 ←/→로 넘기고 '3 / 8'처럼 몇 번째인지 보여 준다.",
    "휴대폰에서는 화면 전체를 쓰고, 닫기 버튼은 손이 닿는 곳에 크게.",
    "사진에 설명이 필요하면 아래에 캡션(대체 글과 같은 내용)을 단다.",
  ],
  confusables: [
    { slug: "modal", diff: "모달은 뒤를 막고 무엇이든 담는 창이다. 라이트박스는 그 모달로 사진을 크게 보여 주고 사진끼리 넘기는 데 특화된 쓰임이다." },
    { slug: "carousel", diff: "캐러셀은 페이지 안 자리에서 사진·카드를 옆으로 넘긴다. 라이트박스는 사진을 눌러야 화면 전체를 덮고 크게 뜬다." },
    { slug: "popup", diff: "레이어 팝업은 사용자가 누르지 않아도 페이지가 띄우는 광고·공지 창이다. 라이트박스는 사용자가 사진을 눌러야 연다." },
    { slug: "image-gallery", diff: "이미지 갤러리는 페이지 안에 작은 사진을 늘어놓은 모음이다. 라이트박스는 그중 한 장을 눌렀을 때 화면을 덮고 크게 뜨는 창이다." },
    { slug: "video-player", diff: "동영상 재생기는 영상을 재생·멈춤·자막으로 조작하는 틀이다. 라이트박스는 사진을 화면 위에 크게 띄우는 겹침 창이다." },
  ],
  prompts: {
    ko: "상품 사진 썸네일을 누르면 라이트박스로 크게 보여 줘. <dialog> showModal로 어두운 바탕 위 큰 사진(alt 그대로), '이전·다음' 버튼과 ←/→ 키로 넘기고 '3 / 8' 표시, Esc나 닫기 버튼으로 닫으면 누른 썸네일로 초점이 돌아가게.",
    en: "When a product thumbnail is pressed, open it in a lightbox: a <dialog> via showModal with a large image (same alt) over a dark backdrop, 'Previous / Next' buttons and ←/→ keys to move, a '3 / 8' counter, and close with Esc or a close button returning focus to the thumbnail.",
    wrong: [
      { text: "사진 팝업 띄워 줘", slug: "popup", why: "광고처럼 알아서 뜨는 레이어 팝업이나 사진 한 장짜리 창이 나와 넘기기가 빠질 수 있다. '라이트박스'라고 말한다." },
      { text: "사진 캐러셀", slug: "carousel", why: "페이지 안에서 옆으로 넘기는 슬라이드가 나온다. 눌러서 크게 덮어 보는 거면 '라이트박스'." },
    ],
  },
  anatomy: {
    markup: ["썸네일은 <button>(또는 원본 사진 <a href>) 안의 <img alt>. 누르면 <dialog>를 showModal().", "창 안: 큰 <img alt> + 캡션 + 이전·다음·닫기 <button> + '3 / 8' 글."],
    aria: ["창 이름은 aria-label('사진 크게 보기') 또는 캡션을 aria-labelledby로.", "몇 번째인지 바뀌면 role=\"status\"나 aria-live로 알린다."],
    keyboard: ["←/→: 이전·다음 사진. Tab은 창 안에서만 돈다.", "Esc: 닫고 누른 썸네일로 초점 복귀."],
  },
  sources: [
    { title: "NN/g — Overuse of Overlays: How to Avoid Misusing Lightboxes", url: "https://www.nngroup.com/articles/overuse-of-overlays/" },
    { title: "WAI-ARIA APG — Dialog (Modal) Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/" },
    { title: "MDN — <dialog>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog" },
  ],
};

export default term;
