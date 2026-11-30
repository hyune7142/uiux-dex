import type { Term } from "../schema";

const term: Term = {
  slug: "priming",
  nameKo: "점화 효과",
  nameEn: "Priming",
  category: "ux-principles",
  subcategory: "memory-perception",
  aliases: ["점화 효과", "점화", "프라이밍 효과", "priming", "priming effect"],
  tagline: "먼저 본 것이 다음 반응을 슬며시 기울인다",
  summary:
    "먼저 접한 자극이 그 뒤의 — 관련 없어 보이는 — 다른 자극에 대한 반응에 영향을 주는 현상(NN/g). The Decision Lab은 '어떤 자극에 노출된 것이 그 연결을 알아차리지 못한 채 다음 물음에 대한 반응에 영향을 주는 것'이라고 쓴다. NN/g 예: '갓 구운 빵 냄새가 퍼졌다'는 문장을 읽은 뒤 B_ _ T_R 빈칸을 채우면 다른 말보다 butter가 떠오르기 쉽다 — '빵'이 연관된 개념을 미리 깨워 두기 때문이다.",
  usage: [
    "화면 요소가 행동을 점화한다: 결제 화면의 '쿠폰 코드' 칸은 쿠폰을 생각지 않던 사람에게도 결제를 멈추고 쿠폰을 찾으러 나가게 한다 — NN/g가 사용성 시험에서 거듭 본 일이다. 첫 화면의 사진·내용은 사이트에 대한 기대를 만들고, 기대가 틀리면 쓰기 어렵다고 느낀다(NN/g 예: 어린아이 사진만 있어 유치원으로 오해받은 학교 사이트).",
    "사용성 시험에서도 조심한다: 과제 문구에 화면의 낱말을 그대로 쓰면 참가자는 그 낱말만 찾는다. 진행자의 지나친 친절이나 말 많음도 참가자를 점화한다(NN/g).",
    "효과 크기에 대한 주의: 사회적 점화 연구 상당수가 재현에 실패했다(예: 1996년 '노인 걸음' 연구의 재현 실패, 따뜻한 음료를 든 뒤 사람을 더 따뜻하게 평가한다는 2009년 연구 — 2024년 사전 등록 재현에서 효과 없음). 다만 앞선 자극이 생각·판단에 영향을 준다는 기본 개념은 오래 재현됐고, 쟁점은 행동까지 바꾸느냐다(The Decision Lab).",
    "윤리: 알아차리지 못하게 행동에 영향을 주는 것은 자율성을 해칠 수 있어, 설득이 강한 분야에서의 사용은 논쟁거리다(The Decision Lab). NN/g는 사용자의 필요와 사이트의 목표가 맞는 쪽으로 쓰라고 쓴다.",
  ],
  confusables: [
    { slug: "permission-priming", diff: "권한 요청 사전 안내(퍼미션 프라이밍)는 시스템 권한 창 앞에 이유를 설명하는 화면 흐름의 이름이고, 점화 효과(프라이밍)는 먼저 본 자극이 다음 반응을 기울이는 심리 현상이다. 같은 낱말(priming)을 쓴다. 이 사전의 출처는 둘의 관계를 다루지 않는다." },
    { slug: "anchoring", diff: "앵커링은 먼저 본 '숫자'가 뒤의 수치 판단의 기준점이 되는 편향이고, 점화 효과는 먼저 본 자극이 연관된 생각·반응 전반을 미리 깨워 두는 현상이다. 이 사전의 설명." },
    { slug: "framing-effect", diff: "프레이밍 효과는 '같은 내용'을 어떻게 표현하느냐에 따라 선택이 달라지는 것이고, 점화 효과는 '앞서 본 다른 자극'이 뒤의 반응에 영향을 주는 것이다. 이 사전의 설명." },
  ],
  prompts: {
    ko: "결제 화면에서 쿠폰 칸이 사용자를 이탈로 점화하지 않게 바꿔 줘. 빈 '쿠폰 코드' 입력칸을 늘 펼쳐 두지 말고 '쿠폰이 있나요?' 글자 링크로 접어 두고, 적용할 수 있는 쿠폰이 있으면 '적용 가능한 쿠폰 1장' 목록에서 바로 고르게 해 줘.",
    en: "Stop the coupon field on the checkout screen from priming users to leave: instead of an always-open empty 'Coupon code' input, collapse it behind a 'Have a coupon?' text link, and when the user has applicable coupons, let them pick from an 'Available coupons (1)' list right there.",
    wrong: [
      { text: "쿠폰 코드 입력칸을 결제 버튼 바로 위에 크게 둬", why: "NN/g 시험에서 쿠폰 칸은 쿠폰을 찾으러 결제를 떠나게 만들었다." },
      { text: "가격 옆에 원래 가격을 크게 보여 줘", slug: "anchoring", why: "먼저 본 숫자가 기준점이 되는 앵커링이 나온다 — 점화 효과와 다른 편향이다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 기억·지각의 현상이다. 화면에서는 무엇을 먼저 보여 주느냐(사진, 낱말, 입력칸의 존재)로 나타난다."],
    aria: ["접어 둔 입력칸을 여는 링크·버튼은 aria-expanded로 열림 상태를 알린다(공개·접기 패턴)."],
    keyboard: ["키 조작은 없다. 접어 둔 칸은 Enter·Space로 연다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Priming and User Interfaces", url: "https://www.nngroup.com/articles/priming/" },
    { title: "The Decision Lab — Priming", url: "https://thedecisionlab.com/biases/priming" },
  ],
};

export default term;
