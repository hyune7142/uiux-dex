"use client";

import { useId, useState } from "react";
import { panel } from "./ui";

const WORDS = ["", "별로예요", "아쉬워요", "보통이에요", "좋아요", "최고예요"];

/** 별점: 고르는 별점은 네이티브 라디오 다섯 개(화살표 키로 옮기면 바로 선택). 보여 주기만 하는 평균 별점은 이름 붙인 그림 하나. */
export default function StarRating() {
  const id = useId();
  const [value, setValue] = useState(0);

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p className="flex items-center gap-2 text-sm">
        <span role="img" aria-label="평균 별점 5점 만점에 4.3점" className="text-lg tracking-tight">
          <span aria-hidden="true" className="text-accent">★★★★</span>
          <span aria-hidden="true" className="text-ink-muted">☆</span>
        </span>
        <span className="font-bold tabular-nums">4.3</span>
        <span className="text-ink-muted">(128명)</span>
      </p>

      <fieldset className="mt-4 rounded-xl bg-plate p-3">
        <legend className="sr-only">이 용어 사전은 어땠나요?</legend>
        <p aria-hidden="true" className="text-sm font-bold">
          이 용어 사전은 어땠나요?
        </p>
        <div className="mt-1 flex">
          {[1, 2, 3, 4, 5].map((n) => (
            <label
              key={n}
              className="grid size-11 cursor-pointer place-items-center rounded-lg text-3xl leading-none has-focus-visible:outline-2 has-focus-visible:outline-offset-[-2px] has-focus-visible:outline-accent"
            >
              <input type="radio" name={`${id}-star`} value={n} checked={value === n} onChange={() => setValue(n)} className="sr-only" />
              <span aria-hidden="true" className={n <= value ? "text-accent" : "text-ink-muted"}>
                {n <= value ? "★" : "☆"}
              </span>
              <span className="sr-only">{`${n}점 ${WORDS[n]}`}</span>
            </label>
          ))}
        </div>
        <p className="mt-1 text-sm text-ink-muted" aria-live="polite">
          {value ? `${value}점 — ${WORDS[value]}` : "별을 눌러 고르세요 (화살표 키로도 바꿔요)"}
        </p>
      </fieldset>
    </div>
  );
}
