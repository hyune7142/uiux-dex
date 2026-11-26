import type { Term } from "../schema";

const term: Term = {
  slug: "hicks-law",
  nameKo: "힉의 법칙",
  nameEn: "Hick's law",
  category: "ux-principles",
  subcategory: "ux-law",
  aliases: ["힉의 법칙", "힉 하이먼 법칙", "힉-하이먼 법칙", "Hick's law", "Hick-Hyman law", "hicks law", "보기가 많을수록 고르는 시간이 늘어나는 법칙", "선택 반응 시간"],
  tagline: "보기가 늘수록 고르는 시간이 로그 꼴로 늘어난다",
  summary:
    "고를 수 있는 보기의 수가 늘면 결정에 걸리는 시간이 늘어나되, 보기 수에 비례하지 않고 로그 꼴(보기 2배 → 시간 한 칸씩)로 늘어난다는 법칙. 힉(W. E. Hick, 1952)과 하이먼(R. Hyman, 1953)이 불빛 신호에 맞는 단추를 누르는 실험으로 정리했다. 식은 반응 시간 = a + b·log2(n + 1).",
  usage: [
    "원전 조건: 보기가 무엇인지 이미 알고, 어느 것이 나올지 비슷하게 가능한 '선택 반응' 과제에서 맞는 법칙이다. 처음 보는 긴 목록을 훑어 찾는 일은 하나씩 읽는 시각 탐색이라 시간이 거의 개수에 비례해 늘어난다(Nielsen Norman Group).",
    "화면에서는 한 번에 내미는 결정을 줄인다 — 가입 단계를 나누고, 자주 쓰는 동작만 먼저 보이고 나머지는 '더보기'로 접고, 추천 하나를 눈에 띄게 둔다(Laws of UX).",
    "'보기는 적을수록 좋다'는 뜻이 아니다. 메뉴를 너무 잘게 쪼개 단계가 늘면 오히려 느려진다 — 잘 묶어 이름 붙인 긴 목록이 여러 단계보다 빠를 수 있다.",
  ],
  confusables: [
    { slug: "choice-overload", diff: "힉의 법칙은 고르는 '시간'이 보기 수에 따라 로그 꼴로 늘어난다는 것이고, 선택 과부하는 보기가 너무 많으면 아예 안 고르거나 고른 뒤 덜 만족하는 '결과'에 관한 것이다." },
    { slug: "fitts-law", diff: "피츠의 법칙은 정한 목표까지 손(포인터)을 옮기는 시간이고, 힉의 법칙은 그보다 앞서 무엇을 누를지 정하는 시간이다." },
    { slug: "millers-law", diff: "밀러의 법칙은 머릿속에 한꺼번에 붙들어 둘 수 있는 양이고, 힉의 법칙은 눈앞에 보이는 보기 중 하나를 고르는 시간이다. 둘 다 '메뉴는 7개까지' 같은 규칙의 근거가 아니다." },
    { slug: "cognitive-load", diff: "인지 부하는 읽고 기억하고 결정하는 정신적 수고 전체이고, 힉의 법칙은 그중 보기 수와 고르는 시간의 관계 하나다 — 이 사전의 설명." },
    { slug: "occams-razor", diff: "오컴의 면도날은 가정·요소를 덜어 내라는 원리이고, 힉의 법칙은 보기 수와 고르는 시간의 관계다. IxDF는 둘이 분야는 다르지만 단순함과 불필요한 요소 줄이기를 함께 권한다고 쓴다." },
  ],
  prompts: {
    ko: "설정 화면에 힉의 법칙을 적용해 줘. 자주 쓰는 설정 4개만 맨 위에 보이고, 나머지는 '고급 설정' 아래로 묶어 이름 붙여 줘. 단계를 늘리지는 말고, 묶음마다 제목을 달아 훑기 쉽게.",
    en: "Apply Hick's law to the settings screen: show only the four most-used settings at the top and group the rest under a labeled 'Advanced settings' section. Don't add extra steps — give each group a heading so it's easy to scan.",
    wrong: [
      { text: "메뉴를 7개로 줄여 줘, 밀러의 법칙대로", slug: "millers-law", why: "밀러의 7±2는 단기 기억 실험이지 메뉴 개수 규칙이 아니다. 보이는 메뉴는 기억할 필요가 없다." },
      { text: "버튼을 크게 해서 빨리 고르게 해 줘", slug: "fitts-law", why: "버튼 크기·거리는 누르기까지의 이동 시간(피츠)이다. 무엇을 고를지 정하는 시간은 보기 수(힉)가 좌우한다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 설계 원리다. 화면에서는 한 화면의 보기 수, 묶음(<fieldset>·<section>과 제목), '더보기'(<details>·메뉴 버튼)로 나타난다.",
      "추천 보기 하나를 강조하면 결정이 빨라진다 — 강조는 하나만 둔다.",
    ],
    aria: [
      "묶음에는 제목(<legend>, <h2>)을 달아 화면 낭독기 사용자도 제목으로 건너뛰며 고르게 한다.",
      "접어 둔 보기는 aria-expanded로 접힘 상태를 알린다.",
    ],
    keyboard: ["키 조작은 없다. 보기가 많으면 Tab을 여러 번 눌러야 하므로 묶음 사이를 화살표 키로 움직이는 구조(라디오 그룹·목록 상자)를 쓰면 키보드 사용자도 빨라진다."],
  },
  sources: [
    { title: "Laws of UX — Hick's Law", url: "https://lawsofux.com/hicks-law/" },
    { title: "Nielsen Norman Group — Hick's Law: Long Menus Slow Users Down (video)", url: "https://www.nngroup.com/videos/hicks-law-long-menus/" },
    { title: "Nielsen Norman Group — Menu Design: Checklist of 15 UX Guidelines", url: "https://www.nngroup.com/articles/menu-design/" },
  ],
};

export default term;
