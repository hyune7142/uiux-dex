import type { Term } from "../schema";

const term: Term = {
  slug: "error-summary",
  nameKo: "오류 요약",
  nameEn: "Error summary",
  category: "components",
  subcategory: "feedback",
  aliases: ["오류 요약", "에러 요약", "오류 요약 상자", "오류 목록", "error summary"],
  tagline: "페이지 위쪽에 틀린 곳을 모아 그 칸으로 가는 링크로 보이는 상자",
  summary:
    "보낸 폼에 틀린 곳이 있으면 페이지 위쪽에 'There is a problem'(문제가 있어요) 제목과 함께 오류를 모으고, 오류마다 그 답을 넣는 칸으로 가는 링크를 단 상자. GOV.UK와 NHS 디자인 시스템 모두 main 맨 위(브레드크럼·뒤로 가기 링크가 있으면 그 아래, h1 위)에 두고, 키보드 초점을 이 상자로 옮기며(각자의 프런트엔드 스크립트가 해 준다), 오류가 난 칸 곁에도 오류 메시지를 함께 보이라고 한다.",
  usage: [
    "폼을 보냈는데 틀린 곳이 있을 때, 칸 곁의 오류 메시지와 함께 쓴다(GOV.UK·NHS).",
    "칸이 여럿인 질문(날짜 등)은 오류가 난 첫 칸으로, 라디오·체크박스는 첫 보기로 잇는다(GOV.UK).",
    "칸 곁 오류 메시지와 같은 문구를 쓴다(NHS).",
    "페이지 <title> 앞에 'Error: '를 붙인다(GOV.UK 검증 패턴).",
  ],
  confusables: [
    { slug: "inline-error", diff: "인라인 오류는 틀린 칸 바로 곁에 붙는 글이다. 오류 요약은 페이지 위쪽에 틀린 곳들을 모아 그 칸으로 가는 링크로 보인다. GOV.UK는 둘을 함께 보이라고 한다." },
    { slug: "alert", diff: "알럿은 화면을 막고 답해야 닫히는 창이다. 오류 요약은 페이지 안에 놓인 상자라 막지 않고, 링크로 틀린 칸에 바로 간다." },
    { slug: "form", diff: "폼은 오류 요약이 붙는 양식 전체이고, 오류 요약은 보내기 뒤 폼 맨 위에 틀린 칸 목록을 모으는 상자다." },
  ],
  prompts: {
    ko: "회원가입 폼에서 보내기를 눌렀을 때 틀린 칸이 있으면 h1 위에 오류 요약 상자를 띄워 줘. 제목 '문제가 있어요', 아래 목록에 '이메일에 @를 넣어 주세요'처럼 오류마다 그 칸(#email)으로 가는 링크. 상자가 나타나면 초점을 상자로 옮기고(tabindex=\"-1\"), 같은 문구를 각 칸 곁 인라인 오류로도 보여 줘. 페이지 제목 앞에는 '오류: '를 붙여.",
    en: "When the sign-up form is submitted with errors, show an error summary above the h1: heading 'There is a problem' and a list where each error such as 'Enter an email address with an @' links to its field (#email). Move focus to the summary when it appears (tabindex=\"-1\"), show the same messages as inline errors next to each field, and prefix the page title with 'Error: '.",
    wrong: [
      { text: "틀리면 알림창 띄워 줘", slug: "alert", why: "화면을 막는 창이 떠서, 닫고 나면 무엇이 틀렸는지 다시 찾아야 한다. 틀린 칸으로 가는 링크 목록이면 '오류 요약'." },
      { text: "맨 위에 에러 토스트 띄워 줘", slug: "toast", why: "잠깐 떴다 사라져 오류를 읽고 칸으로 갈 수 없다." },
    ],
  },
  anatomy: {
    markup: [
      "<main> 맨 위(브레드크럼·뒤로 가기 링크 아래, <h1> 위)에 제목 'There is a problem' + 오류 목록, 오류마다 그 칸으로 가는 링크(GOV.UK·NHS).",
      "이 사전의 체험: 상자는 role=\"region\"과 tabindex=\"-1\"로 초점을 받고, aria-labelledby로 제목을 이름으로 삼는다.",
    ],
    aria: [
      "상자가 나타나면 키보드 초점을 상자로 옮긴다 — GOV.UK·NHS 프런트엔드 스크립트가 해 준다.",
      "오류가 난 칸마다 칸 곁 오류 메시지를 함께 둔다(GOV.UK 'Error message' 부품).",
    ],
    keyboard: [
      "Tab: 오류 링크 사이를 옮긴다.",
      "이 사전의 체험: 오류 링크에서 Enter를 누르면 그 칸으로 초점이 간다(주소는 바꾸지 않는다).",
    ],
  },
  sources: [
    { title: "GOV.UK Design System — Error summary", url: "https://design-system.service.gov.uk/components/error-summary/" },
    { title: "NHS digital service manual — Error summary", url: "https://service-manual.nhs.uk/design-system/components/error-summary" },
    { title: "GC Design System (캐나다) — Error summary", url: "https://design-system.canada.ca/en/components/error-summary/" },
  ],
};

export default term;
