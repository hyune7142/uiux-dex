import type { Term } from "../schema";

const term: Term = {
  slug: "split-screen",
  nameKo: "스플릿 화면",
  nameEn: "Split screen",
  category: "layout-patterns",
  subcategory: "arrangement",
  aliases: ["스플릿 스크린", "스플릿", "split screen", "split-screen", "split layout", "반반 화면", "화면 반반", "좌우 분할 화면", "2분할 레이아웃", "split hero"],
  tagline: "화면을 좌우 둘로 크게 나눠 각각 다른 내용을 둔 배치",
  summary:
    "첫 화면을 세로선으로 크게 둘로 나눠 한쪽에는 그림·브랜드 색, 다른 쪽에는 글·입력 폼처럼 서로 다른 내용을 같은 무게로 두는 배치. 로그인·가입 화면이나 '남성/여성'처럼 두 길 중 하나를 고르게 하는 첫 화면에 흔하다. iPad의 'Split View'(두 앱 나란히)나 목록·상세를 나란히 두는 화면과는 다른 말이다.",
  usage: [
    "로그인·가입: 한쪽은 브랜드 그림, 한쪽은 폼.",
    "두 갈래 선택: '구매자/판매자'처럼 동등한 두 길을 양쪽에 놓을 때.",
    "좁은 화면에서는 위아래로 쌓는다. 그림 쪽은 낮은 띠로 줄여 폼이 첫 화면에 보이게 한다(WCAG 1.4.10 리플로).",
  ],
  confusables: [
    { slug: "hero", diff: "히어로는 첫 화면 구역의 이름이고, 스플릿 화면은 화면을 반으로 나누는 배치다. 반으로 나눈 히어로를 '스플릿 히어로'라고 한다." },
    { slug: "zigzag-layout", diff: "지그재그는 두 칸 줄을 좌우 바꿔 가며 아래로 여러 번 쌓고, 스플릿 화면은 한 화면을 한 번 크게 둘로 나눈다." },
    { slug: "list-detail", diff: "마스터-디테일은 왼쪽 목록에서 고른 항목에 따라 오른쪽 내용이 바뀐다. 스플릿 화면의 두 구역은 성격이 달라 서로 바뀌지 않는다." },
    { slug: "single-column-form", diff: "한 단 폼은 폼 안의 입력칸을 한 단으로 쌓는 규칙이다. 스플릿 화면 오른쪽에 들어가는 로그인 폼도 한 단 폼으로 만든다." },
  ],
  prompts: {
    ko: "로그인 화면을 스플릿 화면으로 만들어 줘. 왼쪽 절반은 브랜드 색 바탕에 서비스 이름과 한 줄 소개, 오른쪽 절반은 이메일·비밀번호 폼과 '로그인' 버튼. 768px보다 좁으면 위아래로 쌓고 브랜드 쪽은 높이 120px 띠로 줄여 줘. 두 쪽 모두 100dvh 높이.",
    en: "Build the sign-in page as a split screen: the left half is a brand-colour panel with the product name and a one-line pitch, the right half holds the email/password form and a 'Sign in' button. Below 768px stack them and shrink the brand panel to a 120px band. Both halves are 100dvh tall.",
    wrong: [
      { text: "로그인 화면에 히어로 넣어 줘", slug: "hero", why: "위에 큰 소개 구역, 아래에 폼이 오는 세로 구성이 나온다. 좌우 반반이면 '스플릿 화면'이라고 말한다." },
      { text: "화면 분할해 줘", why: "목록·상세 두 칸(마스터-디테일)이나 창 나누기가 나올 수 있다. '좌우 반반, 왼쪽 그림·오른쪽 폼'처럼 내용까지 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "display: grid; grid-template-columns: 1fr 1fr; min-height: 100dvh. 좁은 폭은 미디어 쿼리로 1열.",
      "두 쪽은 각각 <section>이나 <aside>/<main>. 폼 쪽이 주 내용이면 <main>.",
    ],
    aria: [
      "그림 쪽이 장식이면 alt=\"\"나 CSS 배경. 그림 위 글자는 4.5:1 대비.",
      "좁은 화면에서도 가로 스크롤 없이 쌓여야 한다(WCAG 1.4.10).",
    ],
    keyboard: ["배치 자체에 키 조작은 없다. 폼 쪽이 목적이면 Tab이 장식 쪽 링크를 길게 지나지 않게 한다."],
  },
  sources: [
    { title: "MDN — CSS grid layout", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout" },
    { title: "WCAG 2.2 — Understanding 1.4.10 Reflow", url: "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html" },
    { title: "Apple HIG — Split views (다른 개념: 목록·상세 나란히)", url: "https://developer.apple.com/design/human-interface-guidelines/split-views" },
    { title: "WCAG 2.2 — Understanding 1.3.2 Meaningful Sequence", url: "https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html" },
  ],
};

export default term;
