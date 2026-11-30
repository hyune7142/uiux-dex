import type { Term } from "../schema";

const term: Term = {
  slug: "footer",
  nameKo: "푸터",
  nameEn: "Footer",
  category: "layout-patterns",
  subcategory: "section",
  aliases: ["바닥글", "꼬리말", "하단 정보", "페이지 하단", "footer", "site footer", "fat footer", "doormat", "사이트 지도 푸터", "회사 정보 영역", "mini footer"],
  tagline: "모든 페이지 맨 아래에 같은 모양으로 붙는 정보 구역",
  summary:
    "모든 페이지의 본문 아래 맨 끝에 같은 모양으로 붙는 구역. 연락처·고객센터·개인정보 처리방침·이용약관 같은 '유틸리티 링크', 주 메뉴를 다시 펼친 '현관 매트(doormat) 메뉴', 채용·투자 정보, 사이트 지도, 소식 받기·소셜 링크, 저작권 표시를 담는다. 닐슨 노먼 그룹(테리즈 페센든, 2019)은 사용자가 찾기 어려운 것을 마지막으로 찾으러 오는 곳이자 연락처처럼 '당연히 여기 있을' 것을 일부러 찾으러 오는 곳이므로, 모든 페이지에서 일관되게 두고 숨기거나 접지 말라고 한다.",
  usage: [
    "모든 페이지 공통. 긴 페이지 끝에서 '다음에 어디로 갈지'를 다시 보여 준다.",
    "링크는 묶음 제목 아래로 모으고 단계는 두 단계까지. 위쪽 헤더에 있는 유틸리티 링크도 푸터에 한 번 더 둔다.",
    "무한 스크롤 페이지는 푸터에 닿을 수 없다 — 그때는 푸터에 있을 링크를 오른쪽 옆 칸의 작은 '미니 푸터'나 펼친 전체 메뉴 안에 둔다(닐슨 노먼 그룹). '더 보기' 버튼으로 바꿔 푸터에 닿게 하는 방법도 있다 — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "header", diff: "헤더는 페이지 맨 위에서 로고·주 메뉴·검색 같은 '지금 할 일'을 맡는다. 푸터는 맨 아래에서 연락처·약관·사이트 지도 같은 '찾으러 오는 정보'를 맡는다." },
    { slug: "holy-grail-layout", diff: "성배 레이아웃은 푸터를 포함한 페이지 전체 틀이다. 푸터는 그 틀의 맨 아래 구역 하나다." },
    { slug: "back-to-top", diff: "맨 위로 버튼은 긴 페이지에서 꼭대기로 돌아가는 버튼 하나다. 푸터는 페이지 끝의 정보 구역이며, '맨 위로' 링크를 푸터 안에 두기도 한다." },
    { slug: "sticky-footer", diff: "스티키 푸터는 푸터를 내용이 짧을 때도 화면 바닥에 두는 배치다(MDN). 푸터는 그 자리에 놓이는 정보 구역 자체다." },
    { slug: "landmarks", diff: "랜드마크는 구역에 붙는 역할 표시다. 다른 구역 요소 안에 있지 않은 <footer>는 contentinfo 랜드마크가 된다(APG)." },
    { slug: "contact-section", diff: "연락처 구역은 연락할 길과 운영 시간을 자세히 모은 구역·페이지이고, 푸터는 모든 페이지 맨 아래 띠로 연락처 링크 한 줄을 담기도 한다." },
  ],
  prompts: {
    ko: "사이트 푸터를 만들어 줘. <footer> 안에 '회사'·'도움말'·'약관' 세 묶음 링크(묶음 제목은 h2), 아래 줄엔 고객센터 전화·이메일과 '© 2026 모아'. 배경은 옅은 회색, 글자 대비 4.5:1 이상, 모바일에서는 묶음을 한 단으로 쌓아. 접지 말고 늘 펼쳐 둬.",
    en: "Build the site footer: inside <footer>, three link groups 'Company', 'Help' and 'Legal' (group titles as h2), and a bottom row with the support phone, email and '© 2026 Moa'. Light gray background, text contrast at least 4.5:1, groups stacked in one column on mobile, always expanded rather than collapsed.",
    wrong: [
      { text: "페이지 맨 아래에 고정 바 만들어 줘", slug: "bottom-tab-bar", why: "화면 아래에 늘 떠 있는 하단 탭바 같은 막대가 나온다. 본문이 끝난 뒤에 나오는 정보 구역이면 '푸터'." },
      { text: "아래쪽 헤더 만들어 줘", slug: "header", why: "'헤더'는 위쪽 구역 이름이라 로고·메뉴가 들어간 위쪽 막대가 나오기 쉽다." },
    ],
  },
  anatomy: {
    markup: [
      "<body> 바로 아래(다른 구역 요소 밖)의 <footer>. 링크 묶음은 <nav aria-label=\"사이트 지도\">나 제목 + <ul>.",
      "본문이 짧아도 화면 아래에 붙이려면 body를 min-height: 100dvh 세로 grid(auto 1fr auto)로 둔다.",
    ],
    aria: [
      "<body> 바로 아래의 <footer>는 contentinfo 랜드마크가 된다(페이지에 하나). <article>·<section> 안의 footer는 랜드마크가 아니다.",
      "작은 회색 글자도 대비 4.5:1 이상. 묶음이 여럿이면 nav마다 aria-label로 구분한다.",
    ],
    keyboard: ["푸터 자체에 키 조작은 없다. 링크가 Tab 순서대로(묶음 왼→오, 위→아래) 지나가야 한다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Footers 101: Design Patterns and When to Use Each", url: "https://www.nngroup.com/articles/footers/" },
    { title: "MDN — <footer>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/footer" },
    { title: "MDN — ARIA contentinfo role", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/contentinfo_role" },
    { title: "GOV.UK Design System — Footer", url: "https://design-system.service.gov.uk/components/footer/" },
  ],
};

export default term;
