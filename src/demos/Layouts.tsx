"use client";

import { useId, useState } from "react";
import { panel, secondaryBtn } from "./ui";

/** 보기 둘 중 하나를 고르는 라디오 묶음(세그먼트 모양). */
export function Seg<T extends string>({ legend, options, value, onChange }: { legend: string; options: [T, string][]; value: T; onChange: (v: T) => void }) {
  const id = useId();
  return (
    <fieldset className="flex items-center gap-3">
      <legend className="sr-only">{legend}</legend>
      <span className="shrink-0 text-sm font-bold text-ink-muted" aria-hidden="true">
        {legend}
      </span>
      <div className="flex flex-1 rounded-xl bg-plate p-1">
        {options.map(([val, label]) => (
          <label
            key={val}
            className="flex h-9 flex-1 cursor-pointer items-center justify-center rounded-lg text-sm font-semibold text-ink-muted has-checked:bg-surface has-checked:text-ink has-checked:shadow has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
          >
            <input type="radio" name={id} className="sr-only" checked={value === val} onChange={() => onChange(val)} />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const SPOTS = [
  { name: "로고", where: "왼쪽 위", cls: "col-start-1 row-start-1 justify-self-start" },
  { name: "메뉴", where: "오른쪽 위", cls: "col-start-2 row-start-1 justify-self-end" },
  { name: "큰 제목", where: "왼쪽 아래", cls: "col-start-1 row-start-3 justify-self-start" },
  { name: "시작하기 버튼", where: "오른쪽 아래", cls: "col-start-2 row-start-3 justify-self-end" },
];

/** Z 패턴: 네 지점을 시선 순서대로 하나씩 밝힌다. 문서 순서 = 시선 순서. */
export function ZPattern() {
  const [step, setStep] = useState(-1);
  const [path, setPath] = useState(true);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="relative grid h-48 grid-cols-2 grid-rows-[auto_1fr_auto] gap-2 rounded-xl bg-plate p-3">
        {path && (
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full text-accent" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M12 14 L88 14 L12 86 L88 86" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
          </svg>
        )}
        {SPOTS.map((s, i) => (
          <div
            key={s.name}
            className={`${s.cls} relative flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-bold ${
              step === i ? "bg-accent text-accent-ink" : "bg-surface"
            }`}
          >
            <span className="tabular-nums">{i + 1}</span> {s.name}
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setStep((s) => (s + 1) % SPOTS.length)} className={secondaryBtn}>
          {step < 0 ? "시선 따라가기" : "다음 지점"}
        </button>
        <button type="button" aria-pressed={path} onClick={() => setPath(!path)} className={secondaryBtn}>
          Z 선 보기
        </button>
      </div>
      <p role="status" className="mt-2 min-h-5 text-sm text-ink-muted">
        {step >= 0 && `${step + 1} / 4 — ${SPOTS[step].where}: ${SPOTS[step].name}`}
      </p>
    </div>
  );
}

const ROWS = [
  { title: "사진으로 기록", body: "찍으면 날짜별로 정리돼요." },
  { title: "함께 쓰기", body: "가족과 같은 앨범을 나눠요." },
  { title: "어디서나", body: "휴대폰·컴퓨터에서 이어 봐요." },
];

/** 지그재그 레이아웃: 줄마다 그림·글의 좌우를 번갈아 바꾼다. 문서 순서는 모든 줄이 같다(글 → 그림). */
export function ZigzagLayout() {
  const [mode, setMode] = useState<"zigzag" | "aligned">("zigzag");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Seg
        legend="배치"
        value={mode}
        onChange={setMode}
        options={[
          ["zigzag", "지그재그"],
          ["aligned", "한쪽 정렬"],
        ]}
      />
      <ul aria-label="기능 소개" className="mt-3 space-y-2">
        {ROWS.map((r, i) => (
          <li key={r.title} className={`flex items-center gap-3 rounded-xl bg-plate p-2 ${mode === "zigzag" && i % 2 ? "" : "flex-row-reverse"}`}>
            <div className="min-w-0 flex-1 px-1">
              <h4 className="text-sm font-bold">{r.title}</h4>
              <p className="text-xs text-ink-muted">{r.body}</p>
            </div>
            <div aria-hidden="true" className="h-14 w-24 shrink-0 rounded-lg bg-accent-soft" />
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-ink-muted">한쪽 정렬로 바꿔 글만 위아래로 훑어 보세요. 그림이 장식이면 이쪽이 더 빨리 읽혀요.</p>
    </div>
  );
}

/** 스플릿 화면: 좌우 반반(브랜드 | 폼). 좁은 화면이면 위아래로 쌓고 브랜드 쪽은 낮은 띠로 줄인다. */
export function SplitScreen() {
  const id = useId();
  const [wide, setWide] = useState<"wide" | "narrow">("wide");
  const isWide = wide === "wide";
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Seg
        legend="화면 폭"
        value={wide}
        onChange={setWide}
        options={[
          ["wide", "넓은 화면"],
          ["narrow", "좁은 화면"],
        ]}
      />
      <div className={`mx-auto mt-3 grid overflow-hidden rounded-xl border border-line ${isWide ? "grid-cols-2" : "max-w-52 grid-cols-1"}`}>
        <div className={`flex flex-col justify-center bg-accent p-3 text-accent-ink ${isWide ? "min-h-44" : "min-h-14"}`}>
          <strong>모아</strong>
          {isWide && <span className="text-xs">사진을 한곳에 모아요</span>}
        </div>
        <div className="space-y-2 bg-surface p-3">
          <label htmlFor={`${id}-e`} className="block text-xs font-bold text-ink-muted">
            이메일
          </label>
          <input id={`${id}-e`} type="email" className="h-9 w-full rounded-lg border border-line bg-surface px-2 text-sm" />
          <button type="button" className="h-9 w-full rounded-lg bg-accent text-sm font-semibold text-accent-ink">
            로그인
          </button>
        </div>
      </div>
    </div>
  );
}
