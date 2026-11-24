"use client";

import { useId, useState } from "react";
import { panel } from "./ui";

const field =
  "mt-1 h-11 w-full rounded-xl border border-line bg-surface px-3 text-sm text-ink placeholder:text-ink-muted focus:border-accent";

/** 플레이스홀더만 있는 칸과 라벨 + 형식 예시 칸을 나란히: 치는 순간 무엇이 사라지는지 직접 본다. */
export default function Placeholder() {
  const id = useId();
  const [a, setA] = useState("");
  const [b, setB] = useState("");

  return (
    <div className={`${panel} mx-auto grid max-w-md gap-4`}>
      <div>
        <p className="text-xs font-bold text-ink-muted">❌ 플레이스홀더로 이름까지</p>
        <input
          aria-label="휴대폰 번호"
          placeholder="휴대폰 번호 (- 없이)"
          value={a}
          onChange={(e) => setA(e.target.value)}
          inputMode="numeric"
          className={field}
        />
        <p className="mt-1 text-xs text-ink-muted" aria-live="polite">
          {a ? "무엇을 넣는 칸이었는지, '-'를 넣어야 했는지 이제 보이지 않아요." : "한 글자 쳐 보세요."}
        </p>
      </div>
      <div>
        <p className="text-xs font-bold text-ink-muted">✅ 라벨은 밖에, 플레이스홀더는 예시만</p>
        <label htmlFor={`${id}-b`} className="mt-1 block text-sm font-bold">
          휴대폰 번호
        </label>
        <input
          id={`${id}-b`}
          placeholder="예) 01012345678"
          aria-describedby={`${id}-bh`}
          value={b}
          onChange={(e) => setB(e.target.value)}
          inputMode="numeric"
          className={field}
        />
        <p id={`${id}-bh`} className="mt-1 text-xs text-ink-muted">
          - 없이 숫자만 넣어 주세요.
        </p>
      </div>
    </div>
  );
}
