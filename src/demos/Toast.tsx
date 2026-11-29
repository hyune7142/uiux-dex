"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { primaryBtn, secondaryBtn } from "./ui";

const TEXT = {
  ko: { saved: "저장됐어요", save: "저장하기", copied: "링크를 복사했어요", copy: "링크 복사" },
  en: { saved: "Saved", save: "Save", copied: "Link copied", copy: "Copy link" },
};

export default function Toast({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const [note, setNote] = useState<{ id: number; text: string } | null>(null);

  // 버튼이 없으니 3초 뒤 저절로 사라진다
  useEffect(() => {
    if (!note) return;
    const id = setTimeout(() => setNote(null), 3000);
    return () => clearTimeout(id);
  }, [note]);

  const show = (text: string) => setNote({ id: Date.now(), text });

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" onClick={() => show(x.saved)} className={primaryBtn}>
          {x.save}
        </button>
        <button type="button" onClick={() => show(x.copied)} className={secondaryBtn}>
          {x.copy}
        </button>
      </div>
      {/* 알림 영역은 늘 있고 내용만 바뀐다 — 화면 낭독기가 놓치지 않게 */}
      <div role="status" className="mt-6 flex min-h-12 justify-center">
        {note && (
          <div
            key={note.id}
            className="flex min-h-12 items-center rounded-full bg-ink px-5 text-sm font-semibold text-canvas shadow-lg transition-[opacity,translate] duration-200 starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none"
          >
            {note.text}
          </div>
        )}
      </div>
    </div>
  );
}
