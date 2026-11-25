import type { Term } from "../schema";

const term: Term = {
  slug: "occams-razor",
  nameKo: "오컴의 면도날",
  nameEn: "Occam's razor",
  category: "ux-principles",
  subcategory: "ux-law",
  aliases: ["오컴의 면도날", "Occam's razor", "Ockham's razor", "절약의 법칙", "law of parsimony", "lex parsimoniae"],
  tagline: "똑같이 맞는다면 가정이 가장 적은 쪽을 고른다",
  summary:
    "똑같이 잘 들어맞는 가설이 여럿이면 가정이 가장 적은 것을 고르라는 원리(Laws of UX). 라틴어 이름은 lex parsimoniae(절약의 법칙)이고, 14세기 영국의 프란치스코회 수사·철학자 오컴의 윌리엄(William of Ockham, 약 1287~1347)에게서 이름을 땄다. 오컴이 이 원리를 직접 명시하지는 않았지만 비슷한 생각을 자주 썼다(IxDF).",
  usage: [
    "설계에서는(Laws of UX): 복잡성을 줄이는 가장 좋은 방법은 처음부터 만들지 않는 것이다. 요소마다 따져 기능을 해치지 않는 선에서 최대한 덜어 내고, 더 덜어 낼 것이 없을 때 비로소 끝났다고 본다.",
    "IxDF가 드는 적용: 단순한 내비게이션, 군더더기 없는 화면, 쉬운 말, 칸이 적은 폼, 필요할 때만 보여 주는 정보(점진적 공개), 분명한 행동 버튼.",
    "주의(IxDF): 지나치게 단순하게 하면 필요한 기능이 빠지거나 쓰기 어려워진다. 사용자 집단마다 맞는 정도가 다르고, 복잡한 일에는 복잡한 해법이 필요할 때도 있다.",
    "흔한 오해: 이 원리는 '가장 단순한 해법이 옳다'로 자주 바뀌어 인용되지만 원래 뜻과 꼭 같지는 않다(IxDF). KISS(Keep it simple, stupid)와도 같지 않다 — IxDF는 둘이 단순함을 중시하는 점은 닮았지만, 오컴의 면도날은 여러 대안 중 더 단순한 쪽을 고르는 문제 해결 원리(더 전략적)이고 KISS는 설계에서 불필요한 복잡성을 피하라는 원칙(더 실무적)이라고 쓴다. 그래서 이 사전은 KISS를 별칭으로 넣지 않았다.",
  ],
  confusables: [
    { slug: "aesthetic-usability-effect", diff: "심미적 사용성 효과는 보기 좋은 화면을 더 쓰기 쉽다고 '느끼는' 현상이고, 오컴의 면도날은 필요 없는 요소를 덜어 내라는 설계 원리다. 덜어 낸 화면이 보기에도 좋을 수 있지만 둘은 다른 이야기다 — 이 사전의 설명." },
    { slug: "hicks-law", diff: "힉의 법칙은 보기가 많을수록 결정 시간이 로그 꼴로 는다는 법칙이고, 오컴의 면도날은 가정·요소를 덜어 내라는 원리다. IxDF는 둘이 분야는 다르지만 단순함과 불필요한 요소 줄이기를 함께 권한다고 쓴다." },
    { slug: "teslers-law", diff: "테슬러의 법칙은 덜어 낼 수 없는 복잡성이 남아 누군가 떠안아야 한다는 원리이고, 오컴의 면도날은 덜어 낼 수 있는 것은 덜어 내라는 원리다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "알림 설정 화면을 오컴의 면도날로 다듬어 줘. 항목마다 '이게 없으면 사용자가 못 하는 일이 있나?'를 따져 없는 항목(장식 배너·광고 카드)은 빼고, 같은 일을 하는 두 설정은 하나로 합치고, 긴 도움말은 한 줄로 줄여 줘. 뺀 항목과 이유는 목록으로 따로 알려 줘.",
    en: "Trim the notification settings screen with Occam's razor: for each item ask 'is there anything the user can't do without it?' and remove the ones that fail (decorative banner, promo card), merge two settings that do the same thing, and cut the long help text to one line. List what you removed and why separately.",
    wrong: [
      { text: "화면을 예쁘게 다듬어 줘", slug: "aesthetic-usability-effect", why: "겉모습을 바꾸는 요청이다. 오컴의 면도날은 덜어 낼 요소를 따지는 원리다." },
      { text: "보기를 줄여서 고르는 시간을 줄여 줘", slug: "hicks-law", why: "보기 수와 결정 시간의 관계인 힉의 법칙이다. 오컴의 면도날은 보기뿐 아니라 가정·요소 전반을 덜어 내라는 원리다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 설계 원리다. 화면에서는 덜어 낸 메뉴·칸·장식, 하나로 합친 설정, 짧아진 문구로 나타난다."],
    aria: ["덜어 낼 때 라벨, 건너뛰기 링크, 오류 안내처럼 보조 기술이 기대는 요소는 장식이 아니니 남긴다 — 이 사전의 설명."],
    keyboard: ["키 조작은 없다. 요소를 뺀 뒤에도 남은 요소의 초점 순서가 화면 순서와 맞는지 확인한다."],
  },
  sources: [
    { title: "Laws of UX — Occam's Razor", url: "https://lawsofux.com/occams-razor/" },
    { title: "Interaction Design Foundation — Occam's Razor", url: "https://ixdf.org/literature/topics/occam-s-razor" },
    { title: "Interaction Design Foundation — Keep It Simple, Stupid (KISS)", url: "https://ixdf.org/literature/topics/keep-it-simple-stupid" },
  ],
};

export default term;
