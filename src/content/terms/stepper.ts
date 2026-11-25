import type { Term } from "../schema";

const term: Term = {
  slug: "stepper",
  nameKo: "스테퍼",
  nameEn: "Stepper",
  category: "components",
  subcategory: "input",
  aliases: ["수량 선택", "수량 조절", "증감 버튼", "플러스 마이너스 버튼", "스핀 버튼", "stepper", "spin button", "spinbutton", "quantity selector", "number stepper", "number input", "InputNumber", "number field"],
  tagline: "−/+ 버튼으로 숫자를 한 단계씩 바꾸는 입력",
  summary:
    "숫자 양옆의 −·+ 버튼을 눌러 값을 한 단계씩 줄이고 늘리는 입력. 수량처럼 작은 범위의 정확한 숫자를 고를 때 쓴다. 웹 접근성 이름은 '스핀 버튼(spinbutton)'이다. 여러 단계로 나눈 가입 절차의 '1·2·3 단계 표시'도 스테퍼라고 부르니 AI에게는 어느 쪽인지 말한다.",
  usage: [
    "장바구니 수량, 인원수, 객실 수처럼 0~20 안팎의 정확한 숫자를 고를 때.",
    "값의 범위가 넓거나 대략만 맞추면 되면 슬라이더, 큰 숫자를 바로 쳐야 하면 숫자 입력칸이 낫다.",
    "최솟값·최댓값에 닿으면 그쪽 버튼을 흐리게 하고 이유를 알린다(예: '최대 10개').",
  ],
  confusables: [
    { slug: "slider", diff: "스테퍼는 −/+로 1씩 정확히 바꾸고, 슬라이더는 범위 위를 끌어 대략의 값을 맞춘다." },
    { slug: "text-field", diff: "텍스트 필드는 아무 글자나 직접 친다. 스테퍼는 숫자 칸에 −/+ 버튼과 화살표 키 증감이 붙은 입력이다." },
    { slug: "segmented-control", diff: "세그먼트 컨트롤은 정해진 보기 2~5개 중 하나를 고르고, 스테퍼는 범위 안의 숫자를 늘리고 줄인다." },
    { slug: "step-indicator", diff: "이름이 같은 '스테퍼'인 단계 표시기는 가입·결제 절차에서 지금 몇 번째 단계인지 보여 준다. 이쪽 스테퍼는 숫자를 −/+로 바꾸는 입력이다." },
    { slug: "shopping-cart", diff: "장바구니 화면은 항목마다 수량 −/+와 빼기 버튼, 합계를 담은 화면 전체다. 스테퍼는 그 안에서 수량을 바꾸는 부품이다." },
  ],
  prompts: {
    ko: "상품 수량을 고르는 스테퍼를 만들어 줘. '−' 버튼, 가운데 숫자, '+' 버튼, 범위 1~10. 가운데는 role=\"spinbutton\"에 aria-valuenow·aria-valuemin·aria-valuemax와 라벨 '수량', ↑/↓로 1씩, Home/End로 최소·최대. 끝에 닿으면 버튼을 비활성으로 하고 합계 가격이 바로 바뀌게.",
    en: "Build a quantity stepper: a '−' button, the number in the middle and a '+' button, range 1–10. The middle element is role=\"spinbutton\" with aria-valuenow, aria-valuemin, aria-valuemax and the label 'Quantity'; ↑/↓ change it by one and Home/End jump to the limits. Disable the button at each limit and update the total price immediately.",
    wrong: [
      { text: "수량 슬라이더 넣어 줘", slug: "slider", why: "끌어서 고르는 막대가 나와 3개처럼 정확히 맞추기 어렵다." },
      { text: "단계 표시 스테퍼 만들어 줘", slug: "step-indicator", why: "가입 절차의 '1·2·3 단계' 진행 표시가 나온다. 숫자를 늘리고 줄이는 입력이면 '수량 스테퍼(−/+ 버튼)'라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["<button aria-label=\"수량 줄이기\"> + role=\"spinbutton\" 숫자 칸 + <button aria-label=\"수량 늘리기\">.", "간단하면 <input type=\"number\" min max step>도 spinbutton으로 읽힌다."],
    aria: ["숫자 칸: role=\"spinbutton\", aria-valuenow·aria-valuemin·aria-valuemax, 이름(라벨).", "−/+ 버튼은 글자 대신 기호라 aria-label로 이름을 준다."],
    keyboard: ["↑/↓: 1씩 늘리고 줄이기. Home/End: 최소·최대. PageUp/PageDown: 크게(선택).", "숫자를 직접 쳐서 고칠 수도 있으면 범위를 벗어난 값은 가까운 끝값으로 맞춘다."],
  },
  sources: [
    { title: "WAI-ARIA APG — Spinbutton Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/" },
    { title: "Apple HIG — Steppers", url: "https://developer.apple.com/design/human-interface-guidelines/steppers" },
    { title: "MDN — <input type=\"number\">", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/number" },
  ],
};

export default term;
