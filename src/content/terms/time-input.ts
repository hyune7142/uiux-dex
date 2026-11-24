import type { Term } from "../schema";

const term: Term = {
  slug: "time-input",
  nameKo: "시간 입력",
  nameEn: "Time input",
  category: "components",
  subcategory: "input",
  aliases: ["시간 입력칸", "시각 입력", "시:분 입력", "알람 시간 입력", "time input", "time field", "input type time", "시간 직접 입력"],
  tagline: "시·분을 칸에 직접 쳐서 넣는 시간 입력",
  summary:
    "시와 분(필요하면 오전·오후)을 칸에 직접 쳐서 넣는 입력. 휠을 돌리지 않고 숫자 몇 개로 끝나 빠르다. 브라우저의 <input type=\"time\">은 시·분 칸으로 나뉘고, 칸에서 ↑/↓로 1씩 바꾼다. 24시간제인지 오전·오후를 고르는지 화면에서 분명히 보여 준다.",
  usage: [
    "알람·예약·근무 시간처럼 정확한 시각을 아는 사람이 빠르게 넣을 때.",
    "몇 개 시간대 중에서 고르는 거라면(10:00, 10:30…) 시간 칸 대신 버튼 목록이 낫다.",
    "분 단위가 정해져 있으면 step(예: 600초 = 10분)으로 맞추고, 범위를 벗어나면 이유를 알려 준다.",
  ],
  confusables: [
    { slug: "picker", diff: "피커의 시간 휠은 시·분 칸을 돌려서 고른다. 시간 입력은 숫자를 직접 쳐서 넣어 더 빠르다. 휴대폰에선 둘을 함께 주기도 한다." },
    { slug: "date-input", diff: "날짜 입력은 연·월·일 칸, 시간 입력은 시·분 칸이다. 방식(칸에 직접 치기)은 같고 다루는 값이 다르다. 둘 다 필요하면 나란히 둔다." },
  ],
  prompts: {
    ko: "알람 설정 화면에 시간 입력을 만들어 줘. <input type=\"time\" step=\"300\">에 <label>을 연결하고 24시간제로 '07:30'처럼 보여 줘. 칸에서 ↑/↓로 1씩 바뀌고, 저장하면 '오전 7시 30분에 울려요'를 role=\"status\"로 알려 줘.",
    en: "Add a time input to the alarm screen: <input type=\"time\" step=\"300\"> with a connected <label>, shown in 24-hour format like '07:30'. ↑/↓ change the focused segment; on save announce 'Alarm set for 7:30 AM' via role=\"status\".",
    wrong: [
      { text: "알람 시간 피커 넣어 줘", slug: "picker", why: "돌리는 휠이 나와 '07:30'을 칠 수 없다. 숫자를 치려면 '시간 입력'." },
      { text: "시간 드롭다운 만들어 줘", slug: "dropdown", why: "00:00부터 23:59까지 1,440개가 한 목록에 늘어설 수 있다." },
    ],
  },
  anatomy: {
    markup: ["<label for> + <input type=\"time\" min max step>. 직접 만들면 시·분 칸 두 개를 fieldset으로 묶는다.", "오전·오후를 쓰면 그것도 칸 하나(또는 세그먼트)."],
    aria: ["직접 만든 칸은 role=\"spinbutton\" + aria-valuenow·aria-valuetext('7시').", "형식 안내('예: 07:30')는 aria-describedby로."],
    keyboard: ["숫자: 칸 채우고 다음 칸으로. ↑/↓: 지금 칸 1씩. ←/→: 칸 사이 이동(네이티브)."],
  },
  sources: [
    { title: "MDN — <input type=\"time\">", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/time" },
    { title: "Material Design 3 — Time pickers (input mode)", url: "https://m3.material.io/components/time-pickers/overview" },
  ],
};

export default term;
