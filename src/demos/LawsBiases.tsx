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
  { name: "검색", n: 420 },
  { name: "장바구니", n: 260 },
  { name: "상품 상세", n: 140 },
  { name: "찜", n: 60 },
  { name: "리뷰 쓰기", n: 40 },
  { name: "쿠폰함", n: 30 },
  { name: "선물하기", n: 20 },
  { name: "설정", n: 15 },
  { name: "공지", n: 10 },
  { name: "고객센터", n: 5 },
];
const TOTAL = USAGE.reduce((a, b) => a + b.n, 0);
const pct = (n: number) => Math.round((n / TOTAL) * 100);

export function ParetoPrinciple() {
  const [order, setOrder] = useState<"usage" | "name">("usage");
  const [top, setTop] = useState(2);
  const rows = [...USAGE].sort((a, b) => (order === "usage" ? b.n - a.n : a.name.localeCompare(b.name, "ko")));
  const withCum = rows.map((r, i) => ({ ...r, cum: pct(rows.slice(0, i + 1).reduce((a, b) => a + b.n, 0)) }));
  const share = withCum[top - 1].cum;

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex flex-wrap items-end gap-3">
        <Pills
          legend="정렬"
          value={order}
          options={[
            { value: "usage", label: "많이 쓴 순" },
            { value: "name", label: "가나다순" },
          ]}
          onChange={setOrder}
        />
        <Pick label="앞에서 몇 개까지" value={top} options={USAGE.map((_, i) => ({ value: i + 1, label: `${i + 1}개` }))} onChange={setTop} />
      </div>
      <table className="mt-3 w-full table-fixed text-sm">
        <caption className="text-left text-xs text-ink-muted">기능별 사용 횟수 (체험용 가상 데이터, 모두 {TOTAL.toLocaleString("ko-KR")}회)</caption>
        <thead>
          <tr className="text-left text-xs text-ink-muted">
            <th scope="col" className="w-24 py-1 font-semibold">기능</th>
            <th scope="col" className="py-1 font-semibold">사용</th>
            <th scope="col" className="w-14 py-1 text-right font-semibold">누적</th>
          </tr>
        </thead>
        <tbody>
          {withCum.map((r, i) => (
            <tr key={r.name} className={i < top ? "font-bold" : "text-ink-muted"} data-top={i < top || undefined}>
              <th scope="row" className="truncate py-0.5 pr-1 text-left font-[inherit]">{r.name}</th>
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
      <Live className="mt-2 font-semibold">
        {order === "usage" ? "많이 쓴" : "가나다"} 순으로 앞 {top}개 기능이 사용 횟수의 {share}%를 차지해요 (기능 {top * 10}%).
      </Live>
      <p className={note}>
        이 가상 데이터에선 앞 3개(기능 30%)가 82%예요. 실제 데이터는 꼭 80/20으로 나뉘지 않아요 — 중요한 건 정확한 숫자가 아니라 쏠림의 크기예요(NN/g). 많이 쓴 순으로 놓아야 쏠림이 보여요.
      </p>
    </div>
  );
}

/* ───────── 후광 효과: 같은 내용, 다른 겉모습 ───────── */

function ProductCard({ tidy }: { tidy: boolean }) {
  const lines = ["한 번 충전에 8시간", "무게 5g", "39,000원"];
  return tidy ? (
    <div className="rounded-xl border border-line bg-surface p-4">
      <div className="flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-full bg-accent-soft text-2xl" aria-hidden="true">🎧</span>
        <p className="text-base font-bold">무선 이어폰 &lsquo;소리온&rsquo;</p>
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
      <p className="ml-4 text-xs font-bold">무선 이어폰 &lsquo;소리온&rsquo; <span aria-hidden="true">🎧</span></p>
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

export function HaloEffect() {
  return (
    <TwoRounds
      question="이 회사 고객센터는 얼마나 친절할 것 같나요? (1 = 불친절, 5 = 친절)"
      rounds={[
        { label: "엉성한 겉모습", body: () => <ProductCard tidy={false} /> },
        { label: "다듬은 겉모습", body: () => <ProductCard tidy /> },
      ]}
      summary={
        <p>
          두 카드의 글은 똑같고, 고객센터에 대한 정보는 어디에도 없어요. 그래도 한 가지 인상(겉모습)이 상관없는 면의 판단까지 물들이기 쉬워요 — 후광 효과예요(NN/g). 점수 차이는 사람마다 다를 수 있고, 차이가 없었다면 그것도 자연스러운 결과예요.
        </p>
      }
    />
  );
}

/* ───────── 소유 효과: 살 때 값 vs 내 것이 된 뒤 팔 때 값 ───────── */

const PRICES = [2000, 4000, 6000, 8000, 10000, 12000];

export function EndowmentEffect() {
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
          <b className="text-base">대학 로고 머그잔</b>
          <br />
          {step === "buy" ? "가게에 진열된 머그잔이에요." : "이 머그잔은 이제 당신 것이에요(체험)."}
        </p>
      </div>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {step === "buy" && (
          <>
            <RadioGrid legend="산다면 최대 얼마까지 낼 건가요?" value={buy} options={PRICES.map((p) => ({ value: p, label: won(p) }))} onChange={setBuy} />
            <button type="button" className={`${primaryBtn} mt-3`} disabled={buy === null} onClick={() => setStep("sell")}>
              정했어요
            </button>
          </>
        )}
        {step === "sell" && (
          <>
            <RadioGrid legend="누가 사겠다면 최소 얼마는 받아야 팔 건가요?" value={sell} options={PRICES.map((p) => ({ value: p, label: won(p) }))} onChange={setSell} />
            <button type="button" className={`${primaryBtn} mt-3`} disabled={sell === null} onClick={() => setStep("done")}>
              정했어요
            </button>
          </>
        )}
        {step === "done" && (
          <>
            <dl className="grid grid-cols-2 gap-2 text-center">
              <div className="rounded-xl bg-plate p-3">
                <dt className="text-xs text-ink-muted">살 때 낼 값</dt>
                <dd className="text-lg font-bold tabular-nums">{won(buy!)}</dd>
              </div>
              <div className="rounded-xl bg-plate p-3">
                <dt className="text-xs text-ink-muted">내 것일 때 받을 값</dt>
                <dd className="text-lg font-bold tabular-nums">{won(sell!)}</dd>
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
              처음부터
            </button>
          </>
        )}
      </div>
      <Live className="mt-2 font-semibold">
        {step === "done" && ratio !== null && (ratio > 1 ? `팔 때 값이 살 때 값의 ${ratio}배예요.` : "팔 때 값이 살 때 값보다 높지 않았어요.")}
      </Live>
      <p className={note}>
        머그잔 실험에서는 머그잔을 받은 학생들이 사려는 학생들이 낼 값의 거의 두 배를 원했어요(Kahneman, Knetsch &amp; Thaler, 1990 — The Decision Lab). 실험은 서로 다른 사람에게 따로 물었고, 한 사람이 둘 다 답하면 결과가 다를 수 있어요. 사람마다 다를 수 있어요.
      </p>
    </div>
  );
}

/* ───────── 이케아 효과: 미리 만든 표지 vs 직접 꾸민 표지 ───────── */

const FILLS = { solid: "bg-accent text-accent-ink", soft: "bg-accent-soft text-ink", line: "border-2 border-accent bg-surface text-ink" } as const;
type Fill = keyof typeof FILLS;

function Cover({ fill, icon, title }: { fill: Fill; icon: string; title: string }) {
  return (
    <div className={`mx-auto flex h-32 w-44 flex-col items-center justify-center gap-1 rounded-xl ${FILLS[fill]}`} data-cover>
      <span className="text-3xl" aria-hidden="true">{icon}</span>
      <span className="text-sm font-bold">{title}</span>
    </div>
  );
}

function CoverBuilder({ onDone }: { onDone: () => void }) {
  const [fill, setFill] = useState<Fill>("soft");
  const [icon, setIcon] = useState("🌱");
  const [title, setTitle] = useState("오늘 메모");
  const [done, setDone] = useState(false);
  return (
    <div>
      <Cover fill={fill} icon={icon} title={title} />
      <p className="sr-only" role="status">
        지금 표지: {fill === "solid" ? "진한 채움" : fill === "soft" ? "연한 채움" : "테두리"}, {icon === "🌱" ? "새싹" : icon === "🌙" ? "달" : "별"}, {title}
      </p>
      {!done && (
        <div className="mt-3 space-y-2">
          <Pills legend="바탕" value={fill} options={[{ value: "solid", label: "진한 채움" }, { value: "soft", label: "연한 채움" }, { value: "line", label: "테두리" }]} onChange={setFill} />
          <Pills legend="그림" value={icon} options={[{ value: "🌱", label: "새싹" }, { value: "🌙", label: "달" }, { value: "⭐", label: "별" }]} onChange={setIcon} />
          <Pills legend="이름" value={title} options={["오늘 메모", "생각 노트", "작은 기록"].map((t) => ({ value: t, label: t }))} onChange={setTitle} />
          <button
            type="button"
            className={primaryBtn}
            onClick={() => {
              setDone(true);
              onDone();
            }}
          >
            다 만들었어요
          </button>
        </div>
      )}
    </div>
  );
}

export function IkeaEffect() {
  return (
    <TwoRounds
      question="이 메모장 표지가 얼마나 마음에 드나요? (1 = 별로, 5 = 아주)"
      ready={(r) => r === 0}
      rounds={[
        { label: "미리 만든 표지", body: () => <Cover fill="solid" icon="⭐" title="별빛 메모장" /> },
        { label: "직접 꾸민 표지", body: (onReady) => <CoverBuilder onDone={onReady} /> },
      ]}
      summary={
        <p>
          실험에서 사람들은 미리 조립된 것보다 직접 만든 것을 더 높이 쳤고, 끝까지 만들었을 때만 그랬어요(Norton, Mochon &amp; Ariely — The Decision Lab). 두 표지는 생김새가 달라 이 비교는 공정한 실험이 아니에요. 점수 차이는 사람마다 다를 수 있어요.
        </p>
      }
    />
  );
}

/* ───────── 부정성 편향: 좋은 일 넷, 나쁜 일 하나 ───────── */

const EVENTS = [
  { t: "주문한 지 하루 만에 도착했어요", good: true },
  { t: "포장이 꼼꼼했어요", good: true },
  { t: "고객센터 답장이 하루 늦었어요", good: false },
  { t: "쿠폰이 자동으로 적용됐어요", good: true },
  { t: "설명대로 크기가 잘 맞았어요", good: true },
];
const RECALL_ORDER = [3, 0, 4, 2, 1];

export function NegativityBias() {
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
            <p className="text-sm font-bold">어느 쇼핑몰에서 이번 주에 겪은 일이에요. 읽어 보세요.</p>
            <ul className="mt-2 space-y-1 rounded-xl bg-plate p-3 text-sm">
              {EVENTS.map((x) => (
                <li key={x.t}>· {x.t}</li>
              ))}
            </ul>
            <button type="button" className={`${primaryBtn} mt-3`} onClick={() => setStep("ask")}>
              다 읽었어요
            </button>
          </>
        )}
        {step === "ask" && (
          <>
            <RadioGrid
              legend="방금 읽은 일 중 가장 먼저 떠오르는 하나는?"
              cols="grid-cols-1"
              value={first}
              options={RECALL_ORDER.map((i) => ({ value: i, label: EVENTS[i].t }))}
              onChange={setFirst}
            />
            <div className="mt-3">
              <Scale legend="이 쇼핑몰을 다시 이용할 마음 (1 = 전혀, 5 = 꼭)" value={score} onChange={setScore} />
            </div>
            <button type="button" className={`${primaryBtn} mt-3`} disabled={first === null || score === null} onClick={() => setStep("done")}>
              결과 보기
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
            처음부터
          </button>
        )}
      </div>
      <Live className="mt-2 font-semibold">
        {step === "done" && e && `고른 일: '${e.t}' (${e.good ? "좋은" : "나쁜"} 일) · 다시 이용할 마음 ${score}점. 다섯 가지 중 넷이 좋은 일, 하나가 나쁜 일이었어요.`}
      </Live>
      {step === "done" && (
        <p className="mt-1 text-sm">
          나쁜 일 하나가 먼저 떠올랐거나 점수를 끌어내렸다면 부정성 편향이에요 — 크기가 같아도 나쁜 일이 더 크게 와닿기 쉬워요(The Decision Lab). 그렇지 않았을 수도 있어요; 사람마다 달라요. NN/g는 그래서 결함 하나가 좋은 기능 여럿보다 무겁다고 써요.
        </p>
      )}
    </div>
  );
}

/* ───────── 가용성 어림법: 유명한 도시가 섞인 지명 명단 ───────── */

// 원전(트버스키·카너먼, 1973)은 유명인이 섞인 남녀 이름 명단이다. 실존 인물을 쓰지 않으려고 소재를 지명으로 바꿨다.
const PLACES = [
  { n: "파리", abroad: true },
  { n: "솔밭마을", abroad: false },
  { n: "뉴욕", abroad: true },
  { n: "느티골", abroad: false },
  { n: "새터말", abroad: false },
  { n: "런던", abroad: true },
  { n: "버들개", abroad: false },
  { n: "윗말", abroad: false },
  { n: "도쿄", abroad: true },
  { n: "갈매기골", abroad: false },
];
const ABROAD = PLACES.filter((x) => x.abroad).length;
const HOME = PLACES.length - ABROAD;

export function AvailabilityHeuristic() {
  const [step, setStep] = useState<"show" | "ask" | "done">("show");
  const [ans, setAns] = useState<"f" | "m" | "same" | null>(null);
  const box = useFocusOnChange(step);
  const said = ans === "f" ? "외국 도시가 더 많았다" : ans === "m" ? "우리나라 동네가 더 많았다" : "똑같았다";

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div ref={box} tabIndex={-1} className="outline-none">
        {step === "show" && (
          <>
            <p className="text-sm font-bold">지명 {PLACES.length}개예요. 외국 도시와 우리나라 동네가 섞여 있어요. 훑어보고 &lsquo;다 봤어요&rsquo;를 누르세요.</p>
            <ul className="mt-2 grid grid-cols-2 gap-1 rounded-xl bg-plate p-3 text-sm sm:grid-cols-3">
              {PLACES.map((x) => (
                <li key={x.n}>{x.n}</li>
              ))}
            </ul>
            <button type="button" className={`${primaryBtn} mt-3`} onClick={() => setStep("ask")}>
              다 봤어요
            </button>
          </>
        )}
        {step === "ask" && (
          <>
            <Pills
              legend="명단을 다시 보지 말고 — 어느 쪽 지명이 더 많았나요?"
              value={ans}
              options={[
                { value: "f", label: "외국 도시" },
                { value: "m", label: "우리나라 동네" },
                { value: "same", label: "같았다" },
              ]}
              onChange={setAns}
            />
            <button type="button" className={`${primaryBtn} mt-3`} disabled={ans === null} onClick={() => setStep("done")}>
              확인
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
            처음부터
          </button>
        )}
      </div>
      <Live className="mt-2 font-semibold">
        {step === "done" && `'${said}'고 답했어요. 실제로는 우리나라 동네 ${HOME}개, 외국 도시 ${ABROAD}개였어요.`}
      </Live>
      <p className={note}>
        외국 도시 {ABROAD}곳은 모두 널리 알려진 곳이라 더 쉽게 떠올랐을 수 있어요. 원전(트버스키·카너먼, 1973)은 유명한 사람 이름이 섞인 남녀 이름 명단을 보여 주고 어느 쪽이 많았는지 물었어요(The Decision Lab) — 이 사전의 체험은 짜임만 옮기고 소재를 지명으로 바꿨어요. 사람마다 다를 수 있어요.
      </p>
    </div>
  );
}

/* ───────── 만족화: 긴 목록에서 조건에 맞는 첫 숙소 ───────── */

const STAYS = [
  { n: "바람채 호텔", p: 72000, r: 4.6 },
  { n: "골목 게스트하우스", p: 38000, r: 3.7 },
  { n: "역앞 비즈니스", p: 55000, r: 4.2 },
  { n: "숲속 민박", p: 46000, r: 4.1 },
  { n: "강변 스테이", p: 49000, r: 4.4 },
  { n: "도심 캡슐", p: 29000, r: 3.9 },
  { n: "언덕 펜션", p: 61000, r: 4.7 },
  { n: "햇살 모텔", p: 42000, r: 4.3 },
  { n: "항구 여관", p: 35000, r: 4.0 },
  { n: "정원 하우스", p: 50000, r: 4.8 },
  { n: "기차역 호스텔", p: 31000, r: 4.5 },
  { n: "공원 레지던스", p: 58000, r: 4.5 },
];
const OK = (s: (typeof STAYS)[number]) => s.p <= 50000 && s.r >= 4.0;
const SORTS = {
  rec: (a: (typeof STAYS)[number], b: (typeof STAYS)[number]) => STAYS.indexOf(a) - STAYS.indexOf(b),
  price: (a: (typeof STAYS)[number], b: (typeof STAYS)[number]) => a.p - b.p,
  rating: (a: (typeof STAYS)[number], b: (typeof STAYS)[number]) => b.r - a.r || a.p - b.p,
};

export function Satisficing() {
  const [sort, setSort] = useState<keyof typeof SORTS>("rec");
  const [msg, setMsg] = useState("");
  const list = [...STAYS].sort(SORTS[sort]);
  const fits = STAYS.filter(OK);
  const cheapest = [...fits].sort(SORTS.price)[0];
  const best = [...fits].sort(SORTS.rating)[0];

  const choose = (s: (typeof STAYS)[number]) => {
    const pos = list.indexOf(s) + 1;
    if (!OK(s)) return setMsg(`'${s.n}'은 조건에 안 맞아요(${won(s.p)} · ★${s.r.toFixed(1)}).`);
    const firstFit = list.find(OK) === s;
    setMsg(
      `'${s.n}'(목록 ${pos}번째)을 골랐어요. 조건에 맞는 곳은 모두 ${fits.length}곳 — 가장 싼 곳은 ${cheapest.n}(${won(cheapest.p)}), 평점이 가장 높은 곳은 ${best.n}(★${best.r.toFixed(1)})이에요. ${firstFit ? "조건을 채운 첫 숙소에서 멈췄어요 — 만족화예요." : "조건을 채운 첫 숙소보다 더 살펴봤어요."} 어디서 멈출지는 사람마다 달라요.`,
    );
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p className="text-sm font-bold">조건: 1박 5만 원 이하, 평점 4.0 이상인 숙소 하나를 고르세요.</p>
      <div className="mt-2">
        <Pills
          legend="정렬"
          value={sort}
          options={[
            { value: "rec", label: "추천순" },
            { value: "price", label: "낮은 가격순" },
            { value: "rating", label: "평점순" },
          ]}
          onChange={(v) => (setSort(v), setMsg(""))}
        />
      </div>
      <ul className="mt-3 space-y-1" aria-label={`숙소 ${STAYS.length}곳`}>
        {list.map((s) => (
          <li key={s.n}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-left text-sm hover:border-ink-muted"
              onClick={() => choose(s)}
            >
              <span className="min-w-0 truncate font-semibold">{s.n}</span>
              <span className="shrink-0 tabular-nums text-ink-muted">
                {won(s.p)} · ★{s.r.toFixed(1)}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Live className="mt-2 font-semibold">{msg}</Live>
      <p className={note}>NN/g는 정렬이 &lsquo;이만하면 된&rsquo; 보기를 맨 위로 올려 만족화하는 사용자를 돕는다고 써요. 정렬을 바꿔 다시 골라 보세요.</p>
    </div>
  );
}

/* ───────── 상호성 원리: 먼저 가입 요구 vs 먼저 가치 주기 ───────── */

function MockBox({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-4">
      <p className="text-xs font-bold text-ink-muted">레시피 앱 첫 화면 (체험용 그림 — 입력은 받지 않아요)</p>
      {children}
    </div>
  );
}
const fakeInput = "mt-1 h-9 rounded-lg border border-line bg-plate px-3 text-sm leading-9 text-ink-muted";
const fakeBtn = "mt-2 h-9 rounded-lg bg-accent text-center text-sm leading-9 font-bold text-accent-ink";

export function ReciprocityPrinciple() {
  return (
    <TwoRounds
      question="이 앱에 가입하고 싶은 마음이 얼마나 드나요? (1 = 전혀, 5 = 아주)"
      rounds={[
        {
          label: "먼저 가입 요구",
          body: () => (
            <MockBox>
              <p className="mt-2 text-base font-bold">가입해야 레시피를 볼 수 있어요</p>
              <div className={fakeInput}>이메일</div>
              <div className={fakeInput}>비밀번호</div>
              <div className={fakeBtn}>가입하고 레시피 보기</div>
            </MockBox>
          ),
        },
        {
          label: "먼저 가치 주기",
          body: () => (
            <MockBox>
              <p className="mt-2 text-base font-bold">10분 김치볶음밥</p>
              <ol className="mt-1 list-decimal space-y-0.5 pl-5 text-sm">
                <li>김치와 대파를 잘게 썰어요.</li>
                <li>기름에 대파를 볶다가 김치를 넣어요.</li>
                <li>밥을 넣고 간장 한 숟가락으로 마무리해요.</li>
              </ol>
              <div className="mt-3 rounded-lg bg-plate p-2 text-sm">이 레시피를 저장하고 싶다면 가입하세요.</div>
              <div className={fakeBtn}>가입하고 저장하기</div>
            </MockBox>
          ),
        },
      ]}
      summary={
        <p>
          NN/g는 무엇이든 요구하기 전에 먼저 주라고 써요. 다만 NN/g가 소개한 연구(Gamberini 외, 2007)에서는 내용을 먼저 본 쪽이 양식에 정보를 더 많이 적었지만, 양식을 제출할 가능성은 먼저 요구한 쪽이 더 높았어요 — &lsquo;먼저 주면 가입이 무조건 는다&rsquo;가 아니라 오래 가는 관계와 더 많은 정보 쪽에 이로워요. 점수 차이는 사람마다 다를 수 있어요.
        </p>
      }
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

function OneQuestion({ onDone }: { onDone: () => void }) {
  const [a, setA] = useState<string | null>(null);
  return (
    <div className="rounded-xl border border-line bg-surface p-4">
      <p className="text-xs font-bold text-ink-muted">고객 설문 (체험 — 답은 어디에도 보내지 않아요)</p>
      <div className="mt-2">
        <Pills
          legend="한 문항만 답해 주세요: 이 사전을 얼마나 자주 보나요?"
          value={a}
          options={["처음", "가끔", "자주"].map((x) => ({ value: x, label: x }))}
          onChange={(v) => {
            if (a === null) onDone();
            setA(v);
          }}
        />
      </div>
      {a !== null && (
        <div className="mt-3">
          <p className="text-sm font-semibold">고마워요! 몇 문항 더 이어서 답해 볼까요?</p>
          <div
            role="progressbar"
            aria-label="설문 진행"
            aria-valuemin={0}
            aria-valuemax={20}
            aria-valuenow={1}
            aria-valuetext="20문항 중 1문항 답함"
            className="mt-2 h-2 overflow-hidden rounded-full bg-plate"
          >
            <div className="h-full w-[5%] rounded-full bg-accent" />
          </div>
          <p className="mt-1 text-xs text-ink-muted">20문항 중 1문항 답함</p>
        </div>
      )}
    </div>
  );
}

export function CommitmentConsistency() {
  return (
    <TwoRounds
      question="설문을 계속할 마음이 얼마나 드나요? (1 = 전혀, 5 = 아주)"
      ready={(r) => r === 0}
      rounds={[
        {
          label: "큰 요청 먼저",
          body: () => (
            <div className="rounded-xl border border-line bg-surface p-4">
              <p className="text-xs font-bold text-ink-muted">고객 설문 (체험)</p>
              <p className="mt-2 text-base font-bold">설문 20문항(약 10분)에 답해 주실래요?</p>
              <div className={fakeBtn}>지금 시작하기</div>
            </div>
          ),
        },
        { label: "작은 약속 먼저", body: (onReady) => <OneQuestion onDone={onReady} /> },
      ]}
      summary={
        <p>
          NN/g는 처음 약속이 부담 적고 쉬울 때 다음 행동으로 이어지기 쉽다고 써요 — 23andMe가 짧은 설문 뒤 &lsquo;계속 답하기&rsquo;와 진행 막대를 보여 주는 것처럼. 반대로 이어 가지 않을 자유도 남겨 두어야 해요. 점수 차이는 사람마다 다를 수 있어요.
        </p>
      }
    />
  );
}
