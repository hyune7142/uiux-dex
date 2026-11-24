"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { Live, Pick, sec, useFocusOnChange, useTimers } from "./ux";
import { panel, primaryBtn } from "./ui";

const shuffle = <T,>(a: T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

// 지금 시각(ms). 누를 때만 부른다.
const now = () => performance.now();

const FRUITS = ["사과", "배", "포도", "귤", "감", "키위", "망고", "수박", "참외", "딸기", "자두", "복숭아", "체리", "레몬", "바나나", "석류"];

/**
 * 힉의 법칙 체험: 보기 수(2·4·8·16)를 고르고 '시작'을 누르면 찾을 과일이 나온다.
 * 그 과일 버튼을 누르기까지 걸린 시간을 보기 수별로 남겨 비교한다.
 */
export function HicksLaw() {
  const [n, setN] = useState(4);
  const [round, setRound] = useState<{ target: string; options: string[] } | null>(null);
  const [results, setResults] = useState<Record<number, number>>({});
  const [msg, setMsg] = useState("");
  const t0 = useRef(0);
  const box = useFocusOnChange(round?.target ?? "");

  const start = () => {
    const options = shuffle(FRUITS.slice(0, n));
    setRound({ target: options[Math.floor(Math.random() * n)], options });
    setMsg("");
    t0.current = now();
  };
  const pick = (f: string) => {
    if (!round) return;
    if (f !== round.target) {
      setMsg(`'${f}'가 아니에요. '${round.target}'를 찾아 누르세요.`);
      return;
    }
    const ms = now() - t0.current;
    setResults((r) => ({ ...r, [n]: ms }));
    setMsg(`보기 ${n}개에서 ${sec(ms)} 걸렸어요.`);
    setRound(null);
  };

  return (
    <div className={`${panel} mx-auto max-w-lg`}>
      <div className="flex flex-wrap items-end gap-3">
        <Pick
          label="보기 수"
          value={n}
          options={[2, 4, 8, 16].map((v) => ({ value: v, label: `${v}개` }))}
          onChange={(v) => {
            setN(v);
            setRound(null);
          }}
        />
        <button type="button" className={primaryBtn} onClick={start}>
          {round ? "다시 시작" : "시작"}
        </button>
      </div>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {round ? (
          <>
            <p className="text-base font-bold">
              <span className="text-accent">{round.target}</span>를 찾아 누르세요
            </p>
            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {round.options.map((f) => (
                <button key={f} type="button" className="h-10 rounded-lg border border-line bg-surface text-sm font-semibold text-ink hover:border-ink-muted" onClick={() => pick(f)}>
                  {f}
                </button>
              ))}
            </div>
          </>
        ) : (
          <p className="text-sm text-ink-muted">보기 수를 고르고 시작을 누르면 찾을 과일이 나와요. 2개와 16개를 번갈아 해 보세요.</p>
        )}
      </div>
      <Live className="mt-2 font-semibold">{msg}</Live>
      {Object.keys(results).length > 0 && (
        <dl className="mt-2 grid grid-cols-4 gap-1.5 text-center" aria-label="보기 수별 걸린 시간">
          {[2, 4, 8, 16].map((k) => (
            <div key={k} className="rounded-lg bg-plate p-2">
              <dt className="text-xs text-ink-muted">{k}개</dt>
              <dd className="text-sm font-bold tabular-nums">{results[k] ? sec(results[k]) : "—"}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="mt-2 text-xs text-ink-muted">
        보기가 2배가 될 때마다 시간이 한 칸씩 늘어나는 게 힉의 법칙이에요. 여기선 위치가 매번 바뀌어 찾는 시간도 섞여요 — 원전 실험은 이미 익힌 보기로 잽니다.
      </p>
    </div>
  );
}

const SIZES = [
  { value: 24, label: "작게 (24px)" },
  { value: 48, label: "보통 (48px)" },
  { value: 96, label: "크게 (96px)" },
];
const DISTANCES = [
  { value: "near", label: "가깝게" },
  { value: "far", label: "멀게" },
] as const;

/**
 * 피츠의 법칙 체험: 목표 크기·거리를 고르고 '출발'을 누른 뒤 목표를 누르기까지의 시간을 잰다.
 */
export function FittsLaw() {
  const [size, setSize] = useState(48);
  const [dist, setDist] = useState<"near" | "far">("far");
  const [armed, setArmed] = useState(false);
  const [results, setResults] = useState<{ key: string; ms: number }[]>([]);
  const t0 = useRef(0);
  const label = `${SIZES.find((s) => s.value === size)!.label.split(" ")[0]} · ${dist === "near" ? "가깝게" : "멀게"}`;

  const hit = () => {
    if (!armed) return;
    const ms = now() - t0.current;
    setArmed(false);
    setResults((r) => [{ key: label, ms }, ...r.filter((x) => x.key !== label)].slice(0, 6));
  };

  return (
    <div className={`${panel} mx-auto max-w-lg`}>
      <div className="flex flex-wrap items-end gap-3">
        <Pick label="목표 크기" value={size} options={SIZES} onChange={(v) => (setSize(v), setArmed(false))} />
        <Pick label="거리" value={dist} options={[...DISTANCES]} onChange={(v) => (setDist(v), setArmed(false))} />
      </div>
      <div className="relative mt-3 h-36 overflow-hidden rounded-xl bg-plate">
        <button
          type="button"
          className="absolute top-1/2 left-2 h-12 -translate-y-1/2 rounded-xl bg-accent px-3 text-sm font-semibold text-accent-ink"
          onClick={() => {
            t0.current = now();
            setArmed(true);
          }}
        >
          출발
        </button>
        <button
          type="button"
          aria-label="목표"
          disabled={!armed}
          onClick={hit}
          style={{ width: size, height: size, ...(dist === "near" ? { left: 96 } : { right: 8 }) }}
          className="absolute top-1/2 -translate-y-1/2 rounded-full border-2 border-accent bg-accent-soft disabled:border-line disabled:bg-surface"
        />
      </div>
      <Live className="mt-2 font-semibold">
        {armed ? "목표(동그라미)를 누르세요!" : results[0] ? `${results[0].key}: ${sec(results[0].ms)}` : "출발을 누른 뒤 동그라미를 누르세요."}
      </Live>
      {results.length > 1 && (
        <ul className="mt-1 grid grid-cols-2 gap-1.5 text-sm sm:grid-cols-3" aria-label="최근 기록">
          {results.map((r) => (
            <li key={r.key} className="rounded-lg bg-plate px-2 py-1.5">
              <span className="text-ink-muted">{r.key}</span> <b className="tabular-nums">{sec(r.ms)}</b>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-2 text-xs text-ink-muted">
        작고 먼 목표일수록 오래 걸려요. 피츠의 법칙은 마우스·손가락 조작의 법칙이라, 키보드로는 거리 대신 Tab 횟수가 시간을 좌우해요.
      </p>
    </div>
  );
}

const LAYOUTS = [
  { value: "familiar", label: "익숙한 배치" },
  { value: "novel", label: "낯선 배치" },
] as const;

/** 제이콥의 법칙 체험: 같은 쇼핑몰 머리말을 익숙한/낯선 배치로 바꿔 '장바구니'를 찾는 시간을 잰다. */
export function JakobsLaw() {
  const [layout, setLayout] = useState<"familiar" | "novel">("familiar");
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<Partial<Record<"familiar" | "novel", number>>>({});
  const [msg, setMsg] = useState("");
  const t0 = useRef(0);
  const box = useFocusOnChange(running);

  const done = () => {
    if (!running) return;
    const ms = now() - t0.current;
    setResults((r) => ({ ...r, [layout]: ms }));
    setRunning(false);
    setMsg(`${layout === "familiar" ? "익숙한" : "낯선"} 배치: ${sec(ms)}`);
  };
  const miss = () => running && setMsg("그건 장바구니가 아니에요.");
  const item = "h-9 rounded-lg px-2 text-sm font-semibold text-ink hover:bg-plate";

  return (
    <div className={`${panel} mx-auto max-w-lg`}>
      <div className="flex flex-wrap items-end gap-3">
        <Pick label="배치" value={layout} options={[...LAYOUTS]} onChange={(v) => (setLayout(v), setRunning(false))} />
        <button
          type="button"
          className={primaryBtn}
          onClick={() => {
            setRunning(true);
            setMsg("");
            t0.current = now();
          }}
        >
          시작
        </button>
      </div>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        <p className="text-base font-bold">{running ? "장바구니를 열어 보세요" : "시작을 누르면 장바구니를 찾는 시간을 재요"}</p>
        {running && (
          <div className="mt-2 rounded-xl border border-line bg-surface">
            {layout === "familiar" ? (
              <div className="flex items-center gap-1 p-2">
                <button type="button" className={`${item} font-extrabold`} onClick={miss}>
                  모아샵
                </button>
                <span className="mx-1 h-9 flex-1 rounded-lg bg-plate px-3 text-sm leading-9 text-ink-muted">검색</span>
                <button type="button" className={item} onClick={miss}>
                  로그인
                </button>
                <button type="button" className={item} onClick={done}>
                  🛒 장바구니
                </button>
              </div>
            ) : (
              <div className="p-2">
                <div className="flex items-center gap-1">
                  <button type="button" className={item} onClick={miss}>
                    회원
                  </button>
                  <button type="button" className={item} onClick={miss}>
                    ◇ 소식
                  </button>
                  <span className="flex-1" />
                  <button type="button" className={`${item} font-extrabold`} onClick={miss}>
                    모아샵
                  </button>
                </div>
                <div className="mt-6 flex items-center gap-1 border-t border-line pt-2">
                  <button type="button" className={item} onClick={miss}>
                    ◎ 찜
                  </button>
                  <button type="button" className={item} onClick={done}>
                    ▣ 담은 상품
                  </button>
                  <button type="button" className={item} onClick={miss}>
                    △ 둘러보기
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      <Live className="mt-2 font-semibold">{msg}</Live>
      {(results.familiar || results.novel) && (
        <dl className="mt-1 grid grid-cols-2 gap-1.5 text-center">
          {LAYOUTS.map((l) => (
            <div key={l.value} className="rounded-lg bg-plate p-2">
              <dt className="text-xs text-ink-muted">{l.label}</dt>
              <dd className="text-sm font-bold tabular-nums">{results[l.value] ? sec(results[l.value]!) : "—"}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="mt-2 text-xs text-ink-muted">
        낯선 배치는 장바구니가 아래쪽에 &lsquo;담은 상품&rsquo;이라는 다른 이름으로 숨어 있어요. 사람들은 다른 사이트에서 익힌 자리(오른쪽 위)부터 찾아요.
      </p>
    </div>
  );
}

const NUMBERS = { plain: "5829174630", chunked: "7314082596" };
const chunk = (s: string) => `${s.slice(0, 3)}-${s.slice(3, 7)}-${s.slice(7)}`;

/** 밀러의 법칙(청킹) 체험: 10자리 숫자를 붙여서/끊어서 3초 보여 주고, 기억나는 대로 적게 해 맞은 자리 수를 비교한다. */
export function MillersLaw() {
  const [mode, setMode] = useState<"plain" | "chunked">("plain");
  const [step, setStep] = useState<"idle" | "show" | "recall">("idle");
  const [text, setText] = useState("");
  const [scores, setScores] = useState<Partial<Record<"plain" | "chunked", number>>>({});
  const timers = useTimers();
  const box = useFocusOnChange(step);
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  const answer = NUMBERS[mode];

  const show = () => {
    timers.clear();
    setText("");
    setStep("show");
    timers.after(3000, () => setStep("recall"));
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const d = text.replace(/\D/g, "");
    if (!d) return input.current?.focus();
    const ok = [...answer].filter((c, i) => d[i] === c).length;
    setScores((s) => ({ ...s, [mode]: ok }));
    setStep("idle");
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex flex-wrap items-end gap-3">
        <Pick
          label="보여 주는 방식"
          value={mode}
          options={[
            { value: "plain", label: "붙여서 (10자리)" },
            { value: "chunked", label: "끊어서 (3·4·3)" },
          ]}
          onChange={(v) => (timers.clear(), setMode(v), setStep("idle"))}
        />
        <button type="button" className={primaryBtn} onClick={show} disabled={step === "show"}>
          3초 보기
        </button>
      </div>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {step === "show" && (
          <p className="rounded-xl bg-plate py-4 text-center text-3xl font-extrabold tracking-wider tabular-nums" aria-live="polite">
            {mode === "plain" ? answer : chunk(answer)}
          </p>
        )}
        {step === "recall" && (
          <form onSubmit={submit}>
            <label htmlFor={id} className="block text-base font-bold">
              방금 본 숫자를 기억나는 대로 적어 보세요
            </label>
            <div className="mt-2 flex gap-2">
              <input
                ref={input}
                id={id}
                inputMode="numeric"
                autoComplete="off"
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="h-10 min-w-0 flex-1 rounded-xl border border-line bg-surface px-3 text-sm text-ink"
              />
              <button type="submit" className={primaryBtn}>
                확인
              </button>
            </div>
          </form>
        )}
        {step === "idle" && <p className="text-sm text-ink-muted">방식을 고르고 3초 보기를 누르세요. 두 방식을 다 해 보고 비교해요.</p>}
      </div>
      {(scores.plain !== undefined || scores.chunked !== undefined) && (
        <dl className="mt-3 grid grid-cols-2 gap-1.5 text-center" aria-label="맞은 자리 수">
          {(["plain", "chunked"] as const).map((k) => (
            <div key={k} className="rounded-lg bg-plate p-2">
              <dt className="text-xs text-ink-muted">{k === "plain" ? "붙여서" : "끊어서"}</dt>
              <dd className="text-lg font-bold tabular-nums">{scores[k] !== undefined ? `${scores[k]} / 10` : "—"}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="mt-2 text-xs text-ink-muted">
        숫자 10개는 기억하기 벅차지만, 덩어리 3개로 끊으면 훨씬 쉬워져요. 핵심은 &lsquo;7개&rsquo;가 아니라 덩어리로 묶기(청킹)예요.
      </p>
    </div>
  );
}

const DELAYS = [100, 400, 1000, 3000];
const FEEL: Record<number, string> = {
  100: "0.1초 — 즉시 반응한다고 느껴요.",
  400: "0.4초 — 흐름이 끊기지 않아요(도허티 임계).",
  1000: "1초 — 멈칫하지만 생각은 이어져요.",
  3000: "3초 — 기다린다고 느껴요. 기다림 표시가 필요해요.",
};

/** 도허티 임계 체험: 응답 지연(100/400/1000/3000ms)을 골라 검색 버튼을 눌러 보며 체감 차이를 느낀다. */
export function DohertyThreshold() {
  const [delay, setDelay] = useState(400);
  const [state, setState] = useState<"idle" | "wait" | "slow" | "done">("idle");
  const [took, setTook] = useState(0);
  const timers = useTimers();

  const search = () => {
    timers.clear();
    const t0 = now();
    setState("wait");
    // 1초가 넘으면 그때 '불러오는 중'을 보인다(빠른 응답에서 깜빡이지 않게)
    if (delay > 1000) timers.after(1000, () => setState("slow"));
    timers.after(delay, () => {
      setTook(now() - t0);
      setState("done");
    });
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex flex-wrap items-end gap-3">
        <Pick
          label="응답 지연"
          value={delay}
          options={DELAYS.map((d) => ({ value: d, label: d < 1000 ? `${d}ms` : `${d / 1000}초` }))}
          onChange={(v) => (timers.clear(), setDelay(v), setState("idle"))}
        />
        <button type="button" className={primaryBtn} onClick={search}>
          &lsquo;우산&rsquo; 검색
        </button>
      </div>
      <div className="mt-3 min-h-28 rounded-xl bg-plate p-3" aria-busy={state === "wait" || state === "slow"}>
        {state === "slow" && <p className="text-sm font-semibold text-ink-muted">불러오는 중…</p>}
        {state === "done" && (
          <ul className="space-y-1.5 text-sm font-semibold">
            <li>접이식 우산</li>
            <li>장우산</li>
            <li>우산 꽂이</li>
          </ul>
        )}
        {state === "idle" && <p className="text-sm text-ink-muted">지연을 바꿔 가며 검색을 여러 번 눌러 보세요.</p>}
      </div>
      <Live className="mt-2 font-semibold">{state === "done" ? `결과 3개 · 응답 ${sec(took)}` : ""}</Live>
      <p className="mt-1 text-sm text-ink-muted">{FEEL[delay]}</p>
    </div>
  );
}
