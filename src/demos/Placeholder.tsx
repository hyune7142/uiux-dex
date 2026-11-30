"use client";

import { useId, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel } from "./ui";

const field =
  "mt-1 h-11 w-full rounded-xl border border-line bg-surface px-3 text-sm text-ink placeholder:text-ink-muted focus:border-accent";

const TEXT = {
  ko: {
    badTitle: "❌ 플레이스홀더로 이름까지",
    name: "휴대폰 번호",
    badPlaceholder: "휴대폰 번호 (- 없이)",
    gone: "무엇을 넣는 칸이었는지, '-'를 넣어야 했는지 이제 보이지 않아요.",
    tryIt: "한 글자 쳐 보세요.",
    goodTitle: "✅ 라벨은 밖에, 플레이스홀더는 예시만",
    goodPlaceholder: "예) 01012345678",
    help: "- 없이 숫자만 넣어 주세요.",
  },
  en: {
    badTitle: "❌ Placeholder used as the name too",
    name: "Mobile number",
    badPlaceholder: "Mobile number (no dashes)",
    gone: "You can no longer see what the field was for, or whether to type '-'.",
    tryIt: "Type a single character.",
    goodTitle: "✅ Label outside, placeholder only as an example",
    goodPlaceholder: "e.g. 01012345678",
    help: "Enter digits only, without '-'.",
  },
};

/** 플레이스홀더만 있는 칸과 라벨 + 형식 예시 칸을 나란히: 치는 순간 무엇이 사라지는지 직접 본다. */
export default function Placeholder({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const id = useId();
  const [a, setA] = useState("");
  const [b, setB] = useState("");

  return (
    <div className={`${panel} mx-auto grid max-w-md gap-4`}>
      <div>
        <p className="text-xs font-bold text-ink-muted">{x.badTitle}</p>
        <input
          aria-label={x.name}
          placeholder={x.badPlaceholder}
          value={a}
          onChange={(e) => setA(e.target.value)}
          inputMode="numeric"
          className={field}
        />
        <p className="mt-1 text-xs text-ink-muted" aria-live="polite">
          {a ? x.gone : x.tryIt}
        </p>
      </div>
      <div>
        <p className="text-xs font-bold text-ink-muted">{x.goodTitle}</p>
        <label htmlFor={`${id}-b`} className="mt-1 block text-sm font-bold">
          {x.name}
        </label>
        <input
          id={`${id}-b`}
          placeholder={x.goodPlaceholder}
          aria-describedby={`${id}-bh`}
          value={b}
          onChange={(e) => setB(e.target.value)}
          inputMode="numeric"
          className={field}
        />
        <p id={`${id}-bh`} className="mt-1 text-xs text-ink-muted">
          {x.help}
        </p>
      </div>
    </div>
  );
}
