"use client";

import { useId, useState } from "react";
import { panel } from "./ui";

const MAX = 10;

/** 라벨·칸·도움말·글자 수·오류를 묶은 텍스트 필드. 떠날 때 검사하고 aria-invalid·aria-describedby로 알린다. */
export default function TextField() {
  const id = useId();
  const [v, setV] = useState("");
  const [touched, setTouched] = useState(false);
  const error = touched && v.trim().length < 2;

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <label htmlFor={id} className="block text-sm font-bold">
        닉네임
      </label>
      <input
        id={id}
        value={v}
        maxLength={MAX}
        autoComplete="nickname"
        aria-invalid={error}
        aria-describedby={`${id}-help ${error ? `${id}-err` : ""}`.trim()}
        onChange={(e) => setV(e.target.value)}
        onBlur={() => setTouched(true)}
        className="mt-1 h-11 w-full rounded-xl border border-line bg-surface px-3 text-sm text-ink focus:border-accent aria-invalid:border-2 aria-invalid:border-ink"
      />
      <div className="mt-1 flex justify-between text-xs text-ink-muted">
        <span id={`${id}-help`}>2~10자, 다른 사람에게 보여요.</span>
        <span className="tabular-nums" aria-hidden="true">
          {v.length}/{MAX}
        </span>
      </div>
      {error && (
        <p id={`${id}-err`} className="mt-1 text-xs font-bold text-ink">
          <span aria-hidden="true">⚠ </span>2자 이상 입력해 주세요.
        </p>
      )}
      <p className="mt-3 text-xs text-ink-muted">한 글자만 치고 Tab으로 칸을 떠나 보세요.</p>
    </div>
  );
}
