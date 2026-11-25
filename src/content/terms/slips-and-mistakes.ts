import type { Term } from "../schema";

const term: Term = {
  slug: "slips-and-mistakes",
  nameKo: "실수와 착오",
  nameEn: "Slips and mistakes",
  category: "ux-principles",
  subcategory: "interaction",
  aliases: ["실수와 착오", "슬립", "미스테이크", "slips and mistakes", "slip", "user error", "human error"],
  tagline: "손이 미끄러진 오류 vs 목표가 틀린 오류",
  summary:
    "도널드 노먼(Don Norman)이 나눈 사용자 오류의 두 갈래(NN/g·IxDF). 실수(slip)는 하려던 것과 다른(흔히 비슷한) 동작을 해 버리는 것 — 자동 조종 상태로 주의를 다 쏟지 않을 때 생기는 무의식적 오류다. 착오(mistake)는 목표 자체가 상황에 맞지 않는 것 — 계획대로 정확히 해도 오류가 되며, 대개 화면이 어떻게 움직이는지에 대한 멘탈 모델이 틀려서 생기는 의식적 오류다(NN/g). NN/g는 '사용자 오류'라는 말과 달리 잘못은 오류를 내기 쉽게 만든 설계에 있다고 쓴다.",
  table: {
    head: ["갈래", "무엇이 틀렸나", "출처가 든 예", "막는 법 (NN/g)"],
    rows: [
      ["실수 (slip)", "실행 — 목표는 맞는데 동작이 어긋남", "'o' 대신 'i'를 침, 치약 대신 물비누를 칫솔에 짬(NN/g) · 너무 빨리 밀어 지울 항목을 잘못 고름(IxDF)", "도움이 되는 제약(돌아오는 날을 떠나는 날 앞으로 못 고르게), 검색 제안, 좋은 기본값, 너그러운 형식(전화번호를 쳐도 알아서 맞춤)"],
      ["착오 (mistake)", "목표 — 멘탈 모델이 틀려 목표를 잘못 세움", "오일 압력 경고등을 타이어 압력 경고로 알고 타이어에 바람을 넣음 · 게임 광고 영상을 진짜 게임으로 알고 누르는 아이들(NN/g)", "사용자 조사로 멘탈 모델 차이 찾기, 디자인 관례 따르기, 어포던스 알리기(시그니파이어), 결과 미리 보기"],
    ],
  },
  usage: [
    "역설적으로 실수는 과정을 잘 아는 숙련자가 자주 낸다 — 익숙한 일에는 주의를 덜 쓰기 때문이다(NN/g).",
    "둘 다 막는 법(NN/g): 기억 부담 덜기(여러 단계에서 필요한 정보를 계속 보여 주기), 파괴적 동작 전 확인(단, 매번 묻는 확인 창은 습관적으로 눌러 버려 오히려 오류를 늘린다), 실행 취소 지원, 오류가 나기 전에 경고(글자 수 제한에 다가가면 남은 글자 수).",
    "IxDF는 세 번째로 깜빡함(lapse) — 하려던 일을 잊는 것 — 도 들고, 제임스 리즌(James Reason)의 『Human Error』(1990)를 참고 문헌으로 든다. 깜빡함은 알림(리마인더)으로 줄일 수 있다고 쓴다.",
    "닐슨의 10가지 사용성 휴리스틱 5번 '오류 예방'이 이 구분을 쓴다(NN/g).",
  ],
  confusables: [
    { slug: "confirm", diff: "확인 창은 파괴적 동작 전에 한 번 더 묻는 UI이고, 실수와 착오는 그런 장치가 막으려는 오류의 갈래다. NN/g는 확인 창을 남발하면 습관적으로 눌러 오히려 오류가 는다며 다른 방법과 함께 쓰라고 한다." },
    { slug: "undo", diff: "실행 취소는 이미 낸 실수·착오를 싸게 되돌리게 하는 안전망이다(NN/g). 실수와 착오는 그 오류가 왜 생기는지의 구분이다." },
    { slug: "inline-error", diff: "인라인 오류 메시지는 오류가 난 칸 옆에 알리는 UI이고, 실수와 착오는 오류의 원인 구분이다. NN/g는 다 쓴 뒤가 아니라 쓰는 동안 미리 알리라고 한다(글자 수 넘침 경고)." },
    { slug: "mental-model", diff: "멘탈 모델은 시스템이 어떻게 움직인다는 사용자의 믿음이고, 착오는 그 믿음이 틀려 목표를 잘못 세울 때 생긴다(NN/g)." },
    { slug: "usability-heuristics", diff: "닐슨의 10가지 휴리스틱 5번 '오류 예방'이 오류를 슬립과 착오로 나누고, 이 항목은 그 둘을 자세히 다룬다." },
  ],
  prompts: {
    ko: "항공권 예약 폼에서 오류를 줄여 줘. 실수 쪽은 돌아오는 날을 떠나는 날보다 앞으로 못 고르게 달력을 제한하고, 전화번호는 숫자만 쳐도 하이픈을 알아서 넣어 줘. 착오 쪽은 결제 전에 여정·인원·총액을 한 화면에 미리 보여 주고, 예약 취소에는 '예약 취소'라고 적힌 확인 창을 띄워 줘.",
    en: "Reduce errors in the flight booking form. For slips: constrain the calendar so the return date can't precede departure, and auto-insert hyphens as users type digits in the phone field. For mistakes: preview itinerary, passengers and total on one screen before payment, and confirm cancellations with a dialog whose button says 'Cancel booking'.",
    wrong: [
      { text: "사용자가 실수하지 않게 '주의해서 입력하세요' 안내를 크게 넣어 줘", why: "NN/g는 사용자를 꾸짖거나 더 애쓰라고 할 것이 아니라 오류를 덜 내는 설계로 바꾸라고 쓴다." },
      { text: "모든 버튼에 '정말 하시겠어요?' 확인 창을 띄워 줘", slug: "confirm", why: "매번 묻는 확인 창은 습관적으로 눌러 버려 오류를 오히려 늘린다(NN/g). 되돌리기 어려운 동작에만 쓰고 실행 취소를 함께 둔다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 오류의 갈래다. 화면에서는 입력 제약(min·max, 고를 수 없는 날짜), 제안 목록, 기본값, 미리 보기, 확인 창, 실행 취소로 나타난다."],
    aria: ["쓰는 동안 알리는 경고(남은 글자 수 등)는 aria-describedby로 칸에 잇고, 넘었을 때만 role=\"status\"로 알려 매 글자마다 읽히지 않게 한다(이 사전의 설명)."],
    keyboard: ["실행 취소는 버튼으로 두고 단축키(Ctrl·⌘+Z)는 덧붙이는 길로 둔다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Preventing User Errors: Avoiding Unconscious Slips", url: "https://www.nngroup.com/articles/slips/" },
    { title: "Nielsen Norman Group — Preventing User Errors: Avoiding Conscious Mistakes", url: "https://www.nngroup.com/articles/user-mistakes/" },
    { title: "Interaction Design Foundation — Human Error", url: "https://ixdf.org/literature/topics/human-error" },
  ],
};

export default term;
