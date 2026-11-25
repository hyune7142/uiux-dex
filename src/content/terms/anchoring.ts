import type { Term } from "../schema";

const term: Term = {
  slug: "anchoring",
  nameKo: "앵커링",
  nameEn: "Anchoring effect",
  category: "ux-principles",
  subcategory: "cognitive-bias",
  aliases: ["앵커링 효과", "닻 내림 효과", "기준점 효과", "정박 효과", "anchoring", "anchoring bias", "anchoring effect", "처음 본 숫자에 끌리는 현상"],
  tagline: "처음 본 숫자가 기준이 되어 뒤의 판단을 끌어당기는 현상",
  summary:
    "먼저 본 숫자(닻)를 기준으로 삼아, 그 뒤의 어림·판단이 닻 쪽으로 끌려가는 인지 편향. 닻이 아무 상관 없는 숫자여도 효과가 난다. 트버스키와 카너먼(Tversky & Kahneman, 1974, Science)이 처음 정리했다.",
  usage: [
    "원전 실험: 돌림판에서 나온 숫자(10 또는 65)를 본 뒤 '유엔 회원국 중 아프리카 나라 비율'을 어림하게 하자, 10을 본 무리는 중앙값 25%, 65를 본 무리는 45%라고 답했다(Tversky & Kahneman, 1974).",
    "화면에서는 취소선 정가 옆의 할인가, 기부 금액 추천 버튼, 입력칸의 기본값이 닻이 된다(Nielsen Norman Group). 비싼 요금제를 먼저 보여 주는 요금표도 같은 원리다.",
    "기본값·첫 숫자는 사용자 판단을 실제로 움직이므로 정직하게 정한다 — 부풀린 '정가'로 할인을 크게 보이게 하는 것은 속임수 설계(다크 패턴)다.",
  ],
  confusables: [
    { slug: "framing-effect", diff: "프레이밍은 같은 사실을 어떻게 말하느냐(90% 성공 / 10% 실패)로 선택이 바뀌는 것이고, 앵커링은 먼저 본 숫자가 뒤의 어림을 끌어당기는 것이다." },
    { slug: "default-effect", diff: "디폴트 효과는 정해 둔 값을 바꾸지 않고 그대로 두는 것이고, 앵커링은 먼저 본 숫자가 뒤의 어림을 끌어당기는 것이다. 입력칸의 기본 숫자는 둘 다로 작동한다." },
    { slug: "priming", diff: "점화 효과는 먼저 본 자극이 연관된 생각·반응 전반을 미리 깨워 두는 현상이고, 앵커링은 먼저 본 숫자가 뒤의 수치 판단의 기준점이 되는 편향이다. 이 사전의 설명." },
    { slug: "availability-heuristic", diff: "가용성 어림법은 쉽게 떠오르는 사례로 빈도·확률을 어림하는 것이고, 앵커링은 먼저 본 숫자가 수치 어림의 기준점이 되는 것이다. 둘 다 트버스키·카너먼의 연구(가용성 1973, 앵커링 1974)에서 나왔다." },
  ],
  prompts: {
    ko: "요금제 화면에 앵커링을 정직하게 적용해 줘. 세 요금제를 '프로 → 기본 → 무료' 순으로 왼쪽부터 보여 주고, 연간 결제는 월 환산 가격 옆에 실제 월 결제 가격을 취소선으로 함께 보여 줘. 실제로 받은 적 없는 '정가'는 쓰지 마.",
    en: "Apply anchoring honestly on the pricing page: show the three plans left to right as Pro → Basic → Free, and for annual billing show the real monthly-billing price struck through next to the monthly-equivalent price. Never show a 'regular price' that was never actually charged.",
    wrong: [
      { text: "할인율을 '90% 남음'처럼 말 바꿔서 보여 줘", slug: "framing-effect", why: "같은 사실을 다르게 말하는 프레이밍이다. 앵커링은 먼저 보여 주는 기준 숫자를 다룬다." },
      { text: "정가를 높게 적어서 할인 크게 보이게 해 줘", why: "있지도 않은 정가를 닻으로 쓰는 속임수 설계가 나온다. 소비자 보호 법규에도 걸릴 수 있다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 판단 원리다. 화면에서는 첫 숫자의 순서·크기·기본값으로 나타난다.", "취소선 가격은 <s>나 <del>로 쓰고 '정가'라는 글자를 함께 둔다."],
    aria: ["취소선은 화면 낭독기가 따로 읽지 않는 경우가 많다 — '정가 189,000원, 할인가 129,000원'처럼 글로도 뜻이 통하게 한다.", "색·취소선만으로 할인을 구분하지 않는다(WCAG 1.4.1)."],
    keyboard: ["키 조작은 없다. 추천 금액 버튼을 두면 직접 입력칸에도 같은 순서로 Tab이 닿게 한다."],
  },
  sources: [
    { title: "Nielsen Norman Group — The Anchoring Effect and How It Can Impact Your Website", url: "https://www.nngroup.com/articles/anchoring-principle/" },
    { title: "Tversky & Kahneman (1974) — Judgment under Uncertainty: Heuristics and Biases, Science 185 (JSTOR)", url: "https://www.jstor.org/stable/1738360" },
    { title: "Nielsen Norman Group — The Power of Defaults", url: "https://www.nngroup.com/articles/the-power-of-defaults/" },
  ],
};

export default term;
