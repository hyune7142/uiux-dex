import type { Term } from "../schema";

const term: Term = {
  slug: "contact-section",
  nameKo: "연락처 구역(문의 화면)",
  nameEn: "Contact us",
  category: "layout-patterns",
  subcategory: "section",
  aliases: ["연락처", "문의하기", "문의 페이지", "고객센터 안내", "연락처 페이지", "contact us", "contact page", "contact us page", "contact section", "get in touch", "help and contact"],
  tagline: "전화·메일·주소·운영 시간처럼 연락할 길을 모아 두는 곳",
  summary:
    "전화·메일·주소·운영 시간·채팅처럼 연락할 길을 모아 보여 주는 구역이나 페이지. GOV.UK: 서비스 안에서 연락처 정보를 주는 패턴 — 팀·부서에 연락하도록 도와야 할 때 쓰고, 예제는 전화(운영 시간·요금 안내)·문자 전화·이메일 등을 묶어 보여 준다. NN/g: 사람들은 여전히 '문의하기' 페이지에서 회사 주소·전화번호·이메일 주소를 기대한다 — 문의 양식이나 채팅 같은 자동 도구로 숨기거나 바꾸지 않는다.",
  usage: [
    "서비스 이용 중 도움이 필요한 화면, 회사 사이트의 '문의하기' 페이지.",
    "연락할 수 있는 시간과 언제쯤 답을 받는지 알린다(NN/g).",
    "채팅·SNS는 믿을 만하게 운영할 때만 함께 둔다(NN/g).",
    "전화번호를 숨기거나 문의 양식만 남기지 않는다(NN/g).",
  ],
  confusables: [
    { slug: "footer", diff: "푸터는 모든 페이지 맨 아래 띠로 연락처 링크 한 줄을 담기도 하고, 연락처 구역은 연락할 길과 시간을 자세히 모은 구역·페이지다." },
    { slug: "faq-section", diff: "자주 묻는 질문은 사람이 스스로 답을 찾게 하고, 연락처 구역은 답을 못 찾았을 때 사람에게 닿는 길을 준다." },
  ],
  prompts: {
    ko: "고객센터 연락처 구역을 만들어 줘: 제목 '도움이 필요하신가요', 전화(1588-0000, 평일 9~18시, 주말 휴무), 이메일(답변은 영업일 1일 안), 1:1 채팅 버튼, 회사 주소. 전화번호는 tel: 링크로 누르면 바로 걸리게 해 줘.",
    en: "Build a customer support contact section: heading 'Need help?', phone (1588-0000, weekdays 9–18, closed weekends), email (reply within 1 business day), a live chat button, and the company address. Make the phone number a tel: link.",
    wrong: [
      { text: "문의 폼만 넣어 줘", why: "NN/g: 주소·전화·메일을 문의 양식으로 대신하지 말라고 한다. 연락처를 함께 보여 준다." },
      { text: "푸터에 연락처 넣어 줘", slug: "footer", why: "맨 아래 한 줄 링크로만 들어간다. 운영 시간·답변 시간까지 담으려면 '연락처 구역'." },
    ],
  },
  anatomy: {
    markup: ["<h2>제목 + 방법마다 <h3>(전화·이메일 등) + 목록(번호·시간). 전화는 <a href=\"tel:…\">, 메일은 <a href=\"mailto:…\">, 주소는 <address>(이 사전의 설명)."],
    aria: ["특별한 ARIA 없이 제목 구조로 충분하다."],
    keyboard: ["특별한 키 조작은 없다. 링크·버튼이 Tab으로 닿는다."],
  },
  sources: [
    { title: "GOV.UK Design System — Contact a department or service team", url: "https://design-system.service.gov.uk/patterns/contact-a-department-or-service-team/" },
    { title: "NN/g — Contact Us Pages", url: "https://www.nngroup.com/articles/contact-us-pages/" },
  ],
};

export default term;
