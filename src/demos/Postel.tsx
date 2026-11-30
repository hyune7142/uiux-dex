"use client";

import { useId, useState, type FormEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { Live, Pills } from "./ux";
import { panel, primaryBtn, secondaryBtn } from "./ui";

/** 너그럽게 받기: 띄어쓰기·하이픈·대시·괄호·점을 빼고 +82는 0으로 바꿔 010 휴대폰 번호 11자리면 숫자만 돌려준다 */
export function normalizePhone(input: string): string | null {
  let d = input.replace(/[\s\-‐‑–—().]/g, "");
  if (d.startsWith("+82")) d = "0" + d.slice(3).replace(/^0/, "");
  return /^010\d{8}$/.test(d) ? d : null;
}

/** 엄격하게 받기: 010-0000-0000 한 형식만 */
export const strictPhone = (input: string) => (/^010-\d{4}-\d{4}$/.test(input) ? input.replaceAll("-", "") : null);

// 영어 화면은 미국식 10자리 번호로 같은 원리를 보여 준다(+1은 떼고, 엄격하게는 555-123-4567 한 형식만)
const POSTEL_TEXT = {
  ko: {
    samples: ["010 1234 5678", "(010)1234-5678", "+82 10-1234-5678", "01012345678"],
    liberalFn: normalizePhone,
    strictFn: strictPhone,
    liberalErr: "010으로 시작하는 휴대폰 번호 11자리를 적어 주세요.",
    strictErr: "010-0000-0000 형식(하이픈 포함)으로 적어 주세요.",
    saved: (out: string) => `저장했어요 — 서버로 보내는 값: ${out}`,
    legend: "입력을 어떻게 받나요?",
    liberal: "너그럽게 (포스텔)",
    strict: "엄격하게",
    tryIt: "여러 모양으로 넣어 보세요",
    label: "휴대폰 번호",
    save: "저장",
    note: "받는 쪽(칸)은 너그럽게, 보내는 쪽(저장 값)은 숫자 11자리 한 모양으로. 칸에 친 글자는 바꾸지 않아요 — GOV.UK는 바꿔 보여 주면 헷갈려하는 사용자가 있었다고 해요. 이 사전의 체험.",
  },
  en: {
    samples: ["555 123 4567", "(555)123-4567", "+1 555-123-4567", "5551234567"],
    liberalFn: (input: string) => {
      const d = input.replace(/[\s\-‐‑–—().]/g, "").replace(/^\+1/, "");
      return /^\d{10}$/.test(d) ? d : null;
    },
    strictFn: (input: string) => (/^\d{3}-\d{3}-\d{4}$/.test(input) ? input.replaceAll("-", "") : null),
    liberalErr: "Enter a 10-digit phone number.",
    strictErr: "Enter it in the format 555-123-4567 (with hyphens).",
    saved: (out: string) => `Saved — value sent to the server: ${out}`,
    legend: "How is the input accepted?",
    liberal: "Liberally (Postel)",
    strict: "Strictly",
    tryIt: "Try entering it in different forms",
    label: "Phone number",
    save: "Save",
    note: "The accepting side (the field) is liberal; the sending side (the saved value) is one form, 10 digits. What you typed in the field isn't changed — GOV.UK says some users were confused when it was shown back in a different form. This dictionary's demo.",
  },
};

export function PostelsLaw({ locale = "ko" }: { locale?: Locale }) {
  const tx = POSTEL_TEXT[locale];
  const id = useId();
  const [mode, setMode] = useState<"liberal" | "strict">("liberal");
  const [v, setV] = useState("");
  const [err, setErr] = useState("");
  const [saved, setSaved] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const out = mode === "liberal" ? tx.liberalFn(v) : tx.strictFn(v);
    setErr(out ? "" : mode === "liberal" ? tx.liberalErr : tx.strictErr);
    setSaved(out ? tx.saved(out) : "");
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={tx.legend}
        value={mode}
        options={[
          { value: "liberal", label: tx.liberal },
          { value: "strict", label: tx.strict },
        ]}
        onChange={(m) => {
          setMode(m);
          setErr("");
          setSaved("");
        }}
      />
      <p className="mt-3 text-sm text-ink-muted">{tx.tryIt}</p>
      <div className="mt-1 flex flex-wrap gap-2">
        {tx.samples.map((s) => (
          <button key={s} type="button" className={`${secondaryBtn} h-8 px-3 text-xs`} onClick={() => setV(s)}>
            {s}
          </button>
        ))}
      </div>
      <form className="mt-3" onSubmit={submit} noValidate>
        <label htmlFor={`${id}-tel`} className="text-sm font-bold">
          {tx.label}
        </label>
        <input
          id={`${id}-tel`}
          type="tel"
          autoComplete="tel"
          value={v}
          onChange={(e) => setV(e.target.value)}
          aria-invalid={!!err || undefined}
          aria-describedby={err ? `${id}-err` : undefined}
          className={`mt-1 block h-10 w-full rounded-lg border bg-surface px-3 text-sm ${err ? "border-[#d73a49]" : "border-line"}`}
        />
        {err && (
          <p id={`${id}-err`} className="mt-1 text-sm font-semibold text-[#c0283a] dark:text-[#ff8a96]">
            {err}
          </p>
        )}
        <button type="submit" className={`${primaryBtn} mt-3`}>
          {tx.save}
        </button>
      </form>
      <Live className="mt-2">{saved}</Live>
      <p className="mt-2 text-xs text-ink-muted">{tx.note}</p>
    </div>
  );
}
