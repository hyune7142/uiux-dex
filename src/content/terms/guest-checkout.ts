import type { Term } from "../schema";

const term: Term = {
  slug: "guest-checkout",
  nameKo: "게스트 체크아웃",
  nameEn: "Guest checkout / Lazy registration",
  category: "layout-patterns",
  subcategory: "flow",
  aliases: ["비회원 주문", "비회원 구매", "비회원 결제", "가입 없이 주문", "가입 미루기", "나중에 가입", "게스트 결제", "guest checkout", "checkout as guest", "lazy registration", "delayed account creation"],
  tagline: "가입하지 않고 주문하게 하고 가입은 나중으로 미루는 흐름",
  summary:
    "주문하려는 사람에게 먼저 계정을 만들게 하지 않고, 비회원으로 주문하게 한 뒤 원하면 나중에 계정을 만들게 하는 흐름. 베이마드 연구소는 체크아웃의 계정 선택 단계(로그인·비회원·가입 중 고르는 곳)에서 비회원 선택지가 잘 안 보이면 사용자가 가입이 필수라고 잘못 결론짓는 것을 시험에서 자주 보았다고 한다. 체크아웃 안내서에서는 비회원 선택지를 계정 선택 단계 맨 위, 로그인·가입 칸보다 위에 두고, 글 링크가 아닌 로그인과 같은 무게의 버튼으로, 'Guest'라는 말이 들어간 이름('Checkout as Guest')으로 하며, 가입은 주문이 확정된 뒤로 미루라고 한다. ui-patterns.com의 Lazy registration은 정식 가입 전에 일부 기능을 쓰게 해 가입을 '의무가 아닌 작은 한 걸음'으로 만드는 패턴으로, 가벼운 형태가 바로 쇼핑몰 장바구니(담아 두다가 살 때 가입을 고름)라고 한다. 닐슨 노먼 그룹(Anna Kaley, 2018)도 모바일에서 게스트 체크아웃을 로그인·가입 선택지보다 위에 가장 눈에 띄게 두라고 한다.",
  usage: [
    "쇼핑몰 체크아웃 첫 단계: '비회원으로 주문'을 맨 위 주 버튼으로, 그 아래 로그인(베이마드·닐슨 노먼 그룹).",
    "계정 만들기는 주문이 끝난 뒤 완료 화면에서 권한다 — 베이마드는 체크아웃 전이나 중간에 계정 만들기를 권하면 일부 참가자가 머뭇거리고 진행을 멈췄다고 한다.",
    "가입부터 받지 않고 먼저 써 보게 하는 서비스 전반(ui-patterns.com Lazy registration).",
  ],
  confusables: [
    { slug: "login-screen", diff: "로그인·가입 화면은 계정으로 들어가는 화면이다. 게스트 체크아웃은 주문할 때 그 화면을 거치지 않아도 되게 하는 선택지와, 가입을 주문 뒤로 미루는 흐름이다." },
    { slug: "checkout-flow", diff: "체크아웃 흐름은 배송·결제·검토까지 이어지는 단계 전체다. 게스트 체크아웃은 그 첫 갈림길에서 가입 없이 들어가는 길이다." },
    { slug: "reciprocity-principle", diff: "상호성 원리는 먼저 가치를 준 뒤에 요청하라는 원리다. 가입을 주문 뒤로 미루는 게스트 체크아웃은 그 원리를 따르는 흐름이다 — NN/g는 써 보기도 전에 로그인을 요구하는 것을 상호성 원리를 거스르는 예로 든다." },
    { slug: "forced-action", diff: "강제 행동은 주문하려면 반드시 가입하게 만드는 다크 패턴이다(FTC Forced Registration). 게스트 체크아웃은 그 강요를 없애는 쪽이다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "체크아웃 첫 화면에 게스트 체크아웃을 만들어 줘. 맨 위에 '비회원으로 주문하기' 주 버튼(로그인과 같은 크기, 글 링크 말고 버튼)과 '가입하지 않아도 돼요' 안내, 그 아래 '로그인하고 주문하기'. 주문이 끝난 완료 화면에서 '계정 만들기(선택)'를 권하고, 만들면 방금 주문 내역을 계정에 옮겨 줘.",
    en: "Add guest checkout to the first checkout screen: at the very top a primary 'Check out as guest' button (same size as sign-in, a button not a text link) with the note 'No account needed', and below it 'Sign in and check out'. On the confirmation screen after ordering, offer 'Create an account (optional)' and carry the order just placed into the new account.",
    wrong: [
      { text: "주문 전에 로그인 화면 띄워 줘", slug: "login-screen", why: "로그인을 먼저 요구하는 화면이 나온다. 가입 없이 주문하게 하려면 '게스트 체크아웃(비회원 주문)'이라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "계정 선택 단계 <h2> → '비회원으로 주문하기' 주 <button>과 안내 <p> → 구분선 → '로그인하고 주문하기' <button>.",
      "완료 화면: 주문 완료 제목 → '계정 만들기(선택)' <button>.",
    ],
    aria: [
      "이 사전의 체험: 단계를 옮기면 새 단계 제목으로 초점을 옮기고, 계정 만들기 결과는 role=\"status\"로 읽는다.",
    ],
    keyboard: ["Tab 순서가 화면 순서와 같아 '비회원으로 주문하기'가 먼저 온다. Enter·Space로 누른다."],
  },
  sources: [
    { title: "Baymard Institute — Account Selection checkout design examples", url: "https://baymard.com/checkout-usability/benchmark/step-type/account" },
    { title: "Baymard Institute — The Checkout UX Guide (Offer guest checkout prominently)", url: "https://baymard.com/blog/checkout-flow-ux-optimization" },
    { title: "Baymard Institute — Save Account Creation for the Confirmation Step", url: "https://baymard.com/blog/delayed-account-creation" },
    { title: "ui-patterns.com — Lazy Registration", url: "https://ui-patterns.com/patterns/LazyRegistration" },
    { title: "Nielsen Norman Group — The Mobile Checkout Experience", url: "https://www.nngroup.com/articles/mobile-checkout-ux/" },
  ],
};

export default term;
