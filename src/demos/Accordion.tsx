"use client";

import { useId, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel } from "./ui";

const TEXT = {
  ko: [
    { q: "배송은 얼마나 걸리나요?", a: "주문 다음 날부터 2~3일 걸려요." },
    { q: "교환할 수 있나요?", a: "받은 날부터 7일 안에 교환할 수 있어요." },
    { q: "영수증은 어디서 받나요?", a: "주문 내역에서 바로 내려받을 수 있어요." },
  ],
  en: [
    { q: "How long does shipping take?", a: "2–3 days, starting the day after you order." },
    { q: "Can I exchange an item?", a: "Yes, within 7 days of delivery." },
    { q: "Where do I get a receipt?", a: "Download it right from your order history." },
  ],
};

/** APG 아코디언: 제목 안의 버튼이 aria-expanded·aria-controls로 아래 패널을 펼치고 접는다. 여러 개를 함께 열 수 있다. */
export default function Accordion({ locale = "ko" }: { locale?: Locale }) {
  const FAQ = TEXT[locale];
  const id = useId();
  const [open, setOpen] = useState<Record<number, boolean>>({ 0: true });

  return (
    <div className={`${panel} mx-auto max-w-md divide-y divide-line py-1`}>
      {FAQ.map((f, i) => (
        <div key={f.q}>
          <h4>
            <button
              type="button"
              id={`${id}-b${i}`}
              aria-expanded={!!open[i]}
              aria-controls={`${id}-p${i}`}
              onClick={() => setOpen({ ...open, [i]: !open[i] })}
              className="flex h-12 w-full items-center justify-between gap-3 text-left text-sm font-semibold"
            >
              {f.q}
              <span aria-hidden="true" className={`text-ink-muted transition-transform motion-reduce:transition-none ${open[i] ? "rotate-180" : ""}`}>
                ▾
              </span>
            </button>
          </h4>
          <div id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-b${i}`} hidden={!open[i]} className="pb-3 text-sm text-ink-muted">
            {f.a}
          </div>
        </div>
      ))}
    </div>
  );
}
