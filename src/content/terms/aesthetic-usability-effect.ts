import type { Term } from "../schema";

const term: Term = {
  slug: "aesthetic-usability-effect",
  nameKo: "심미적 사용성 효과",
  nameEn: "Aesthetic–usability effect",
  category: "ux-principles",
  subcategory: "memory-perception",
  aliases: ["심미적 사용성 효과", "미적 사용성 효과", "심미성-사용성 효과", "Aesthetic-usability effect", "aesthetic usability", "보기 좋으면 쓰기 쉬워 보인다", "예쁘면 쓰기 편하다고 느낀다", "겉보기 사용성"],
  tagline: "보기 좋은 화면을 더 쓰기 쉽다고 느낀다",
  summary:
    "보기 좋게 다듬어진 화면을 실제 사용성과 상관없이 더 쓰기 쉽다고 느끼는 현상. 히타치 디자인 센터의 구로스와 가시무라(Kurosu & Kashimura, 1995, CHI)가 ATM 화면 배치 26가지를 252명에게 평가하게 했을 때, 겉보기 사용성은 아름다움 평가와 꽤 강하게 이어졌고(상관 0.589) 조작 순서·묶음 같은 실제 사용성 요인과는 거의 상관이 없었다(익숙함만 0.73으로 예외). 트랙틴스키(Tractinsky, 1997)가 다른 문화권에서 같은 결과를 냈다.",
  usage: [
    "다듬어진 겉모습은 첫인상과 신뢰를 높이고, 작은 불편을 너그럽게 넘기게 한다(Nielsen Norman Group).",
    "그래서 사용성 시험에서 문제를 가린다 — 참가자가 '예뻐서 좋다'고 말해도 실제로 과제를 끝냈는지, 어디서 헤맸는지를 행동으로 본다.",
    "원전의 한계: 참가자는 ATM을 직접 써 보지 않고 겉모습만 보고 평가했다. 실제로 쓰면 결과가 달라질 수 있다 — 아름다움이 쓰기 어려움을 대신하지 않는다.",
  ],
  confusables: [
    { slug: "jakobs-law", diff: "제이콥의 법칙은 익숙한 관례를 따르면 실제로 바로 쓴다는 것이고, 심미적 사용성 효과는 보기 좋으면 쓰기 쉽다고 '느낀다'는 것이다. 원전 실험에서도 익숙함은 아름다움만큼 겉보기 사용성을 끌어올렸다." },
    { slug: "von-restorff-effect", diff: "폰 레스토프 효과는 하나만 다르게 해 눈과 기억에 남기는 것이고, 심미적 사용성 효과는 화면 전체의 다듬어진 정도가 평가를 끌어올리는 것이다." },
    { slug: "peak-end-rule", diff: "피크엔드 법칙은 경험의 절정과 끝이 전체 평가를 좌우하는 것이고, 심미적 사용성 효과는 겉모습이 사용성 평가를 좌우하는 것이다." },
    { slug: "occams-razor", diff: "오컴의 면도날은 필요 없는 가정·요소를 덜어 내라는 설계 원리이고, 심미적 사용성 효과는 보기 좋은 화면을 더 쓰기 쉽다고 느끼는 현상이다 — 이 사전의 설명." },
    { slug: "halo-effect", diff: "후광 효과는 한 특성이 다른 특성 전체의 판단으로 번지는 더 넓은 현상이고, 심미적 사용성 효과는 그중 '보기 좋음 → 쓰기 쉬워 보임' 쪽이다. NN/g는 보기 좋은 사이트의 높은 만족도를 후광 효과로 설명한다." },
    { slug: "usability-heuristics", diff: "닐슨의 휴리스틱 8번 '심미적이고 간결한 디자인'은 관련 없는 정보를 빼라는 설계 원칙이고, 심미적 사용성 효과는 보기 좋으면 쓰기 쉽다고 지각하는 현상이다 — 이름은 비슷해도 다른 개념이다(이 사전의 설명)." },
  ],
  prompts: {
    ko: "설정 화면을 다듬어 줘. 간격은 4의 배수로 통일하고, 글자 크기는 3단계만, 칸들의 왼쪽 끝을 한 줄로 맞춰 줘. 그리고 사용성 시험 계획에는 '보기 좋다'는 의견 말고 과제 성공률과 걸린 시간을 재는 항목을 넣어 줘.",
    en: "Polish the settings screen: use a 4px spacing scale, only three type sizes, and align every field's left edge. In the usability test plan, measure task success rate and time on task rather than relying on 'it looks nice' comments.",
    wrong: [
      { text: "다른 사이트들처럼 배치해 줘", slug: "jakobs-law", why: "익숙한 관례를 따르는 제이콥의 법칙 요청이다. 겉모습 다듬기와는 다르다." },
      { text: "예쁘게 하면 사용성 시험은 안 해도 되지", why: "아름다움은 쓰기 쉽다는 느낌을 줄 뿐 실제 문제를 가린다. 행동으로 확인해야 한다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 지각 원리다. 화면에서는 정렬(격자), 일정한 간격 단계, 글자 크기 단계, 색 수 제한, 모서리·그림자 통일로 나타난다.",
      "같은 구조의 화면이라도 간격·정렬만 바꿔 '정돈된 / 엉성한' 두 벌을 비교하면 효과가 드러난다.",
    ],
    aria: [
      "아름다움을 위해 대비를 낮추지 않는다 — 옅은 회색 글자는 4.5:1(WCAG 1.4.3)을 지킨다.",
      "장식 그림은 alt=\"\"로 숨기고, 꾸밈 움직임은 움직임 줄이기 설정을 따른다.",
    ],
    keyboard: ["키 조작은 없다. 깔끔해 보이려고 초점 테두리를 없애지 않는다(outline: none 금지) — :focus-visible로 다듬어 보인다."],
  },
  sources: [
    { title: "Nielsen Norman Group — The Aesthetic-Usability Effect", url: "https://www.nngroup.com/articles/aesthetic-usability-effect/" },
    { title: "Kurosu & Kashimura (1995) — Apparent Usability vs. Inherent Usability, CHI '95", url: "https://chi1995.chistatic.hosting.acm.org/proceedings/shortppr/mk_bdy.htm" },
    { title: "Tractinsky (1997) — Aesthetics and Apparent Usability, CHI '97", url: "https://chi1997.acm.org/proceedings/paper/nt.html" },
    { title: "Laws of UX — Aesthetic-Usability Effect", url: "https://lawsofux.com/aesthetic-usability-effect/" },
  ],
};

export default term;
