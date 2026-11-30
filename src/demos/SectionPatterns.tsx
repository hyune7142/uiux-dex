"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Seg } from "./Layouts";
import { eulReul } from "./ScreenTypes";
import type { Locale } from "@/lib/i18n";
import { panel, primaryBtn, secondaryBtn } from "./ui";

// 구역·배치 조작 UI (T-08 묶음 3). 모두 체험 영역 안의 모형이다 — 실제 결제·이동·전송은 없고,
// 페이지 구조를 흐리지 않도록 모형 안에는 진짜 랜드마크 요소(header·main·footer 등)를 쓰지 않는다.
const mock = "rounded-xl border border-line bg-plate p-3";
const bar = "rounded-lg bg-surface px-2 py-1.5 text-xs font-bold";
const linkCls = "font-semibold text-accent underline underline-offset-2";
const checkRow = "flex items-center gap-2 text-sm";

function Status({ msg }: { msg: string }) {
  return (
    <p role="status" className="mt-2 min-h-5 text-xs text-ink-muted">
      {msg}
    </p>
  );
}

const STICKY_TEXT = {
  ko: {
    long: "본문이 길면 두 배치 모두 푸터가 본문 뒤로 밀려나요 — 끝까지 스크롤해야 보여요.",
    shortSticky: "본문이 짧아도 푸터가 화면 맨 아래에 붙어 있어요.",
    shortPlain: "본문이 짧으면 푸터가 본문 바로 밑에 떠서 그 아래가 비어요.",
    layout: "배치",
    sticky: "스티키 푸터",
    plain: "그냥 쌓기",
    body: "본문",
    short: "짧게",
    longOpt: "길게",
    mock: "화면 모형",
    header: "머리 · 로고",
    login: "로그인해 주세요.",
    para: (n: number) => <>안내 문단 {n} — 본문이 화면보다 길어지면 푸터는 맨 끝으로 밀려나요.</>,
    footer: "푸터 · 회사 정보 · 이용 약관",
    notePre: "스티키 푸터는 ",
    notePost: "로 본문 줄만 남는 높이를 가져가요.",
  },
  en: {
    long: "With long content, the footer is pushed below the content in both layouts — you have to scroll to the end to see it.",
    shortSticky: "Even with short content, the footer stays at the bottom of the screen.",
    shortPlain: "With short content, the footer floats right under the content and leaves empty space below it.",
    layout: "Layout",
    sticky: "Sticky footer",
    plain: "Just stack",
    body: "Content",
    short: "Short",
    longOpt: "Long",
    mock: "Screen mockup",
    header: "Header · Logo",
    login: "Please log in.",
    para: (n: number) => <>Info paragraph {n} — when the content gets taller than the screen, the footer is pushed to the very end.</>,
    footer: "Footer · Company info · Terms of use",
    notePre: "A sticky footer uses ",
    notePost: " so only the content row takes the leftover height.",
  },
};

/** 스티키 푸터: 고정 높이 화면 모형 안에서 본문 길이·배치를 바꿔 푸터 자리를 비교한다. */
export function StickyFooter({ locale = "ko" }: { locale?: Locale }) {
  const tx = STICKY_TEXT[locale];
  const [layout, setLayout] = useState<"sticky" | "plain">("sticky");
  const [len, setLen] = useState<"short" | "long">("short");
  const sticky = layout === "sticky";
  const msg = len === "long" ? tx.long : sticky ? tx.shortSticky : tx.shortPlain;
  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <Seg legend={tx.layout} value={layout} onChange={setLayout} options={[["sticky", tx.sticky], ["plain", tx.plain]]} />
      <Seg legend={tx.body} value={len} onChange={setLen} options={[["short", tx.short], ["long", tx.longOpt]]} />
      <div role="region" aria-label={tx.mock} tabIndex={0} className="h-60 overflow-y-auto rounded-xl border border-line bg-plate">
        <div className="min-h-full p-2" style={sticky ? { display: "grid", gridTemplateRows: "auto 1fr auto", gap: 8 } : { display: "grid", alignContent: "start", gap: 8 }}>
          <div className={bar}>{tx.header}</div>
          <div className="space-y-2 px-1 text-sm">
            <p>{tx.login}</p>
            {len === "long" &&
              Array.from({ length: 7 }, (_, i) => (
                <p key={i} className="text-ink-muted">
                  {tx.para(i + 1)}
                </p>
              ))}
          </div>
          <div data-footer className="rounded-lg bg-surface px-2 py-1.5 text-xs text-ink-muted">
            {tx.footer}
          </div>
        </div>
      </div>
      <p className="text-xs text-ink-muted">
        {tx.notePre}
        <code>grid-template-rows: auto 1fr auto</code>
        {tx.notePost}
      </p>
      <Status msg={msg} />
    </div>
  );
}

const PLANS = [
  { id: "free", name: "무료", month: 0, year: 0, desc: "혼자 써 보기", cta: "무료로 시작", feats: ["프로젝트 3개", "저장 공간 1GB", "팀 관리 없음"] },
  { id: "team", name: "팀", month: 9000, year: 7500, desc: "작은 팀의 협업", cta: "팀으로 시작", feats: ["프로젝트 무제한", "저장 공간 100GB", "팀 관리 있음"], pick: true },
  { id: "biz", name: "기업", month: null, year: null, desc: "보안·계약이 필요할 때", cta: "기업 문의", feats: ["프로젝트 무제한", "저장 공간 1TB", "팀 관리 있음"] },
] as const;
const PLANS_EN = [
  { id: "free", name: "Free", month: 0, year: 0, desc: "Try it on your own", cta: "Start for free", feats: ["3 projects", "1GB storage", "No team management"] },
  { id: "team", name: "Team", month: 9000, year: 7500, desc: "Collaboration for small teams", cta: "Start with Team", feats: ["Unlimited projects", "100GB storage", "Team management"], pick: true },
  { id: "biz", name: "Enterprise", month: null, year: null, desc: "When you need security and contracts", cta: "Contact sales", feats: ["Unlimited projects", "1TB storage", "Team management"] },
] as const;
const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;
const PRICING_TEXT = {
  ko: {
    plans: PLANS,
    cycle: "결제 주기",
    toYear: "연 결제로 바꿨어요 — 팀 요금제는 월 7,500원(연 90,000원).",
    toMonth: "월 결제로 바꿨어요 — 팀 요금제는 월 9,000원.",
    month: "월 결제",
    year: "연 결제",
    list: "요금제",
    pick: "추천",
    ask: "문의",
    zero: "0원",
    price: (n: number) => `월 ${won(n)}`,
    off: (f: string) => f.endsWith("없음"),
    chose: (name: string) => `${name} 요금제를 골랐어요 — 체험이라 결제하지 않아요.`,
  },
  en: {
    plans: PLANS_EN,
    cycle: "Billing period",
    toYear: "Switched to yearly billing — the Team plan is $7.50 a month ($90.00 a year).",
    toMonth: "Switched to monthly billing — the Team plan is $9.00 a month.",
    month: "Monthly",
    year: "Yearly",
    list: "Plans",
    pick: "Recommended",
    ask: "Contact us",
    zero: "$0",
    price: (n: number) => `$${(n / 1000).toFixed(2)}/mo`,
    off: (f: string) => f.startsWith("No "),
    chose: (name: string) => `You chose the ${name} plan — this is a demo, so nothing is charged.`,
  },
};

/** 가격표: 결제 주기 라디오로 가격만 바꾸고, 추천은 글자 배지, 버튼 이름에 요금제를 넣는다. */
export function PricingTable({ locale = "ko" }: { locale?: Locale }) {
  const tx = PRICING_TEXT[locale];
  const [cycle, setCycle] = useState<"month" | "year">("month");
  const [msg, setMsg] = useState("");
  return (
    <div className={`${panel} mx-auto max-w-xl space-y-3`}>
      <Seg
        legend={tx.cycle}
        value={cycle}
        onChange={(v) => {
          setCycle(v);
          setMsg(v === "year" ? tx.toYear : tx.toMonth);
        }}
        options={[["month", tx.month], ["year", tx.year]]}
      />
      <ul aria-label={tx.list} className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(8.5rem, 1fr))" }}>
        {tx.plans.map((p) => {
          const price = cycle === "month" ? p.month : p.year;
          const pick = "pick" in p && p.pick;
          return (
            <li key={p.id} className={`flex flex-col rounded-xl border bg-plate p-3 ${pick ? "border-accent" : "border-line"}`}>
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-bold">{p.name}</h4>
                {pick && <span className="rounded-full bg-accent-soft px-2 text-xs font-semibold text-ink">{tx.pick}</span>}
              </div>
              <p className="mt-1 text-lg font-bold tabular-nums">
                {price === null ? tx.ask : price === 0 ? tx.zero : tx.price(price)}
              </p>
              <p className="text-xs text-ink-muted">{p.desc}</p>
              <ul className="mt-2 flex-1 space-y-1 text-xs">
                {p.feats.map((f) => (
                  <li key={f} className={tx.off(f) ? "text-ink-muted" : ""}>
                    {f}
                  </li>
                ))}
              </ul>
              <button type="button" className={`${pick ? primaryBtn : secondaryBtn} mt-3 w-full px-2`} onClick={() => setMsg(tx.chose(p.name))}>
                {p.cta}
              </button>
            </li>
          );
        })}
      </ul>
      <Status msg={msg} />
    </div>
  );
}

const PRODUCTS = ["가벼운 모델", "강력 모델", "물걸레 모델"];
const SPECS: [string, string[]][] = [
  ["가격", ["320,000원", "450,000원", "390,000원"]],
  ["무게", ["1.2kg", "1.6kg", "1.4kg"]],
  ["사용 시간", ["40분", "60분", "60분"]],
  ["물걸레", ["없음", "있음", "있음"]],
  ["먼지통", ["0.5L", "0.5L", "0.5L"]],
  ["충전 거치대", ["있음", "있음", "있음"]],
];

const COMPARE_TEXT = {
  ko: {
    products: PRODUCTS,
    specs: SPECS,
    removed: (name: string, h: number) => `${name}${eulReul(name)} 비교에서 뺐어요.${h ? ` 값이 모두 같은 줄 ${h}개를 숨겼어요.` : ""}`,
    hid: (h: number) => `값이 모두 같은 줄 ${h}개를 숨겼어요.`,
    all: "모든 줄을 보여요.",
    diffOnly: "다른 점만 보기",
    caption: "무선 청소기 비교",
    removeLabel: (name: string) => `${name} 비교에서 빼기`,
    remove: "빼기",
    restored: "세 모델을 모두 다시 넣었어요.",
    restore: "모두 되돌리기",
    hidden: (h: number) => `같은 줄 ${h}개 숨김`,
  },
  en: {
    products: ["Light model", "Power model", "Mop model"],
    specs: [
      ["Price", ["$320.00", "$450.00", "$390.00"]],
      ["Weight", ["1.2kg", "1.6kg", "1.4kg"]],
      ["Run time", ["40 min", "60 min", "60 min"]],
      ["Mop", ["No", "Yes", "Yes"]],
      ["Dustbin", ["0.5L", "0.5L", "0.5L"]],
      ["Charging dock", ["Yes", "Yes", "Yes"]],
    ] as [string, string[]][],
    removed: (name: string, h: number) => `Removed ${name} from the comparison.${h ? ` Hid ${h} ${h === 1 ? "row" : "rows"} where every value is the same.` : ""}`,
    hid: (h: number) => `Hid ${h} ${h === 1 ? "row" : "rows"} where every value is the same.`,
    all: "Showing all rows.",
    diffOnly: "Show differences only",
    caption: "Cordless vacuum comparison",
    removeLabel: (name: string) => `Remove ${name} from the comparison`,
    remove: "Remove",
    restored: "Put all three models back.",
    restore: "Restore all",
    hidden: (h: number) => `${h} identical ${h === 1 ? "row" : "rows"} hidden`,
  },
};

/** 비교표: 칸=상품·줄=속성, '다른 점만 보기'로 같은 줄을 숨기고, 상품을 빼면 다음 빼기 버튼으로 초점. */
export function ComparisonTable({ locale = "ko" }: { locale?: Locale }) {
  const tx = COMPARE_TEXT[locale];
  const PRODUCTS = tx.products;
  const SPECS = tx.specs;
  const [shown, setShown] = useState([0, 1, 2]);
  const [diffOnly, setDiffOnly] = useState(false);
  const [msg, setMsg] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const focusNext = useRef<string | null>(null);
  useEffect(() => {
    if (!focusNext.current) return;
    box.current?.querySelector<HTMLElement>(focusNext.current)?.focus();
    focusNext.current = null;
  });
  const same = (vals: string[]) => shown.every((i) => vals[i] === vals[shown[0]]);
  const rows = SPECS.filter(([, v]) => !diffOnly || !same(v));
  const hidden = SPECS.length - rows.length;
  const canRemove = shown.length > 2;
  const remove = (i: number) => {
    const left = shown.filter((s) => s !== i);
    const next = left.find((s) => s > i) ?? left[left.length - 1];
    setShown(left);
    focusNext.current = left.length > 2 ? `[data-remove="${next}"]` : "[data-restore]";
    const h = diffOnly ? SPECS.filter(([, v]) => left.every((k) => v[k] === v[left[0]])).length : 0;
    setMsg(tx.removed(PRODUCTS[i], h));
  };
  return (
    <div ref={box} className={`${panel} mx-auto max-w-xl space-y-3`}>
      <label className={checkRow}>
        <input
          type="checkbox"
          data-diff
          checked={diffOnly}
          onChange={(e) => {
            setDiffOnly(e.target.checked);
            const h = SPECS.filter(([, v]) => same(v)).length;
            setMsg(e.target.checked ? tx.hid(h) : tx.all);
          }}
          className="size-4 accent-accent"
        />
        {tx.diffOnly}
      </label>
      <table className="w-full table-fixed border-collapse text-xs">
        <caption className="mb-2 text-left text-sm font-bold">{tx.caption}</caption>
        <thead>
          <tr>
            <td className="w-[22%]" />
            {shown.map((i) => (
              <th key={i} scope="col" className="border-b border-line px-1 pb-2 text-left align-top font-bold">
                <span className="block break-keep">{PRODUCTS[i]}</span>
                {canRemove && (
                  <button type="button" data-remove={i} aria-label={tx.removeLabel(PRODUCTS[i])} className="mt-1 text-xs font-semibold text-accent underline underline-offset-2" onClick={() => remove(i)}>
                    {tx.remove}
                  </button>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, vals]) => (
            <tr key={name} className="border-b border-line">
              <th scope="row" className="py-2 pr-1 text-left font-semibold break-keep text-ink-muted">
                {name}
              </th>
              {shown.map((i) => (
                <td key={i} className="px-1 py-2 tabular-nums">
                  {vals[i]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {shown.length < 3 && (
        <button
          type="button"
          data-restore
          className={secondaryBtn}
          onClick={() => {
            setShown([0, 1, 2]);
            focusNext.current = "[data-diff]";
            setMsg(tx.restored);
          }}
        >
          {tx.restore}
        </button>
      )}
      {hidden > 0 && <p className="text-xs text-ink-muted">{tx.hidden(hidden)}</p>}
      <Status msg={msg} />
    </div>
  );
}

const LANDMARK_TEXT = {
  ko: {
    landmarks: [
      { id: "banner", role: "banner", el: "<header>", name: "", area: "머리 · 로고" },
      { id: "search", role: "search", el: "<search>", name: "", area: "사이트 검색" },
      { id: "nav", role: "navigation", el: '<nav aria-label="주 메뉴">', name: "주 메뉴", area: "주 메뉴" },
      { id: "main", role: "main", el: "<main>", name: "", area: "본문 · 오늘의 글" },
      { id: "aside", role: "complementary", el: "<aside>", name: "관련 글", area: "관련 글" },
      { id: "footer", role: "contentinfo", el: "<footer>", name: "", area: "푸터 · 저작권" },
    ],
    legend: "구역",
    rolesOn: "구역에 역할을 붙였어요 — 랜드마크 6개.",
    divsOn: "모두 div로 바꿨어요 — 랜드마크가 없어요.",
    roles: "역할 붙임",
    divs: "div만",
    mock: "페이지 모형",
    listTitle: "랜드마크 목록",
    listNote: "이 사전의 체험: 화면 낭독기의 랜드마크 목록을 흉내 낸 버튼이에요. 모형은 페이지에 진짜 랜드마크를 더하지 않도록 div로 그렸어요.",
    moved: (role: string, name: string, i: number, n: number) => `${role}${name ? ` ‘${name}’` : ""} 랜드마크에 왔어요 (${i}/${n}).`,
    none: "랜드마크가 없어요 — 구역 사이를 건너뛸 목적지가 없어요.",
  },
  en: {
    landmarks: [
      { id: "banner", role: "banner", el: "<header>", name: "", area: "Header · logo" },
      { id: "search", role: "search", el: "<search>", name: "", area: "Site search" },
      { id: "nav", role: "navigation", el: '<nav aria-label="Main menu">', name: "Main menu", area: "Main menu" },
      { id: "main", role: "main", el: "<main>", name: "", area: "Main content · today's post" },
      { id: "aside", role: "complementary", el: "<aside>", name: "Related posts", area: "Related posts" },
      { id: "footer", role: "contentinfo", el: "<footer>", name: "", area: "Footer · copyright" },
    ],
    legend: "Regions",
    rolesOn: "Added roles to the regions — 6 landmarks.",
    divsOn: "Changed everything to divs — there are no landmarks.",
    roles: "With roles",
    divs: "Divs only",
    mock: "Page mock-up",
    listTitle: "Landmarks list",
    listNote: "This dictionary's demo: buttons that imitate a screen reader's landmarks list. The mock-up is drawn with divs so it doesn't add real landmarks to the page.",
    moved: (role: string, name: string, i: number, n: number) => `Moved to the ${role}${name ? ` “${name}”` : ""} landmark (${i}/${n}).`,
    none: "There are no landmarks — nowhere to jump to between regions.",
  },
};

/** 랜드마크: 모형 구역에 역할을 붙이면 '랜드마크 목록'으로 구역 사이를 옮겨 다닐 수 있다(화면 낭독기 목록 흉내). */
export function Landmarks({ locale = "ko" }: { locale?: Locale }) {
  const tx = LANDMARK_TEXT[locale];
  const LANDMARKS = tx.landmarks;
  const [mode, setMode] = useState<"roles" | "divs">("roles");
  const [at, setAt] = useState<string | null>(null);
  const [msg, setMsg] = useState("");
  const refs = useRef<Record<string, HTMLDivElement | null>>({});
  const roles = mode === "roles";
  const box = (id: string, cls: string) => {
    const l = LANDMARKS.find((x) => x.id === id)!;
    return (
      <div
        ref={(el) => {
          refs.current[id] = el;
        }}
        tabIndex={-1}
        className={`rounded-lg border-2 bg-surface p-2 text-xs outline-none ${at === id && roles ? "border-accent" : "border-transparent"} ${cls}`}
      >
        <span className="font-bold">{l.area}</span>
        {roles && <span className="mt-0.5 block font-mono text-[11px] break-all text-ink-muted">{l.el}</span>}
      </div>
    );
  };
  return (
    <div className={`${panel} mx-auto max-w-xl space-y-3`}>
      <Seg
        legend={tx.legend}
        value={mode}
        onChange={(v) => {
          setMode(v);
          setAt(null);
          setMsg(v === "roles" ? tx.rolesOn : tx.divsOn);
        }}
        options={[["roles", tx.roles], ["divs", tx.divs]]}
      />
      <div aria-label={tx.mock} role="group" className={`${mock} grid gap-2`} style={{ gridTemplateColumns: "minmax(0, 1fr) minmax(0, 2fr)" }}>
        <div className="col-span-2 grid gap-2" style={{ gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)" }}>
          {box("banner", "")}
          {box("search", "")}
        </div>
        {box("nav", "")}
        <div className="grid gap-2">
          {box("main", "min-h-14")}
          {box("aside", "")}
        </div>
        {box("footer", "col-span-2")}
      </div>
      <div>
        <h4 className="text-sm font-bold">{tx.listTitle}</h4>
        <p className="text-xs text-ink-muted">{tx.listNote}</p>
        {roles ? (
          <ol className="mt-2 flex flex-wrap gap-1.5">
            {LANDMARKS.map((l, i) => (
              <li key={l.id}>
                <button
                  type="button"
                  aria-current={at === l.id ? "true" : undefined}
                  className="rounded-lg border border-line bg-surface px-2 py-1 text-xs font-semibold aria-[current=true]:border-accent aria-[current=true]:text-accent"
                  onClick={() => {
                    setAt(l.id);
                    refs.current[l.id]?.focus();
                    setMsg(tx.moved(l.role, l.name, i + 1, LANDMARKS.length));
                  }}
                >
                  {l.role}
                  {l.name && ` ${l.name}`}
                </button>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-2 text-sm">{tx.none}</p>
        )}
      </div>
      <Status msg={msg} />
    </div>
  );
}

const CARDS = ["텀블러", "머그컵", "물병", "보온병"];
const RESPONSIVE_TEXT = {
  ko: {
    cards: CARDS,
    stages: ["", "한 단 · 메뉴 접힘", "카드 두 단 · 메뉴 접힘", "왼쪽 메뉴 + 카드 두 단"],
    width: "체험 영역 폭",
    note: "이 사전의 체험: 실제 창 크기가 아니라 아래 영역의 폭을 바꿔요— 가장 오른쪽이 지금 화면에서 쓸 수 있는 폭이에요. 브레이크포인트는 200px · 380px.",
    shop: "상점",
    menu: "메뉴",
    menuMock: "메뉴 모형",
    menuItems: ["새 상품", "할인", "고객센터"],
    productMock: "상품 모형",
    status: (w: number, stage: string) => `영역 폭 ${w}px — ${stage}`,
  },
  en: {
    cards: ["Tumbler", "Mug", "Water bottle", "Thermos"],
    stages: ["", "One column · menu collapsed", "Two columns of cards · menu collapsed", "Left menu + two columns of cards"],
    width: "Demo area width",
    note: "This dictionary's demo: it changes the width of the area below, not the real window size — the far right is the width available on this screen. The breakpoints are 200px · 380px.",
    shop: "Shop",
    menu: "Menu",
    menuMock: "Menu mockup",
    menuItems: ["New arrivals", "Sale", "Support"],
    productMock: "Product mockup",
    status: (w: number, stage: string) => `Area width ${w}px — ${stage}`,
  },
};

/** 반응형: 실제 창이 아니라 체험 영역의 폭을 바꾸고, 그 폭으로 배치를 고른다(200px·380px 브레이크포인트).
 *  슬라이더 최댓값은 지금 쓸 수 있는 폭이라, 좁은 화면에서도 움직이는 만큼 영역이 바뀐다. */
export function ResponsiveLayout({ locale = "ko" }: { locale?: Locale }) {
  const tx = RESPONSIVE_TEXT[locale];
  const id = useId();
  const [w, setW] = useState(640);
  const [avail, setAvail] = useState(0);
  const [menu, setMenu] = useState(false);
  const room = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = room.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setAvail(Math.floor(e.contentBoxSize[0].inlineSize)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const MIN = 160;
  const max = Math.max(MIN + 20, Math.min(640, Math.floor(avail / 20) * 20));
  const width = Math.min(Math.max(w, MIN), max);
  const actual = avail ? width : 0;
  const stage = actual >= 380 ? 3 : actual >= 200 ? 2 : 1;
  const stageText = tx.stages[stage];
  return (
    <div className={`${panel} mx-auto max-w-2xl space-y-3`}>
      <div>
        <label htmlFor={`${id}-w`} className="text-sm font-bold text-ink-muted">
          {tx.width}
        </label>
        <input id={`${id}-w`} type="range" min={MIN} max={max} step={20} value={width} aria-valuetext={`${width}px`} onChange={(e) => setW(Number(e.target.value))} className="mt-1 block w-full accent-accent" />
        <p className="text-xs text-ink-muted">{tx.note}</p>
      </div>
      <div ref={room}>
        <div data-area className={`${mock} mx-auto box-border`} style={{ width }}>
          <div className="flex items-center justify-between gap-2">
            <span className={bar}>{tx.shop}</span>
            {stage < 3 && (
              <button type="button" aria-expanded={menu} aria-controls={`${id}-menu`} className="rounded-lg border border-line bg-surface px-2 py-1 text-xs font-semibold" onClick={() => setMenu(!menu)}>
                {tx.menu}
              </button>
            )}
          </div>
          <div className="mt-2 flex gap-2">
            {stage === 3 && (
              <ul aria-label={tx.menuMock} className="w-24 shrink-0 space-y-1 text-xs">
                {tx.menuItems.map((m) => (
                  <li key={m} className="rounded-md bg-surface px-2 py-1">
                    {m}
                  </li>
                ))}
              </ul>
            )}
            <ul aria-label={tx.productMock} className="grid flex-1 gap-2" style={{ gridTemplateColumns: stage === 1 ? "1fr" : "1fr 1fr" }}>
              {tx.cards.map((c) => (
                <li key={c} className={bar}>
                  <span aria-hidden="true" className="mb-1 block h-6 rounded bg-accent-soft" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          {stage < 3 && menu && (
            <ul id={`${id}-menu`} aria-label={tx.menuMock} className="mt-2 space-y-1 text-xs">
              {tx.menuItems.map((m) => (
                <li key={m} className="rounded-md bg-surface px-2 py-1">
                  {m}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <Status msg={actual ? tx.status(actual, stageText) : ""} />
    </div>
  );
}

type Faq = [string, [string, string][]][];
const FAQ_TEXT: Record<Locale, { faq: Faq; search: string; count: (c: number) => string; none: string; noneShort: string; ask: string; contact: string; mock: string }> = {
  ko: {
    faq: [
      ["배송", [["배송은 며칠 걸리나요?", "주문 다음 날부터 1~2일 걸려요."], ["배송지를 바꿀 수 있나요?", "상품을 보내기 전까지 주문 내역에서 바꿀 수 있어요."]]],
      ["반품", [["반품은 언제까지 되나요?", "받은 날부터 7일 안에 신청해 주세요."], ["반품비는 누가 내나요?", "상품에 문제가 있으면 저희가, 마음이 바뀐 경우엔 고객님이 내요."]]],
      ["결제", [["어떤 결제 수단을 쓸 수 있나요?", "카드·계좌 이체·간편 결제를 쓸 수 있어요."], ["영수증은 어디서 받나요?", "주문 내역의 '영수증' 버튼에서 받을 수 있어요."]]],
    ],
    search: "질문 검색",
    count: (c) => `질문 ${c}개`,
    none: "맞는 질문이 없어요. 아래 '문의하기'로 물어봐 주세요.",
    noneShort: "맞는 질문이 없어요.",
    ask: "찾는 답이 없나요?",
    contact: "문의하기",
    mock: "문의 창은 체험이라 열지 않아요.",
  },
  en: {
    faq: [
      ["Shipping", [["How long does shipping take?", "It takes 1–2 days, starting the day after you order."], ["Can I change the delivery address?", "You can change it in your order history until the item ships."]]],
      ["Returns", [["How long do I have to return an item?", "Please request a return within 7 days of receiving it."], ["Who pays for return shipping?", "We do if the item is faulty; you do if you changed your mind."]]],
      ["Payment", [["Which payment methods can I use?", "You can use cards, bank transfers and digital wallets."], ["Where can I get a receipt?", "Use the 'Receipt' button in your order history."]]],
    ],
    search: "Search questions",
    count: (c) => `${c} ${c === 1 ? "question" : "questions"}`,
    none: "No matching questions. Ask us with 'Contact us' below.",
    noneShort: "No matching questions.",
    ask: "Can't find your answer?",
    contact: "Contact us",
    mock: "This is a demo, so the contact window doesn't open.",
  },
};

/** FAQ: 질문 검색으로 거르고 개수를 알리며, 주제별 질문은 aria-expanded 버튼으로 펼친다. 0개면 문의 길. */
export function FaqSection({ locale = "ko" }: { locale?: Locale }) {
  const tx = FAQ_TEXT[locale];
  const FAQ = tx.faq;
  const id = useId();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string[]>([]);
  const [msg, setMsg] = useState("");
  const norm = (s: string) => s.replace(/\s/g, "").toLowerCase();
  const groups = FAQ.map(([t, qs]) => [t, qs.filter(([qq, a]) => norm(qq + a).includes(norm(q)))] as const).filter(([, qs]) => qs.length);
  const n = groups.reduce((s, [, qs]) => s + qs.length, 0);
  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <div>
        <label htmlFor={`${id}-q`} className="text-sm font-bold text-ink-muted">
          {tx.search}
        </label>
        <input
          id={`${id}-q`}
          type="search"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            const v = e.target.value;
            const c = FAQ.flatMap(([, qs]) => qs).filter(([qq, a]) => norm(qq + a).includes(norm(v))).length;
            setMsg(c ? tx.count(c) : tx.none);
          }}
          className="mt-1 h-10 w-full min-w-0 rounded-xl border border-line bg-surface px-3 text-sm"
        />
      </div>
      {groups.map(([topic, qs]) => (
        <div key={topic}>
          <h4 className="text-sm font-bold">
            {topic}
          </h4>
          <ul className="mt-1 space-y-1">
            {qs.map(([qq, a]) => {
              const on = open.includes(qq);
              const pid = `${id}-${FAQ.flatMap(([, x]) => x).findIndex(([x]) => x === qq)}`;
              return (
                <li key={qq} className="rounded-lg bg-plate">
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={pid}
                    onClick={() => setOpen(on ? open.filter((x) => x !== qq) : [...open, qq])}
                    className="flex w-full items-start justify-between gap-2 px-3 py-2 text-left text-sm font-semibold"
                  >
                    <span className="min-w-0 break-keep">{qq}</span>
                    <span aria-hidden="true">{on ? "−" : "+"}</span>
                  </button>
                  <p id={pid} hidden={!on} className="px-3 pb-2 text-sm text-ink-muted">
                    {a}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      {n === 0 && <p className="text-sm">{tx.noneShort}</p>}
      <p className="flex flex-wrap items-center gap-2 text-sm">
        {tx.ask}
        <button type="button" className={secondaryBtn} onClick={() => setMsg(tx.mock)}>
          {tx.contact}
        </button>
      </p>
      <Status msg={msg} />
    </div>
  );
}

const PEOPLE = [
  { name: "김하늘", role: "디자이너 · 모아 스튜디오", short: "팀 일정이 한눈에 보여서 회의가 절반으로 줄었어요." },
  { name: "박준", role: "개발 팀장 · 소리 랩", short: "처음 쓰는 사람도 설명 없이 바로 시작했어요." },
  { name: "이서연", role: "운영 매니저 · 바다 상점", short: "주문 확인이 빨라져 주말에도 마음이 편해요." },
];
const LONG =
  " 처음에는 다른 도구와 크게 다르지 않을 거라 생각했는데, 몇 주 써 보니 팀원마다 쓰던 메모와 표를 한곳에 모을 수 있었고, 누가 무엇을 맡았는지 묻는 메시지도 거의 사라졌어요. 새로 온 사람에게 설명할 것도 줄었고요.";

const TESTIMONIAL_TEXT = {
  ko: {
    people: PEOPLE,
    long: LONG,
    view: "보기",
    group: "3개 나란히",
    single: "하나 크게",
    quote: "인용",
    short: "짧게",
    longOpt: "길게",
    heading: "쓰는 분들의 이야기",
    note: "이 사전의 체험: 사진 대신 이니셜 원을 썼어요. 실제로는 그 사람의 실제 사진이나 회사 로고를 써요(프라이머).",
    tooLong: "인용이 3~4줄을 넘으면 읽고 이해하기 어려워요(프라이머) — 짧게 줄여 보세요.",
  },
  en: {
    people: [
      { name: "Hana Kim", role: "Designer · Moa Studio", short: "Our team schedule is visible at a glance, so meetings were cut in half." },
      { name: "Jun Park", role: "Engineering Lead · Sori Lab", short: "Even first-time users got started right away without any explanation." },
      { name: "Seoyeon Lee", role: "Operations Manager · Bada Store", short: "Checking orders got faster, so I can relax even on weekends." },
    ],
    long: " At first I thought it wouldn't be much different from other tools, but after a few weeks the notes and spreadsheets everyone used were all in one place, and the messages asking who's handling what nearly disappeared. There's less to explain to new teammates, too.",
    view: "View",
    group: "3 side by side",
    single: "One large",
    quote: "Quote",
    short: "Short",
    longOpt: "Long",
    heading: "What our users say",
    note: "This dictionary's demo uses an initials circle instead of a photo. In practice, use the person's real photo or the company logo (Primer).",
    tooLong: "Quotes longer than 3–4 lines are hard to read and take in (Primer) — try shortening it.",
  },
};

/** 고객 후기: 같은 크기 묶음(최대 3개) 또는 하나 크게, 인용이 길면 3~4줄을 넘었다고 알린다(프라이머). */
export function Testimonials({ locale = "ko" }: { locale?: Locale }) {
  const tx = TESTIMONIAL_TEXT[locale];
  const [view, setView] = useState<"group" | "single">("group");
  const [len, setLen] = useState<"short" | "long">("short");
  const people = view === "group" ? tx.people : tx.people.slice(0, 1);
  return (
    <div className={`${panel} mx-auto max-w-xl space-y-3`}>
      <Seg legend={tx.view} value={view} onChange={setView} options={[["group", tx.group], ["single", tx.single]]} />
      <Seg legend={tx.quote} value={len} onChange={setLen} options={[["short", tx.short], ["long", tx.longOpt]]} />
      <div className={mock}>
        <h4 className="font-bold">
          {tx.heading}
        </h4>
        <div className="mt-2 grid gap-2" style={{ gridTemplateColumns: view === "group" ? "repeat(auto-fit, minmax(9rem, 1fr))" : "1fr" }}>
          {people.map((p) => (
            <figure key={p.name} className="flex flex-col rounded-xl bg-surface p-3">
              <blockquote className={`flex-1 ${view === "single" ? "text-lg leading-7 font-semibold" : "text-sm"}`}>
                <p>“{p.short}{len === "long" ? tx.long : ""}”</p>
              </blockquote>
              <figcaption className="mt-3 flex items-center gap-2 text-xs">
                <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-soft font-bold">
                  {p.name[0]}
                </span>
                <span className="min-w-0">
                  <span className="block font-bold">{p.name}</span>
                  <span className="block text-ink-muted">{p.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <p className="text-xs text-ink-muted">{tx.note}</p>
      <Status msg={len === "long" ? tx.tooLong : ""} />
    </div>
  );
}

/** 페이지 머리: 사이트 헤더 아래 그 페이지의 경로·제목·동작·검색. 좁으면 브레드크럼 대신 상위 링크 하나(프라이머 기본값). */
const PAGE_HEADER_TEXT = {
  ko: {
    link: (to: string) => `‘${to}’ 링크예요 — 체험이라 이동하지 않아요.`,
    titleLong: "디자인 시스템 팀 소개와 올해 함께 만든 구성 요소·패턴·문서 정리 계획",
    titleShort: "디자인 시스템 팀 소개",
    width: "폭",
    wide: "넓은 화면",
    narrow: "좁은 화면",
    longTitle: "긴 제목으로 바꾸기",
    siteHeader: "사이트 헤더 (모든 페이지 공통)",
    pageHeader: "페이지 머리",
    crumbs: "경로",
    projects: "프로젝트",
    ds: "디자인 시스템",
    actions: ["편집", "공유"],
    action: (a: string) => `‘${a}’ 버튼 — 체험이라 아무것도 바꾸지 않아요.`,
    find: "이 페이지에서 찾기",
    body: "본문…",
  },
  en: {
    link: (to: string) => `The ‘${to}’ link — this is a demo, so it doesn't navigate.`,
    titleLong: "Meet the Design System team and our plan to organize the components, patterns and docs we built together this year",
    titleShort: "Meet the Design System team",
    width: "Width",
    wide: "Wide screen",
    narrow: "Narrow screen",
    longTitle: "Use a long title",
    siteHeader: "Site header (shared by every page)",
    pageHeader: "Page header",
    crumbs: "Breadcrumb",
    projects: "Projects",
    ds: "Design System",
    actions: ["Edit", "Share"],
    action: (a: string) => `The ‘${a}’ button — this is a demo, so nothing changes.`,
    find: "Find on this page",
    body: "Body…",
  },
};

export function PageHeader({ locale = "ko" }: { locale?: Locale }) {
  const tx = PAGE_HEADER_TEXT[locale];
  const id = useId();
  const [w, setW] = useState<"wide" | "narrow">("wide");
  const [long, setLong] = useState(false);
  const [msg, setMsg] = useState("");
  const go = (to: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMsg(tx.link(to));
  };
  const title = long ? tx.titleLong : tx.titleShort;
  return (
    <div className={`${panel} mx-auto max-w-xl space-y-3`}>
      <Seg legend={tx.width} value={w} onChange={setW} options={[["wide", tx.wide], ["narrow", tx.narrow]]} />
      <label className={checkRow}>
        <input type="checkbox" checked={long} onChange={(e) => setLong(e.target.checked)} className="size-4 accent-accent" />
        {tx.longTitle}
      </label>
      <div className={`${mock} mx-auto space-y-2`} style={{ maxWidth: w === "narrow" ? 260 : undefined }}>
        <div className="rounded-lg px-2 py-1 text-xs text-ink-muted">{tx.siteHeader}</div>
        <div className="rounded-xl border-2 border-accent bg-surface p-3">
          <p className="mb-1 text-[11px] font-semibold text-accent">{tx.pageHeader}</p>
          {w === "wide" ? (
            <nav aria-label={tx.crumbs}>
              <ol className="flex flex-wrap gap-1 text-xs">
                <li>
                  <a href="#" className={linkCls} onClick={go(tx.projects)}>
                    {tx.projects}
                  </a>
                  <span aria-hidden="true"> ›</span>
                </li>
                <li>
                  <a href="#" className={linkCls} onClick={go(tx.ds)}>
                    {tx.ds}
                  </a>
                </li>
              </ol>
            </nav>
          ) : (
            <a href="#" className={`${linkCls} text-xs`} onClick={go(tx.ds)}>
              ← {tx.ds}
            </a>
          )}
          <div className={`mt-1 flex gap-2 ${w === "wide" ? "flex-wrap items-start justify-between" : "flex-col"}`}>
            <h4 className="min-w-0 text-lg leading-6 font-bold break-keep">{title}</h4>
            <div className="flex shrink-0 gap-2">
              {tx.actions.map((a) => (
                <button key={a} type="button" className={secondaryBtn} onClick={() => setMsg(tx.action(a))}>
                  {a}
                </button>
              ))}
            </div>
          </div>
          <label htmlFor={`${id}-s`} className="sr-only">
            {tx.find}
          </label>
          <input id={`${id}-s`} type="search" placeholder={tx.find} className="mt-2 h-9 w-full min-w-0 rounded-lg border border-line bg-surface px-3 text-sm" />
        </div>
        <div className="rounded-lg px-2 py-1 text-xs text-ink-muted">{tx.body}</div>
      </div>
      <Status msg={msg} />
    </div>
  );
}

const MEDIA_TEXT = {
  ko: {
    msg: (left: boolean, icon: boolean, stack: boolean, nest: boolean) => `그림 ${left ? "왼쪽" : "오른쪽"} · ${icon ? "아이콘" : "사진"} · ${stack ? "좁아서 위아래로 쌓음" : "두 칸"}${nest ? " · 안에 답글 하나" : ""}`,
    image: "그림",
    left: "왼쪽",
    right: "오른쪽",
    size: "크기",
    icon: "아이콘",
    photo: "사진",
    width: "폭",
    wide: "넓게",
    narrow: "좁게",
    nest: "안에 답글 넣기(미디어 객체 안의 미디어 객체)",
    name: "김하늘",
    text: "주말 장터 사진을 올렸어요. 글이 길어져도 그림 아래로 흘러 들어가지 않고 글 칸 안에서 줄을 바꿔요.",
    replyName: "박준",
    reply: "사진 고마워요!",
  },
  en: {
    msg: (left: boolean, icon: boolean, stack: boolean, nest: boolean) => `Image ${left ? "left" : "right"} · ${icon ? "icon" : "photo"} · ${stack ? "narrow, so stacked top to bottom" : "two columns"}${nest ? " · one reply inside" : ""}`,
    image: "Image",
    left: "Left",
    right: "Right",
    size: "Size",
    icon: "Icon",
    photo: "Photo",
    width: "Width",
    wide: "Wide",
    narrow: "Narrow",
    nest: "Nest a reply (a media object inside a media object)",
    name: "Hana Kim",
    text: "I posted photos from the weekend market. Even when the text gets long, it doesn't flow under the image — it wraps inside the text column.",
    replyName: "Jun Park",
    reply: "Thanks for the photos!",
  },
};

/** 미디어 객체: 그림 칸 + 글 칸. 그림 위치·크기·안에 넣기·좁은 폭(쌓기)을 바꾼다. 좌우를 바꿔도 문서 순서는 그대로. */
export function MediaObject({ locale = "ko" }: { locale?: Locale }) {
  const tx = MEDIA_TEXT[locale];
  const [side, setSide] = useState<"left" | "right">("left");
  const [size, setSize] = useState<"icon" | "photo">("icon");
  const [w, setW] = useState<"wide" | "narrow">("wide");
  const [nest, setNest] = useState(false);
  const stack = w === "narrow";
  const media = (s: "left" | "right", z: "icon" | "photo", name: string, text: string, child?: React.ReactNode) => (
    <div
      className="grid gap-2"
      style={{
        gridTemplateColumns: stack ? "1fr" : s === "left" ? "fit-content(120px) minmax(0, 1fr)" : "minmax(0, 1fr) fit-content(120px)",
        gridTemplateAreas: stack ? '"m" "b"' : s === "left" ? '"m b"' : '"b m"',
      }}
    >
      <div aria-hidden="true" style={{ gridArea: "m", width: z === "icon" ? 32 : stack ? "100%" : 120, height: z === "icon" ? 32 : 72 }} className={`rounded-lg bg-accent-soft ${z === "icon" ? "rounded-full" : ""}`} />
      <div style={{ gridArea: "b" }} className="min-w-0 text-sm">
        <p className="font-bold">{name}</p>
        <p className="text-ink-muted">{text}</p>
        {child}
      </div>
    </div>
  );
  const msg = tx.msg(side === "left", size === "icon", stack, nest);
  return (
    <div className={`${panel} mx-auto max-w-xl space-y-3`}>
      <Seg legend={tx.image} value={side} onChange={setSide} options={[["left", tx.left], ["right", tx.right]]} />
      <Seg legend={tx.size} value={size} onChange={setSize} options={[["icon", tx.icon], ["photo", tx.photo]]} />
      <Seg legend={tx.width} value={w} onChange={setW} options={[["wide", tx.wide], ["narrow", tx.narrow]]} />
      <label className={checkRow}>
        <input type="checkbox" checked={nest} onChange={(e) => setNest(e.target.checked)} className="size-4 accent-accent" />
        {tx.nest}
      </label>
      <div className={`${mock} mx-auto`} style={{ maxWidth: stack ? 220 : undefined }}>
        {media(
          side,
          size,
          tx.name,
          tx.text,
          nest && <div className="mt-2 rounded-lg bg-surface p-2">{media(side, "icon", tx.replyName, tx.reply)}</div>,
        )}
      </div>
      <Status msg={msg} />
    </div>
  );
}

/** 풀블리드: 본문은 가운데 래퍼, 사진·띠만 바깥 끝 선까지. 띠 안 글을 다시 가운데 폭에 맞출지 고른다(NICE container). */
const BLEED_TEXT = {
  ko: {
    msg: (full: boolean, align: boolean) => `사진 ${full ? "화면 양끝까지(풀블리드)" : "본문 폭 안"} · 띠 안 글 ${align ? "본문 폭에 맞춤" : "띠 전체 폭"}`,
    legend: "사진",
    options: { content: "본문 폭", full: "풀블리드" },
    alignLabel: "띠 안 글을 본문 폭에 맞추기",
    mock: "글 화면 모형",
    title: "주말 장터 이야기",
    body: "본문 글은 가운데 래퍼 폭 안에 있어요.",
    photo: "장터 사진 자리(예시)",
    after: "사진만 바깥 끝 선까지 꺼냈어요.",
    band: (align: boolean) => `함께 읽기 — 띠 배경은 끝까지, 글은 ${align ? "본문과 같은 줄" : "띠 가장자리부터"}`,
  },
  en: {
    msg: (full: boolean, align: boolean) => `Photo ${full ? "edge to edge (full bleed)" : "within the content width"} · Band text ${align ? "aligned to the content width" : "spans the full band"}`,
    legend: "Photo",
    options: { content: "Content width", full: "Full bleed" },
    alignLabel: "Align band text to the content width",
    mock: "Article screen mock-up",
    title: "A weekend market story",
    body: "Body text stays within the centered wrapper.",
    photo: "Market photo placeholder (example)",
    after: "Only the photo extends to the outer edges.",
    band: (align: boolean) => `Read next — the band background runs edge to edge; the text ${align ? "lines up with the body" : "starts at the band's edge"}`,
  },
};

export function FullBleed({ locale = "ko" }: { locale?: Locale }) {
  const tx = BLEED_TEXT[locale];
  const [photo, setPhoto] = useState<"content" | "full">("full");
  const [align, setAlign] = useState(true);
  const cols = "[full-start] minmax(12px, 1fr) [content-start] minmax(0, 200px) [content-end] minmax(12px, 1fr) [full-end]";
  const msg = tx.msg(photo === "full", align);
  return (
    <div className={`${panel} mx-auto max-w-xl space-y-3`}>
      <Seg legend={tx.legend} value={photo} onChange={setPhoto} options={[["content", tx.options.content], ["full", tx.options.full]]} />
      <label className={checkRow}>
        <input type="checkbox" checked={align} onChange={(e) => setAlign(e.target.checked)} className="size-4 accent-accent" />
        {tx.alignLabel}
      </label>
      <div aria-label={tx.mock} role="group" className="grid gap-y-2 overflow-hidden rounded-xl border border-line bg-surface py-3 text-sm" style={{ gridTemplateColumns: cols }}>
        <p className="font-bold" style={{ gridColumn: "content" }}>
          {tx.title}
        </p>
        <p className="text-ink-muted" style={{ gridColumn: "content" }}>
          {tx.body}
        </p>
        <div data-photo role="img" aria-label={tx.photo} className="h-16 bg-accent-soft" style={{ gridColumn: photo === "full" ? "full" : "content" }} />
        <p className="text-ink-muted" style={{ gridColumn: "content" }}>
          {tx.after}
        </p>
        <div className="grid bg-plate py-2" style={{ gridColumn: "full", gridTemplateColumns: cols }}>
          <p className="text-xs font-semibold" style={{ gridColumn: align ? "content" : "full", paddingInline: align ? 0 : 4 }}>
            {tx.band(align)}
          </p>
        </div>
      </div>
      <Status msg={msg} />
    </div>
  );
}
