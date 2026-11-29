"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel, secondaryBtn } from "./ui";

const TEXT = {
  ko: {
    slides: [
      { title: "머그컵", note: "흰색 · 350ml" },
      { title: "텀블러", note: "보온 · 500ml" },
      { title: "컵받침", note: "코르크 · 2개" },
    ],
    label: "상품 사진",
    stop: "자동 넘김 멈추기",
    start: "자동 넘김 시작",
    prev: "이전 사진",
    next: "다음 사진",
  },
  en: {
    slides: [
      { title: "Mug", note: "White · 350ml" },
      { title: "Tumbler", note: "Insulated · 500ml" },
      { title: "Coaster", note: "Cork · set of 2" },
    ],
    label: "Product photos",
    stop: "Stop auto-rotate",
    start: "Start auto-rotate",
    prev: "Previous photo",
    next: "Next photo",
  },
};
const N = TEXT.ko.slides.length; // 두 언어 모두 같은 장 수

/** WAI-ARIA APG 캐러셀: 자동 넘김 버튼이 먼저, 초점·마우스가 있으면 멈춤, 자동 넘김 중에는 읽기를 끈다. */
export default function Carousel({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const SLIDES = x.slides;
  const [i, setI] = useState(0);
  const [rotating, setRotating] = useState(false);
  const [held, setHeld] = useState(false);
  const go = (d: number) => setI((n) => (n + d + N) % N);

  useEffect(() => {
    if (!rotating || held) return;
    const t = setInterval(() => go(1), 3000);
    return () => clearInterval(t);
  }, [rotating, held]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={x.label}
      className={`${panel} mx-auto max-w-md`}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="flex items-center gap-2">
        <button type="button" onClick={() => setRotating(!rotating)} className={secondaryBtn}>
          {rotating ? x.stop : x.start}
        </button>
        <span className="flex-1" />
        <button type="button" aria-label={x.prev} onClick={() => go(-1)} className={secondaryBtn}>
          ←
        </button>
        <button type="button" aria-label={x.next} onClick={() => go(1)} className={secondaryBtn}>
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
