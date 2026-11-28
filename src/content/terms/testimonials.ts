import type { Term } from "../schema";

const term: Term = {
  slug: "testimonials",
  nameKo: "고객 후기 구역",
  nameEn: "Testimonials",
  category: "layout-patterns",
  subcategory: "section",
  aliases: ["고객 후기", "후기 구역", "추천사", "고객 추천", "사용자 후기", "고객의 소리", "testimonials", "testimonial", "customer quotes", "customer testimonials"],
  tagline: "실제 고객의 말을 이름·직함과 함께 보여 주는 구역",
  summary:
    "실제 고객(사용자)이 제품에 대해 한 말을 이름·직함·사진(또는 회사 로고)과 함께 보여 주는 구역. ui-patterns.com(Testimonials)은 후기를 제품의 질과 믿을 만함을 증언하는 공식 진술이라 하고, 글·영상·보낸 사람 얼굴 사진 어느 형태든 사회적 증거가 되어 가치 주장에 정당성을 더한다고 한다. 프라이머(GitHub Primer Brand, Testimonial)는 인용·이름·직함·선택인 아바타(또는 회사 로고)로 구성하고, 고객의 마음을 보여 신뢰와 사회적 증거를 쌓는 데 쓰며, 인용은 3~4줄을 넘지 않게, 그림·흔한 사진 대신 실제 사진이나 회사 로고를, 묶을 때는 같은 크기·정렬로 최대 3~4개, 같은 기능을 후기 여러 개로 보이지 말라고 한다. 닐슨 노먼 그룹(Aurora Harley, 'Trustworthiness in Web Design: 4 Credibility Factors')의 연구 참가자들은 사이트에 실린 인용과 사례를 좋아했지만 좋은 것만 골라 실었으리라 여겨 의심했고, 외부 사이트의 후기를 더 믿었다고 한다.",
  usage: [
    "인용은 짧게(3~4줄 이내), 이름·직함을 붙이고, 사진은 실제 사진이나 회사 로고로(프라이머).",
    "묶음은 같은 크기·정렬로 3~4개까지. 하나만 크게 쓸 때는 큰 크기로(프라이머).",
    "외부 후기 사이트로 가는 링크를 함께 두면 투명하고 자신 있다는 것을 보여 준다(닐슨 노먼 그룹).",
  ],
  confusables: [
    { slug: "quote", diff: "인용문은 다른 곳의 말·글을 옮겨 와 출처와 함께 보이는 표시(blockquote·figcaption)다. 고객 후기 구역은 그 인용 형태로 고객의 말을 모아 제품을 믿을 근거로 보여 주는 구역이다." },
    { slug: "carousel", diff: "캐러셀은 여러 장을 한 자리에서 넘겨 보는 위젯이라 한 번에 한 장만 보인다. 프라이머는 후기 묶음을 같은 크기·정렬로 최대 3~4개 함께 두는 방식을 든다." },
    { slug: "social-proof", diff: "사회적 증거는 남들이 고른 것을 보고 따라 고르는 경향(UX 원리)이다. 고객 후기는 그 경향을 쓰는 구역으로, ui-patterns.com과 프라이머 모두 후기가 사회적 증거가 된다고 한다." },
    { slug: "authority-principle", diff: "권위 원리는 전문가·권위자의 말을 더 따르는 경향이다. 후기 구역에 전문가 추천을 실을 때는 그 사람이 제품과 같은 분야의 권위인지 따진다(NN/g)." },
    { slug: "fake-social-proof", diff: "가짜 사회적 증거는 후기를 지어내거나 대가를 받은 사실을 숨기는 다크 패턴이다(FTC Deceptive Consumer Testimonials). 고객 후기 구역은 진짜 후기를 보여 주는 구역이다." },
    { slug: "logo-wall", diff: "로고 띠는 회사 로고만 모아 보여 주고, 고객 후기는 사람의 말·이름·사진으로 믿음을 준다." },
  ],
  prompts: {
    ko: "랜딩 페이지에 고객 후기 구역을 만들어 줘. 제목 '쓰는 분들의 이야기'(h2) 아래 후기 3개를 같은 크기 카드로 나란히(좁으면 한 단). 카드마다 <figure> 안 <blockquote>(3줄 이내 인용), <figcaption>에 이름·직함·회사, 실제 사진 또는 회사 로고(대체 글은 사람 이름·회사 이름). 인용은 고객이 한 말 그대로, 자동으로 넘기지 마.",
    en: "Add a testimonials section to the landing page: under the heading 'What our customers say' (h2), three same-size cards side by side (one column when narrow). Each card is a <figure> with a <blockquote> (quote of three lines or fewer) and a <figcaption> with name, role and company, plus a real photo or company logo (alt text = the person's or company's name). Use the customer's exact words and don't auto-rotate.",
    wrong: [
      { text: "후기 슬라이더 만들어 줘", slug: "carousel", why: "넘겨 보는 캐러셀이 나와 한 번에 하나만 보이고 자동 넘김이 붙기도 한다. 나란히 보이려면 '고객 후기 구역'이라고 말한다." },
      { text: "별점 리뷰 목록 넣어 줘", slug: "star-rating", why: "상품 리뷰·별점 입력이 나온다. 마케팅 페이지의 짧은 추천사는 '고객 후기(testimonials)'." },
    ],
  },
  anatomy: {
    markup: ["<section aria-labelledby> → 후기마다 <figure>: <blockquote>(인용) + <figcaption>(이름·직함, 선택: 사진·로고 <img alt>) — 이 사전의 체험."],
    aria: [
      "이 사전의 체험: 사진의 대체 글은 그 사람 이름, 로고는 회사 이름. 체험은 사진 대신 이니셜 원을 쓰고 장식으로 숨긴다.",
      "이 사전의 체험: 인용이 길면 '3~4줄을 넘었다'는 안내를 role=\"status\"로 알린다.",
    ],
    keyboard: ["배치 자체에 키 조작은 없다. 체험의 보기·인용 길이 선택은 라디오(←/→)."],
  },
  sources: [
    { title: "UI-Patterns.com — Testimonials", url: "https://ui-patterns.com/patterns/testimonials" },
    { title: "Primer (GitHub) Brand — Testimonial", url: "https://primer.style/brand/components/Testimonial/" },
    { title: "Nielsen Norman Group — Trustworthiness in Web Design: 4 Credibility Factors", url: "https://www.nngroup.com/articles/trustworthy-design/" },
  ],
};

export default term;
