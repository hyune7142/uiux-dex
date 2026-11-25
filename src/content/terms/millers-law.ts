import type { Term } from "../schema";

const term: Term = {
  slug: "millers-law",
  nameKo: "밀러의 법칙",
  nameEn: "Miller's law",
  category: "ux-principles",
  subcategory: "ux-law",
  aliases: ["밀러의 법칙", "매직 넘버 7", "마법의 숫자 7", "7±2", "칠 더하기 빼기 이", "Miller's law", "magical number seven", "청킹", "덩어리로 묶기", "chunking", "단기 기억 용량"],
  tagline: "한 번에 붙들어 두는 기억은 몇 덩어리뿐이다",
  summary:
    "사람이 짧은 시간 머릿속에 붙들어 둘 수 있는 양은 몇 덩어리(청크)로 한정된다는 원리. 밀러(George A. Miller, 1956)가 논문 '마법의 숫자 7, 더하기 빼기 2'에서 정리했다. 이후 연구는 되뇌지 못하게 하면 실제 용량이 4개 안팎(Cowan, 2001)이라고 본다. 핵심은 숫자 7이 아니라 '덩어리로 묶으면 더 많이 기억한다'는 점이다.",
  usage: [
    "전화번호 010-1234-5678, 카드 번호 4자리씩처럼 긴 정보를 의미 있는 덩어리로 끊어 보여 준다(청킹). 인증 번호·계좌 번호 입력도 같다.",
    "흔한 오해 바로잡기: '메뉴·탭은 7개까지'는 밀러의 법칙이 아니다. 화면에 보이는 메뉴는 기억할 필요가 없어 단기 기억 한계와 상관이 없다(Nielsen Norman Group). 메뉴 개수는 훑기 쉬움과 화면 폭으로 정한다.",
    "사용자에게 앞 화면의 내용을 기억하라고 요구하지 않는다 — 비교할 정보는 한 화면에 나란히, 앞 단계에서 고른 값은 다음 단계에도 보여 준다.",
  ],
  confusables: [
    { slug: "hicks-law", diff: "힉의 법칙은 눈앞의 보기 중 하나를 고르는 시간이고, 밀러의 법칙은 보이지 않는 것을 머릿속에 붙들어 두는 양이다." },
    { slug: "choice-overload", diff: "선택 과부하는 보기가 많아 결정을 미루거나 덜 만족하는 현상이고, 밀러의 법칙은 기억 용량의 한계다. '보기 7개 이하' 규칙은 어느 쪽에서도 나오지 않는다." },
    { slug: "zeigarnik-effect", diff: "자이가르닉 효과는 끝내지 못한 일이 더 잘 기억된다는 주장이고, 밀러의 법칙은 한꺼번에 붙들어 둘 수 있는 양의 한계다." },
    { slug: "cognitive-load", diff: "인지 부하는 화면이 머리에 지우는 짐 전체이고, 밀러의 법칙은 그 머리가 짧게 붙들어 두는 덩어리 수의 한계다. Laws of UX는 둘을 가까운 개념으로 묶는다." },
    { slug: "working-memory", diff: "작업 기억은 일하는 동안 정보를 붙들고 굴리는 체계이고, 밀러의 7±2는 단기 기억의 용량이다(NN/g의 구분). 수치도 출처마다 달라 Laws of UX는 작업 기억을 4~7덩어리·20~30초, The Decision Lab은 4라고 쓴다." },
  ],
  prompts: {
    ko: "본인 인증 화면에 밀러의 법칙(청킹)을 적용해 줘. 휴대폰 번호는 입력하는 대로 010-1234-5678처럼 3·4·4로 끊어 보여 주고, 6자리 인증 번호는 3자리씩 띄워 보여 줘. 앞 단계에서 받은 번호는 이 화면 위에도 다시 보여 줘.",
    en: "Apply Miller's law (chunking) to the identity-verification screen: format the phone number as 3-4-4 groups while typing (010-1234-5678), show the 6-digit code as two groups of three, and repeat the number entered in the previous step at the top of this screen.",
    wrong: [
      { text: "메뉴를 7개 이하로 줄여 줘", slug: "hicks-law", why: "보이는 메뉴는 기억할 필요가 없어 밀러의 법칙과 상관없다. 고르는 시간 문제라면 힉의 법칙과 묶음 설계가 맞다." },
      { text: "숫자를 한 줄로 붙여서 보여 줘", why: "덩어리 없이 붙은 긴 숫자는 읽고 옮겨 적기 어렵다 — 청킹의 반대다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 설계 원리다. 화면에서는 긴 값의 덩어리 끊기(입력 서식, 사이 띄움), 묶음 제목, 이전 단계 요약으로 나타난다.",
      "끊어 보여 주는 글자는 CSS 간격(letter-spacing, gap)이나 서식 함수로 만들고, 실제 값에는 하이픈을 넣지 않아도 되게 서버에서 정리한다.",
    ],
    aria: [
      "덩어리로 나눈 입력칸 여러 개(인증 번호 6칸)는 화면 낭독기에 하나의 입력으로 읽히게 하거나 각 칸에 '6자리 중 1번째' 같은 이름을 붙인다. 붙여 넣기도 받는다.",
      "WCAG 3.3.7(중복 입력): 앞에서 넣은 정보를 다시 기억해 넣게 하지 않는다.",
    ],
    keyboard: ["키 조작은 없다. 덩어리마다 칸을 나눴다면 다 채우면 다음 칸으로, Backspace는 앞 칸으로 자연스럽게 움직이게 한다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Short-Term Memory and Web Usability", url: "https://www.nngroup.com/articles/short-term-memory-and-web-usability/" },
    { title: "Laws of UX — Miller's Law", url: "https://lawsofux.com/millers-law/" },
    { title: "Cowan (2001) — The magical number 4 in short-term memory, Behavioral and Brain Sciences 24", url: "https://doi.org/10.1017/S0140525X01003922" },
  ],
};

export default term;
