"use client";

import { useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { contrastRatio, luminance, ratioText, targetSizeCheck } from "@/lib/a11y";
import { Live, Pick, Pills, sec } from "./ux";
import { panel, primaryBtn, secondaryBtn } from "./ui";
import type { Locale } from "@/lib/i18n";

// T-10 묶음 4: 상호작용 원리(휴리스틱·어포던스·시그니파이어·발견 가능성·실수와 착오)와
// 접근성 원리(POUR·터치 영역·명도 대비·색에만 의존하지 않기·초점 표시) 체험. 결과는 role=status 글로도 알린다.

const note = "mt-2 text-xs text-ink-muted";
const box = "rounded-xl border border-line bg-surface p-3";
// 색으로만 구분하는 체험용 빨강·초록: 흰·어두운 판 모두에서 3:1 이상, 두 색끼리는 밝기가 거의 같다(흑백이면 구분이 안 됨)
const RED = "#d73a49";
const GREEN = "#2a8a3a";

/* ───────── 닐슨의 10가지 사용성 휴리스틱: 문제마다 어긴 원칙 고르기 ───────── */

const UH_TEXT = {
  ko: {
    heuristics: [
  "시스템 상태 가시성",
  "시스템과 현실 세계의 일치",
  "사용자 통제와 자유",
  "일관성과 표준",
  "오류 예방",
  "회상보다 재인",
  "사용의 유연성과 효율성",
  "심미적이고 간결한 디자인",
  "오류를 알아보고 진단하고 복구하도록 돕기",
  "도움말과 문서",
    ],
    problems: [
  { text: "사진을 올리는 동안 아무 표시가 없어 끝났는지 알 수 없다", ok: [1], why: "1번 — 지금 무슨 일이 일어나는지 알맞은 시간 안에 알린다" },
  { text: "올리기에 실패하면 'ERR_0x13'만 뜬다", ok: [9], why: "9번 — 오류 코드 없이 쉬운 말로 문제와 해결책을 알린다" },
  { text: "사진을 지우면 바로 사라지고 되돌릴 수 없다", ok: [3, 5], why: "3번(실행 취소·비상구)이 가장 가깝고, 5번(실행 전 확인)도 맞다" },
  { text: "같은 동작이 앨범 화면에선 '저장', 설정 화면에선 '보관'이다", ok: [4], why: "4번 — 다른 말이 같은 뜻인지 고민하게 하지 않는다" },
    ],
    intro: "체험용 사진 앨범 앱의 문제 4가지 — 각각 어떤 휴리스틱을 어겼을까요?",
    pickLabel: (n: number) => `문제 ${n}이 어긴 휴리스틱`,
    choose: "고르세요",
    right: "✓ 맞아요",
    wrong: "✗ 다시 보세요",
    grade: "채점하기",
    result: (hits: number) => `4개 중 ${hits}개가 NN/g 정의와 맞아요.`,
    note: "문제와 정답 짝은 NN/g의 원칙 정의에 맞춰 이 사전이 만든 체험이에요. 한 문제가 여러 원칙에 걸칠 수 있어요.",
  },
  en: {
    heuristics: [
      "Visibility of System Status",
      "Match Between the System and the Real World",
      "User Control and Freedom",
      "Consistency and Standards",
      "Error Prevention",
      "Recognition Rather than Recall",
      "Flexibility and Efficiency of Use",
      "Aesthetic and Minimalist Design",
      "Help Users Recognize, Diagnose, and Recover from Errors",
      "Help and Documentation",
    ],
    problems: [
      { text: "While a photo uploads there's no indicator, so you can't tell whether it finished", ok: [1], why: "No. 1 — keep people informed about what's happening, within a reasonable time" },
      { text: "When an upload fails, only 'ERR_0x13' appears", ok: [9], why: "No. 9 — state the problem and a solution in plain language, without error codes" },
      { text: "Deleting a photo removes it instantly with no way to undo", ok: [3, 5], why: "No. 3 (undo, emergency exit) is the closest, and No. 5 (confirm before acting) also fits" },
      { text: "The same action is called 'Save' on the album screen and 'Keep' on the settings screen", ok: [4], why: "No. 4 — don't make people wonder whether different words mean the same thing" },
    ],
    intro: "4 problems in a demo photo album app — which heuristic does each one violate?",
    pickLabel: (n: number) => `Heuristic violated by problem ${n}`,
    choose: "Choose",
    right: "✓ Correct",
    wrong: "✗ Look again",
    grade: "Check answers",
    result: (hits: number) => `${hits} of 4 match the NN/g definitions.`,
    note: "This dictionary made the problem–answer pairs to fit NN/g's definitions of the principles. One problem can touch several principles.",
  },
};

export function UsabilityHeuristics({ locale = "ko" }: { locale?: Locale }) {
  const tx = UH_TEXT[locale];
  const HEURISTICS = tx.heuristics;
  const PROBLEMS = tx.problems;
  const [ans, setAns] = useState<number[]>(PROBLEMS.map(() => 0));
  const [graded, setGraded] = useState(false);
  const hits = PROBLEMS.filter((p, i) => p.ok.includes(ans[i])).length;
  return (
    <div className={`${panel} mx-auto max-w-lg`}>
      <p className="text-sm font-bold">{tx.intro}</p>
      <ol className="mt-3 space-y-3">
        {PROBLEMS.map((p, i) => (
          <li key={p.text} className={box}>
            <p className="text-sm">
              {i + 1}. {p.text}
            </p>
            {/* 원칙 이름이 길어 선택 상자를 칸 폭에 맞춘다(390 폭) */}
            <div className="mt-2 [&_select]:w-full">
              <Pick
                label={tx.pickLabel(i + 1)}
                value={ans[i]}
                options={[{ value: 0, label: tx.choose }, ...HEURISTICS.map((h, k) => ({ value: k + 1, label: `${k + 1}. ${h}` }))]}
                onChange={(v) => {
                  setAns((a) => a.map((x, k) => (k === i ? v : x)));
                  setGraded(false);
                }}
              />
            </div>
            {graded && (
              <p className="mt-2 text-sm">
                {p.ok.includes(ans[i]) ? tx.right : tx.wrong} · {p.why}
              </p>
            )}
          </li>
        ))}
      </ol>
      <button type="button" className={`${primaryBtn} mt-3`} onClick={() => setGraded(true)}>
        {tx.grade}
      </button>
      <Live className="mt-2 font-semibold">{graded ? tx.result(hits) : ""}</Live>
      <p className={note}>{tx.note}</p>
    </div>
  );
}

/* ───────── 어포던스: 지각되는·숨은·거짓 어포던스 (Gaver 1991, IxDF) ───────── */

const AF_TEXT = {
  ko: {
    title: "체험용 메모 화면 — 세 곳을 눌러 보세요",
    save: "메모 저장",
    saveMsg: "'메모 저장'이 눌렸어요 — 보이는 그대로 할 수 있는, 지각되는 어포던스예요.",
    perceived: "지각되는 어포던스",
    row: "장보기 목록 · 어제",
    rowMsg: "'장보기 목록' 줄이 눌려 메모가 열렸어요 — 누를 수 있다는 단서가 없던 숨은 어포던스예요.",
    hidden: "숨은 어포던스",
    local: "메모는 기기에만 저장돼요.",
    more: "자세히",
    moreMsg: "밑줄 '자세히'는 눌러도 아무 일도 일어나지 않아요 — 밑줄인데 링크가 아닌 거짓 어포던스예요.",
    fals: "거짓 어포던스",
    reveal: "정체 밝히기",
    revealNote: "밑줄 '자세히'는 누를 수 없는 글자라 Tab으로도 닿지 않아요. 키보드로는 '메모 저장'과 '장보기 목록'만 닿아요.",
    note: "갈래 이름은 IxDF가 소개한 게이버(1991)의 분류예요. 거짓 어포던스는 체험을 위해 일부러 만든 나쁜 예예요.",
  },
  en: {
    title: "A demo notes screen — try pressing three spots",
    save: "Save note",
    saveMsg: "'Save note' was pressed — it does exactly what it looks like: a perceptible affordance.",
    perceived: "Perceptible affordance",
    row: "Grocery list · Yesterday",
    rowMsg: "The 'Grocery list' row was pressed and the note opened — a hidden affordance, with no clue that it could be pressed.",
    hidden: "Hidden affordance",
    local: "Notes are saved only on this device.",
    more: "Learn more",
    moreMsg: "The underlined 'Learn more' does nothing when pressed — underlined but not a link: a false affordance.",
    fals: "False affordance",
    reveal: "Reveal what they are",
    revealNote: "The underlined 'Learn more' is plain text that can't be pressed, so Tab doesn't reach it either. With a keyboard, only 'Save note' and 'Grocery list' are reachable.",
    note: "The category names are Gaver's (1991) classification as introduced by IxDF. The false affordance is a deliberately bad example made for this demo.",
  },
};

export function Affordance({ locale = "ko" }: { locale?: Locale }) {
  const x = AF_TEXT[locale];
  const [msg, setMsg] = useState("");
  const [reveal, setReveal] = useState(false);
  const tag = (t: string) => reveal && <span className="ml-2 rounded-full bg-accent-soft px-2 py-0.5 text-xs font-bold">{t}</span>;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p className="text-sm font-bold">{x.title}</p>
      <div className={`${box} mt-3 space-y-3`}>
        <div>
          <button type="button" className={primaryBtn} onClick={() => setMsg(x.saveMsg)}>
            {x.save}
          </button>
          {tag(x.perceived)}
        </div>
        <div>
          {/* 숨은 어포던스: 누를 수 있다는 단서가 없어야 하므로 손가락 커서도 주지 않는다 */}
          <button type="button" className="cursor-default text-left text-sm text-ink" onClick={() => setMsg(x.rowMsg)}>
            {x.row}
          </button>
          {tag(x.hidden)}
        </div>
        <p className="text-sm">
          {x.local}{" "}
          {/* 일부러 만든 거짓 어포던스: 밑줄이 있지만 링크가 아니다(키보드로도 닿지 않음) */}
          <span className="underline" onClick={() => setMsg(x.moreMsg)}>
            {x.more}
          </span>
          {tag(x.fals)}
        </p>
      </div>
      <button type="button" className={`${secondaryBtn} mt-3`} aria-pressed={reveal} onClick={() => setReveal((r) => !r)}>
        {x.reveal}
      </button>
      <Live className="mt-2 font-semibold">{msg}</Live>
      {reveal && <p className="mt-1 text-sm">{x.revealNote}</p>}
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 시그니파이어: 단서가 강한 / 약한 버튼에서 '예약하기' 찾기 ───────── */

type Strength = "strong" | "weak";

const SG_TEXT = {
  ko: {
    found: (strong: boolean, t: string) => `단서가 ${strong ? "강한" : "약한"} 화면: '예약하기'를 ${t}에 찾았어요. NN/g 실험(71명)에서는 단서가 약한 화면이 평균 22% 더 오래 걸렸어요. 두 번째 판은 위치를 알아 빨라질 수 있고, 사람마다 달라요.`,
    sec,
    legend: "누를 수 있다는 단서",
    strong: "강함",
    weak: "약함",
    start: "시작 — 이 방을 예약하려면 어디를 누를까요?",
    card: "체험용 숙소 카드",
    room: "바다 전망 더블룸",
    info: "조식 포함 · 무료 취소 · 1박 120,000원",
    amen: "편의 시설",
    amenList: "와이파이 · 주차 · 수영장",
    reviews: "후기 128개",
    book: "예약하기",
    cue: "단서",
    note: "약한 쪽도 진짜 버튼이라 키보드로 닿고 초점 윤곽이 보여요. 버튼다운 모양(채움·테두리)과 링크다운 모양(색·밑줄)만 뺐어요.",
  },
  en: {
    found: (strong: boolean, t: string) => `${strong ? "Strong" : "Weak"} signifiers: you found 'Book now' in ${t}. In the NN/g study (71 people), screens with weak signifiers took 22% longer on average. Your second round may be faster because you know where it is, and it varies by person.`,
    sec: (ms: number) => `${(ms / 1000).toFixed(2)}s`,
    legend: "Clues that it can be pressed",
    strong: "Strong",
    weak: "Weak",
    start: "Start — where would you press to book this room?",
    card: "Demo hotel card",
    room: "Ocean View Double Room",
    info: "Breakfast included · Free cancellation · $120.00 per night",
    amen: "Amenities",
    amenList: "Wi-Fi · Parking · Pool",
    reviews: "128 reviews",
    book: "Book now",
    cue: "Signifiers",
    note: "The weak version is still a real button, so the keyboard reaches it and the focus outline shows. Only the button-like look (fill, border) and link-like look (color, underline) were removed.",
  },
};

export function Signifier({ locale = "ko" }: { locale?: Locale }) {
  const x = SG_TEXT[locale];
  const [mode, setMode] = useState<Strength>("strong");
  const [t0, setT0] = useState<number | null>(null);
  const [log, setLog] = useState<Partial<Record<Strength, number>>>({});
  const [msg, setMsg] = useState("");
  const card = useRef<HTMLDivElement>(null);
  const strong = mode === "strong";
  const start = () => {
    setT0(performance.now());
    setMsg("");
    requestAnimationFrame(() => card.current?.focus());
  };
  const found = () => {
    if (t0 === null) return;
    const ms = performance.now() - t0;
    setLog((l) => ({ ...l, [mode]: ms }));
    setT0(null);
    setMsg(x.found(strong, x.sec(ms)));
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={x.legend}
        value={mode}
        options={[
          { value: "strong", label: x.strong },
          { value: "weak", label: x.weak },
        ]}
        onChange={(v) => {
          setMode(v);
          setT0(null);
        }}
      />
      <button type="button" className={`${primaryBtn} mt-3`} onClick={start}>
        {x.start}
      </button>
      {t0 !== null && (
        <div ref={card} tabIndex={-1} aria-label={x.card} className={`${box} mt-3`}>
          <p className="font-bold">{x.room}</p>
          <p className="mt-1 text-sm text-ink-muted">{x.info}</p>
          <p className="mt-2 text-sm font-bold">{x.amen}</p>
          <p className="text-sm">{x.amenList}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            {/* 단서가 약한 판은 커서로도 단서를 주지 않는다(찾는 시간을 재는 체험) */}
            <button type="button" className={strong ? "text-sm font-semibold text-accent underline" : "cursor-default text-sm text-ink"}>
              {x.reviews}
            </button>
            <button type="button" onClick={found} className={strong ? primaryBtn : "h-10 cursor-default px-1 text-sm text-ink"}>
              {x.book}
            </button>
          </div>
        </div>
      )}
      <Live className="mt-2 font-semibold">{msg}</Live>
      <dl className="mt-1 grid grid-cols-2 gap-2 text-center">
        {(["strong", "weak"] as const).map((k) => (
          <div key={k} className={`rounded-xl p-2 ${k === mode ? "bg-accent-soft" : "bg-plate"}`}>
            <dt className="text-xs text-ink-muted">{x.cue} {k === "strong" ? x.strong : x.weak}</dt>
            <dd className="text-sm font-bold">{log[k] === undefined ? "—" : x.sec(log[k])}</dd>
          </div>
        ))}
      </dl>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 발견 가능성: 보이는 메뉴 vs 햄버거 뒤에 숨긴 메뉴 ───────── */

type Nav = "shown" | "hidden";
const NAV = ["홈", "검색", "배송 조회", "내 정보"];
const NAV_EN = ["Home", "Search", "Track order", "Profile"];

const DC_TEXT = {
  ko: {
    nav: NAV,
    target: "배송 조회",
    notYet: (l: string) => `'${l}'을(를) 눌렀어요. 아직 '배송 조회'가 아니에요.`,
    found: (shown: boolean, n: number, t: string) => `찾았어요 — ${shown ? "보이는 메뉴" : "숨긴 메뉴"}에서 ${n}번 눌러 ${t}. 숨긴 메뉴는 메뉴가 있다는 것부터 알아채야 해요.`,
    sec,
    legend: "메뉴를 어떻게 둘까요?",
    shown: "보이게",
    hidden: "☰ 뒤에 숨김",
    task: "과제: 체험용 쇼핑 앱에서 '배송 조회'를 눌러 보세요.",
    navLabel: "체험용 앱 메뉴",
    menu: "메뉴",
    extras: ["오늘의 특가", "새로 나온 상품"],
    shownMenu: "보이는 메뉴",
    hiddenMenu: "숨긴 메뉴",
    presses: (n: number) => `${n}번 누름`,
    note: "NN/g는 전역 내비게이션을 숨기면 쓰임과 경험이 나빠졌다고 보고해요. 횟수·시간은 이 체험에서만 재요.",
  },
  en: {
    nav: NAV_EN,
    target: "Track order",
    notYet: (l: string) => `You pressed '${l}'. That's not 'Track order' yet.`,
    found: (shown: boolean, n: number, t: string) => `Found it — ${n} ${n === 1 ? "press" : "presses"} in ${t} with the ${shown ? "visible menu" : "hidden menu"}. With a hidden menu, you first have to notice there is a menu at all.`,
    sec: (ms: number) => `${(ms / 1000).toFixed(2)}s`,
    legend: "How should the menu be placed?",
    shown: "Visible",
    hidden: "Hidden behind ☰",
    task: "Task: in the demo shopping app, press 'Track order'.",
    navLabel: "Demo app menu",
    menu: "Menu",
    extras: ["Today's deals", "New arrivals"],
    shownMenu: "Visible menu",
    hiddenMenu: "Hidden menu",
    presses: (n: number) => `${n} ${n === 1 ? "press" : "presses"}`,
    note: "NN/g reports that hiding global navigation hurt usage and experience. Presses and time are measured only in this demo.",
  },
};

export function Discoverability({ locale = "ko" }: { locale?: Locale }) {
  const x = DC_TEXT[locale];
  const [mode, setMode] = useState<Nav>("shown");
  const [open, setOpen] = useState(false);
  const [presses, setPresses] = useState(0);
  const [msg, setMsg] = useState("");
  const [log, setLog] = useState<Partial<Record<Nav, number>>>({});
  const t0 = useRef<number | null>(null);
  // 시간은 클릭 이벤트의 timeStamp(페이지 시작부터 ms)로 잰다
  const press = (label: string, now: number) => {
    if (t0.current === null) t0.current = now;
    const n = presses + 1;
    setPresses(n);
    if (label !== x.target) return setMsg(x.notYet(label));
    const ms = now - t0.current;
    setLog((l) => ({ ...l, [mode]: n }));
    setMsg(x.found(mode === "shown", n, x.sec(ms)));
    setOpen(false);
  };
  const reset = (v: Nav) => {
    setMode(v);
    setOpen(false);
    setPresses(0);
    setMsg("");
    t0.current = null;
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={x.legend}
        value={mode}
        options={[
          { value: "shown", label: x.shown },
          { value: "hidden", label: x.hidden },
        ]}
        onChange={reset}
      />
      <p className="mt-3 text-sm font-bold">{x.task}</p>
      <div className={`${box} mt-2`}>
        {mode === "shown" ? (
          <nav aria-label={x.navLabel} className="flex flex-wrap gap-1 border-b border-line pb-2">
            {x.nav.map((label) => (
              <button key={label} type="button" className="min-h-10 rounded-lg px-3 text-sm font-semibold hover:bg-plate" onClick={(e) => press(label, e.timeStamp)}>
                {label}
              </button>
            ))}
          </nav>
        ) : (
          <nav aria-label={x.navLabel} className="border-b border-line pb-2">
            <button type="button" aria-expanded={open} className="h-10 rounded-lg px-3 text-lg" onClick={(e) => {
              if (t0.current === null) t0.current = e.timeStamp;
              setPresses((p) => p + 1);
              setOpen((o) => !o);
            }}>
              <span aria-hidden="true">☰</span>
              <span className="sr-only">{x.menu}</span>
            </button>
            {open && <div className="mt-1 flex flex-col items-start">{x.nav.map((label) => (
              <button key={label} type="button" className="min-h-10 rounded-lg px-3 text-sm font-semibold hover:bg-plate" onClick={(e) => press(label, e.timeStamp)}>
                {label}
              </button>
            ))}</div>}
          </nav>
        )}
        <div className="mt-2 flex flex-wrap gap-2">
          {x.extras.map((l) => (
            <button key={l} type="button" className={secondaryBtn} onClick={(e) => press(l, e.timeStamp)}>
              {l}
            </button>
          ))}
        </div>
      </div>
      <Live className="mt-2 font-semibold">{msg}</Live>
      <dl className="mt-1 grid grid-cols-2 gap-2 text-center">
        {(["shown", "hidden"] as const).map((k) => (
          <div key={k} className={`rounded-xl p-2 ${k === mode ? "bg-accent-soft" : "bg-plate"}`}>
            <dt className="text-xs text-ink-muted">{k === "shown" ? x.shownMenu : x.hiddenMenu}</dt>
            <dd className="text-sm font-bold">{log[k] === undefined ? "—" : x.presses(log[k])}</dd>
          </div>
        ))}
      </dl>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 실수와 착오: 예시 나누기 퀴즈 ───────── */

type Err = "slip" | "mistake";
const SM_TEXT: Record<Locale, { cases: { text: string; a: Err; src: string }[]; intro: ReactNode; slip: string; mistake: string; grade: string; result: (hits: number) => string }> = {
  ko: {
    cases: [
  { text: "'o'를 치려다 옆의 'i'를 쳤다", a: "slip", src: "NN/g" },
  { text: "치약 대신 물비누를 칫솔에 짰다", a: "slip", src: "NN/g" },
  { text: "오일 압력 경고등을 타이어 압력 경고로 알고 타이어에 바람을 넣었다", a: "mistake", src: "NN/g" },
  { text: "게임 광고 영상을 진짜 게임으로 알고 화면을 눌렀다", a: "mistake", src: "NN/g" },
  { text: "지울 항목을 너무 빨리 고르다 다른 것까지 골랐다", a: "slip", src: "IxDF" },
    ],
    intro: (
      <>
        <b>실수(slip)</b>: 목표는 맞는데 동작이 어긋남 · <b>착오(mistake)</b>: 멘탈 모델이 틀려 목표부터 어긋남
      </>
    ),
    slip: "실수",
    mistake: "착오",
    grade: "채점하기",
    result: (hits) => `5개 중 ${hits}개를 맞혔어요. 실수는 제약·제안·기본값으로, 착오는 관례·단서·미리 보기로 줄여요(NN/g).`,
  },
  en: {
    cases: [
      { text: "Meant to type 'o' but hit the 'i' next to it", a: "slip", src: "NN/g" },
      { text: "Squeezed liquid soap instead of toothpaste onto a toothbrush", a: "slip", src: "NN/g" },
      { text: "Took the oil pressure warning light for a tire pressure warning and inflated the tires", a: "mistake", src: "NN/g" },
      { text: "Tapped a game ad video thinking it was the real game", a: "mistake", src: "NN/g" },
      { text: "Picked items to delete too fast and selected another one too", a: "slip", src: "IxDF" },
    ],
    intro: (
      <>
        <b>Slip</b>: the goal is right but the action goes astray · <b>Mistake</b>: a wrong mental model leads to the wrong goal
      </>
    ),
    slip: "Slip",
    mistake: "Mistake",
    grade: "Check answers",
    result: (hits) => `You got ${hits} of 5. Reduce slips with constraints, suggestions and defaults, and mistakes with conventions, cues and previews (NN/g).`,
  },
};

export function SlipsAndMistakes({ locale = "ko" }: { locale?: Locale }) {
  const tx = SM_TEXT[locale];
  const CASES = tx.cases;
  const [ans, setAns] = useState<(Err | null)[]>(CASES.map(() => null));
  const [graded, setGraded] = useState(false);
  const hits = CASES.filter((c, i) => ans[i] === c.a).length;
  return (
    <div className={`${panel} mx-auto max-w-lg`}>
      <p className="text-sm">{tx.intro}</p>
      <ol className="mt-3 space-y-3">
        {CASES.map((c, i) => (
          <li key={c.text} className={box}>
            <Pills
              legend={`${i + 1}. ${c.text}`}
              value={ans[i]}
              options={[
                { value: "slip", label: tx.slip },
                { value: "mistake", label: tx.mistake },
              ]}
              onChange={(v) => {
                setAns((a) => a.map((x, k) => (k === i ? v : x)));
                setGraded(false);
              }}
            />
            {graded && (
              <p className="mt-2 text-sm">
                {ans[i] === c.a ? "✓" : "✗"} {(c.a === "slip" ? tx.slip : tx.mistake) + (locale === "en" ? " " : "")}({c.src})
              </p>
            )}
          </li>
        ))}
      </ol>
      <button type="button" className={`${primaryBtn} mt-3`} onClick={() => setGraded(true)}>
        {tx.grade}
      </button>
      <Live className="mt-2 font-semibold">{graded ? tx.result(hits) : ""}</Live>
    </div>
  );
}

/* ───────── POUR: 원칙마다 지킨 예와 어긴 예 ───────── */

type P = "P" | "O" | "U" | "R";

const POUR_TEXT = {
  ko: {
    good: "지킨 예",
    bad: "어긴 예",
    legend: "원칙",
    P: "인지",
    O: "조작",
    U: "이해",
    R: "견고",
    cart: "장바구니",
    pGoodMsg: "'장바구니' 버튼 — 화면 낭독기도 이름을 읽어요.",
    pBadMsg: "이름 없는 버튼 — 화면 낭독기에는 그림 글자만 들리거나 '버튼'만 들려요.",
    pGood: "아이콘에 대체 텍스트(이름 '장바구니')가 있어요.",
    pBad: "그림만 있고 이름이 없어요 — 대체 텍스트 없음.",
    coupon: "쿠폰 받기",
    oGoodMsg: "진짜 버튼이 눌렸어요 — Tab으로 닿고 Enter·Space로도 눌려요.",
    oBadMsg: "div 버튼이 마우스로만 눌렸어요 — Tab으로는 닿지 않아요.",
    oGood: "<button>이라 키보드로도 닿고 눌려요. Tab을 눌러 보세요.",
    oBad: "마우스로만 눌리는 <div> — Tab이 건너뛰어요.",
    uGoodEx: "⚠ 생년월일을 1990-01-31처럼 적어 주세요.",
    uBadEx: "⚠ 입력값 오류 (E-102)",
    uGood: "무엇이 틀렸고 어떻게 고치는지 알려 줘요 — 실수를 피하고 고치도록 돕기.",
    uBad: "오류 코드만 있어 무엇을 고칠지 알 수 없어요.",
    alerts: "알림",
    onW: "켜짐",
    offW: "꺼짐",
    rMsg: (next: string) => `알림 스위치 ${next} — 보조 기술은 역할(스위치)·이름(알림)·값(${next})을 받아요.`,
    rGood: "표준이 아닌 스위치에 role=switch·aria-checked로 이름·역할·값을 줬어요.",
    rBad: "겉모습만 스위치인 글자 — 보조 기술은 역할·값을 알 수 없고 바꿀 수도 없어요.",
    note: "예는 W3C 'Accessibility Principles'의 요구 묶음에서 하나씩 골라 이 사전이 만든 체험이에요. 어긴 예는 일부러 만든 나쁜 예예요.",
  },
  en: {
    good: "Follows it",
    bad: "Breaks it",
    legend: "Principle",
    P: "Perceivable",
    O: "Operable",
    U: "Understandable",
    R: "Robust",
    cart: "Cart",
    pGoodMsg: "The 'Cart' button — screen readers read its name too.",
    pBadMsg: "A button with no name — screen readers announce only the emoji or just 'button'.",
    pGood: "The icon has a text alternative (the name 'Cart').",
    pBad: "Only a picture, no name — no text alternative.",
    coupon: "Get coupon",
    oGoodMsg: "A real button was pressed — Tab reaches it, and Enter or Space presses it too.",
    oBadMsg: "The div button was pressed with the mouse only — Tab doesn't reach it.",
    oGood: "It's a <button>, so the keyboard can reach and press it. Try pressing Tab.",
    oBad: "A <div> that only the mouse can press — Tab skips over it.",
    uGoodEx: "⚠ Enter your date of birth like 1990-01-31.",
    uBadEx: "⚠ Invalid input (E-102)",
    uGood: "It says what's wrong and how to fix it — helping people avoid and correct mistakes.",
    uBad: "Only an error code, so you can't tell what to fix.",
    alerts: "Notifications",
    onW: "on",
    offW: "off",
    rMsg: (next: string) => `Notifications switch ${next} — assistive tech gets the role (switch), name (Notifications) and value (${next}).`,
    rGood: "A non-standard switch given its name, role and value with role=switch and aria-checked.",
    rBad: "Text that only looks like a switch — assistive tech can't tell its role or value, and can't change it.",
    note: "Each example was picked from one group of requirements in W3C's 'Accessibility Principles' and built into a demo by this glossary. The 'breaks it' examples are deliberately bad.",
  },
};

export function Pour({ locale = "ko" }: { locale?: Locale }) {
  const x = POUR_TEXT[locale];
  const [p, setP] = useState<P>("P");
  const [msg, setMsg] = useState("");
  const [on, setOn] = useState(false);
  const pair = (good: ReactNode, bad: ReactNode, gNote: string, bNote: string) => (
    <div className="mt-3 grid gap-2 sm:grid-cols-2">
      <div className={box}>
        <p className="text-xs font-bold text-ink-muted">{x.good}</p>
        <div className="mt-2">{good}</div>
        <p className="mt-2 text-sm">{gNote}</p>
      </div>
      <div className={box}>
        <p className="text-xs font-bold text-ink-muted">{x.bad}</p>
        <div className="mt-2">{bad}</div>
        <p className="mt-2 text-sm">{bNote}</p>
      </div>
    </div>
  );
  const cart = "flex size-11 items-center justify-center rounded-xl border border-line text-lg";
  return (
    <div className={`${panel} mx-auto max-w-lg`}>
      <Pills
        legend={x.legend}
        value={p}
        options={[
          { value: "P", label: x.P },
          { value: "O", label: x.O },
          { value: "U", label: x.U },
          { value: "R", label: x.R },
        ]}
        onChange={(v) => {
          setP(v);
          setMsg("");
        }}
      />
      {p === "P" &&
        pair(
          <button type="button" className={cart} aria-label={x.cart} onClick={() => setMsg(x.pGoodMsg)}>
            <span aria-hidden="true">🛒</span>
          </button>,
          <button type="button" className={cart} onClick={() => setMsg(x.pBadMsg)}>
            🛒
          </button>,
          x.pGood,
          x.pBad,
        )}
      {p === "O" &&
        pair(
          <button type="button" className={secondaryBtn} onClick={() => setMsg(x.oGoodMsg)}>
            {x.coupon}
          </button>,
          // 일부러 만든 나쁜 예: 마우스로만 눌리는 div (키보드로는 닿지 않음)
          <div className={`${secondaryBtn} inline-flex cursor-pointer items-center`} onClick={() => setMsg(x.oBadMsg)}>
            {x.coupon}
          </div>,
          x.oGood,
          x.oBad,
        )}
      {p === "U" &&
        pair(
          <p className="text-sm font-semibold">{x.uGoodEx}</p>,
          <p className="text-sm font-semibold">{x.uBadEx}</p>,
          x.uGood,
          x.uBad,
        )}
      {p === "R" &&
        pair(
          <button type="button" role="switch" aria-checked={on} className={secondaryBtn} onClick={() => {
            setOn((o) => !o);
            setMsg(x.rMsg(on ? x.offW : x.onW));
          }}>
            {x.alerts} {on ? x.onW : x.offW}
          </button>,
          <p className="text-sm">
            {x.alerts} <span className="rounded bg-plate px-2 py-1">{x.offW}</span>
          </p>,
          x.rGood,
          x.rBad,
        )}
      <Live className="mt-2 font-semibold">{msg}</Live>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 최소 터치 영역: 크기·간격을 바꿔 가운데 버튼 누르기 ───────── */

const TOOLS = ["굵게", "기울임", "밑줄"];
const TOOLS_EN = ["Bold", "Italic", "Underline"];

const TS_TEXT = {
  ko: {
    tools: TOOLS,
    size: "버튼 크기 (CSS px)",
    gap: "버튼 사이 간격",
    task: "과제: 가운데 '기울임'만 여러 번 눌러 보세요.",
    group: "체험용 글자 모양 도구",
    count: (hit: number, miss: number) => `맞게 누름 ${hit}번 · 옆 버튼 잘못 누름 ${miss}번`,
    measured: "잰 크기",
    real: (w: number, h: number, gap: number) => `${w}×${h} CSS px · 간격 ${gap}px`,
    minSize: "통과 (크기 24×24 이상)",
    minSpacing: "통과 (간격 예외 — 지름 24px 원이 겹치지 않음)",
    minFail: "실패 (작고 붙어 있음)",
    pass: "통과",
    enhFail: "실패 (간격 예외 없음)",
    note: "이 기준은 마우스·손가락 같은 포인터 입력용이에요. 키보드로는 크기와 상관없이 Tab으로 닿아요 — 잰 크기 줄로 포인터 사용자가 겪는 크기를 확인하세요. 애플 44×44pt·안드로이드 48dp는 단위가 달라 그대로 비교되지 않아요.",
  },
  en: {
    tools: TOOLS_EN,
    size: "Button size (CSS px)",
    gap: "Gap between buttons",
    task: "Task: press only the middle 'Italic' button, several times.",
    group: "Demo text formatting tools",
    count: (hit: number, miss: number) => `Hit ${hit} ${hit === 1 ? "time" : "times"} · Missed onto a neighbor ${miss} ${miss === 1 ? "time" : "times"}`,
    measured: "Measured size",
    real: (w: number, h: number, gap: number) => `${w}×${h} CSS px · gap ${gap}px`,
    minSize: "Pass (size 24×24 or larger)",
    minSpacing: "Pass (spacing exception — 24px-diameter circles don't overlap)",
    minFail: "Fail (small and packed together)",
    pass: "Pass",
    enhFail: "Fail (no spacing exception)",
    note: "These criteria are for pointer input like a mouse or finger. With a keyboard, Tab reaches any size — use the measured size row to check what pointer users get. Apple's 44×44pt and Android's 48dp use different units, so they don't compare directly.",
  },
};

export function TargetSize({ locale = "ko" }: { locale?: Locale }) {
  const x = TS_TEXT[locale];
  const [size, setSize] = useState(16);
  const [gap, setGap] = useState(0);
  const [hit, setHit] = useState(0);
  const [miss, setMiss] = useState(0);
  const [real, setReal] = useState<{ w: number; h: number } | null>(null);
  const mid = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    const r = mid.current?.getBoundingClientRect();
    if (r) setReal({ w: Math.round(r.width), h: Math.round(r.height) });
  }, [size]);
  const c = targetSizeCheck(size, gap);
  const reset = () => {
    setHit(0);
    setMiss(0);
  };
  const minText = c.minimum === "size" ? x.minSize : c.minimum === "spacing" ? x.minSpacing : x.minFail;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex flex-wrap gap-3">
        <Pick label={x.size} value={size} options={[16, 24, 44].map((v) => ({ value: v, label: `${v}×${v}` }))} onChange={(v) => { setSize(v); reset(); }} />
        <Pick label={x.gap} value={gap} options={[0, 8].map((v) => ({ value: v, label: `${v}px` }))} onChange={(v) => { setGap(v); reset(); }} />
      </div>
      <p className="mt-3 text-sm font-bold">{x.task}</p>
      <div role="group" aria-label={x.group} className="mt-2 flex items-center rounded-xl bg-plate p-3" style={{ gap }}>
        {x.tools.map((t, i) => (
          <button
            key={t}
            ref={i === 1 ? mid : undefined}
            type="button"
            aria-label={t}
            className="flex shrink-0 items-center justify-center rounded border border-ink-muted bg-surface text-[11px] font-bold"
            style={{ width: size, height: size }}
            onClick={() => (i === 1 ? setHit((h) => h + 1) : setMiss((m) => m + 1))}
          >
            <span aria-hidden="true">{["B", "I", "U"][i]}</span>
          </button>
        ))}
      </div>
      <Live className="mt-2 font-semibold">{hit + miss ? x.count(hit, miss) : ""}</Live>
      <dl className="mt-1 space-y-1 text-sm">
        <div className="flex flex-wrap gap-x-2">
          <dt className="text-ink-muted">{x.measured}</dt>
          <dd className="font-semibold">{real ? x.real(real.w, real.h, gap) : "—"}</dd>
        </div>
        <div className="flex flex-wrap gap-x-2">
          <dt className="text-ink-muted">WCAG 2.5.8 (AA, 24×24)</dt>
          <dd className="font-semibold">{minText}</dd>
        </div>
        <div className="flex flex-wrap gap-x-2">
          <dt className="text-ink-muted">WCAG 2.5.5 (AAA, 44×44)</dt>
          <dd className="font-semibold">{c.enhanced ? x.pass : x.enhFail}</dd>
        </div>
      </dl>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 명도 대비: 글자·바탕 색을 바꾸며 대비 비율 계산 ───────── */

const CC_TEXT = {
  ko: {
    presets: [
      { value: "#767676/#ffffff", label: "회색 #767676 / 흰 바탕" },
      { value: "#777777/#ffffff", label: "회색 #777777 / 흰 바탕" },
      { value: "#959595/#ffffff", label: "연회색 #959595 / 흰 바탕" },
      { value: "#1d1d1f/#ffffff", label: "검정에 가까운 #1d1d1f / 흰 바탕" },
      { value: "#5aa2ff/#1c1c1f", label: "파랑 #5aa2ff / 어두운 바탕" },
    ],
    rows: [
      ["본문 글자 (1.4.3, 4.5:1)", 4.5],
      ["큰 글자 약 24px·굵은 약 18.5px 이상 (1.4.3, 3:1)", 3],
      ["UI 테두리·아이콘 (1.4.11, 3:1)", 3],
    ] as [string, number][],
    pick: "예시 색 고르기",
    custom: "직접 고른 색",
    fg: "글자 색",
    bg: "바탕 색",
    body: "본문 글자 — 오늘 주문하면 내일 도착해요.",
    big: "큰 글자 제목",
    ratio: "대비 비율",
    pass: "✓ 통과",
    fail: "✗ 실패",
    calc: (l1: string, l2: string) => `계산: (밝은 쪽 휘도 ${l1} + 0.05) / (어두운 쪽 휘도 ${l2} + 0.05). 휘도는 WCAG 2.2 공식(경계 0.04045, 0.2126R + 0.7152G + 0.0722B)이고, 판정은 반올림하지 않아요(표시도 소수 둘째 자리에서 잘라요).`,
  },
  en: {
    presets: [
      { value: "#767676/#ffffff", label: "Gray #767676 / white background" },
      { value: "#777777/#ffffff", label: "Gray #777777 / white background" },
      { value: "#959595/#ffffff", label: "Light gray #959595 / white background" },
      { value: "#1d1d1f/#ffffff", label: "Near-black #1d1d1f / white background" },
      { value: "#5aa2ff/#1c1c1f", label: "Blue #5aa2ff / dark background" },
    ],
    rows: [
      ["Body text (1.4.3, 4.5:1)", 4.5],
      ["Large text, about 24px or bold about 18.5px+ (1.4.3, 3:1)", 3],
      ["UI borders and icons (1.4.11, 3:1)", 3],
    ] as [string, number][],
    pick: "Pick example colors",
    custom: "Custom colors",
    fg: "Text color",
    bg: "Background color",
    body: "Body text — order today, get it tomorrow.",
    big: "Large heading",
    ratio: "Contrast ratio",
    pass: "✓ Pass",
    fail: "✗ Fail",
    calc: (l1: string, l2: string) => `Calculation: (lighter luminance ${l1} + 0.05) / (darker luminance ${l2} + 0.05). Luminance uses the WCAG 2.2 formula (threshold 0.04045, 0.2126R + 0.7152G + 0.0722B), and the check is not rounded (the display is truncated to two decimals too).`,
  },
};

export function ColorContrast({ locale = "ko" }: { locale?: Locale }) {
  const x = CC_TEXT[locale];
  const id = useId();
  const [fg, setFg] = useState("#767676");
  const [bg, setBg] = useState("#ffffff");
  const r = contrastRatio(fg, bg);
  const [l1, l2] = [luminance(fg), luminance(bg)].sort((a, b) => b - a);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pick
        label={x.pick}
        value={`${fg}/${bg}`}
        options={x.presets.some((p) => p.value === `${fg}/${bg}`) ? x.presets : [{ value: `${fg}/${bg}`, label: x.custom }, ...x.presets]}
        onChange={(v) => {
          const [a, b] = v.split("/");
          setFg(a);
          setBg(b);
        }}
      />
      <div className="mt-3 flex flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <input id={`${id}-fg`} type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="h-10 w-12 rounded-lg border border-line bg-surface" />
          <label htmlFor={`${id}-fg`} className="text-sm font-bold">{x.fg} {fg}</label>
        </div>
        <div className="flex items-center gap-2">
          <input id={`${id}-bg`} type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-10 w-12 rounded-lg border border-line bg-surface" />
          <label htmlFor={`${id}-bg`} className="text-sm font-bold">{x.bg} {bg}</label>
        </div>
      </div>
      <div className="mt-3 rounded-xl border border-line p-3" style={{ background: bg, color: fg }} aria-hidden="true">
        <p className="text-base">{x.body}</p>
        <p className="mt-1 text-2xl font-bold">{x.big}</p>
        <div className="mt-2 h-8 w-32 rounded-lg border-2" style={{ borderColor: fg }} />
      </div>
      <Live className="mt-2 font-semibold">{x.ratio} {ratioText(r)}</Live>
      <ul className="mt-1 space-y-1 text-sm">
        {x.rows.map(([name, min]) => (
          <li key={name}>
            {r >= min ? x.pass : x.fail} · {name}
          </li>
        ))}
      </ul>
      <p className={note}>{x.calc(l1.toFixed(4), l2.toFixed(4))}</p>
    </div>
  );
}

/* ───────── 색에만 의존하지 않기: 색만 vs 색 + 모양·글, 흑백으로 보기 ───────── */

type Cue = "color" | "both";

const UC_TEXT = {
  ko: {
    bad: "⚠ 이메일 형식이 아니에요",
    ok: "✓ 확인됐어요",
    legend: "오류를 어떻게 알릴까요?",
    color: "색만",
    both: "색 + 모양·글",
    gray: "흑백으로 보기 (흑백 화면·색을 잘 못 보는 경우 흉내)",
    name: "이름",
    nameVal: "김체험",
    email: "이메일",
    hiddenNote: "색만 쓴 쪽은 화면 낭독기에도 오류가 전해지지 않아요 — 그래서 이 상자는 낭독기에서 감췄어요(체험용 나쁜 예).",
    ask: "어느 칸에 오류가 있나요?",
    dunno: "모르겠어요",
    right: "맞아요 — 이메일 칸이에요.",
    rightBoth: " 색이 안 보여도 ⚠ 모양과 글로 알 수 있어요.",
    rightGray: " 흑백에서도 맞혔다면 다른 단서(위치 등)로 짐작한 거예요.",
    rightColor: " 흑백으로 보기를 켜고 다시 보세요.",
    wrong: "오류는 이메일 칸이었어요.",
    wrongColor: " 색(빨강/초록)만으로 알렸기 때문이에요 — 두 색은 밝기가 거의 같아 흑백에서는 거의 구분되지 않아요.",
    note: "WCAG 1.4.1: 색을 유일한 시각 수단으로 쓰지 않는다. 체험용 빨강·초록은 밝기가 거의 같게 골랐어요(밝기 차이가 3:1 이상이면 W3C는 다른 시각 구분으로 인정해요 — 단, 이 체험처럼 특정 색(초록=맞음/빨강=틀림)을 알아봐야 뜻이 통하는 경우는 대비와 상관없이 다른 표시가 필요해요).",
  },
  en: {
    bad: "⚠ This isn't a valid email address",
    ok: "✓ Looks good",
    legend: "How should errors be shown?",
    color: "Color only",
    both: "Color + shape and text",
    gray: "View in grayscale (simulates a grayscale screen or color vision deficiency)",
    name: "Name",
    nameVal: "Hana Kim",
    email: "Email",
    hiddenNote: "With color alone, the error doesn't reach screen readers either — so this box is hidden from them (a deliberately bad example).",
    ask: "Which field has the error?",
    dunno: "Not sure",
    right: "Right — it's the Email field.",
    rightBoth: " Even without seeing color, the ⚠ shape and the text tell you.",
    rightGray: " If you got it in grayscale too, you guessed from another clue (like position).",
    rightColor: " Turn on grayscale and look again.",
    wrong: "The error was in the Email field.",
    wrongColor: " It was shown by color (red/green) alone — the two colors have nearly the same lightness, so they're barely distinguishable in grayscale.",
    note: "WCAG 1.4.1: don't use color as the only visual means. The demo's red and green were chosen to have nearly the same lightness (W3C accepts a lightness difference of 3:1 or more as another visual distinction — but when, as here, you have to recognize a specific color (green = right, red = wrong) to get the meaning, another indicator is needed regardless of contrast).",
  },
};

export function UseOfColor({ locale = "ko" }: { locale?: Locale }) {
  const x = UC_TEXT[locale];
  const [cue, setCue] = useState<Cue>("color");
  const [gray, setGray] = useState(false);
  const [guess, setGuess] = useState<string | null>(null);
  const both = cue === "both";
  const field = (label: string, value: string, bad: boolean) => (
    <div>
      <p className="text-sm font-bold">{label}</p>
      <div className="mt-1 rounded-xl border-2 bg-surface px-3 py-2 text-sm" style={{ borderColor: bad ? RED : GREEN }}>
        {value}
      </div>
      {both && <p className="mt-1 text-sm font-semibold">{bad ? x.bad : x.ok}</p>}
    </div>
  );
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={x.legend}
        value={cue}
        options={[
          { value: "color", label: x.color },
          { value: "both", label: x.both },
        ]}
        onChange={(v) => {
          setCue(v);
          setGuess(null);
        }}
      />
      <label className="mt-3 flex items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={gray} onChange={(e) => setGray(e.target.checked)} className="size-5" />
        {x.gray}
      </label>
      <div className={`${box} mt-3 space-y-3`} style={gray ? { filter: "grayscale(1)" } : undefined} aria-hidden={!both}>
        {field(x.name, x.nameVal, false)}
        {field(x.email, "taste.example", true)}
      </div>
      {!both && <p className="mt-1 text-xs text-ink-muted">{x.hiddenNote}</p>}
      <div className="mt-3">
        <Pills
          legend={x.ask}
          value={guess}
          options={[x.name, x.email, x.dunno].map((v) => ({ value: v, label: v }))}
          onChange={setGuess}
        />
      </div>
      <Live className="mt-2 font-semibold">
        {guess &&
          (guess === x.email
            ? `${x.right}${both ? x.rightBoth : gray ? x.rightGray : x.rightColor}`
            : `${x.wrong}${both ? "" : x.wrongColor}`)}
      </Live>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 초점 표시: Tab으로 이동하며 보이는 / 안 보이는 초점 비교 ───────── */

const FV_TEXT = {
  ko: {
    tools: TOOLS,
    group: (name: string) => `${name} 도구`,
    hidden: " — 눈으로는 초점이 보이지 않아요",
    intro: "아래 첫 버튼을 누른 뒤 Tab·Shift+Tab으로 옮겨 다녀 보세요.",
    shown: "초점 표시 있음",
    removed: "초점 표시 지움 (outline: none)",
    now: (w: string) => `지금 초점: ${w}`,
    outside: "지금 초점: 체험 밖",
    note: "아래 묶음은 체험을 위해 일부러 초점 윤곽을 지운 나쁜 예예요(WCAG 2.4.7 위반). 이 사전은 :focus-visible로 키보드일 때 윤곽을 보여 줘요 — 마우스로 누르면 윤곽이 안 생기는 것도 그 때문이에요(MDN).",
  },
  en: {
    tools: TOOLS_EN,
    group: (name: string) => `${name} tools`,
    hidden: " — you can't see the focus",
    intro: "Press the first button below, then move around with Tab and Shift+Tab.",
    shown: "Focus indicator on",
    removed: "Focus indicator removed (outline: none)",
    now: (w: string) => `Current focus: ${w}`,
    outside: "Current focus: outside the demo",
    note: "The lower group is a deliberately bad example with the focus outline removed for this demo (fails WCAG 2.4.7). This glossary uses :focus-visible to show the outline for keyboard users — that's also why no outline appears when you click with a mouse (MDN).",
  },
};

export function FocusVisible({ locale = "ko" }: { locale?: Locale }) {
  const x = FV_TEXT[locale];
  const [where, setWhere] = useState("");
  const group = (name: string, visible: boolean) => (
    <div className={box}>
      <p className="text-xs font-bold text-ink-muted">{name}</p>
      <div role="group" aria-label={x.group(name)} className="mt-2 flex flex-wrap gap-2">
        {x.tools.map((t) => (
          <button
            key={t}
            type="button"
            className={`h-10 rounded-xl border border-line bg-surface px-3 text-sm font-semibold ${visible ? "" : "focus-visible:outline-none"}`}
            onFocus={() => setWhere(`${name} › ${t}${visible ? "" : x.hidden}`)}
            onBlur={() => setWhere("")}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p className="text-sm font-bold">{x.intro}</p>
      <div className="mt-3 space-y-2">
        {group(x.shown, true)}
        {group(x.removed, false)}
      </div>
      {/* 화면 낭독기는 초점이 간 버튼을 스스로 읽으므로 이 줄은 눈으로 보는 사람용(라이브 영역 아님) */}
      <p className="mt-2 min-h-5 text-sm font-semibold">{where ? x.now(where) : x.outside}</p>
      <p className={note}>{x.note}</p>
    </div>
  );
}
