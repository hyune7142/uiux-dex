"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { panel, primaryBtn } from "./ui";

type Field = "y" | "m" | "d";
const FIELDS: { key: Field; label: string; width: string; auto: string }[] = [
  { key: "y", label: "연", width: "w-20", auto: "bday-year" },
  { key: "m", label: "월", width: "w-14", auto: "bday-month" },
  { key: "d", label: "일", width: "w-14", auto: "bday-day" },
];

/** GOV.UK 날짜 입력: fieldset + legend, 연·월·일 세 칸(inputmode numeric), 틀린 칸에만 aria-invalid와 오류 문장. */
export default function DateInput() {
  const id = useId();
  const [v, setV] = useState<Record<Field, string>>({ y: "", m: "", d: "" });
  const [error, setError] = useState<{ text: string; fields: Field[] } | null>(null);
  const [saved, setSaved] = useState("");
  const refs = useRef<Partial<Record<Field, HTMLInputElement | null>>>({});

  const check = (): { text: string; fields: Field[] } | null => {
    const empty = FIELDS.filter((f) => !v[f.key].trim()).map((f) => f.key);
    if (empty.length === 3) return { text: "생년월일을 입력해 주세요", fields: ["y", "m", "d"] };
    if (empty.length) return { text: `생년월일에 ${empty.map((k) => FIELDS.find((f) => f.key === k)!.label).join("·")}을 넣어 주세요`, fields: empty };
    const [y, m, d] = (["y", "m", "d"] as Field[]).map((k) => Number(v[k]));
    if (!/^\d{4}$/.test(v.y.trim())) return { text: "연은 4자리 숫자로 입력해 주세요 (예: 1990)", fields: ["y"] };
    const date = new Date(y, m - 1, d);
    if ([m, d].some(Number.isNaN) || date.getMonth() !== m - 1 || date.getDate() !== d)
      return { text: "실제로 있는 날짜를 입력해 주세요", fields: ["m", "d"] };
    if (date > new Date()) return { text: "생년월일은 오늘보다 앞이어야 해요", fields: ["y", "m", "d"] };
    return null;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const err = check();
    setError(err);
    if (err) {
      setSaved("");
      refs.current[err.fields[0]]?.focus(); // 첫 번째 틀린 칸으로
    } else setSaved(`${Number(v.y)}년 ${Number(v.m)}월 ${Number(v.d)}일로 저장했어요`);
  };

  return (
    <form noValidate onSubmit={onSubmit} className={`${panel} mx-auto max-w-sm`}>
      <fieldset aria-describedby={`${id}-hint${error ? ` ${id}-err` : ""}`}>
        <legend className="font-semibold">생년월일</legend>
        <p id={`${id}-hint`} className="mt-1 text-sm text-ink-muted">
          예: 1990 3 7
        </p>
        {error && (
          <p id={`${id}-err`} className="mt-1 text-sm font-semibold text-ink">
            <span aria-hidden="true">⚠ </span>
            <span className="sr-only">오류: </span>
            {error.text}
          </p>
        )}
        <div className="mt-2 flex gap-3">
          {FIELDS.map((f) => (
            <div key={f.key}>
              <label htmlFor={`${id}-${f.key}`} className="block text-sm font-bold text-ink-muted">
                {f.label}
              </label>
              <input
                ref={(el) => {
                  refs.current[f.key] = el;
                }}
                id={`${id}-${f.key}`}
                type="text"
                inputMode="numeric"
                autoComplete={f.auto}
                maxLength={f.key === "y" ? 4 : 2}
                value={v[f.key]}
                aria-invalid={error?.fields.includes(f.key) || undefined}
                onChange={(e) => setV({ ...v, [f.key]: e.target.value.replace(/\D/g, "") })}
                className={`mt-1 h-11 ${f.width} rounded-xl border border-line bg-surface px-3 text-base tabular-nums text-ink focus:border-accent aria-invalid:border-2 aria-invalid:border-ink`}
              />
            </div>
          ))}
        </div>
      </fieldset>
      <button type="submit" className={`${primaryBtn} mt-4`}>
        확인
      </button>
      <p role="status" className="mt-2 min-h-5 text-sm text-ink-muted">
        {saved}
      </p>
    </form>
  );
}
