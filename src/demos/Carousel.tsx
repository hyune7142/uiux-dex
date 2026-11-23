"use client";

import { useEffect, useState } from "react";
import { panel, secondaryBtn } from "./ui";

const SLIDES = [
  { title: "머그컵", note: "흰색 · 350ml" },
  { title: "텀블러", note: "보온 · 500ml" },
  { title: "컵받침", note: "코르크 · 2개" },
];

/** WAI-ARIA APG 캐러셀: 자동 넘김 버튼이 먼저, 초점·마우스가 있으면 멈춤, 자동 넘김 중에는 읽기를 끈다. */
export default function Carousel() {
  const [i, setI] = useState(0);
  const [rotating, setRotating] = useState(false);
  const [held, setHeld] = useState(false);
  const go = (d: number) => setI((n) => (n + d + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    if (!rotating || held) return;
    const t = setInterval(() => go(1), 3000);
    return () => clearInterval(t);
  }, [rotating, held]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="상품 사진"
      className={`${panel} mx-auto max-w-md`}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="flex items-center gap-2">
        <button type="button" onClick={() => setRotating(!rotating)} className={secondaryBtn}>
          {rotating ? "자동 넘김 멈추기" : "자동 넘김 시작"}
        </button>
        <span className="flex-1" />
        <button type="button" aria-label="이전 사진" onClick={() => go(-1)} className={secondaryBtn}>
          ←
        </button>
        <button type="button" aria-label="다음 사진" onClick={() => go(1)} className={secondaryBtn}>
          →
        </button>
      </div>
      <div aria-live={rotating ? "off" : "polite"} className="mt-3">
        {SLIDES.map((s, n) => (
          <div
            key={s.title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${n + 1} / ${SLIDES.length}`}
            hidden={n !== i}
            className="rounded-xl bg-plate p-4"
          >
            <div className="grid h-24 place-items-center rounded-lg bg-surface text-2xl font-bold">{s.title}</div>
            <p className="mt-2 text-sm text-ink-muted">{s.note}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-center text-sm font-semibold tabular-nums" aria-hidden="true">
        {i + 1} / {SLIDES.length}
      </p>
    </section>
  );
}
