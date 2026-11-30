"use client";

import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { TwoRounds } from "./Memory";
import type { Locale } from "@/lib/i18n";
import { Live, Pick, Pills, Scale, sec, useFocusOnChange, won } from "./ux";
import { panel, primaryBtn, secondaryBtn } from "./ui";

// T-10 묶음 3: UX 법칙(테슬러·오컴·파레토)과 편향·설득 원리 체험. 결과는 role=status 글로도 알린다.

const field = "mt-1 h-10 w-full rounded-xl border border-line bg-surface px-3 text-sm text-ink read-only:bg-plate";
const note = "mt-2 text-xs text-ink-muted";

/** 라디오를 격자로 늘어놓는 묶음(알약 묶음에 다 안 들어가는 보기용) */
function RadioGrid<T extends string | number>({
  legend,
  value,
  options,
  onChange,
  cols = "grid-cols-3",
}: {
  legend: string;
  value: T | null;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  cols?: string;
}) {
  const name = useId();
  return (
    <fieldset>
      <legend className="text-sm font-bold">{legend}</legend>
      <div className={`mt-2 grid gap-1.5 ${cols}`}>
        {options.map((o) => (
          <label
            key={String(o.value)}
            className="flex min-h-10 cursor-pointer items-center rounded-lg border border-line bg-surface px-3 py-2 text-sm font-semibold has-checked:border-accent has-checked:bg-accent-soft has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
          >
            <input type="radio" name={name} className="sr-only" checked={value === o.value} onChange={() => onChange(o.value)} />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/* ───────── 테슬러의 법칙: 같은 배송지를 사용자가 / 시스템이 떠안을 때 ───────── */

type Who = "user" | "system";
const EMPTY = { zip: "", road: "", detail: "", phone: "" };
const digits = (s: string) => s.replace(/\D/g, "");
const TESLER_TEXT = {
  ko: {
    sample: { zip: "12345", road: "체험시 예시구 연습로 12", detail: "3층", phone: "010-1234-5678" },
    lookup: [
      { zip: "12345", road: "체험시 예시구 연습로 12" },
      { zip: "12346", road: "체험시 예시구 연습로 14" },
    ],
    phoneOk: /^010-\d{4}-\d{4}$/,
    asPhone: (d: string) => [d.slice(0, 3), d.slice(3, 7), d.slice(7, 11)].filter(Boolean).join("-"),
    sec,
    zipErr: (sys: boolean) => (sys ? "'주소 찾기'로 주소를 골라 주세요." : "우편번호 5자리를 적어 주세요."),
    roadErr: "주소를 적어 주세요.",
    detailErr: "상세 주소를 적어 주세요.",
    phoneErr: (sys: boolean) => (sys ? "연락처 숫자 11자리를 적어 주세요." : "연락처를 010-0000-0000 형식(하이픈 포함)으로 적어 주세요."),
    line: (typed: number, t: string) => `직접 친 글자 ${typed}자 · ${t}`,
    saved: (sys: boolean, line: string) =>
      `${sys ? "시스템이" : "사용자가"} 떠안은 경우: 배송지를 저장했어요 — ${line}. 정확한 주소·형식이라는 복잡성은 그대로이고, 누가 떠안았느냐만 달라요. 걸린 시간은 사람마다 달라요.`,
    legend: "복잡성을 누가 떠안나요?",
    user: "사용자가 떠안음",
    system: "시스템이 떠안음",
    sampleLead: "체험용 가짜 배송지: (",
    find: "주소 찾기",
    results: "주소 찾기 결과",
    zip: "우편번호",
    road: "주소",
    detail: "상세 주소",
    phone: "연락처",
    hintUser: "010-0000-0000 형식으로, 하이픈까지 직접",
    hintSystem: "숫자만 치면 하이픈은 알아서 들어가요",
    save: "배송지 저장",
    note: "입력은 이 화면 안에서만 쓰고 어디에도 보내지 않아요. 주소 찾기 결과도 체험용 가짜예요.",
  },
  en: {
    sample: { zip: "12345", road: "12 Practice Rd, Sample City", detail: "Floor 3", phone: "555-123-4567" },
    lookup: [
      { zip: "12345", road: "12 Practice Rd, Sample City" },
      { zip: "12346", road: "14 Practice Rd, Sample City" },
    ],
    phoneOk: /^\d{3}-\d{3}-\d{4}$/,
    asPhone: (d: string) => [d.slice(0, 3), d.slice(3, 6), d.slice(6, 10)].filter(Boolean).join("-"),
    sec: (ms: number) => `${(ms / 1000).toFixed(2)}s`,
    zipErr: (sys: boolean) => (sys ? "Choose an address with 'Find address'." : "Enter the 5-digit postal code."),
    roadErr: "Enter the street address.",
    detailErr: "Enter the detail line.",
    phoneErr: (sys: boolean) =>
      sys ? "Enter the 10 digits of the phone number." : "Enter the phone number as 555-000-0000 (with hyphens).",
    line: (typed: number, t: string) => `Typed ${typed} ${typed === 1 ? "character" : "characters"} · ${t}`,
    saved: (sys: boolean, line: string) =>
      `When the ${sys ? "system" : "user"} carries it: shipping address saved — ${line}. The complexity of an accurate address and format stays the same; only who carries it changes. Time taken varies from person to person.`,
    legend: "Who carries the complexity?",
    user: "User carries it",
    system: "System carries it",
    sampleLead: "Fake shipping address for this demo: (",
    find: "Find address",
    results: "Find address results",
    zip: "Postal code",
    road: "Street address",
    detail: "Detail line",
    phone: "Phone",
    hintUser: "As 555-000-0000, typing the hyphens yourself",
    hintSystem: "Type just the digits and the hyphens go in by themselves",
    save: "Save address",
    note: "What you type is used only on this screen and isn't sent anywhere. The 'Find address' results are fake too.",
  },
};

export function TeslersLaw({ locale = "ko" }: { locale?: Locale }) {
  const tx = TESLER_TEXT[locale];
  const SAMPLE = tx.sample;
  const id = useId();
  const [who, setWho] = useState<Who>("user");
  const [v, setV] = useState(EMPTY);
  const [lookup, setLookup] = useState(false);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");
  const [log, setLog] = useState<Partial<Record<Who, string>>>({});
  const t0 = useRef<number | null>(null);
  const detail = useRef<HTMLInputElement>(null);
  const set = (k: keyof typeof EMPTY, x: string) => setV((o) => ({ ...o, [k]: x }));
  const reset = (w: Who) => {
    setWho(w);
    setV(EMPTY);
    setLookup(false);
    setErr("");
    setMsg("");
    t0.current = null;
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const sys = who === "system";
    const problem = !/^\d{5}$/.test(v.zip)
      ? tx.zipErr(sys)
      : !v.road.trim() ? tx.roadErr
      : !v.detail.trim() ? tx.detailErr
      : !tx.phoneOk.test(v.phone) ? tx.phoneErr(sys)
      : "";
    setErr(problem);
    if (problem) return setMsg("");
    // 사용자가 직접 친 글자: 사용자가 떠안으면 네 칸 모두, 시스템이 떠안으면 상세 주소와 연락처 숫자만
    const typed = sys ? v.detail.length + digits(v.phone).length : v.zip.length + v.road.length + v.detail.length + v.phone.length;
    const ms = t0.current === null ? 0 : performance.now() - t0.current;
    const line = tx.line(typed, tx.sec(ms));
    setLog((l) => ({ ...l, [who]: line }));
    setMsg(tx.saved(sys, line));
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={tx.legend}
        value={who}
        options={[
          { value: "user", label: tx.user },
          { value: "system", label: tx.system },
        ]}
        onChange={reset}
      />
      <p className="mt-3 rounded-xl bg-plate p-3 text-sm">
        {tx.sampleLead}{SAMPLE.zip}) {SAMPLE.road}, {SAMPLE.detail} · {SAMPLE.phone}
      </p>
      <form
        className="mt-3 space-y-2"
        onSubmit={submit}
        onFocus={() => {
          if (t0.current === null) t0.current = performance.now();
        }}
        noValidate
      >
        {who === "system" && (
          <div>
            <button type="button" className={secondaryBtn} onClick={() => setLookup(true)} aria-expanded={lookup}>
              {tx.find}
            </button>
            {lookup && (
              <ul className="mt-2 space-y-1" aria-label={tx.results}>
                {tx.lookup.map((a) => (
                  <li key={a.zip}>
                    <button
                      type="button"
                      className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-left text-sm font-semibold hover:border-ink-muted"
                      onClick={() => {
                        setV((o) => ({ ...o, zip: a.zip, road: a.road }));
                        setLookup(false);
                        requestAnimationFrame(() => detail.current?.focus());
                      }}
                    >
                      ({a.zip}) {a.road}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
        <div className="grid grid-cols-[6.5rem_1fr] gap-2">
          <div>
            <label htmlFor={`${id}-zip`} className="text-sm font-bold">{tx.zip}</label>
            <input id={`${id}-zip`} className={field} inputMode="numeric" autoComplete="off" readOnly={who === "system"} value={v.zip} onChange={(e) => set("zip", e.target.value)} />
          </div>
          <div className="min-w-0">
            <label htmlFor={`${id}-road`} className="text-sm font-bold">{tx.road}</label>
            <input id={`${id}-road`} className={field} autoComplete="off" readOnly={who === "system"} value={v.road} onChange={(e) => set("road", e.target.value)} />
          </div>
        </div>
        <div>
          <label htmlFor={`${id}-detail`} className="text-sm font-bold">{tx.detail}</label>
          <input id={`${id}-detail`} ref={detail} className={field} autoComplete="off" value={v.detail} onChange={(e) => set("detail", e.target.value)} />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className="text-sm font-bold">{tx.phone}</label>
          <p id={`${id}-hint`} className="text-xs text-ink-muted">
            {who === "user" ? tx.hintUser : tx.hintSystem}
          </p>
          <input
            id={`${id}-phone`}
            className={field}
            inputMode="numeric"
            autoComplete="off"
            aria-describedby={`${id}-hint`}
            value={v.phone}
            onChange={(e) => set("phone", who === "system" ? tx.asPhone(digits(e.target.value)) : e.target.value)}
          />
        </div>
        <button type="submit" className={primaryBtn}>
          {tx.save}
        </button>
      </form>
      <Live className="mt-2 font-semibold">{err ? `⚠ ${err}` : msg}</Live>
      <dl className="mt-1 grid grid-cols-2 gap-2 text-center">
        {(["user", "system"] as const).map((k) => (
          <div key={k} className={`rounded-xl p-2 ${k === who ? "bg-accent-soft" : "bg-plate"}`}>
            <dt className="text-xs text-ink-muted">{k === "user" ? tx.user : tx.system}</dt>
            <dd className="text-sm font-bold">{log[k] ?? "—"}</dd>
          </div>
        ))}
      </dl>
      <p className={note}>{tx.note}</p>
    </div>
  );
}

/* ───────── 오컴의 면도날: 덜어 내되 과제는 남긴다 ───────── */

const OCCAM_TEXT = {
  ko: {
    parts: [
      { id: "banner", label: "장식 배너 '알림을 똑똑하게!'", need: false },
      { id: "email", label: "새 댓글 이메일 알림 스위치", need: true },
      { id: "email2", label: "'이메일로 댓글 받기' 체크 (같은 기능)", need: false },
      { id: "help", label: "알림 도움말 긴 문단", need: false },
      { id: "ad", label: "프리미엄 광고 카드", need: false },
      { id: "save", label: "저장 버튼", need: true },
    ],
    lost: (label: string) =>
      `'${label}'까지 빼서 과제(새 댓글 이메일 알림 켜고 저장)를 할 수 없어요 — IxDF가 주의하라는 지나친 단순화예요.`,
    done: (all: number, left: number) =>
      `요소 ${all}개 → ${left}개. 과제는 그대로 할 수 있고 더 덜어 낼 것이 없어요 — Laws of UX가 말하는 '끝난' 상태예요.`,
    more: (all: number, left: number) =>
      `요소 ${all}개 → ${left}개. 과제는 그대로 할 수 있어요. 아직 덜어 낼 요소가 있을까요?`,
    goal: "이 화면의 목적: 새 댓글 이메일 알림을 켜고 저장하기",
    legend: "남길 요소 (체크를 풀면 화면에서 빠져요)",
    preview: "미리 보기 · 알림 설정",
    empty: "빈 화면",
    note: "무엇이 ‘필요한’ 요소인지는 화면의 목적과 사용자에 따라 달라요 — 이 체험에서는 목적을 하나로 정해 두었어요.",
  },
  en: {
    parts: [
      { id: "banner", label: "Decorative banner 'Smarter notifications!'", need: false },
      { id: "email", label: "Email me about new comments switch", need: true },
      { id: "email2", label: "'Get comments by email' checkbox (same feature)", need: false },
      { id: "help", label: "Long paragraph of notification help", need: false },
      { id: "ad", label: "Premium ad card", need: false },
      { id: "save", label: "Save button", need: true },
    ],
    lost: (label: string) =>
      `With '${label}' removed too, the task (turn on new-comment email alerts and save) can't be done — the oversimplification IxDF warns about.`,
    done: (all: number, left: number) =>
      `${all} elements → ${left}. The task can still be done and there's nothing more to remove — the 'finished' state Laws of UX describes.`,
    more: (all: number, left: number) =>
      `${all} elements → ${left}. The task can still be done. Is there anything else left to remove?`,
    goal: "This screen's purpose: turn on new-comment email alerts and save",
    legend: "Elements to keep (uncheck to remove them from the screen)",
    preview: "Preview · Notification settings",
    empty: "Empty screen",
    note: "What counts as a ‘needed’ element depends on the screen's purpose and its users — this demo fixes a single purpose.",
  },
};

export function OccamsRazor({ locale = "ko" }: { locale?: Locale }) {
  const tx = OCCAM_TEXT[locale];
  const PARTS = tx.parts;
  const [keep, setKeep] = useState<Set<string>>(() => new Set(PARTS.map((p) => p.id)));
  const toggle = (id: string) =>
    setKeep((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  const lost = PARTS.filter((p) => p.need && !keep.has(p.id));
  const left = PARTS.filter((p) => keep.has(p.id));
  const needN = PARTS.filter((p) => p.need).length;
  const status = lost.length
    ? tx.lost(lost[0].label)
    : left.length === needN
      ? tx.done(PARTS.length, left.length)
      : tx.more(PARTS.length, left.length);

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p className="text-sm font-bold">{tx.goal}</p>
      <fieldset className="mt-2">
        <legend className="text-sm font-bold text-ink-muted">{tx.legend}</legend>
        <ul className="mt-1 space-y-1">
          {PARTS.map((p) => (
            <li key={p.id}>
              <label className="flex min-h-9 cursor-pointer items-center gap-2 text-sm">
                <input type="checkbox" className="size-4 accent-[var(--accent)]" checked={keep.has(p.id)} onChange={() => toggle(p.id)} />
                {p.label}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
      <div className="mt-3 space-y-1.5 rounded-xl border border-line p-3" aria-hidden="true" data-preview>
        <p className="text-xs font-bold text-ink-muted">{tx.preview}</p>
        {left.length === 0 && <p className="text-sm text-ink-muted">{tx.empty}</p>}
        {left.map((p) => (
          <div
            key={p.id}
            className={`rounded-lg px-3 py-2 text-sm ${p.id === "save" ? "bg-accent text-center font-bold text-accent-ink" : p.need ? "bg-accent-soft font-semibold" : "bg-plate text-ink-muted"}`}
          >
            {p.label}
          </div>
        ))}
      </div>
      <Live className="mt-2 font-semibold">{status}</Live>
      <p className={note}>{tx.note}</p>
    </div>
  );
}

/* ───────── 파레토 법칙: 기능 사용 분포 ───────── */

const USAGE = [
  { name: "검색", en: "Search", n: 420 },
  { name: "장바구니", en: "Cart", n: 260 },
  { name: "상품 상세", en: "Product details", n: 140 },
  { name: "찜", en: "Wishlist", n: 60 },
  { name: "리뷰 쓰기", en: "Write a review", n: 40 },
  { name: "쿠폰함", en: "Coupons", n: 30 },
  { name: "선물하기", en: "Send a gift", n: 20 },
  { name: "설정", en: "Settings", n: 15 },
  { name: "공지", en: "Notices", n: 10 },
  { name: "고객센터", en: "Help center", n: 5 },
];
const TOTAL = USAGE.reduce((a, b) => a + b.n, 0);
const pct = (n: number) => Math.round((n / TOTAL) * 100);
const PARETO_TEXT = {
  ko: {
    order: "정렬",
    usage: "많이 쓴 순",
    name: "가나다순",
    top: "앞에서 몇 개까지",
    count: (n: number) => `${n}개`,
    caption: `기능별 사용 횟수 (체험용 가상 데이터, 모두 ${TOTAL.toLocaleString("ko-KR")}회)`,
    feature: "기능",
    used: "사용",
    cum: "누적",
    live: (byUsage: boolean, top: number, share: number) =>
      `${byUsage ? "많이 쓴" : "가나다"} 순으로 앞 ${top}개 기능이 사용 횟수의 ${share}%를 차지해요 (기능 ${top * 10}%).`,
    note: "이 가상 데이터에선 앞 3개(기능 30%)가 82%예요. 실제 데이터는 꼭 80/20으로 나뉘지 않아요 — 중요한 건 정확한 숫자가 아니라 쏠림의 크기예요(NN/g). 많이 쓴 순으로 놓아야 쏠림이 보여요.",
  },
  en: {
    order: "Sort",
    usage: "Most used",
    name: "A–Z",
    top: "How many from the top",
    count: (n: number) => String(n),
    caption: `Uses per feature (made-up demo data, ${TOTAL.toLocaleString("en-US")} uses in all)`,
    feature: "Feature",
    used: "Uses",
    cum: "Total",
    live: (byUsage: boolean, top: number, share: number) =>
      `Sorted ${byUsage ? "by most used" : "A–Z"}, the top ${top} ${top === 1 ? "feature accounts" : "features account"} for ${share}% of uses (${top * 10}% of features).`,
    note: "In this made-up data the top 3 (30% of features) make up 82%. Real data doesn't always split 80/20 — what matters isn't the exact number but how lopsided it is (NN/g). The lopsidedness only shows when you sort by most used.",
  },
};

export function ParetoPrinciple({ locale = "ko" }: { locale?: Locale }) {
  const tx = PARETO_TEXT[locale];
  const label = (r: (typeof USAGE)[number]) => (locale === "en" ? r.en : r.name);
  const [order, setOrder] = useState<"usage" | "name">("usage");
  const [top, setTop] = useState(2);
  const rows = [...USAGE].sort((a, b) => (order === "usage" ? b.n - a.n : label(a).localeCompare(label(b), locale, { sensitivity: "base" })));
  const withCum = rows.map((r, i) => ({ ...r, cum: pct(rows.slice(0, i + 1).reduce((a, b) => a + b.n, 0)) }));
  const share = withCum[top - 1].cum;

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex flex-wrap items-end gap-3">
        <Pills
          legend={tx.order}
          value={order}
          options={[
            { value: "usage", label: tx.usage },
            { value: "name", label: tx.name },
          ]}
          onChange={setOrder}
        />
        <Pick label={tx.top} value={top} options={USAGE.map((_, i) => ({ value: i + 1, label: tx.count(i + 1) }))} onChange={setTop} />
      </div>
      <table className="mt-3 w-full table-fixed text-sm">
        <caption className="text-left text-xs text-ink-muted">{tx.caption}</caption>
        <thead>
          <tr className="text-left text-xs text-ink-muted">
            <th scope="col" className="w-24 py-1 font-semibold">{tx.feature}</th>
            <th scope="col" className="py-1 font-semibold">{tx.used}</th>
            <th scope="col" className="w-14 py-1 text-right font-semibold">{tx.cum}</th>
          </tr>
        </thead>
        <tbody>
          {withCum.map((r, i) => (
            <tr key={r.name} className={i < top ? "font-bold" : "text-ink-muted"} data-top={i < top || undefined}>
              <th scope="row" className="truncate py-0.5 pr-1 text-left font-[inherit]">{label(r)}</th>
              <td className="py-0.5">
                <div className="flex items-center gap-1.5">
                  <div className={`h-3 rounded-sm ${i < top ? "bg-accent" : "bg-line"}`} style={{ width: `${(r.n / USAGE[0].n) * 70}%` }} aria-hidden="true" />
                  <span className="tabular-nums">{r.n}</span>
                </div>
              </td>
              <td className="py-0.5 text-right tabular-nums">{r.cum}%</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Live className="mt-2 font-semibold">{tx.live(order === "usage", top, share)}</Live>
      <p className={note}>{tx.note}</p>
    </div>
  );
}

/* ───────── 후광 효과: 같은 내용, 다른 겉모습 ───────── */

const HALO_TEXT = {
  ko: {
    lines: ["한 번 충전에 8시간", "무게 5g", "39,000원"],
    name: "무선 이어폰 ‘소리온’",
    question: "이 회사 고객센터는 얼마나 친절할 것 같나요? (1 = 불친절, 5 = 친절)",
    messy: "엉성한 겉모습",
    tidy: "다듬은 겉모습",
    summary: "두 카드의 글은 똑같고, 고객센터에 대한 정보는 어디에도 없어요. 그래도 한 가지 인상(겉모습)이 상관없는 면의 판단까지 물들이기 쉬워요 — 후광 효과예요(NN/g). 점수 차이는 사람마다 다를 수 있고, 차이가 없었다면 그것도 자연스러운 결과예요.",
  },
  en: {
    lines: ["8 hours per charge", "Weighs 5 g", "$39.00"],
    name: "Wireless earbuds ‘Moa Buds’",
    question: "How friendly do you think this company's customer service is? (1 = unfriendly, 5 = friendly)",
    messy: "Sloppy look",
    tidy: "Polished look",
    summary: "Both cards have exactly the same text, and nothing anywhere says anything about customer service. Still, one impression (the look) easily colors judgments about unrelated things — that's the halo effect (NN/g). Score differences can vary from person to person, and if there was no difference, that's a natural result too.",
  },
};

function ProductCard({ tidy, locale = "ko" }: { tidy: boolean; locale?: Locale }) {
  const { lines, name } = HALO_TEXT[locale];
  return tidy ? (
    <div className="rounded-xl border border-line bg-surface p-4">
      <div className="flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-full bg-accent-soft text-2xl" aria-hidden="true">🎧</span>
        <p className="text-base font-bold">{name}</p>
      </div>
      <ul className="mt-3 space-y-1 text-sm">
        {lines.map((l) => (
          <li key={l} className="flex justify-between border-b border-line pb-1 last:border-0">
            {l}
          </li>
        ))}
      </ul>
    </div>
  ) : (
    <div className="rounded-sm border-2 border-dashed border-ink-muted bg-plate p-2">
      <p className="ml-4 text-xs font-bold">{name} <span aria-hidden="true">🎧</span></p>
      <ul className="mt-1 text-sm">
        {lines.map((l, i) => (
          <li key={l} className={i === 1 ? "ml-10 text-base" : i === 2 ? "ml-1 font-bold" : "ml-6 text-xs"}>
            {l}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HaloEffect({ locale = "ko" }: { locale?: Locale }) {
  const tx = HALO_TEXT[locale];
  return (
    <TwoRounds
      question={tx.question}
      rounds={[
        { label: tx.messy, body: () => <ProductCard tidy={false} locale={locale} /> },
        { label: tx.tidy, body: () => <ProductCard tidy locale={locale} /> },
      ]}
      summary={<p>{tx.summary}</p>}
      locale={locale}
    />
  );
}

/* ───────── 소유 효과: 살 때 값 vs 내 것이 된 뒤 팔 때 값 ───────── */

const PRICES = [2000, 4000, 6000, 8000, 10000, 12000];
/** 영어 화면 가격: 원화의 1/1000 달러(39,000원 → $39.00) */
const usd = (n: number) => `$${(n / 1000).toFixed(2)}`;

const ENDOWMENT_TEXT = {
  ko: {
    money: won,
    mug: "대학 로고 머그잔",
    shelf: "가게에 진열된 머그잔이에요.",
    yours: "이 머그잔은 이제 당신 것이에요(체험).",
    buyQ: "산다면 최대 얼마까지 낼 건가요?",
    sellQ: "누가 사겠다면 최소 얼마는 받아야 팔 건가요?",
    decided: "정했어요",
    buy: "살 때 낼 값",
    sell: "내 것일 때 받을 값",
    reset: "처음부터",
    more: (r: number) => `팔 때 값이 살 때 값의 ${r}배예요.`,
    notMore: "팔 때 값이 살 때 값보다 높지 않았어요.",
    note: "머그잔 실험에서는 머그잔을 받은 학생들이 사려는 학생들이 낼 값의 거의 두 배를 원했어요(Kahneman, Knetsch & Thaler, 1990 — The Decision Lab). 실험은 서로 다른 사람에게 따로 물었고, 한 사람이 둘 다 답하면 결과가 다를 수 있어요. 사람마다 다를 수 있어요.",
  },
  en: {
    money: usd,
    mug: "College logo mug",
    shelf: "This mug is on display in a shop.",
    yours: "This mug is now yours (demo).",
    buyQ: "If you were buying it, what's the most you'd pay?",
    sellQ: "If someone wanted to buy it, what's the least you'd accept?",
    decided: "Done",
    buy: "Price to buy",
    sell: "Price to sell (once it's mine)",
    reset: "Start over",
    more: (r: number) => `Your selling price is ${r} times your buying price.`,
    notMore: "Your selling price wasn't higher than your buying price.",
    note: "In the mug experiment, students given a mug asked for almost twice what would-be buyers were willing to pay (Kahneman, Knetsch & Thaler, 1990 — The Decision Lab). The experiment asked different people separately; answering both yourself may give a different result. It can vary from person to person.",
  },
};

export function EndowmentEffect({ locale = "ko" }: { locale?: Locale }) {
  const tx = ENDOWMENT_TEXT[locale];
  const [step, setStep] = useState<"buy" | "sell" | "done">("buy");
  const [buy, setBuy] = useState<number | null>(null);
  const [sell, setSell] = useState<number | null>(null);
  const box = useFocusOnChange(step);
  const ratio = buy && sell ? Math.round((sell / buy) * 10) / 10 : null;

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex items-center gap-3 rounded-xl bg-plate p-3">
        <span className="grid size-12 place-items-center rounded-lg bg-surface text-2xl" aria-hidden="true">☕</span>
        <p className="text-sm">
          <b className="text-base">{tx.mug}</b>
          <br />
          {step === "buy" ? tx.shelf : tx.yours}
        </p>
      </div>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {step === "buy" && (
          <>
            <RadioGrid legend={tx.buyQ} value={buy} options={PRICES.map((p) => ({ value: p, label: tx.money(p) }))} onChange={setBuy} />
            <button type="button" className={`${primaryBtn} mt-3`} disabled={buy === null} onClick={() => setStep("sell")}>
              {tx.decided}
            </button>
          </>
        )}
        {step === "sell" && (
          <>
            <RadioGrid legend={tx.sellQ} value={sell} options={PRICES.map((p) => ({ value: p, label: tx.money(p) }))} onChange={setSell} />
            <button type="button" className={`${primaryBtn} mt-3`} disabled={sell === null} onClick={() => setStep("done")}>
              {tx.decided}
            </button>
          </>
        )}
        {step === "done" && (
          <>
            <dl className="grid grid-cols-2 gap-2 text-center">
              <div className="rounded-xl bg-plate p-3">
                <dt className="text-xs text-ink-muted">{tx.buy}</dt>
                <dd className="text-lg font-bold tabular-nums">{tx.money(buy!)}</dd>
              </div>
              <div className="rounded-xl bg-plate p-3">
                <dt className="text-xs text-ink-muted">{tx.sell}</dt>
                <dd className="text-lg font-bold tabular-nums">{tx.money(sell!)}</dd>
              </div>
            </dl>
            <button
              type="button"
              className={`${secondaryBtn} mt-2`}
              onClick={() => {
                setBuy(null);
                setSell(null);
                setStep("buy");
              }}
            >
              {tx.reset}
            </button>
          </>
        )}
      </div>
      <Live className="mt-2 font-semibold">
        {step === "done" && ratio !== null && (ratio > 1 ? tx.more(ratio) : tx.notMore)}
      </Live>
      <p className={note}>{tx.note}</p>
    </div>
  );
}

/* ───────── 이케아 효과: 미리 만든 표지 vs 직접 꾸민 표지 ───────── */

const FILLS = { solid: "bg-accent text-accent-ink", soft: "bg-accent-soft text-ink", line: "border-2 border-accent bg-surface text-ink" } as const;
type Fill = keyof typeof FILLS;

const IKEA_TEXT = {
  ko: {
    fills: { solid: "진한 채움", soft: "연한 채움", line: "테두리" },
    icons: { "🌱": "새싹", "🌙": "달", "⭐": "별" } as Record<string, string>,
    titles: ["오늘 메모", "생각 노트", "작은 기록"],
    now: "지금 표지: ",
    bg: "바탕",
    pic: "그림",
    name: "이름",
    done: "다 만들었어요",
    question: "이 메모장 표지가 얼마나 마음에 드나요? (1 = 별로, 5 = 아주)",
    ready: "미리 만든 표지",
    mine: "직접 꾸민 표지",
    readyTitle: "별빛 메모장",
    summary: "실험에서 사람들은 미리 조립된 것보다 직접 만든 것을 더 높이 쳤고, 끝까지 만들었을 때만 그랬어요(Norton, Mochon & Ariely — The Decision Lab). 두 표지는 생김새가 달라 이 비교는 공정한 실험이 아니에요. 점수 차이는 사람마다 다를 수 있어요.",
  },
  en: {
    fills: { solid: "Solid", soft: "Soft", line: "Outline" },
    icons: { "🌱": "Sprout", "🌙": "Moon", "⭐": "Star" } as Record<string, string>,
    titles: ["Today's notes", "Idea notebook", "Little log"],
    now: "Current cover: ",
    bg: "Background",
    pic: "Picture",
    name: "Name",
    done: "I'm done",
    question: "How much do you like this notebook cover? (1 = not much, 5 = a lot)",
    ready: "Ready-made cover",
    mine: "Cover you made",
    readyTitle: "Starlight notebook",
    summary: "In experiments, people valued things they built themselves more than pre-assembled ones — but only when they finished building them (Norton, Mochon & Ariely — The Decision Lab). The two covers look different, so this comparison isn't a fair experiment. Score differences can vary from person to person.",
  },
};

function Cover({ fill, icon, title }: { fill: Fill; icon: string; title: string }) {
  return (
    <div className={`mx-auto flex h-32 w-44 flex-col items-center justify-center gap-1 rounded-xl ${FILLS[fill]}`} data-cover>
      <span className="text-3xl" aria-hidden="true">{icon}</span>
      <span className="text-sm font-bold">{title}</span>
    </div>
  );
}

function CoverBuilder({ onDone, locale = "ko" }: { onDone: () => void; locale?: Locale }) {
  const tx = IKEA_TEXT[locale];
  const [fill, setFill] = useState<Fill>("soft");
  const [icon, setIcon] = useState("🌱");
  const [title, setTitle] = useState(tx.titles[0]);
  const [done, setDone] = useState(false);
  return (
    <div>
      <Cover fill={fill} icon={icon} title={title} />
      <p className="sr-only" role="status">
        {tx.now}{tx.fills[fill]}, {tx.icons[icon]}, {title}
      </p>
      {!done && (
        <div className="mt-3 space-y-2">
          <Pills legend={tx.bg} value={fill} options={(["solid", "soft", "line"] as const).map((f) => ({ value: f, label: tx.fills[f] }))} onChange={setFill} />
          <Pills legend={tx.pic} value={icon} options={["🌱", "🌙", "⭐"].map((i) => ({ value: i, label: tx.icons[i] }))} onChange={setIcon} />
          <Pills legend={tx.name} value={title} options={tx.titles.map((t) => ({ value: t, label: t }))} onChange={setTitle} />
          <button
            type="button"
            className={primaryBtn}
            onClick={() => {
              setDone(true);
              onDone();
            }}
          >
            {tx.done}
          </button>
        </div>
      )}
    </div>
  );
}

export function IkeaEffect({ locale = "ko" }: { locale?: Locale }) {
  const tx = IKEA_TEXT[locale];
  return (
    <TwoRounds
      question={tx.question}
      ready={(r) => r === 0}
      rounds={[
        { label: tx.ready, body: () => <Cover fill="solid" icon="⭐" title={tx.readyTitle} /> },
        { label: tx.mine, body: (onReady) => <CoverBuilder onDone={onReady} locale={locale} /> },
      ]}
      summary={<p>{tx.summary}</p>}
      locale={locale}
    />
  );
}

/* ───────── 부정성 편향: 좋은 일 넷, 나쁜 일 하나 ───────── */

const EVENTS = [
  { t: "주문한 지 하루 만에 도착했어요", en: "It arrived one day after I ordered", good: true },
  { t: "포장이 꼼꼼했어요", en: "It was packed carefully", good: true },
  { t: "고객센터 답장이 하루 늦었어요", en: "Customer service replied a day late", good: false },
  { t: "쿠폰이 자동으로 적용됐어요", en: "The coupon was applied automatically", good: true },
  { t: "설명대로 크기가 잘 맞았어요", en: "The size fit just as described", good: true },
];
const RECALL_ORDER = [3, 0, 4, 2, 1];
const NEGATIVITY_TEXT = {
  ko: {
    read: "어느 쇼핑몰에서 이번 주에 겪은 일이에요. 읽어 보세요.",
    readDone: "다 읽었어요",
    first: "방금 읽은 일 중 가장 먼저 떠오르는 하나는?",
    again: "이 쇼핑몰을 다시 이용할 마음 (1 = 전혀, 5 = 꼭)",
    result: "결과 보기",
    reset: "처음부터",
    live: (t: string, good: boolean, score: number | null) =>
      `고른 일: '${t}' (${good ? "좋은" : "나쁜"} 일) · 다시 이용할 마음 ${score}점. 다섯 가지 중 넷이 좋은 일, 하나가 나쁜 일이었어요.`,
    summary: "나쁜 일 하나가 먼저 떠올랐거나 점수를 끌어내렸다면 부정성 편향이에요 — 크기가 같아도 나쁜 일이 더 크게 와닿기 쉬워요(The Decision Lab). 그렇지 않았을 수도 있어요; 사람마다 달라요. NN/g는 그래서 결함 하나가 좋은 기능 여럿보다 무겁다고 써요.",
  },
  en: {
    read: "Here's what happened with an online store this week. Read it through.",
    readDone: "I've read it",
    first: "Of what you just read, which one comes to mind first?",
    again: "How likely are you to shop here again? (1 = not at all, 5 = definitely)",
    result: "See results",
    reset: "Start over",
    live: (t: string, good: boolean, score: number | null) =>
      `You picked: '${t}' (a ${good ? "good" : "bad"} thing) · Likelihood to shop again: ${score}. Of the five, four were good and one was bad.`,
    summary: "If the one bad thing came to mind first or pulled your score down, that's negativity bias — even when they're the same size, bad things tend to hit harder (The Decision Lab). Maybe it didn't; it varies from person to person. That's why NN/g writes that one flaw weighs more than several good features.",
  },
};

export function NegativityBias({ locale = "ko" }: { locale?: Locale }) {
  const tx = NEGATIVITY_TEXT[locale];
  const text = (x: (typeof EVENTS)[number]) => (locale === "en" ? x.en : x.t);
  const [step, setStep] = useState<"read" | "ask" | "done">("read");
  const [first, setFirst] = useState<number | null>(null);
  const [score, setScore] = useState<number | null>(null);
  const box = useFocusOnChange(step);
  const e = first === null ? null : EVENTS[first];

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div ref={box} tabIndex={-1} className="outline-none">
        {step === "read" && (
          <>
            <p className="text-sm font-bold">{tx.read}</p>
            <ul className="mt-2 space-y-1 rounded-xl bg-plate p-3 text-sm">
              {EVENTS.map((x) => (
                <li key={x.t}>· {text(x)}</li>
              ))}
            </ul>
            <button type="button" className={`${primaryBtn} mt-3`} onClick={() => setStep("ask")}>
              {tx.readDone}
            </button>
          </>
        )}
        {step === "ask" && (
          <>
            <RadioGrid
              legend={tx.first}
              cols="grid-cols-1"
              value={first}
              options={RECALL_ORDER.map((i) => ({ value: i, label: text(EVENTS[i]) }))}
              onChange={setFirst}
            />
            <div className="mt-3">
              <Scale legend={tx.again} value={score} onChange={setScore} />
            </div>
            <button type="button" className={`${primaryBtn} mt-3`} disabled={first === null || score === null} onClick={() => setStep("done")}>
              {tx.result}
            </button>
          </>
        )}
        {step === "done" && (
          <button
            type="button"
            className={secondaryBtn}
            onClick={() => {
              setFirst(null);
              setScore(null);
              setStep("read");
            }}
          >
            {tx.reset}
          </button>
        )}
      </div>
      <Live className="mt-2 font-semibold">
        {step === "done" && e && tx.live(text(e), e.good, score)}
      </Live>
      {step === "done" && (
        <p className="mt-1 text-sm">{tx.summary}</p>
      )}
    </div>
  );
}

/* ───────── 가용성 어림법: 유명한 도시가 섞인 지명 명단 ───────── */

// 원전(트버스키·카너먼, 1973)은 유명인이 섞인 남녀 이름 명단이다. 실존 인물을 쓰지 않으려고 소재를 지명으로 바꿨다.
// 영어 화면은 '우리나라 동네' 대신 지어낸 작은 마을 이름을 쓴다(유명 도시 넷 · 작은 마을 여섯은 같음).
const PLACES = [
  { n: "파리", en: "Paris", abroad: true },
  { n: "솔밭마을", en: "Pinebrook", abroad: false },
  { n: "뉴욕", en: "New York", abroad: true },
  { n: "느티골", en: "Elmhollow", abroad: false },
  { n: "새터말", en: "Newfield", abroad: false },
  { n: "런던", en: "London", abroad: true },
  { n: "버들개", en: "Willowmere", abroad: false },
  { n: "윗말", en: "Upton End", abroad: false },
  { n: "도쿄", en: "Tokyo", abroad: true },
  { n: "갈매기골", en: "Gullcombe", abroad: false },
];
const ABROAD = PLACES.filter((x) => x.abroad).length;
const HOME = PLACES.length - ABROAD;
const AVAILABILITY_TEXT = {
  ko: {
    show: `지명 ${PLACES.length}개예요. 외국 도시와 우리나라 동네가 섞여 있어요. 훑어보고 ‘다 봤어요’를 누르세요.`,
    seen: "다 봤어요",
    ask: "명단을 다시 보지 말고 — 어느 쪽 지명이 더 많았나요?",
    f: "외국 도시",
    m: "우리나라 동네",
    same: "같았다",
    check: "확인",
    reset: "처음부터",
    said: { f: "외국 도시가 더 많았다", m: "우리나라 동네가 더 많았다", same: "똑같았다" },
    live: (said: string) => `'${said}'고 답했어요. 실제로는 우리나라 동네 ${HOME}개, 외국 도시 ${ABROAD}개였어요.`,
    note: `외국 도시 ${ABROAD}곳은 모두 널리 알려진 곳이라 더 쉽게 떠올랐을 수 있어요. 원전(트버스키·카너먼, 1973)은 유명한 사람 이름이 섞인 남녀 이름 명단을 보여 주고 어느 쪽이 많았는지 물었어요(The Decision Lab) — 이 사전의 체험은 짜임만 옮기고 소재를 지명으로 바꿨어요. 사람마다 다를 수 있어요.`,
  },
  en: {
    show: `Here are ${PLACES.length} place names, a mix of big world cities and small towns. Skim them and press ‘I've seen them’.`,
    seen: "I've seen them",
    ask: "Without looking back at the list — which kind of place was there more of?",
    f: "Big cities",
    m: "Small towns",
    same: "Same",
    check: "Check",
    reset: "Start over",
    said: { f: "There were more big cities", m: "There were more small towns", same: "They were the same" },
    live: (said: string) => `You answered '${said}'. In fact there were ${HOME} small towns and ${ABROAD} big cities.`,
    note: `The ${ABROAD} big cities are all well known, so they may have come to mind more easily. The original study (Tversky & Kahneman, 1973) showed lists of men's and women's names mixed with famous people's names and asked which there were more of (The Decision Lab) — this dictionary's demo keeps only the setup and swaps the material for place names. It can vary from person to person.`,
  },
};

export function AvailabilityHeuristic({ locale = "ko" }: { locale?: Locale }) {
  const tx = AVAILABILITY_TEXT[locale];
  const [step, setStep] = useState<"show" | "ask" | "done">("show");
  const [ans, setAns] = useState<"f" | "m" | "same" | null>(null);
  const box = useFocusOnChange(step);
  const said = tx.said[ans ?? "same"];

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div ref={box} tabIndex={-1} className="outline-none">
        {step === "show" && (
          <>
            <p className="text-sm font-bold">{tx.show}</p>
            <ul className="mt-2 grid grid-cols-2 gap-1 rounded-xl bg-plate p-3 text-sm sm:grid-cols-3">
              {PLACES.map((x) => (
                <li key={x.n}>{locale === "en" ? x.en : x.n}</li>
              ))}
            </ul>
            <button type="button" className={`${primaryBtn} mt-3`} onClick={() => setStep("ask")}>
              {tx.seen}
            </button>
          </>
        )}
        {step === "ask" && (
          <>
            <Pills
              legend={tx.ask}
              value={ans}
              options={[
                { value: "f", label: tx.f },
                { value: "m", label: tx.m },
                { value: "same", label: tx.same },
              ]}
              onChange={setAns}
            />
            <button type="button" className={`${primaryBtn} mt-3`} disabled={ans === null} onClick={() => setStep("done")}>
              {tx.check}
            </button>
          </>
        )}
        {step === "done" && (
          <button
            type="button"
            className={secondaryBtn}
            onClick={() => {
              setAns(null);
              setStep("show");
            }}
          >
            {tx.reset}
          </button>
        )}
      </div>
      <Live className="mt-2 font-semibold">
        {step === "done" && tx.live(said)}
      </Live>
      <p className={note}>{tx.note}</p>
    </div>
  );
}

/* ───────── 만족화: 긴 목록에서 조건에 맞는 첫 숙소 ───────── */

const STAYS = [
  { n: "바람채 호텔", en: "Breeze Hotel", p: 72000, r: 4.6 },
  { n: "골목 게스트하우스", en: "Alley Guesthouse", p: 38000, r: 3.7 },
  { n: "역앞 비즈니스", en: "Station Business Hotel", p: 55000, r: 4.2 },
  { n: "숲속 민박", en: "Forest B&B", p: 46000, r: 4.1 },
  { n: "강변 스테이", en: "Riverside Stay", p: 49000, r: 4.4 },
  { n: "도심 캡슐", en: "Downtown Capsule", p: 29000, r: 3.9 },
  { n: "언덕 펜션", en: "Hillside Lodge", p: 61000, r: 4.7 },
  { n: "햇살 모텔", en: "Sunny Motel", p: 42000, r: 4.3 },
  { n: "항구 여관", en: "Harbor Inn", p: 35000, r: 4.0 },
  { n: "정원 하우스", en: "Garden House", p: 50000, r: 4.8 },
  { n: "기차역 호스텔", en: "Railway Hostel", p: 31000, r: 4.5 },
  { n: "공원 레지던스", en: "Park Residence", p: 58000, r: 4.5 },
];
const OK = (s: (typeof STAYS)[number]) => s.p <= 50000 && s.r >= 4.0;
const SORTS = {
  rec: (a: (typeof STAYS)[number], b: (typeof STAYS)[number]) => STAYS.indexOf(a) - STAYS.indexOf(b),
  price: (a: (typeof STAYS)[number], b: (typeof STAYS)[number]) => a.p - b.p,
  rating: (a: (typeof STAYS)[number], b: (typeof STAYS)[number]) => b.r - a.r || a.p - b.p,
};
const SATISFICING_TEXT = {
  ko: {
    money: won,
    miss: (n: string, p: string, r: string) => `'${n}'은 조건에 안 맞아요(${p} · ★${r}).`,
    chose: (n: string, pos: number, fits: number, cheap: string, cheapP: string, best: string, bestR: string, firstFit: boolean) =>
      `'${n}'(목록 ${pos}번째)을 골랐어요. 조건에 맞는 곳은 모두 ${fits}곳 — 가장 싼 곳은 ${cheap}(${cheapP}), 평점이 가장 높은 곳은 ${best}(★${bestR})이에요. ${firstFit ? "조건을 채운 첫 숙소에서 멈췄어요 — 만족화예요." : "조건을 채운 첫 숙소보다 더 살펴봤어요."} 어디서 멈출지는 사람마다 달라요.`,
    goal: "조건: 1박 5만 원 이하, 평점 4.0 이상인 숙소 하나를 고르세요.",
    sort: "정렬",
    rec: "추천순",
    price: "낮은 가격순",
    rating: "평점순",
    list: (n: number) => `숙소 ${n}곳`,
    note: "NN/g는 정렬이 ‘이만하면 된’ 보기를 맨 위로 올려 만족화하는 사용자를 돕는다고 써요. 정렬을 바꿔 다시 골라 보세요.",
  },
  en: {
    money: usd,
    miss: (n: string, p: string, r: string) => `'${n}' doesn't meet the criteria (${p} · ★${r}).`,
    chose: (n: string, pos: number, fits: number, cheap: string, cheapP: string, best: string, bestR: string, firstFit: boolean) =>
      `You chose '${n}' (#${pos} in the list). ${fits} places meet the criteria — the cheapest is ${cheap} (${cheapP}) and the highest rated is ${best} (★${bestR}). ${firstFit ? "You stopped at the first place that met the criteria — that's satisficing." : "You looked further than the first place that met the criteria."} Where people stop varies from person to person.`,
    goal: "Criteria: choose one place at $50.00 or less per night, rated 4.0 or higher.",
    sort: "Sort",
    rec: "Recommended",
    price: "Lowest price",
    rating: "Rating",
    list: (n: number) => `${n} places to stay`,
    note: "NN/g writes that sorting helps satisficing users by bringing ‘good enough’ options to the top. Change the sort and choose again.",
  },
};

export function Satisficing({ locale = "ko" }: { locale?: Locale }) {
  const tx = SATISFICING_TEXT[locale];
  const name = (s: (typeof STAYS)[number]) => (locale === "en" ? s.en : s.n);
  const [sort, setSort] = useState<keyof typeof SORTS>("rec");
  const [msg, setMsg] = useState("");
  const list = [...STAYS].sort(SORTS[sort]);
  const fits = STAYS.filter(OK);
  const cheapest = [...fits].sort(SORTS.price)[0];
  const best = [...fits].sort(SORTS.rating)[0];

  const choose = (s: (typeof STAYS)[number]) => {
    const pos = list.indexOf(s) + 1;
    if (!OK(s)) return setMsg(tx.miss(name(s), tx.money(s.p), s.r.toFixed(1)));
    const firstFit = list.find(OK) === s;
    setMsg(tx.chose(name(s), pos, fits.length, name(cheapest), tx.money(cheapest.p), name(best), best.r.toFixed(1), firstFit));
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p className="text-sm font-bold">{tx.goal}</p>
      <div className="mt-2">
        <Pills
          legend={tx.sort}
          value={sort}
          options={[
            { value: "rec", label: tx.rec },
            { value: "price", label: tx.price },
            { value: "rating", label: tx.rating },
          ]}
          onChange={(v) => (setSort(v), setMsg(""))}
        />
      </div>
      <ul className="mt-3 space-y-1" aria-label={tx.list(STAYS.length)}>
        {list.map((s) => (
          <li key={s.n}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-left text-sm hover:border-ink-muted"
              onClick={() => choose(s)}
            >
              <span className="min-w-0 truncate font-semibold">{name(s)}</span>
              <span className="shrink-0 tabular-nums text-ink-muted">
                {tx.money(s.p)} · ★{s.r.toFixed(1)}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Live className="mt-2 font-semibold">{msg}</Live>
      <p className={note}>{tx.note}</p>
    </div>
  );
}

/* ───────── 상호성 원리: 먼저 가입 요구 vs 먼저 가치 주기 ───────── */

const RECIPROCITY_TEXT = {
  ko: {
    mock: "레시피 앱 첫 화면 (체험용 그림 — 입력은 받지 않아요)",
    question: "이 앱에 가입하고 싶은 마음이 얼마나 드나요? (1 = 전혀, 5 = 아주)",
    askFirst: "먼저 가입 요구",
    gate: "가입해야 레시피를 볼 수 있어요",
    email: "이메일",
    password: "비밀번호",
    signUpView: "가입하고 레시피 보기",
    giveFirst: "먼저 가치 주기",
    recipe: "10분 김치볶음밥",
    steps: ["김치와 대파를 잘게 썰어요.", "기름에 대파를 볶다가 김치를 넣어요.", "밥을 넣고 간장 한 숟가락으로 마무리해요."],
    save: "이 레시피를 저장하고 싶다면 가입하세요.",
    signUpSave: "가입하고 저장하기",
    summary: "NN/g는 무엇이든 요구하기 전에 먼저 주라고 써요. 다만 NN/g가 소개한 연구(Gamberini 외, 2007)에서는 내용을 먼저 본 쪽이 양식에 정보를 더 많이 적었지만, 양식을 제출할 가능성은 먼저 요구한 쪽이 더 높았어요 — ‘먼저 주면 가입이 무조건 는다’가 아니라 오래 가는 관계와 더 많은 정보 쪽에 이로워요. 점수 차이는 사람마다 다를 수 있어요.",
  },
  en: {
    mock: "Recipe app home screen (a picture for the demo — it doesn't take input)",
    question: "How much do you feel like signing up for this app? (1 = not at all, 5 = very much)",
    askFirst: "Ask to sign up first",
    gate: "Sign up to see recipes",
    email: "Email",
    password: "Password",
    signUpView: "Sign up and see recipes",
    giveFirst: "Give value first",
    recipe: "10-minute kimchi fried rice",
    steps: ["Finely chop the kimchi and green onion.", "Fry the green onion in oil, then add the kimchi.", "Add the rice and finish with a spoonful of soy sauce."],
    save: "Sign up if you'd like to save this recipe.",
    signUpSave: "Sign up and save",
    summary: "NN/g says to give before you ask for anything. But in a study NN/g cites (Gamberini et al., 2007), people who saw the content first entered more information in the form, while those asked first were more likely to submit it — giving first doesn't always mean more sign-ups; it helps long-lasting relationships and richer information. Score differences can vary from person to person.",
  },
};

function MockBox({ children, locale = "ko" }: { children: ReactNode; locale?: Locale }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-4">
      <p className="text-xs font-bold text-ink-muted">{RECIPROCITY_TEXT[locale].mock}</p>
      {children}
    </div>
  );
}
const fakeInput = "mt-1 h-9 rounded-lg border border-line bg-plate px-3 text-sm leading-9 text-ink-muted";
const fakeBtn = "mt-2 h-9 rounded-lg bg-accent text-center text-sm leading-9 font-bold text-accent-ink";

export function ReciprocityPrinciple({ locale = "ko" }: { locale?: Locale }) {
  const tx = RECIPROCITY_TEXT[locale];
  return (
    <TwoRounds
      question={tx.question}
      rounds={[
        {
          label: tx.askFirst,
          body: () => (
            <MockBox locale={locale}>
              <p className="mt-2 text-base font-bold">{tx.gate}</p>
              <div className={fakeInput}>{tx.email}</div>
              <div className={fakeInput}>{tx.password}</div>
              <div className={fakeBtn}>{tx.signUpView}</div>
            </MockBox>
          ),
        },
        {
          label: tx.giveFirst,
          body: () => (
            <MockBox locale={locale}>
              <p className="mt-2 text-base font-bold">{tx.recipe}</p>
              <ol className="mt-1 list-decimal space-y-0.5 pl-5 text-sm">
                {tx.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
              <div className="mt-3 rounded-lg bg-plate p-2 text-sm">{tx.save}</div>
              <div className={fakeBtn}>{tx.signUpSave}</div>
            </MockBox>
          ),
        },
      ]}
      summary={<p>{tx.summary}</p>}
      locale={locale}
    />
  );
}

/* ───────── 권위 원리: 같은 추천, 다른 분야 직함 ───────── */

const AUTHORITY_TEXT = {
  ko: {
    quote: "이 비밀번호 관리 앱을 3년째 쓰고 있어요. 비밀번호를 하나만 기억하면 돼서 편해요.",
    question: "이 추천을 얼마나 믿을 만하다고 느끼나요? (1 = 전혀, 5 = 아주)",
    userLabel: "사용자 추천",
    userBy: "김○○ · 앱 사용자",
    drLabel: "의학 박사 추천",
    drBy: "김○○ · 가정의학과",
    drTitle: "의학 박사",
    summary: "두 추천은 글이 똑같고, 두 번째에는 다른 분야(의학)의 직함만 붙었어요. NN/g는 다른 분야의 권위는 사실이어도 제품 품질에 대한 전문 평가가 아니라고 써요. 제복만 바꿔도 요청에 따른 사람이 42%에서 92%로 늘었던 연구도 있어요(Bickman, 1974 — NN/g). 점수 차이는 사람마다 다를 수 있어요.",
  },
  en: {
    quote: "I've been using this password manager for three years. It's easy because I only have to remember one password.",
    question: "How trustworthy does this recommendation feel? (1 = not at all, 5 = very)",
    userLabel: "User review",
    userBy: "H. Kim · App user",
    drLabel: "Doctor's review",
    drBy: "H. Kim · Family medicine",
    drTitle: "MD",
    summary: "The two recommendations have the same text; the second only adds a title from an unrelated field (medicine). NN/g writes that authority in another field, even when real, is not an expert judgment of product quality. One study found that just changing into a uniform raised compliance with a request from 42% to 92% (Bickman, 1974 — NN/g). Score differences can vary from person to person.",
  },
};

function Quote({ by, title, locale = "ko" }: { by: string; title?: string; locale?: Locale }) {
  return (
    <figure className="rounded-xl border border-line bg-surface p-4">
      <blockquote className="text-base font-semibold">
        &ldquo;{AUTHORITY_TEXT[locale].quote}&rdquo;
      </blockquote>
      <figcaption className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        {title && <span className="rounded-md bg-accent px-2 py-0.5 text-xs font-bold text-accent-ink">{title}</span>}
        <span className="text-ink-muted">— {by}</span>
      </figcaption>
    </figure>
  );
}

export function AuthorityPrinciple({ locale = "ko" }: { locale?: Locale }) {
  const tx = AUTHORITY_TEXT[locale];
  return (
    <TwoRounds
      question={tx.question}
      rounds={[
        { label: tx.userLabel, body: () => <Quote by={tx.userBy} locale={locale} /> },
        { label: tx.drLabel, body: () => <Quote by={tx.drBy} title={tx.drTitle} locale={locale} /> },
      ]}
      summary={<p>{tx.summary}</p>}
      locale={locale}
    />
  );
}

/* ───────── 일관성 원리: 큰 요청 먼저 vs 작은 약속 먼저 ───────── */

const COMMIT_TEXT = {
  ko: {
    survey: "고객 설문 (체험 — 답은 어디에도 보내지 않아요)",
    one: "한 문항만 답해 주세요: 이 사전을 얼마나 자주 보나요?",
    opts: ["처음", "가끔", "자주"],
    thanks: "고마워요! 몇 문항 더 이어서 답해 볼까요?",
    progress: "설문 진행",
    progressText: "20문항 중 1문항 답함",
    question: "설문을 계속할 마음이 얼마나 드나요? (1 = 전혀, 5 = 아주)",
    big: "큰 요청 먼저",
    surveyShort: "고객 설문 (체험)",
    bigAsk: "설문 20문항(약 10분)에 답해 주실래요?",
    start: "지금 시작하기",
    small: "작은 약속 먼저",
    summary: "NN/g는 처음 약속이 부담 적고 쉬울 때 다음 행동으로 이어지기 쉽다고 써요 — 23andMe가 짧은 설문 뒤 ‘계속 답하기’와 진행 막대를 보여 주는 것처럼. 반대로 이어 가지 않을 자유도 남겨 두어야 해요. 점수 차이는 사람마다 다를 수 있어요.",
  },
  en: {
    survey: "Customer survey (demo — your answers aren't sent anywhere)",
    one: "Just one question: how often do you use this dictionary?",
    opts: ["First time", "Sometimes", "Often"],
    thanks: "Thank you! Want to keep going with a few more questions?",
    progress: "Survey progress",
    progressText: "1 of 20 questions answered",
    question: "How much do you feel like continuing the survey? (1 = not at all, 5 = very much)",
    big: "Big request first",
    surveyShort: "Customer survey (demo)",
    bigAsk: "Would you answer a 20-question survey (about 10 minutes)?",
    start: "Start now",
    small: "Small commitment first",
    summary: "NN/g writes that a first commitment that's small and easy is more likely to lead to the next action — like 23andMe showing ‘Keep answering’ and a progress bar after a short survey. On the other hand, people should stay free not to continue. Score differences can vary from person to person.",
  },
};

function OneQuestion({ onDone, locale = "ko" }: { onDone: () => void; locale?: Locale }) {
  const tx = COMMIT_TEXT[locale];
  const [a, setA] = useState<string | null>(null);
  return (
    <div className="rounded-xl border border-line bg-surface p-4">
      <p className="text-xs font-bold text-ink-muted">{tx.survey}</p>
      <div className="mt-2">
        <Pills
          legend={tx.one}
          value={a}
          options={tx.opts.map((x) => ({ value: x, label: x }))}
          onChange={(v) => {
            if (a === null) onDone();
            setA(v);
          }}
        />
      </div>
      {a !== null && (
        <div className="mt-3">
          <p className="text-sm font-semibold">{tx.thanks}</p>
          <div
            role="progressbar"
            aria-label={tx.progress}
            aria-valuemin={0}
            aria-valuemax={20}
            aria-valuenow={1}
            aria-valuetext={tx.progressText}
            className="mt-2 h-2 overflow-hidden rounded-full bg-plate"
          >
            <div className="h-full w-[5%] rounded-full bg-accent" />
          </div>
          <p className="mt-1 text-xs text-ink-muted">{tx.progressText}</p>
        </div>
      )}
    </div>
  );
}

export function CommitmentConsistency({ locale = "ko" }: { locale?: Locale }) {
  const tx = COMMIT_TEXT[locale];
  return (
    <TwoRounds
      question={tx.question}
      ready={(r) => r === 0}
      rounds={[
        {
          label: tx.big,
          body: () => (
            <div className="rounded-xl border border-line bg-surface p-4">
              <p className="text-xs font-bold text-ink-muted">{tx.surveyShort}</p>
              <p className="mt-2 text-base font-bold">{tx.bigAsk}</p>
              <div className={fakeBtn}>{tx.start}</div>
            </div>
          ),
        },
        { label: tx.small, body: (onReady) => <OneQuestion onDone={onReady} locale={locale} /> },
      ]}
      summary={<p>{tx.summary}</p>}
      locale={locale}
    />
  );
}
