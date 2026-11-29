"use client";

import { useId, useState, type FormEvent } from "react";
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

const SAMPLES = ["010 1234 5678", "(010)1234-5678", "+82 10-1234-5678", "01012345678"];

export function PostelsLaw() {
  const id = useId();
  const [mode, setMode] = useState<"liberal" | "strict">("liberal");
  const [v, setV] = useState("");
  const [err, setErr] = useState("");
  const [saved, setSaved] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const out = mode === "liberal" ? normalizePhone(v) : strictPhone(v);
    setErr(out ? "" : mode === "liberal" ? "010으로 시작하는 휴대폰 번호 11자리를 적어 주세요." : "010-0000-0000 형식(하이픈 포함)으로 적어 주세요.");
    setSaved(out ? `저장했어요 — 서버로 보내는 값: ${out}` : "");
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend="입력을 어떻게 받나요?"
        value={mode}
        options={[
          { value: "liberal", label: "너그럽게 (포스텔)" },
          { value: "strict", label: "엄격하게" },
        ]}
        onChange={(m) => {
          setMode(m);
          setErr("");
          setSaved("");
        }}
      />
      <p className="mt-3 text-sm text-ink-muted">여러 모양으로 넣어 보세요</p>
      <div className="mt-1 flex flex-wrap gap-2">
        {SAMPLES.map((s) => (
          <button key={s} type="button" className={`${secondaryBtn} h-8 px-3 text-xs`} onClick={() => setV(s)}>
            {s}
          </button>
        ))}
      </div>
      <form className="mt-3" onSubmit={submit} noValidate>
        <label htmlFor={`${id}-tel`} className="text-sm font-bold">
          휴대폰 번호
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
          저장
        </button>
      </form>
      <Live className="mt-2">{saved}</Live>
      <p className="mt-2 text-xs text-ink-muted">
        받는 쪽(칸)은 너그럽게, 보내는 쪽(저장 값)은 숫자 11자리 한 모양으로. 칸에 친 글자는 바꾸지 않아요 — GOV.UK는 바꿔 보여 주면 헷갈려하는 사용자가 있었다고 해요. 이 사전의 체험.
      </p>
    </div>
  );
}
