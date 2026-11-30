"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Seg } from "./Layouts";
import type { Locale } from "@/lib/i18n";
import { panel, primaryBtn, secondaryBtn } from "./ui";

// 화면 유형 조작 UI (T-08 묶음 1). 모두 체험 영역 안의 작은 화면 모형이다 — 실제 로그인·결제·전송은 없고, 개인정보 대신 예시 값만 쓴다.
const screen = "rounded-xl border border-line bg-plate p-3";
const field = "h-10 w-full min-w-0 rounded-xl border border-line bg-surface px-3 text-sm";
const linkCls = "text-sm font-semibold text-accent underline underline-offset-2";
const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;
/** 마지막 글자 받침이 있으면 '을', 없으면 '를' (한글이 아니면 받침 없음으로 본다). */
export const eulReul = (word: string) => {
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  return code >= 0 && code <= 11171 && code % 28 !== 0 ? "을" : "를";
};

/** 체험 안의 링크: 실제로 다른 곳에 가지 않고 어디로 갈지 알려 준다. */
function FakeLink({ children, onGo, className = linkCls }: { children: React.ReactNode; onGo: () => void; className?: string }) {
  return (
    <a
      href="#"
      className={className}
      onClick={(e) => {
        e.preventDefault();
        onGo();
      }}
    >
      {children}
    </a>
  );
}

function Status({ msg }: { msg: string }) {
  return (
    <p role="status" className="mt-2 min-h-5 text-xs text-ink-muted">
      {msg}
    </p>
  );
}

/** 로그인·가입 화면: 한 번에 / 단계별(아이디 먼저). 틀리면 무엇이 틀렸는지 가리지 않는 같은 문구. */
const LOGIN_TEXT = {
  ko: {
    mode: "방식",
    progressive: "단계별",
    single: "한 번에",
    password: "비밀번호",
    right: "맞게",
    wrong: "틀리게",
    title: "모아에 로그인",
    idOk: "아이디를 확인했어요. 비밀번호를 넣어 주세요.",
    signedIn: "로그인했어요 — 체험이라 아무 데도 보내지 않았어요.",
    error: "⚠ 아이디 또는 비밀번호가 맞지 않아요. 다시 해 보세요.",
    changeId: "아이디 바꾸기",
    idLabel: "아이디 (예시 값)",
    remember: "아이디 저장",
    pwLabel: "비밀번호 (예시 값)",
    signIn: "로그인",
    next: "계속",
    forgotMsg: "비밀번호 찾기 화면으로 가요 — 체험이라 이동하지 않아요.",
    forgot: "비밀번호 찾기",
    createMsg: "계정 만들기 화면으로 가요 — 체험이라 이동하지 않아요.",
    create: "계정 만들기",
    note: "칸은 예시 값으로 채워져 있고 고칠 수 없어요(개인정보를 받지 않아요).",
  },
  en: {
    mode: "Mode",
    progressive: "Step by step",
    single: "All at once",
    password: "Password",
    right: "Correct",
    wrong: "Wrong",
    title: "Sign in to Moa",
    idOk: "ID confirmed. Enter your password.",
    signedIn: "Signed in — this is a demo, so nothing was sent anywhere.",
    error: "⚠ Incorrect ID or password. Try again.",
    changeId: "Change ID",
    idLabel: "ID (sample value)",
    remember: "Remember ID",
    pwLabel: "Password (sample value)",
    signIn: "Sign in",
    next: "Continue",
    forgotMsg: "Going to the forgot-password screen — this is a demo, so nothing opens.",
    forgot: "Forgot password",
    createMsg: "Going to the create-account screen — this is a demo, so nothing opens.",
    create: "Create account",
    note: "The fields are filled with sample values and can't be edited (no personal data is collected).",
  },
};

export function LoginScreen({ locale = "ko" }: { locale?: Locale }) {
  const tx = LOGIN_TEXT[locale];
  const id = useId();
  const [mode, setMode] = useState<"progressive" | "single">("progressive");
  const [result, setResult] = useState<"right" | "wrong">("right");
  const [step, setStep] = useState(0);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState(false);
  const [msg, setMsg] = useState("");
  const pwRef = useRef<HTMLInputElement>(null);
  const idRef = useRef<HTMLInputElement>(null);
  const moved = useRef<"pw" | "id" | null>(null);
  const showPw = mode === "single" || step === 1;

  useEffect(() => {
    if (moved.current === "pw") pwRef.current?.focus();
    if (moved.current === "id") idRef.current?.focus();
    moved.current = null;
  }, [step]);

  const reset = (m: typeof mode) => {
    setMode(m);
    setStep(0);
    setError(false);
    setMsg("");
  };

  return (
    <div className={`${panel} mx-auto max-w-md space-y-2`}>
      <Seg
        legend={tx.mode}
        value={mode}
        onChange={reset}
        options={[
          ["progressive", tx.progressive],
          ["single", tx.single],
        ]}
      />
      <Seg
        legend={tx.password}
        value={result}
        onChange={(v) => {
          setResult(v);
          setError(false);
          setMsg("");
        }}
        options={[
          ["right", tx.right],
          ["wrong", tx.wrong],
        ]}
      />
      <div className={screen}>
        <h4 className="font-bold">{tx.title}</h4>
        <form
          className="mt-2 space-y-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!showPw) {
              moved.current = "pw";
              setStep(1);
              setMsg(tx.idOk);
              return;
            }
            setError(result === "wrong");
            setMsg(result === "wrong" ? "" : tx.signedIn);
          }}
        >
          {error && (
            <p role="alert" className="rounded-lg border border-line bg-surface p-2 text-sm font-semibold">
              {tx.error}
            </p>
          )}
          {mode === "progressive" && step === 1 ? (
            <p className="flex flex-wrap items-center gap-2 text-sm">
              <span className="min-w-0 truncate font-semibold">moa@example.com</span>
              <FakeLink
                onGo={() => {
                  moved.current = "id";
                  setStep(0);
                  setError(false);
                  setMsg("");
                }}
              >
                {tx.changeId}
              </FakeLink>
            </p>
          ) : (
            <div>
              <label htmlFor={`${id}-id`} className="text-xs font-bold text-ink-muted">
                {tx.idLabel}
              </label>
              <input ref={idRef} id={`${id}-id`} readOnly value="moa@example.com" autoComplete="off" className={field} />
              <label className="mt-1.5 flex items-center gap-2 text-sm">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="size-4 accent-accent" />
                {tx.remember}
              </label>
            </div>
          )}
          {showPw && (
            <div>
              <label htmlFor={`${id}-pw`} className="text-xs font-bold text-ink-muted">
                {tx.pwLabel}
              </label>
              <input ref={pwRef} id={`${id}-pw`} type="password" readOnly value="example1234" autoComplete="off" className={field} />
            </div>
          )}
          <button type="submit" className={`${primaryBtn} w-full`}>
            {showPw ? tx.signIn : tx.next}
          </button>
        </form>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
          <FakeLink onGo={() => setMsg(tx.forgotMsg)}>{tx.forgot}</FakeLink>
          <FakeLink onGo={() => setMsg(tx.createMsg)}>{tx.create}</FakeLink>
        </p>
      </div>
      <p className="text-xs text-ink-muted">{tx.note}</p>
      <Status msg={msg} />
    </div>
  );
}

/** 랜딩 페이지: 페이지 전체와 그 안의 히어로 구역을 번갈아 밝힌다. */
const LANDING_TEXT = {
  ko: {
    legend: "밝히기",
    page: "랜딩 페이지 전체",
    hero: "히어로 구역만",
    brand: "모아",
    signInMsg: "로그인 화면으로 가요 — 체험이라 이동하지 않아요.",
    signIn: "로그인",
    heroLabel: "히어로",
    title: "사진을 한곳에 모아요",
    desc: "가족 사진을 올리면 날짜별 앨범으로 정리해 줘요.",
    startMsg: "가입 화면으로 가요 — 체험이라 이동하지 않아요.",
    start: "무료로 시작하기",
    how: "이렇게 써요",
    uses: ["여행 앨범", "아기 성장", "가족 공유"],
    footer: "푸터 · 이용 약관 · 문의",
    pageNote: "랜딩 페이지 = 머리줄부터 푸터까지 페이지 한 장 전체.",
    heroNote: "히어로 = 그 페이지 맨 위의 구역 하나.",
  },
  en: {
    legend: "Highlight",
    page: "Whole landing page",
    hero: "Hero section only",
    brand: "Moa",
    signInMsg: "Going to the sign-in screen — this is a demo, so nothing opens.",
    signIn: "Sign in",
    heroLabel: "Hero",
    title: "All your photos in one place",
    desc: "Upload family photos and they're sorted into albums by date.",
    startMsg: "Going to the sign-up screen — this is a demo, so nothing opens.",
    start: "Start for free",
    how: "How people use it",
    uses: ["Travel albums", "Baby's growth", "Family sharing"],
    footer: "Footer · Terms of service · Contact",
    pageNote: "Landing page = the whole page, from the header to the footer.",
    heroNote: "Hero = one section at the very top of that page.",
  },
};

export function LandingPage({ locale = "ko" }: { locale?: Locale }) {
  const tx = LANDING_TEXT[locale];
  const [view, setView] = useState<"page" | "hero">("page");
  const [msg, setMsg] = useState("");
  const dim = view === "hero" ? "opacity-40" : "";
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Seg
        legend={tx.legend}
        value={view}
        onChange={setView}
        options={[
          ["page", tx.page],
          ["hero", tx.hero],
        ]}
      />
      <div className={`mt-3 overflow-hidden rounded-xl bg-plate ${view === "page" ? "ring-2 ring-accent" : ""}`}>
        <div className={`flex items-center justify-between border-b border-line bg-surface px-3 py-2 text-xs font-bold ${dim}`}>
          <span>{tx.brand}</span>
          <FakeLink className="text-xs font-semibold text-accent" onGo={() => setMsg(tx.signInMsg)}>
            {tx.signIn}
          </FakeLink>
        </div>
        <section aria-label={tx.heroLabel} className={`m-2 rounded-lg bg-surface p-3 ${view === "hero" ? "ring-2 ring-accent" : ""}`}>
          <h4 className="text-lg font-bold">{tx.title}</h4>
          <p className="mt-1 text-xs text-ink-muted">{tx.desc}</p>
          <FakeLink
            className={`${primaryBtn} mt-2 inline-flex items-center`}
            onGo={() => setMsg(tx.startMsg)}
          >
            {tx.start}
          </FakeLink>
        </section>
        <div className={dim}>
          <p className="px-3 text-xs font-bold text-ink-muted">{tx.how}</p>
          <ul className="grid grid-cols-3 gap-2 p-2">
            {tx.uses.map((t) => (
              <li key={t} className="rounded-lg bg-surface p-2 text-center text-[11px] font-semibold">
                <div aria-hidden="true" className="mx-auto mb-1 h-8 rounded bg-accent-soft" />
                {t}
              </li>
            ))}
          </ul>
          <p className="border-t border-line bg-surface px-3 py-2 text-[11px] text-ink-muted">{tx.footer}</p>
        </div>
      </div>
      <p className="mt-2 text-xs text-ink-muted">
        {view === "page" ? tx.pageNote : tx.heroNote}
      </p>
      <Status msg={msg} />
    </div>
  );
}

const ERROR_TEXT = {
  ko: {
    go: (where: string) => `${where}(으)로 가요 — 체험이라 이동하지 않아요.`,
    dateLocale: "ko-KR",
    legend: "종류",
    options: { e500: "문제 발생", down: "점검·종료" },
    nav: "주 메뉴(예시)",
    brand: "모아",
    home: "홈",
    help: "도움말",
    contactPage: "문의 화면",
    notFound: "페이지를 찾을 수 없어요",
    typed: "주소를 직접 입력했다면 맞는지 확인해 주세요.",
    pasted: "주소를 붙여 넣었다면 주소 전체를 복사했는지 확인해 주세요.",
    toHome: "홈으로",
    contact: "문의하기",
    code: "오류 코드 404",
    errorTitle: "죄송합니다. 서비스에 문제가 있어요",
    errorBody: "잠시 뒤 다시 해 주세요. 입력한 내용은 저장해 두었어요.",
    downTitle: "죄송합니다. 지금은 서비스를 쓸 수 없어요",
    downBody: (when: string) => `${when}부터 다시 쓸 수 있어요.`,
  },
  en: {
    go: (where: string) => `Going to ${where} — this is a demo, so nothing opens.`,
    dateLocale: "en-US",
    legend: "Type",
    options: { e500: "Something went wrong", down: "Maintenance/closed" },
    nav: "Main menu (example)",
    brand: "MoaShop",
    home: "Home",
    help: "Help",
    contactPage: "the contact page",
    notFound: "We can't find that page",
    typed: "If you typed the address, check that it's correct.",
    pasted: "If you pasted the address, check that you copied all of it.",
    toHome: "Go to Home",
    contact: "Contact us",
    code: "Error code 404",
    errorTitle: "Sorry, something went wrong with the service",
    errorBody: "Please try again in a moment. We've saved what you entered.",
    downTitle: "Sorry, the service is unavailable right now",
    downBody: (when: string) => `You can use it again from ${when}.`,
  },
};

/** 오류 페이지: 404 / 서비스 문제 / 쓸 수 없음. 머리줄·주 메뉴는 그대로 두고 본문만 바뀐다. */
export function ErrorPage({ locale = "ko" }: { locale?: Locale }) {
  const tx = ERROR_TEXT[locale];
  const [kind, setKind] = useState<"404" | "500" | "down">("404");
  const [reopen, setReopen] = useState("");
  const [msg, setMsg] = useState("");
  const go = (where: string) => setMsg(tx.go(where));
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Seg
        legend={tx.legend}
        value={kind}
        onChange={(v) => {
          setKind(v);
          setMsg("");
          // 다시 여는 시각: 지금 기준 내일 오전 9시(고른 순간 계산 — 고정 날짜를 쓰지 않는다)
          const d = new Date();
          d.setDate(d.getDate() + 1);
          d.setHours(9, 0, 0, 0);
          setReopen(d.toLocaleString(tx.dateLocale, { month: "long", day: "numeric", weekday: "short", hour: "numeric" }));
        }}
        options={[
          ["404", "404"],
          ["500", tx.options.e500],
          ["down", tx.options.down],
        ]}
      />
      <div className="mt-3 overflow-hidden rounded-xl bg-plate">
        <nav aria-label={tx.nav} className="flex flex-wrap items-center gap-3 border-b border-line bg-surface px-3 py-2 text-xs font-bold">
          <span>{tx.brand}</span>
          <FakeLink className="text-xs font-semibold text-accent" onGo={() => go(tx.home)}>
            {tx.home}
          </FakeLink>
          <FakeLink className="text-xs font-semibold text-accent" onGo={() => go(tx.help)}>
            {tx.help}
          </FakeLink>
        </nav>
        <div className="space-y-2 p-3 text-sm">
          {kind === "404" && (
            <>
              <h4 className="text-lg font-bold">{tx.notFound}</h4>
              <p>{tx.typed}</p>
              <p>{tx.pasted}</p>
              <p className="flex flex-wrap gap-x-4">
                <FakeLink onGo={() => go(tx.home)}>{tx.toHome}</FakeLink>
                <FakeLink onGo={() => go(tx.contactPage)}>{tx.contact}</FakeLink>
              </p>
              <p className="text-[11px] text-ink-muted">{tx.code}</p>
            </>
          )}
          {kind === "500" && (
            <>
              <h4 className="text-lg font-bold">{tx.errorTitle}</h4>
              <p>{tx.errorBody}</p>
              <FakeLink onGo={() => go(tx.contactPage)}>{tx.contact}</FakeLink>
            </>
          )}
          {kind === "down" && (
            <>
              <h4 className="text-lg font-bold">{tx.downTitle}</h4>
              <p>{tx.downBody(reopen)}</p>
              <FakeLink onGo={() => go(tx.contactPage)}>{tx.contact}</FakeLink>
            </>
          )}
        </div>
      </div>
      <Status msg={msg} />
    </div>
  );
}

type Prefs = { news: boolean; theme: "system" | "light" | "dark" };
const THEMES: [Prefs["theme"], string][] = [
  ["system", "시스템 따라가기"],
  ["light", "라이트"],
  ["dark", "다크"],
];
const SETTINGS_TEXT = {
  ko: {
    themes: THEMES,
    saved: "설정을 저장했어요.",
    discarded: "변경을 버렸어요.",
    title: "설정",
    contact: "연락",
    contactDesc: "새 소식을 어떻게 받을지 정해요.",
    news: "새 글 소식 받기",
    display: "표시",
    displayDesc: "화면을 밝게 볼지 어둡게 볼지 정해요.",
    mode: "화면 모드",
    unsaved: "저장하지 않은 변경이 있어요",
    discard: "버리기",
    save: "저장",
  },
  en: {
    themes: [
      ["system", "System"],
      ["light", "Light"],
      ["dark", "Dark"],
    ] as [Prefs["theme"], string][],
    saved: "Settings saved.",
    discarded: "Changes discarded.",
    title: "Settings",
    contact: "Contact",
    contactDesc: "Choose how you get updates.",
    news: "Get new post updates",
    display: "Display",
    displayDesc: "Choose whether the screen looks light or dark.",
    mode: "Theme",
    unsaved: "Unsaved changes",
    discard: "Discard",
    save: "Save",
  },
};

/** 설정 화면: 묶음(제목 + 설명)마다 조작, 바꾸면 저장·버리기 막대가 나타난다. */
export function SettingsScreen({ locale = "ko" }: { locale?: Locale }) {
  const x = SETTINGS_TEXT[locale];
  const id = useId();
  const [saved, setSaved] = useState<Prefs>({ news: true, theme: "system" });
  const [draft, setDraft] = useState<Prefs>(saved);
  const [msg, setMsg] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const dirty = draft.news !== saved.news || draft.theme !== saved.theme;
  const finish = (text: string) => {
    setMsg(text);
    heading.current?.focus(); // 막대와 함께 버튼이 사라지므로 초점을 제목으로
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <form
        className={screen}
        onSubmit={(e) => {
          e.preventDefault();
          setSaved(draft);
          finish(x.saved);
        }}
      >
        <h4 ref={heading} tabIndex={-1} className="font-bold outline-none">
          {x.title}
        </h4>
        <section aria-labelledby={`${id}-c`} className="mt-2 rounded-lg bg-surface p-3">
          <h5 id={`${id}-c`} className="text-sm font-bold">
            {x.contact}
          </h5>
          <p className="text-xs text-ink-muted">{x.contactDesc}</p>
          <label className="mt-2 flex items-center gap-2 text-sm">
            <input type="checkbox" checked={draft.news} onChange={(e) => setDraft({ ...draft, news: e.target.checked })} className="size-4 accent-accent" />{x.news}
          </label>
        </section>
        <section aria-labelledby={`${id}-d`} className="mt-2 rounded-lg bg-surface p-3">
          <h5 id={`${id}-d`} className="text-sm font-bold">
            {x.display}
          </h5>
          <p className="text-xs text-ink-muted">{x.displayDesc}</p>
          <fieldset className="mt-2">
            <legend className="text-xs font-bold text-ink-muted">{x.mode}</legend>
            <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
              {x.themes.map(([v, label]) => (
                <label key={v} className="flex items-center gap-1.5 text-sm">
                  <input type="radio" name={`${id}-t`} checked={draft.theme === v} onChange={() => setDraft({ ...draft, theme: v })} className="size-4 accent-accent" />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
        </section>
        {dirty && (
          <div className="mt-2 flex flex-wrap items-center gap-2 rounded-lg border border-line bg-surface p-2">
            <p className="min-w-0 flex-1 text-xs font-semibold">{x.unsaved}</p>
            <button
              type="button"
              className={secondaryBtn}
              onClick={() => {
                setDraft(saved);
                finish(x.discarded);
              }}
            >
              {x.discard}
            </button>
            <button type="submit" className={primaryBtn}>
              {x.save}
            </button>
          </div>
        )}
      </form>
      <Status msg={msg} />
    </div>
  );
}

const TUMBLERS = [
  { name: "모아 텀블러 350ml", price: 18000, rating: 4.6, stock: true },
  { name: "보온 텀블러 500ml", price: 24000, rating: 4.4, stock: true },
  { name: "빨대 텀블러 600ml", price: 15000, rating: 4.1, stock: false },
  { name: "미니 텀블러 250ml", price: 12000, rating: 4.7, stock: true },
  { name: "손잡이 텀블러 450ml", price: 21000, rating: 3.9, stock: false },
  { name: "유리 텀블러 400ml", price: 16000, rating: 4.3, stock: true },
];
/** 영어 화면의 가격: 원화의 1/1000을 달러로(18,000원 → $18.00) */
const dollarsOf = (n: number) => `$${(n / 1000).toFixed(2)}`;
const TUMBLER_NAMES_EN = ["Moa Tumbler 350ml", "Thermal Tumbler 500ml", "Straw Tumbler 600ml", "Mini Tumbler 250ml", "Handle Tumbler 450ml", "Glass Tumbler 400ml"];
const LIST_TEXT = {
  ko: {
    heading: "텀블러",
    unit: () => "개",
    filter: "거르기",
    all: (n: number) => `전체 ${n}`,
    stock: (n: number) => `재고 있음 ${n}`,
    allMsg: (n: number) => `전체 ${n}개`,
    stockMsg: (n: number) => `재고 있음 ${n}개`,
    view: "보기",
    list: "목록",
    cards: "카드",
    listLabel: "텀블러 목록",
    go: (name: string) => `‘${name}’ 상세 화면으로 가요 — 체험이라 이동하지 않아요.`,
    inStock: "재고 있음",
    soldOut: "품절",
    name: (_i: number, name: string) => name,
    price: won,
  },
  en: {
    heading: "Tumblers",
    unit: (n: number) => (n === 1 ? " item" : " items"),
    filter: "Filter",
    all: (n: number) => `All ${n}`,
    stock: (n: number) => `In stock ${n}`,
    allMsg: (n: number) => `All: ${n} ${n === 1 ? "item" : "items"}`,
    stockMsg: (n: number) => `In stock: ${n} ${n === 1 ? "item" : "items"}`,
    view: "View",
    list: "List",
    cards: "Cards",
    listLabel: "Tumbler list",
    go: (name: string) => `Going to the ‘${name}’ detail screen — this is a demo, so nothing opens.`,
    inStock: "In stock",
    soldOut: "Sold out",
    name: (i: number) => TUMBLER_NAMES_EN[i],
    price: dollarsOf,
  },
};

/** 목록 화면: 제목 + 개수, 거르기(칩마다 개수), 보기 바꾸기(목록·카드). 항목은 상세로 가는 링크. */
export function ListScreen({ locale = "ko" }: { locale?: Locale }) {
  const x = LIST_TEXT[locale];
  const [filter, setFilter] = useState<"all" | "stock">("all");
  const [view, setView] = useState<"list" | "cards">("list");
  const [msg, setMsg] = useState("");
  const items = TUMBLERS.map((t, i) => ({ ...t, name: x.name(i, t.name) })).filter((t) => filter === "all" || t.stock);
  const inStock = TUMBLERS.filter((t) => t.stock).length;
  return (
    <div className={`${panel} mx-auto max-w-md space-y-2`}>
      <div className={screen}>
        <h4 className="font-bold">
          {`${x.heading} `}<span className="text-sm text-ink-muted tabular-nums">{items.length}{x.unit(items.length)}</span>
        </h4>
        <div className="mt-2 space-y-2">
          <Seg
            legend={x.filter}
            value={filter}
            onChange={(v) => {
              setFilter(v);
              setMsg(v === "all" ? x.allMsg(TUMBLERS.length) : x.stockMsg(inStock));
            }}
            options={[
              ["all", x.all(TUMBLERS.length)],
              ["stock", x.stock(inStock)],
            ]}
          />
          <Seg
            legend={x.view}
            value={view}
            onChange={setView}
            options={[
              ["list", x.list],
              ["cards", x.cards],
            ]}
          />
        </div>
        <ul aria-label={x.listLabel} className={`mt-2 grid gap-2 ${view === "cards" ? "grid-cols-2" : "grid-cols-1"}`}>
          {items.map((t, i) => (
            <li key={t.name}>
              <FakeLink
                className={`flex min-w-0 gap-2 rounded-lg bg-surface p-2 text-ink ${view === "cards" ? "flex-col" : "items-center"}`}
                onGo={() => setMsg(x.go(t.name))}
              >
                <span aria-hidden="true" className={`shrink-0 rounded-md bg-accent-soft ${view === "cards" ? "h-12 w-full" : "size-10"}`} style={{ opacity: 0.5 + i * 0.1 }} />
                <span className="min-w-0 text-xs">
                  <span className="block truncate font-bold">{t.name}</span>
                  <span className="block tabular-nums">{x.price(t.price)}</span>
                  <span className="block text-ink-muted">
                    ★ {t.rating} · {t.stock ? x.inStock : x.soldOut}
                  </span>
                </span>
              </FakeLink>
            </li>
          ))}
        </ul>
      </div>
      <Status msg={msg} />
    </div>
  );
}

const COLORS = [
  { v: "white", label: "흰색", stock: true },
  { v: "black", label: "검정", stock: true },
  { v: "blue", label: "파랑", stock: false },
];
const DETAIL_TEXT = {
  ko: {
    colors: COLORS,
    crumbs: "브레드크럼",
    kitchen: "주방",
    kitchenGo: "주방 카테고리로 가요 — 체험이라 이동하지 않아요.",
    tumblers: "텀블러",
    tumblersGo: "텀블러 목록으로 가요 — 체험이라 이동하지 않아요.",
    name: "모아 텀블러 350ml",
    price: won(18000),
    color: "색",
    inStock: "재고 있음 · 내일 도착",
    soldOut: "이 색은 품절이에요",
    added: (color: string, n: number) => `‘모아 텀블러 350ml · ${color}’${eulReul(color)} 장바구니에 담았어요. 장바구니 ${n}개.`,
    add: "장바구니 담기",
    desc: "두 겹 스테인리스라 뜨거운 음료가 오래 따뜻해요. 뚜껑은 따로 씻을 수 있어요.",
  },
  en: {
    colors: [
      { v: "white", label: "White", stock: true },
      { v: "black", label: "Black", stock: true },
      { v: "blue", label: "Blue", stock: false },
    ],
    crumbs: "Breadcrumb",
    kitchen: "Kitchen",
    kitchenGo: "Going to the Kitchen category — this is a demo, so nothing opens.",
    tumblers: "Tumblers",
    tumblersGo: "Going to the tumbler list — this is a demo, so nothing opens.",
    name: "Moa Tumbler 350ml",
    price: dollarsOf(18000),
    color: "Colour",
    inStock: "In stock · Arrives tomorrow",
    soldOut: "This colour is sold out",
    added: (color: string, n: number) => `Added ‘Moa Tumbler 350ml · ${color}’ to your cart. Cart: ${n} ${n === 1 ? "item" : "items"}.`,
    add: "Add to cart",
    desc: "Double-walled stainless steel keeps hot drinks warm for longer. The lid can be washed separately.",
  },
};

/** 상세 화면: 브레드크럼, 사진, 이름·가격·색·재고, 담기 버튼과 담겼다는 안내. */
export function DetailScreen({ locale = "ko" }: { locale?: Locale }) {
  const tx = DETAIL_TEXT[locale];
  const id = useId();
  const [color, setColor] = useState("white");
  const [count, setCount] = useState(0);
  const [msg, setMsg] = useState("");
  const c = tx.colors.find((x) => x.v === color)!;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className={screen}>
        <nav aria-label={tx.crumbs}>
          <ol className="flex flex-wrap gap-1 text-xs">
            <li>
              <FakeLink className="text-accent underline" onGo={() => setMsg(tx.kitchenGo)}>
                {tx.kitchen}
              </FakeLink>{" "}
              ›
            </li>
            <li>
              <FakeLink className="text-accent underline" onGo={() => setMsg(tx.tumblersGo)}>
                {tx.tumblers}
              </FakeLink>{" "}
              ›
            </li>
            <li aria-current="page" className="text-ink-muted">
              {tx.name}
            </li>
          </ol>
        </nav>
        <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-[2fr_3fr]">
          <div aria-hidden="true" className="h-24 rounded-lg bg-accent-soft sm:h-full" />
          <div className="min-w-0 space-y-1.5">
            <h4 className="font-bold">{tx.name}</h4>
            <p className="text-sm font-bold tabular-nums">{tx.price}</p>
            <fieldset>
              <legend className="text-xs font-bold text-ink-muted">{tx.color}</legend>
              <div className="flex flex-wrap gap-x-3">
                {tx.colors.map((x) => (
                  <label key={x.v} className="flex items-center gap-1 text-sm">
                    <input type="radio" name={`${id}-c`} checked={color === x.v} onChange={() => setColor(x.v)} className="size-4 accent-accent" />
                    {x.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <p className="text-xs">{c.stock ? tx.inStock : tx.soldOut}</p>
            <button
              type="button"
              disabled={!c.stock}
              onClick={() => {
                setCount(count + 1);
                setMsg(tx.added(c.label, count + 1));
              }}
              className={`${primaryBtn} w-full disabled:opacity-50`}
            >
              {tx.add}
            </button>
          </div>
        </div>
        <p className="mt-2 text-xs text-ink-muted">{tx.desc}</p>
      </div>
      <Status msg={msg} />
    </div>
  );
}

const DOCS = [
  { title: "모아 텀블러 350ml", scope: "goods" },
  { title: "보온 텀블러 500ml", scope: "goods" },
  { title: "텀블러 씻는 방법", scope: "help" },
  { title: "머그컵 2개 묶음", scope: "goods" },
  { title: "배송 안내", scope: "help" },
];
const SCOPES = [
  ["all", "전체"],
  ["goods", "상품"],
  ["help", "도움말"],
] as const;
type Scope = (typeof SCOPES)[number][0];
const DOC_TITLES_EN = ["Moa Tumbler 350ml", "Thermal Tumbler 500ml", "How to wash a tumbler", "Mug 2-pack", "Shipping info"];
const DOCS_EN = DOCS.map((d, i) => ({ ...d, title: DOC_TITLES_EN[i] }));
/** 영어 화면은 대소문자를 가리지 않고 찾는다(한국어 동작은 그대로) */
const runSearch = (q: string, scope: Scope, locale: Locale = "ko") =>
  locale === "en"
    ? DOCS_EN.filter((d) => d.title.toLowerCase().includes(q.toLowerCase()) && (scope === "all" || d.scope === scope))
    : DOCS.filter((d) => d.title.includes(q) && (scope === "all" || d.scope === scope));
const SEARCH_TEXT = {
  ko: {
    initial: "텀블러",
    scopes: SCOPES as readonly (readonly [Scope, string])[],
    query: "검색어",
    scope: "검색 범위",
    search: "검색",
    results: "검색 결과",
    go: (title: string) => `‘${title}’(으)로 가요 — 체험이라 이동하지 않아요.`,
    goods: "상품",
    help: "도움말",
    empty: "철자를 확인하거나 검색 범위를 넓혀 보세요.",
    searchAll: "전체에서 찾기",
    hint: "예: ‘텀블러’를 도움말 범위로, 또는 ‘텀블르’로 찾아 보세요.",
  },
  en: {
    initial: "tumbler",
    scopes: [
      ["all", "All"],
      ["goods", "Products"],
      ["help", "Help"],
    ] as readonly (readonly [Scope, string])[],
    query: "Search term",
    scope: "Search scope",
    search: "Search",
    results: "Search results",
    go: (title: string) => `Going to ‘${title}’ — this is a demo, so nothing opens.`,
    goods: "Products",
    help: "Help",
    empty: "Check the spelling or widen the scope.",
    searchAll: "Search everything",
    hint: "Try ‘tumbler’ in the Help scope, or search for ‘tumblr’.",
  },
};

/** 검색 결과 화면: 결과 수(0개도), 범위마다 개수, 결과 없음이면 제안과 '전체에서 찾기'. */
export function SearchResults({ locale = "ko" }: { locale?: Locale }) {
  const x = SEARCH_TEXT[locale];
  const id = useId();
  const [text, setText] = useState(x.initial);
  const [scopeInput, setScopeInput] = useState<Scope>("all");
  const [done, setDone] = useState({ q: x.initial, scope: "all" as Scope });
  const [msg, setMsg] = useState("");
  const results = runSearch(done.q, done.scope, locale);
  const scopeLabel = x.scopes.find((s) => s[0] === done.scope)![1];
  const qRef = useRef<HTMLInputElement>(null);
  const firstHit = useRef<HTMLLIElement>(null);
  const refocus = useRef(false);
  useEffect(() => {
    if (!refocus.current) return;
    refocus.current = false;
    // '전체에서 찾기' 버튼이 사라지므로 첫 결과 링크로(결과가 없으면 검색칸으로) 초점을 옮긴다
    (firstHit.current?.querySelector("a") ?? qRef.current)?.focus();
  }, [done]);
  const search = (q: string, scope: Scope) => {
    setDone({ q: q.trim(), scope });
    setMsg("");
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className={screen}>
        <search>
          <form
            className="flex flex-wrap gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              search(text, scopeInput);
            }}
          >
            <label htmlFor={`${id}-q`} className="sr-only">
              {x.query}
            </label>
            <input ref={qRef} id={`${id}-q`} type="search" value={text} onChange={(e) => setText(e.target.value)} className={`${field} flex-1 basis-40`} />
            <label htmlFor={`${id}-s`} className="sr-only">
              {x.scope}
            </label>
            <select id={`${id}-s`} value={scopeInput} onChange={(e) => setScopeInput(e.target.value as Scope)} className="h-10 rounded-xl border border-line bg-surface px-2 text-sm">
              {x.scopes.map(([v, label]) => (
                <option key={v} value={v}>
                  {label} ({runSearch(done.q, v, locale).length})
                </option>
              ))}
            </select>
            <button type="submit" className={primaryBtn}>
              {x.search}
            </button>
          </form>
        </search>
        <h4 className="sr-only">{x.results}</h4>
        <p role="status" className="mt-3 text-sm font-bold [overflow-wrap:anywhere]">
          {locale === "en" ? (
            <>
              Results for “{done.q}” in {scopeLabel}: {results.length}
            </>
          ) : (
            <>
              ‘{done.q}’ {scopeLabel} 결과 {results.length}개
            </>
          )}
        </p>
        {results.length ? (
          <ol aria-label={x.results} className="mt-2 space-y-1.5">
            {results.map((d, i) => (
              <li key={d.title} ref={i === 0 ? firstHit : undefined} className="rounded-lg bg-surface px-3 py-2 text-sm">
                <FakeLink className="font-semibold text-accent underline" onGo={() => setMsg(x.go(d.title))}>
                  {d.title}
                </FakeLink>
                <span className="ml-2 text-xs text-ink-muted">{d.scope === "goods" ? x.goods : x.help}</span>
              </li>
            ))}
          </ol>
        ) : (
          <div className="mt-2 rounded-lg bg-surface p-3 text-sm">
            <p>{x.empty}</p>
            {done.scope !== "all" && (
              <button
                type="button"
                className={`${secondaryBtn} mt-2`}
                onClick={() => {
                  refocus.current = true;
                  setScopeInput("all");
                  search(done.q, "all");
                }}
              >
                {x.searchAll}
              </button>
            )}
          </div>
        )}
      </div>
      <p className="mt-2 text-xs text-ink-muted">{x.hint}</p>
      <Status msg={msg} />
    </div>
  );
}

const CATEGORY_TEXT = {
  ko: {
    subs: [
      { name: "텀블러", items: ["모아 텀블러 350ml", "보온 텀블러 500ml", "미니 텀블러 250ml"] },
      { name: "냄비", items: ["편수 냄비 18cm", "양수 냄비 22cm"] },
      { name: "접시", items: ["앞접시 4개", "큰 접시", "오목 접시", "사각 접시"] },
      { name: "수저", items: ["수저 2벌", "어린이 수저"] },
    ],
    back: "← 주방",
    count: (n: number) => `${n}개`,
    note: "상품 목록 화면 — 여기서부터 상품을 늘어놓고 걸러 봐요.",
    kitchen: "주방",
    tiles: "주방 하위 분류",
  },
  en: {
    subs: [
      { name: "Tumblers", items: ["Moa Tumbler 350ml", "Thermal Tumbler 500ml", "Mini Tumbler 250ml"] },
      { name: "Pots", items: ["Saucepan 18cm", "Two-handle pot 22cm"] },
      { name: "Plates", items: ["Side plates, set of 4", "Large plate", "Deep plate", "Square plate"] },
      { name: "Cutlery", items: ["Spoon and chopsticks, 2 sets", "Kids' cutlery"] },
    ],
    back: "← Kitchen",
    count: (n: number) => `${n} ${n === 1 ? "item" : "items"}`,
    note: "Product list screen — from here on, products are laid out and filtered.",
    kitchen: "Kitchen",
    tiles: "Kitchen subcategories",
  },
};

/** 카테고리 화면: 하위 분류 타일 → 그 목록. '← 주방'으로 돌아오면 고른 타일로 초점. */
export function CategoryPage({ locale = "ko" }: { locale?: Locale }) {
  const tx = CATEGORY_TEXT[locale];
  const SUBS = tx.subs;
  const [open, setOpen] = useState<number | null>(null);
  const tiles = useRef<(HTMLAnchorElement | null)[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const back = useRef<number | null>(null);
  useEffect(() => {
    if (open !== null) heading.current?.focus();
    else if (back.current !== null) tiles.current[back.current]?.focus();
  }, [open]);
  const sub = open === null ? null : SUBS[open];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className={`${screen} min-h-60`}>
        {sub ? (
          <>
            <button
              type="button"
              className="text-sm font-semibold text-accent underline underline-offset-2"
              onClick={() => {
                back.current = open;
                setOpen(null);
              }}
            >
              {tx.back}
            </button>
            <h4 ref={heading} tabIndex={-1} className="mt-1 font-bold outline-none">
              {sub.name} <span className="text-sm text-ink-muted">{tx.count(sub.items.length)}</span>
            </h4>
            <p className="text-xs text-ink-muted">{tx.note}</p>
            <ul className="mt-2 space-y-1.5">
              {sub.items.map((t) => (
                <li key={t} className="rounded-lg bg-surface px-3 py-2 text-sm">
                  {t}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <h4 className="font-bold">{tx.kitchen}</h4>
            <ul aria-label={tx.tiles} className="mt-2 grid grid-cols-2 gap-2">
              {SUBS.map((s, i) => (
                <li key={s.name}>
                  <a
                    ref={(el) => {
                      tiles.current[i] = el;
                    }}
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(i);
                    }}
                    className="block rounded-lg bg-surface p-2 text-center text-sm font-semibold text-ink"
                  >
                    <span aria-hidden="true" className="mb-1 block h-10 rounded-md bg-accent-soft" />
                    {s.name} <span className="text-xs font-normal text-ink-muted">({s.items.length})</span>
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

const CART = [
  { id: "a", name: "모아 텀블러", opt: "흰색 · 350ml", price: 18000, qty: 1 },
  { id: "b", name: "수저 2벌", opt: "나무", price: 9000, qty: 2 },
];
const FREE_FROM = 30000;
const SHIP = 3000;
const CART_TEXT = {
  ko: {
    items: CART,
    price: won,
    pay: (what: string, total: string) => `${what} 결제 금액 ${total}.`,
    removed: (name: string) => `‘${name}’${eulReul(name)} 뺐어요.`,
    qtySet: (name: string, q: number) => `‘${name}’ ${q}개.`,
    cart: "장바구니",
    count: (n: number) => `${n}개`,
    list: "담은 상품",
    less: (name: string) => `${name} 수량 줄이기`,
    qtyOf: (name: string) => `${name} 수량 `,
    more: (name: string) => `${name} 수량 늘리기`,
    removeLabel: (name: string) => `${name} 빼기`,
    remove: "빼기",
    subtotal: "상품 합계",
    shipping: (free: string) => `배송비 (${free} 이상 무료)`,
    total: "결제 금액",
    checkoutMsg: "배송·결제 입력으로 넘어가요 — 체험이라 주문하지 않아요.",
    checkout: "주문하기",
    empty: "장바구니가 비었어요.",
    refilled: "예시 상품을 다시 담았어요.",
    refill: "예시 상품 다시 담기",
  },
  en: {
    items: [
      { id: "a", name: "Moa Tumbler", opt: "White · 350ml", price: 18000, qty: 1 },
      { id: "b", name: "Spoon and chopsticks, 2 sets", opt: "Wood", price: 9000, qty: 2 },
    ],
    price: dollarsOf,
    pay: (what: string, total: string) => `${what} Total ${total}.`,
    removed: (name: string) => `Removed ‘${name}’.`,
    qtySet: (name: string, q: number) => `‘${name}’ × ${q}.`,
    cart: "Cart",
    count: (n: number) => `${n} ${n === 1 ? "item" : "items"}`,
    list: "Items in your cart",
    less: (name: string) => `Decrease quantity of ${name}`,
    qtyOf: (name: string) => `${name} quantity `,
    more: (name: string) => `Increase quantity of ${name}`,
    removeLabel: (name: string) => `Remove ${name}`,
    remove: "Remove",
    subtotal: "Item subtotal",
    shipping: (free: string) => `Shipping (free over ${free})`,
    total: "Total",
    checkoutMsg: "Moving on to shipping and payment — this is a demo, so no order is placed.",
    checkout: "Check out",
    empty: "Your cart is empty.",
    refilled: "Put the sample items back in.",
    refill: "Add the sample items again",
  },
};

/** 장바구니 화면: 수량 −/+ (0이면 빼기), 빼기, 합계·배송비·결제 금액. 빼면 초점을 다음 항목이나 제목으로. */
export function ShoppingCart({ locale = "ko" }: { locale?: Locale }) {
  const tx = CART_TEXT[locale];
  const [items, setItems] = useState(tx.items);
  const [msg, setMsg] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const rows = useRef<Record<string, HTMLButtonElement | null>>({});
  const focusNext = useRef<string | null>(null);
  const sum = items.reduce((a, t) => a + t.price * t.qty, 0);
  const ship = sum === 0 || sum >= FREE_FROM ? 0 : SHIP;
  const total = sum + ship;

  useEffect(() => {
    if (focusNext.current === null) return;
    const target = focusNext.current === "" ? heading.current : rows.current[focusNext.current];
    target?.focus();
    focusNext.current = null;
  }, [items]);

  const update = (next: typeof items, what: string) => {
    const s = next.reduce((a, t) => a + t.price * t.qty, 0);
    const sh = s === 0 || s >= FREE_FROM ? 0 : SHIP;
    setItems(next);
    setMsg(tx.pay(what, tx.price(s + sh)));
  };
  const remove = (i: number) => {
    const next = items.filter((_, k) => k !== i);
    focusNext.current = next[i]?.id ?? next[i - 1]?.id ?? "";
    update(next, tx.removed(items[i].name));
  };
  const setQty = (i: number, q: number) => {
    if (q === 0) return remove(i);
    update(
      items.map((t, k) => (k === i ? { ...t, qty: q } : t)),
      tx.qtySet(items[i].name, q),
    );
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className={screen}>
        <h4 ref={heading} tabIndex={-1} className="font-bold outline-none">
          {tx.cart} <span className="text-sm text-ink-muted tabular-nums">{tx.count(items.length)}</span>
        </h4>
        {items.length ? (
          <>
            <ul aria-label={tx.list} className="mt-2 space-y-2">
              {items.map((t, i) => (
                <li key={t.id} className="flex flex-wrap items-center gap-2 rounded-lg bg-surface p-2">
                  <span aria-hidden="true" className="size-10 shrink-0 rounded-md bg-accent-soft" />
                  <span className="min-w-0 flex-1 basis-36 text-xs">
                    <span className="block font-bold">{t.name}</span>
                    <span className="block text-ink-muted">{t.opt}</span>
                    <span className="block tabular-nums">{tx.price(t.price * t.qty)}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <button
                      ref={(el) => {
                        rows.current[t.id] = el;
                      }}
                      type="button"
                      aria-label={tx.less(t.name)}
                      onClick={() => setQty(i, t.qty - 1)}
                      className="size-8 rounded-lg border border-line text-sm font-bold"
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-sm tabular-nums">
                      <span className="sr-only">{tx.qtyOf(t.name)}</span>
                      {t.qty}
                    </span>
                    <button type="button" aria-label={tx.more(t.name)} onClick={() => setQty(i, t.qty + 1)} className="size-8 rounded-lg border border-line text-sm font-bold">
                      +
                    </button>
                    <button type="button" aria-label={tx.removeLabel(t.name)} onClick={() => remove(i)} className="h-8 rounded-lg px-2 text-xs font-semibold text-ink-muted hover:bg-plate">
                      {tx.remove}
                    </button>
                  </span>
                </li>
              ))}
            </ul>
            <dl className="mt-2 space-y-0.5 rounded-lg bg-surface p-2 text-xs tabular-nums">
              <div className="flex justify-between">
                <dt>{tx.subtotal}</dt>
                <dd>{tx.price(sum)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>{tx.shipping(tx.price(FREE_FROM))}</dt>
                <dd>{tx.price(ship)}</dd>
              </div>
              <div className="flex justify-between text-sm font-bold">
                <dt>{tx.total}</dt>
                <dd>{tx.price(total)}</dd>
              </div>
            </dl>
            <button type="button" onClick={() => setMsg(tx.checkoutMsg)} className={`${primaryBtn} mt-2 w-full`}>
              {tx.checkout}
            </button>
          </>
        ) : (
          <div className="mt-2 rounded-lg bg-surface p-3 text-sm">
            <p>{tx.empty}</p>
            <button type="button" className={`${secondaryBtn} mt-2`} onClick={() => update(tx.items, tx.refilled)}>
              {tx.refill}
            </button>
          </div>
        )}
      </div>
      <Status msg={msg} />
    </div>
  );
}

type QKey = "delivery" | "time" | "wrap";
type Question = { key: QKey; q: string; options: string[] };
const REVIEW_TEXT = {
  ko: {
    questions: [
      { key: "delivery", q: "배송 방법", options: ["일반 배송", "빠른 배송"] },
      { key: "time", q: "받는 시간", options: ["오전", "오후", "저녁"] },
      { key: "wrap", q: "선물 포장", options: ["안 함", "함"] },
    ] as Question[],
    changed: (q: string, pick: string) => `${q}을(를) ‘${pick}’(으)로 바꿨어요.`,
    choose: (q: string) => `${q}을(를) 골라 주세요`,
    next: "계속",
    title: "보내기 전에 답을 확인해 주세요",
    change: "바꾸기",
    declare: "보내면 이 정보가 맞다고 확인하는 거예요.",
    sentMsg: "동의하고 보냈어요 — 체험이라 아무 데도 보내지 않았어요. 실제로는 완료 화면으로 넘어가요.",
    send: "동의하고 보내기",
  },
  en: {
    questions: [
      { key: "delivery", q: "Delivery method", options: ["Standard delivery", "Express delivery"] },
      { key: "time", q: "Delivery time", options: ["Morning", "Afternoon", "Evening"] },
      { key: "wrap", q: "Gift wrap", options: ["No", "Yes"] },
    ] as Question[],
    changed: (q: string, pick: string) => `Changed ${q.toLowerCase()} to ‘${pick}’.`,
    choose: (q: string) => `${q} — choose one`,
    next: "Continue",
    title: "Check your answers before sending",
    change: "Change",
    declare: "By sending, you confirm that this information is correct.",
    sentMsg: "Accepted and sent — this is a demo, so nothing was sent anywhere. In a real service you'd move on to the confirmation screen.",
    send: "Accept and send",
  },
};

/** 검토 화면: 답을 항목: 값으로 모아 보이고 줄마다 '바꾸기'. 고친 뒤 '계속'이면 그 줄의 바꾸기로 초점이 돌아온다. */
export function ReviewScreen({ locale = "ko" }: { locale?: Locale }) {
  const tx = REVIEW_TEXT[locale];
  const QUESTIONS = tx.questions;
  const id = useId();
  const [answers, setAnswers] = useState<Record<QKey, string>>({ delivery: QUESTIONS[0].options[0], time: QUESTIONS[1].options[0], wrap: QUESTIONS[2].options[0] });
  const [editing, setEditing] = useState<QKey | null>(null);
  const [pick, setPick] = useState("");
  const [msg, setMsg] = useState("");
  const links = useRef<Partial<Record<QKey, HTMLAnchorElement | null>>>({});
  const editHeading = useRef<HTMLLegendElement>(null);
  const returnTo = useRef<QKey | null>(null);

  useEffect(() => {
    if (editing) editHeading.current?.focus();
    else if (returnTo.current) links.current[returnTo.current]?.focus();
  }, [editing]);

  const q = QUESTIONS.find((x) => x.key === editing);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className={screen}>
        {q ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setAnswers({ ...answers, [q.key]: pick });
              returnTo.current = q.key;
              setMsg(tx.changed(q.q, pick));
              setEditing(null);
            }}
          >
            <fieldset>
              <legend ref={editHeading} tabIndex={-1} className="font-bold outline-none">
                {tx.choose(q.q)}
              </legend>
              <div className="mt-2 space-y-1">
                {q.options.map((o) => (
                  <label key={o} className="flex items-center gap-2 text-sm">
                    <input type="radio" name={`${id}-e`} checked={pick === o} onChange={() => setPick(o)} className="size-4 accent-accent" />
                    {o}
                  </label>
                ))}
              </div>
            </fieldset>
            <button type="submit" className={`${primaryBtn} mt-3`}>
              {tx.next}
            </button>
          </form>
        ) : (
          <>
            <h4 className="font-bold">{tx.title}</h4>
            <dl className="mt-2 divide-y divide-line rounded-lg bg-surface px-3 text-sm">
              {QUESTIONS.map((x) => (
                <div key={x.key} className="flex flex-wrap items-center gap-x-3 py-2">
                  <dt className="w-20 shrink-0 font-semibold text-ink-muted">{x.q}</dt>
                  <dd className="min-w-0 flex-1 basis-20">{answers[x.key]}</dd>
                  <dd>
                    <a
                      ref={(el) => {
                        links.current[x.key] = el;
                      }}
                      href="#"
                      className={linkCls}
                      onClick={(e) => {
                        e.preventDefault();
                        setPick(answers[x.key]);
                        setMsg("");
                        setEditing(x.key);
                      }}
                    >
                      {tx.change}<span className="sr-only"> {x.q}</span>
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-xs">{tx.declare}</p>
            <button type="button" onClick={() => setMsg(tx.sentMsg)} className={`${primaryBtn} mt-2`}>
              {tx.send}
            </button>
          </>
        )}
      </div>
      <Status msg={msg} />
    </div>
  );
}

/** 완료 화면: 보내면 완료 제목으로 초점, 접수 번호(복사), 다음에 일어날 일, 기록 저장, 의견 링크. */
const CONFIRM_TEXT = {
  ko: {
    copied: (ref: string | null) => `접수 번호 ${ref}을(를) 복사했어요.`,
    copyFail: "복사하지 못했어요. 번호를 직접 적어 두세요.",
    done: "신청이 끝났어요",
    refNo: "접수 번호",
    copy: "번호 복사",
    saveMsg: "기록을 PDF로 저장해요 — 체험이라 파일을 만들지 않아요.",
    save: "기록 저장(PDF)",
    nextTitle: "다음에 일어날 일",
    next: "담당자가 신청을 확인한 뒤 결과를 문자로 보내 드려요. 궁금하면 고객센터(예시)로 연락해 주세요.",
    feedbackMsg: "의견 남기기 화면으로 가요 — 체험이라 이동하지 않아요.",
    feedback: "이 서비스에 대한 의견 남기기",
    restart: "체험 처음으로",
    before: "검토 화면(앞 단계)",
    beforeNote: "답을 확인했다면 보내 보세요. 보내면 완료 화면으로 바뀌어요.",
    send: "동의하고 보내기",
  },
  en: {
    copied: (ref: string | null) => `Copied reference number ${ref}.`,
    copyFail: "Couldn't copy. Write the number down yourself.",
    done: "Application complete",
    refNo: "Reference number",
    copy: "Copy number",
    saveMsg: "Saving the record as a PDF — this is a demo, so no file is created.",
    save: "Save a record (PDF)",
    nextTitle: "What happens next",
    next: "Someone will check your application and text you the result. If you have questions, contact the help center (example).",
    feedbackMsg: "Going to the feedback screen — this is a demo, so nothing opens.",
    feedback: "Give feedback on this service",
    restart: "Restart the demo",
    before: "Review screen (previous step)",
    beforeNote: "If you've checked your answers, try sending. Sending switches to the confirmation screen.",
    send: "Accept and send",
  },
};

export function ConfirmationScreen({ locale = "ko" }: { locale?: Locale }) {
  const tx = CONFIRM_TEXT[locale];
  const [ref, setRef] = useState<string | null>(null);
  const [msg, setMsg] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const sendBtn = useRef<HTMLButtonElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    if (!moved.current) return;
    (ref ? heading.current : sendBtn.current)?.focus();
  }, [ref]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ref!);
      setMsg(tx.copied(ref));
    } catch {
      setMsg(tx.copyFail);
    }
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className={`${screen} min-h-60`}>
        {ref ? (
          <>
            <div className="rounded-lg border-2 border-accent bg-surface p-3 text-center">
              <h4 ref={heading} tabIndex={-1} className="text-lg font-bold outline-none">
                {tx.done}
              </h4>
              <p className="mt-1 text-sm">
                {tx.refNo} <strong className="tabular-nums">{ref}</strong>
              </p>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              <button type="button" className={secondaryBtn} onClick={copy}>
                {tx.copy}
              </button>
              <button type="button" className={secondaryBtn} onClick={() => setMsg(tx.saveMsg)}>
                {tx.save}
              </button>
            </div>
            <h5 className="mt-3 text-sm font-bold">{tx.nextTitle}</h5>
            <p className="text-sm">{tx.next}</p>
            <p className="mt-2 flex flex-wrap gap-x-4">
              <FakeLink onGo={() => setMsg(tx.feedbackMsg)}>{tx.feedback}</FakeLink>
              <button
                type="button"
                className="text-sm font-semibold text-ink-muted underline underline-offset-2"
                onClick={() => {
                  moved.current = true;
                  setMsg("");
                  setRef(null);
                }}
              >
                {tx.restart}
              </button>
            </p>
          </>
        ) : (
          <>
            <h4 className="font-bold">{tx.before}</h4>
            <p className="mt-1 text-sm text-ink-muted">{tx.beforeNote}</p>
            <button
              ref={sendBtn}
              type="button"
              className={`${primaryBtn} mt-3`}
              onClick={() => {
                moved.current = true;
                // 예시 접수 번호: 보낼 때마다 새로 만든다(실제 접수 아님)
                setRef(`MOA-${Math.random().toString(36).slice(2, 8).toUpperCase()}`);
              }}
            >
              {tx.send}
            </button>
          </>
        )}
      </div>
      <Status msg={msg} />
    </div>
  );
}
