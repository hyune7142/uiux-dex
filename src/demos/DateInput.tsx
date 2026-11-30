"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { panel, primaryBtn } from "./ui";

type Field = "y" | "m" | "d";
const FIELDS: { key: Field; width: string; auto: string }[] = [
  { key: "y", width: "w-20", auto: "bday-year" },
  { key: "m", width: "w-14", auto: "bday-month" },
  { key: "d", width: "w-14", auto: "bday-day" },
];
// 영어 글(terms-en/date-input)이 연 → 월 → 일 순서와 '1990 3 7' 예시를 쓰므로 칸 순서는 두 언어가 같다
const TEXT = {
  ko: {
    labels: { y: "연", m: "월", d: "일" },
    all: "생년월일을 입력해 주세요",
    missing: (labels: string[]) => `생년월일에 ${labels.join("·")}을 넣어 주세요`,
    year: "연은 4자리 숫자로 입력해 주세요 (예: 1990)",
    real: "실제로 있는 날짜를 입력해 주세요",
    past: "생년월일은 오늘보다 앞이어야 해요",
    saved: (y: number, m: number, d: number) => `${y}년 ${m}월 ${d}일로 저장했어요`,
    legend: "생년월일",
    hint: "예: 1990 3 7",
    error: "오류: ",
    submit: "확인",
  },
  en: {
    labels: { y: "Year", m: "Month", d: "Day" },
    all: "Enter your date of birth",
    missing: (labels: string[]) => `Date of birth must include a ${labels.join(" and ").toLowerCase()}`,
    year: "Enter the year as 4 digits (for example, 1990)",
    real: "Enter a date that actually exists",
    past: "Date of birth must be before today",
    saved: (y: number, m: number, d: number) => `Saved as ${new Date(y, m - 1, d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`,
    legend: "Date of birth",
    hint: "For example, 1990 3 7",
    error: "Error: ",
    submit: "Continue",
  },
};

/** GOV.UK 날짜 입력: fieldset + legend, 연·월·일 세 칸(inputmode numeric), 틀린 칸에만 aria-invalid와 오류 문장. */
export default function DateInput({ locale = "ko" }: { locale?: Locale }) {
  const t = TEXT[locale];
  const id = useId();
  const [v, setV] = useState<Record<Field, string>>({ y: "", m: "", d: "" });
  const [error, setError] = useState<{ text: string; fields: Field[] } | null>(null);
  const [saved, setSaved] = useState("");
  const refs = useRef<Partial<Record<Field, HTMLInputElement | null>>>({});

  const check = (): { text: string; fields: Field[] } | null => {
    const empty = FIELDS.filter((f) => !v[f.key].trim()).map((f) => f.key);
    if (empty.length === 3) return { text: t.all, fields: ["y", "m", "d"] };
    if (empty.length) return { text: t.missing(empty.map((k) => t.labels[k])), fields: empty };
    const [y, m, d] = (["y", "m", "d"] as Field[]).map((k) => Number(v[k]));
    if (!/^\d{4}$/.test(v.y.trim())) return { text: t.year, fields: ["y"] };
    const date = new Date(y, m - 1, d);
    if ([m, d].some(Number.isNaN) || date.getMonth() !== m - 1 || date.getDate() !== d)
      return { text: t.real, fields: ["m", "d"] };
    if (date > new Date()) return { text: t.past, fields: ["y", "m", "d"] };
    return null;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const err = check();
    setError(err);
    if (err) {
      setSaved("");
      refs.current[err.fields[0]]?.focus(); // 첫 번째 틀린 칸으로
    } else setSaved(t.saved(Number(v.y), Number(v.m), Number(v.d)));
  };

  return (
    <form noValidate onSubmit={onSubmit} className={`${panel} mx-auto max-w-sm`}>
      <fieldset aria-describedby={`${id}-hint${error ? ` ${id}-err` : ""}`}>
        <legend className="font-semibold">{t.legend}</legend>
        <p id={`${id}-hint`} className="mt-1 text-sm text-ink-muted">
          {t.hint}
        </p>
        {error && (
          <p id={`${id}-err`} className="mt-1 text-sm font-semibold text-ink">
            <span aria-hidden="true">⚠ </span>
            <span className="sr-only">{t.error}</span>
            {error.text}
          </p>
        )}
        <div className="mt-2 flex gap-3">
          {FIELDS.map((f) => (
            <div key={f.key}>
              <label htmlFor={`${id}-${f.key}`} className="block text-sm font-bold text-ink-muted">
                {t.labels[f.key]}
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
        {t.submit}
      </button>
      <p role="status" className="mt-2 min-h-5 text-sm text-ink-muted">
        {saved}
      </p>
    </form>
  );
}
