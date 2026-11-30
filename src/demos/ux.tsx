"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

// UX 원리 체험들이 함께 쓰는 작은 조각(선택 상자, 알약 라디오, 1~5 점수, 시간 표시)

export const sec = (ms: number) => `${(ms / 1000).toFixed(2)}초`;
export const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;

/** native <select> + 위쪽 라벨 (모션 놀이터와 같은 모양) */
export function Pick<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-bold text-ink-muted">
        {label}
      </label>
      <select
        id={id}
        value={String(value)}
        onChange={(e) => {
          const o = options.find((x) => String(x.value) === e.target.value);
          if (o) onChange(o.value);
        }}
        className="mt-1 h-10 max-w-full rounded-xl border border-line bg-surface px-3 text-sm font-semibold text-ink"
      >
        {options.map((o) => (
          <option key={String(o.value)} value={String(o.value)}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/** 알약 모양 라디오 묶음(화살표 키로 이동하는 진짜 라디오) */
export function Pills<T extends string | number>({
  legend,
  value,
  options,
  onChange,
}: {
  legend: string;
  value: T | null;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  const name = useId();
  return (
    <fieldset>
      <legend className="text-sm font-bold">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-1 rounded-xl bg-plate p-1">
        {options.map((o) => (
          <label
            key={String(o.value)}
            className="flex min-h-10 flex-1 cursor-pointer items-center justify-center rounded-lg px-2 text-center text-sm font-semibold text-ink-muted has-checked:bg-surface has-checked:text-ink has-checked:shadow has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
          >
            <input
              type="radio"
              name={name}
              className="sr-only"
              checked={value === o.value}
              onChange={() => onChange(o.value)}
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** 1~5 점수 */
export function Scale({ legend, value, onChange }: { legend: string; value: number | null; onChange: (v: number) => void }) {
  return (
    <Pills
      legend={legend}
      value={value}
      options={[1, 2, 3, 4, 5].map((n) => ({ value: n, label: String(n) }))}
      onChange={onChange}
    />
  );
}

/** 결과가 바뀌면 화면 낭독기에 알리는 줄 */
export function Live({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p role="status" className={`min-h-5 text-sm ${className}`}>
      {children}
    </p>
  );
}

/** 단계가 바뀌어 누른 버튼이 사라질 때, 다음 할 일로 초점을 옮긴다(처음 열 때는 옮기지 않음) */
export function useFocusOnChange<T>(dep: T) {
  const ref = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) return void (first.current = false);
    ref.current?.focus();
  }, [dep]);
  return ref;
}

/** 정해진 시간 뒤 한 번 부르는 타이머(화면을 닫으면 정리) */
export function useTimers() {
  const ids = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => ids.current.forEach(clearTimeout), []);
  return {
    after(ms: number, fn: () => void) {
      ids.current.push(setTimeout(fn, ms));
    },
    clear() {
      ids.current.forEach(clearTimeout);
      ids.current = [];
    },
  };
}
