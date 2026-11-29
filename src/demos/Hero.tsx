"use client";

import { useId, useState } from "react";
import type { Locale } from "@/lib/i18n";

const LAYOUTS = [{ key: "split" }, { key: "center" }] as const;

const TEXT = {
  ko: {
    layouts: ["좌우 나누기", "가운데 정렬"],
    legend: "히어로 배치",
    capCenter: "가운데 정렬",
    capSplit: "좌우로 나눈",
    capTail: " 히어로 구역이 있는 예시 화면",
    logo: "로고",
    nav: ["기능", "요금", "문의"],
    hero: "히어로",
    title: "일정 관리를 한 화면에서",
    sub: "팀의 일정을 모으고 바로 공유하세요.",
    cta: "무료로 시작하기",
  },
  en: {
    layouts: ["Split", "Centered"],
    legend: "Hero layout",
    capCenter: "Sample screen with a centered",
    capSplit: "Sample screen with a split",
    capTail: " hero section",
    logo: "Logo",
    nav: ["Features", "Pricing", "Contact"],
    hero: "Hero",
    title: "All your schedules on one screen",
    sub: "Gather your team’s schedules and share them instantly.",
    cta: "Start for free",
  },
};

export default function Hero({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const id = useId();
  const [layout, setLayout] = useState<(typeof LAYOUTS)[number]["key"]>("split");
  const center = layout === "center";

  return (
    <div>
      <fieldset className="flex flex-wrap items-center gap-3">
        <legend className="sr-only">{x.legend}</legend>
        {LAYOUTS.map((l, i) => (
          <label
            key={l.key}
            className="flex h-10 cursor-pointer items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-semibold has-checked:border-accent has-checked:bg-accent-soft has-checked:text-accent has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
          >
            <input
              type="radio"
              name={`${id}-layout`}
              value={l.key}
              checked={layout === l.key}
              onChange={() => setLayout(l.key)}
              className="sr-only"
            />
            {x.layouts[i]}
          </label>
        ))}
      </fieldset>

      {/* 예시 화면: 실제 제목·버튼이 아니라 생김새를 보여 주는 그림 */}
      <figure className="mt-4 overflow-hidden rounded-xl border border-line bg-surface" aria-labelledby={`${id}-cap`}>
        <figcaption id={`${id}-cap`} className="sr-only">
          {center ? x.capCenter : x.capSplit}{x.capTail}
        </figcaption>
        <div aria-hidden="true">
          <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
            <span className="text-sm font-bold">{x.logo}</span>
            <span className="flex gap-3 text-xs text-ink-muted">
              <span>{x.nav[0]}</span>
              <span>{x.nav[1]}</span>
              <span>{x.nav[2]}</span>
            </span>
          </div>
          <div className="relative m-2 rounded-lg outline-2 outline-offset-0 outline-accent outline-dashed">
            <span className="absolute -top-px right-2 rounded-b-md bg-accent px-2 py-0.5 text-xs font-bold text-accent-ink">
              {x.hero}
            </span>
            <div className={`grid items-center gap-4 px-4 py-6 ${center ? "text-center" : "sm:grid-cols-[1.1fr_1fr]"}`}>
              <div className={center ? "mx-auto max-w-sm" : ""}>
                <p className="text-xl leading-7 font-bold tracking-tight">{x.title}</p>
                <p className="mt-2 text-sm text-ink-muted">{x.sub}</p>
                <span className="mt-4 inline-flex h-9 items-center rounded-lg bg-accent px-4 text-sm font-semibold text-accent-ink">
                  {x.cta}
                </span>
              </div>
              <div className={`rounded-lg bg-plate p-3 ${center ? "mx-auto w-full max-w-sm" : ""}`}>
                <div className="h-2 w-1/3 rounded bg-line" />
                <div className="mt-2 grid grid-cols-3 gap-1.5">
                  {Array.from({ length: 6 }, (_, i) => (
                    <div key={i} className="h-6 rounded bg-surface" />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-2 px-4 pt-2 pb-4">
            <div className="h-2 w-2/3 rounded bg-plate" />
            <div className="h-2 w-1/2 rounded bg-plate" />
          </div>
        </div>
      </figure>
    </div>
  );
}
