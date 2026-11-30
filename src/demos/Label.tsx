"use client";

import { useId, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel } from "./ui";

const TEXT = {
  ko: {
    start: "라벨 글자를 눌러 보세요.",
    name: "받는 분 이름",
    tryIt: "← 눌러 보세요",
    nameFocus: "라벨을 눌렀더니 이어진 칸에 초점이 갔어요. 화면 낭독기도 '받는 분 이름'이라고 읽어요.",
    phone: "연락처",
    notLabel: "← 그냥 글자(라벨 아님)",
    phoneAria: "연락처 (라벨 없이 이름만 붙인 칸)",
    phoneFocus: "이 칸은 글자를 눌러도 초점이 가지 않아요. 칸을 직접 눌러야 해요.",
    door: "문 앞에 두고 가 주세요",
    doorHint: "(글자를 눌러도 바뀌어요)",
  },
  en: {
    start: "Try clicking the label text.",
    name: "Recipient name",
    tryIt: "← Click me",
    nameFocus: "Clicking the label moved focus to its linked field. A screen reader also reads it as 'Recipient name'.",
    phone: "Phone",
    notLabel: "← Just text (not a label)",
    phoneAria: "Phone (a field given a name without a label)",
    phoneFocus: "Clicking the text doesn't move focus to this field. You have to click the field itself.",
    door: "Leave it at the door",
    doorHint: "(clicking the text toggles it too)",
  },
};

/** <label for>로 이은 칸과 그냥 글자를 나란히: 라벨을 누르면 칸으로 초점이 가고 선택 상자가 바뀐다. */
export default function Label({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const id = useId();
  const [log, setLog] = useState(x.start);
  const [agree, setAgree] = useState(false);

  return (
    <div className={`${panel} mx-auto grid max-w-md gap-4`}>
      <div>
        <label htmlFor={`${id}-name`} className="block cursor-pointer text-sm font-bold">
          {x.name + " "}<span className="text-xs font-semibold text-accent">{x.tryIt}</span>
        </label>
        <input
          id={`${id}-name`}
          onFocus={() => setLog(x.nameFocus)}
          className="mt-1 h-11 w-full rounded-xl border border-line bg-surface px-3 text-sm text-ink focus:border-accent"
        />
      </div>
      <div>
        <p className="text-sm font-bold text-ink-muted">
          {x.phone + " "}<span className="text-xs font-semibold">{x.notLabel}</span>
        </p>
        <input
          aria-label={x.phoneAria}
          onFocus={() => setLog(x.phoneFocus)}
          className="mt-1 h-11 w-full rounded-xl border border-line bg-surface px-3 text-sm text-ink focus:border-accent"
        />
      </div>
      <div className="flex items-center gap-2">
        <input
          id={`${id}-agree`}
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
          className="size-5 accent-accent"
        />
        <label htmlFor={`${id}-agree`} className="cursor-pointer text-sm">
          {x.door + " "}<span className="text-xs text-ink-muted">{x.doorHint}</span>
        </label>
      </div>
      <p className="rounded-xl bg-plate p-3 text-xs text-ink" aria-live="polite">
        {log}
      </p>
    </div>
  );
}
