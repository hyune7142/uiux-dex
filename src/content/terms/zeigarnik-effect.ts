import type { Term } from "../schema";

const term: Term = {
  slug: "zeigarnik-effect",
  nameKo: "자이가르닉 효과",
  nameEn: "Zeigarnik effect",
  category: "ux-principles",
  subcategory: "memory-perception",
  aliases: ["자이가르닉 효과", "자이가닉 효과", "제이가르닉 효과", "Zeigarnik effect", "미완성 효과", "끝내지 못한 일이 기억에 남는다", "오브샨키나 효과", "Ovsiankina effect", "하다 만 일 이어 하기"],
  tagline: "하다 만 일이 마음에 남는다는 주장(근거는 엇갈림)",
  summary:
    "중간에 끊긴 일이 끝낸 일보다 더 잘 기억된다는 주장. 블루마 자이가르닉(Bluma Zeigarnik, 1927)이 작은 과제 여러 개를 시키며 일부를 중간에 멈추게 한 실험에서 보고했다. 다만 2025년 메타분석(Ghibellini & Meier)은 '더 잘 기억한다'는 부분은 되풀이 확인이 어렵고, 끊긴 일을 '다시 이어 하려는' 경향(오브샨키나 효과, 1928)이 더 일관되게 나타난다고 결론지었다.",
  usage: [
    "정확히 말하기: '사람은 끝내지 못한 일을 더 잘 기억한다'는 대중적 설명은 근거가 약하다. 디자인에서 쓸 만한 부분은 끊긴 일을 보여 주면 '이어서 끝내려는' 경향이 있다는 쪽이다(Ghibellini & Meier, 2025).",
    "화면에서는 하다 만 일을 다시 찾기 쉽게 한다 — '작성 중인 글 1개', 프로필 완성 목록, 장바구니에 남은 물건, 강의 '이어 보기'(Laws of UX, Nielsen Norman Group).",
    "남은 일을 알림·빨간 점으로 끝없이 들이밀어 불안을 만들지 않는다. 사용자가 그만두기로 한 일은 쉽게 지우거나 숨길 수 있게 한다.",
  ],
  confusables: [
    { slug: "goal-gradient-effect", diff: "목표 기울기 효과는 목표에 가까울수록 더 서두르는 것이고, 자이가르닉 효과는 아직 끝나지 않은 일이 마음에 남아 이어 하려는 것이다. '거의 다 됐어요' 진행 표시는 둘을 함께 쓴다." },
    { slug: "peak-end-rule", diff: "피크엔드 법칙은 끝난 경험을 절정과 끝으로 평가하는 것이고, 자이가르닉 효과는 끝나지 않은 일이 남기는 긴장에 관한 것이다." },
    { slug: "millers-law", diff: "밀러의 법칙은 한 번에 붙들어 둘 수 있는 기억의 양이고, 자이가르닉 효과는 끝냈는지 여부가 기억·행동에 주는 영향이다." },
  ],
  prompts: {
    ko: "온보딩에 하다 만 일 이어 하기를 넣어 줘. 홈 위쪽에 '프로필 완성 3/5' 카드를 두고 남은 두 가지를 바로 누를 수 있게, 오른쪽에 '숨기기' 버튼도 둬. 알림·빨간 점으로 재촉하지는 마.",
    en: "Add resumable unfinished tasks to onboarding: put a 'Profile 3/5 complete' card at the top of home with the two remaining items directly actionable and a 'Hide' button on the right. Don't nag with notifications or red dots.",
    wrong: [
      { text: "목표 근처에서 보너스 줘서 서두르게", slug: "goal-gradient-effect", why: "목표가 가까울수록 빨라지는 목표 기울기 효과를 쓰는 요청이다." },
      { text: "끝낼 때까지 매일 알림 보내 줘", why: "남은 일로 불안을 만드는 재촉이다. 이어 하기 쉽게 하는 것과 다르다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 기억·동기에 관한 주장이다. 화면에서는 하다 만 일 목록, 완성도 표시(3/5, <progress>), '이어서 하기' 버튼, 임시 저장으로 나타난다.",
      "임시 저장한 글·장바구니처럼 끊긴 일은 다시 들어왔을 때 같은 자리에서 시작하게 저장해 둔다.",
    ],
    aria: [
      "완성도는 '5개 중 3개 완료'처럼 글로 알린다. <progress>나 role=\"progressbar\"에는 aria-valuetext를 준다.",
      "남은 일을 색(빨강)만으로 알리지 않고, 깜빡이는 재촉 표시는 쓰지 않는다.",
    ],
    keyboard: ["키 조작은 없다. '이어서 하기'와 '숨기기'를 모두 Tab으로 닿게 하고, 숨긴 뒤 초점이 갈 곳을 정해 둔다."],
  },
  sources: [
    { title: "Ghibellini & Meier (2025) — Interruption, recall and resumption: a meta-analysis of the Zeigarnik and Ovsiankina effects, Humanities and Social Sciences Communications 12", url: "https://www.nature.com/articles/s41599-025-05000-w" },
    { title: "Laws of UX — Zeigarnik Effect", url: "https://lawsofux.com/zeigarnik-effect/" },
    { title: "Nielsen Norman Group — The Zeigarnik Effect (video)", url: "https://www.nngroup.com/videos/zeigarnik-effect/" },
  ],
};

export default term;
