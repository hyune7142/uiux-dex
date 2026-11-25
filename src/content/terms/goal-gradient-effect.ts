import type { Term } from "../schema";

const term: Term = {
  slug: "goal-gradient-effect",
  nameKo: "목표 기울기 효과",
  nameEn: "Goal-gradient effect",
  category: "ux-principles",
  subcategory: "cognitive-bias",
  aliases: ["목표 기울기 효과", "목표 경사 효과", "목표 근접 효과", "진행 표시 효과", "착각 진행 효과", "goal-gradient effect", "goal gradient", "illusionary goal progress", "목표에 가까울수록 빨라진다", "도장 카드 효과"],
  tagline: "목표가 가까워질수록 더 서두른다",
  summary:
    "목표에 가까워질수록 더 빨리, 더 열심히 움직이는 현상. 헐(Clark Hull, 1932)이 쥐가 먹이 가까이에서 더 빨리 달리는 것으로 처음 말했고, 키베츠·우르민스키·정(Kivetz, Urminsky & Zheng, 2006)이 커피 도장 카드 실험으로 사람에게서 확인했다. 실제 진척이 없어도 '이미 시작했다'고 보이면 빨라진다(착각 진행).",
  usage: [
    "원전 실험: 똑같이 10잔을 사야 하는데, 10칸 빈 카드를 받은 손님은 평균 15.6일, 12칸 중 2칸이 이미 찍힌 카드를 받은 손님은 12.7일 만에 채웠다(약 20% 빠름). 무료 커피에 가까워질수록 구매 간격도 평균 20% 짧아졌다(Kivetz 외, 2006).",
    "화면에서는 진행 정도를 보여 준다 — 가입 '3단계 중 2단계', 프로필 완성 80%, 적립 '2잔 남음'. 첫 칸을 이미 채운 상태로 시작하면(예: 가입만 해도 1단계 완료) 끝까지 가는 사람이 는다(Laws of UX).",
    "속임수로 쓰지 않는다: 실제로 끝난 일을 진행으로 보여 주고, '거의 다 됐어요'라며 남은 단계를 숨기거나 끝없이 늘리면 신뢰를 잃는다.",
  ],
  confusables: [
    { slug: "progress-bar", diff: "진행 막대는 작업이 얼마나 됐는지 보여 주는 UI이고, 목표 기울기 효과는 그런 진행 표시가 끝이 가까워 보일 때 사람을 더 서두르게 한다는 원리다." },
    { slug: "zeigarnik-effect", diff: "자이가르닉 효과는 끝나지 않은 일이 마음에 남아 이어 하려는 것이고, 목표 기울기 효과는 끝에 가까울수록 속도가 붙는 것이다." },
    { slug: "commitment-consistency", diff: "일관성 원리는 이미 한 약속·행동과 맞게 계속하려는 것이고, 목표 기울기 효과는 끝에 가까울수록 힘을 내는 것이다. NN/g의 23andMe 예처럼 진행 막대는 둘 다를 건드린다." },
  ],
  prompts: {
    ko: "가입 흐름에 목표 기울기 효과를 적용해 줘. 맨 위에 '4단계 중 1단계 완료'와 진행 막대를 두고, 이메일 확인만 끝나도 첫 단계가 채워진 채로 시작하게. 단계 수는 처음부터 정직하게 다 보여 줘.",
    en: "Apply the goal-gradient effect to sign-up: show '1 of 4 steps complete' with a progress bar at the top, and start with the first step already filled once the email is verified. Show the real total number of steps from the start.",
    wrong: [
      { text: "로딩할 때 진행 막대 보여 줘", slug: "progress-bar", why: "작업 진행을 보여 주는 진행 막대 UI 요청이다. 목표 기울기 효과는 사람의 동기를 다룬다." },
      { text: "단계가 몇 개 남았는지는 숨겨 줘", why: "남은 양을 숨기면 끝이 가까운지 알 수 없어 효과가 사라지고 신뢰도 잃는다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 동기에 관한 원리다. 화면에서는 진행 표시(<progress>, 단계 표시 '2/4', 도장 칸)와 미리 채운 첫 칸으로 나타난다.",
      "진행 정도는 숫자와 막대를 함께 보여 준다.",
    ],
    aria: [
      "<progress value max> 또는 role=\"progressbar\"에 aria-valuetext=\"4단계 중 2단계\"처럼 뜻이 통하는 값을 준다.",
      "단계가 바뀌면 제목이나 role=\"status\"로 '2단계: 프로필'을 알린다. 색만으로 끝난 단계를 구분하지 않는다.",
    ],
    keyboard: ["키 조작은 없다. 단계 표시가 링크라면 끝낸 단계로만 돌아갈 수 있게 하고, 현재 단계에 aria-current=\"step\"을 준다."],
  },
  sources: [
    { title: "Laws of UX — Goal-Gradient Effect", url: "https://lawsofux.com/goal-gradient-effect/" },
    { title: "Chicago Booth Review — Going for the goal (Kivetz, Urminsky & Zheng 2006 요약)", url: "https://www.chicagobooth.edu/review/going-goal" },
    { title: "Kivetz, Urminsky & Zheng (2006) — The Goal-Gradient Hypothesis Resurrected, Journal of Marketing Research 43", url: "https://business.columbia.edu/sites/default/files-efs/pubfiles/1200/goalgradient.pdf" },
  ],
};

export default term;
