import type { Term } from "../schema";

const term: Term = {
  slug: "fieldset",
  nameKo: "필드셋",
  nameEn: "Fieldset",
  category: "components",
  subcategory: "input",
  aliases: ["필드 셋", "입력 묶음", "폼 묶음", "질문 묶음", "레전드", "fieldset", "legend", "field group"],
  tagline: "관련 입력 여럿을 묶고 그 묶음에 제목(legend)을 다는 틀",
  summary:
    "주소의 도로명·상세 주소·우편번호, 배송 방법 라디오 여럿처럼 서로 관련된 입력을 한 틀로 묶고, 첫머리 <legend>로 묶음의 제목(질문)을 다는 HTML 요소. MDN은 '웹 폼에서 여러 조작과 라벨을 묶는 요소이고, 안에 든 첫 <legend>가 제목이 된다'고, GOV.UK는 '여러 입력 사이의 관계를 보여 줄 때 쓰고, 첫 요소는 묶음을 설명하는 legend여야 한다'고 한다. GOV.UK는 질문을 legend로 두면 화면 낭독기 사용자가 안의 입력들이 모두 그 질문에 딸린 것임을 알 수 있다고 설명한다.",
  usage: [
    "라디오·체크박스 묶음 — 보기 하나하나의 라벨만으로는 무엇을 묻는지 알 수 없을 때.",
    "주소·카드 정보처럼 칸 여럿이 하나의 답을 이룰 때.",
    "한 페이지에 질문 하나면 legend를 페이지 제목으로 써서 화면 낭독기가 같은 말을 두 번 읽지 않게 한다(GOV.UK).",
    "묶음 전체를 끌 때는 <fieldset disabled> 한 줄이면 안의 입력이 모두 꺼진다(MDN).",
  ],
  confusables: [
    { slug: "label", diff: "라벨은 입력칸 하나의 이름이다. 필드셋의 legend는 칸 여럿을 묶은 묶음 전체의 이름(질문)이다." },
    { slug: "radio-button", diff: "라디오 버튼은 보기 하나하나다. 필드셋은 그 보기들을 묶고 '배송 방법'처럼 무엇을 고르는지 질문을 다는 틀이다." },
    { slug: "form", diff: "폼은 묶음들과 보내기 버튼을 담은 양식 전체이고, 필드셋은 그 안에서 같은 질문의 컨트롤을 묶는 작은 묶음이다." },
    { slug: "chart-legend", diff: "차트 범례는 차트의 색·모양이 무엇을 뜻하는지 알리는 표다. 필드셋의 <legend>는 폼 칸 묶음의 제목 — 이름만 같다." },
  ],
  prompts: {
    ko: "주문 폼의 '받는 주소'를 필드셋으로 묶어 줘. <fieldset> 첫머리에 <legend>받는 주소</legend>, 안에 도로명 주소·상세 주소·우편번호 칸(각각 <label>). 위에 '주문자 주소와 같아요' 체크박스를 두고, 켜면 <fieldset disabled>로 안의 칸을 한꺼번에 꺼 줘.",
    en: "Group the order form's 'Delivery address' in a fieldset: <legend>Delivery address</legend> first, then street, detail and postcode fields, each with a <label>. Put a 'Same as billing address' checkbox above it; when checked, set <fieldset disabled> to turn off all the fields at once.",
    wrong: [
      { text: "배송 방법 라디오 위에 굵은 제목 글 넣어 줘", slug: "label", why: "보기에는 같아도 그냥 글이라 화면 낭독기가 보기를 읽을 때 질문을 함께 읽지 않는다. '필드셋 + legend'로 묶으라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "<fieldset><legend>배송 방법</legend> … 입력들 … </fieldset>. 제목은 안에 든 첫 <legend>(MDN, GOV.UK).",
      "<fieldset disabled>: 안의 입력이 모두 꺼지고 폼과 함께 보내지지 않는다. 단, <legend> 안의 입력은 꺼지지 않는다(MDN).",
    ],
    aria: [
      "<fieldset>의 기본 역할은 group(MDN). legend가 그 묶음의 이름이 된다.",
      "legend는 되도록 짧게 쓰고, 힌트 글로 쓸 수 없는 일반 도움말만 legend에 넣는다(GOV.UK).",
    ],
    keyboard: ["필드셋 자체는 Tab이 멈추지 않는다. 안의 입력이 각자 멈춘다(라디오 묶음은 한 번)."],
  },
  sources: [
    { title: "MDN — <fieldset>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/fieldset" },
    { title: "GOV.UK Design System — Fieldset", url: "https://design-system.service.gov.uk/components/fieldset/" },
    { title: "component.gallery — Fieldset", url: "https://component.gallery/components/fieldset/" },
  ],
};

export default term;
