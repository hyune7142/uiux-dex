"use client";

import { useId, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel } from "./ui";

const KINDS = [
  { key: "photo" },
  { key: "initial" },
  { key: "fallback" },
] as const;
type Kind = (typeof KINDS)[number]["key"];

const TEXT = {
  ko: {
    kinds: { photo: "사진", initial: "이니셜", fallback: "기본 그림" } as Record<Kind, string>,
    legend: "보여 줄 것",
    badge: "알림 배지 붙이기",
    names: ["김하늘", "이도윤", "박서준"],
    newCount: "새 알림 3개",
    role: "디자이너",
    group: "참여자 8명: 김하늘, 이도윤, 박서준 외 5명",
    editing: "함께 편집 중",
  },
  en: {
    kinds: { photo: "Photo", initial: "Initials", fallback: "Default icon" } as Record<Kind, string>,
    legend: "Show",
    badge: "Add a notification badge",
    names: ["Hana Kim", "Seoyeon Lee", "Jun Park"],
    newCount: "3 new notifications",
    role: "Designer",
    group: "8 participants: Hana Kim, Seoyeon Lee, Jun Park and 5 others",
    editing: "Editing together",
  },
};

/** 이니셜: 띄어 쓴 영어 이름은 단어 첫 글자(Hana Kim → HK), 한국어 이름은 뒤 두 글자 */
const initials = (name: string) => (name.includes(" ") ? name.split(" ").map((w) => w[0]).join("") : name.slice(-2));

// 사진 자리에 쓰는 그림(실제 사진 대신). 사람 얼굴 모양만 그린다.
function Face({ tone }: { tone: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className="size-full">
      <rect width="40" height="40" className={tone} />
      <circle cx="20" cy="16" r="7" className="fill-surface" />
      <path d="M6 40c2-9 8-13 14-13s12 4 14 13z" className="fill-surface" />
    </svg>
  );
}

function Avatar({ kind, name, size = "size-14" }: { kind: Kind; name: string; size?: string }) {
  return (
    <span className={`grid ${size} shrink-0 place-items-center overflow-hidden rounded-full bg-accent-soft font-bold text-ink`}>
      {kind === "photo" ? (
        <Face tone="fill-accent" />
      ) : kind === "initial" ? (
        <span aria-hidden="true">{initials(name)}</span>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 40 40" className="size-3/5 text-ink-muted" fill="currentColor">
          <circle cx="20" cy="14" r="8" />
          <path d="M4 40c1-10 8-15 16-15s15 5 16 15z" />
        </svg>
      )}
    </span>
  );
}

/** 아바타: 이름이 옆에 보이면 그림은 장식(빈 대체 글), 혼자 있으면 이름을 대체 글로. 사진이 없으면 이니셜 → 기본 그림 순으로. */
export default function AvatarDemo({ locale = "ko" }: { locale?: Locale }) {
  const t = TEXT[locale];
  const [me] = t.names;
  const id = useId();
  const [kind, setKind] = useState<Kind>("photo");
  const [badge, setBadge] = useState(false);

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <fieldset>
        <legend className="text-sm font-bold text-ink-muted">{t.legend}</legend>
        <div className="mt-1 flex rounded-xl bg-plate p-1">
          {KINDS.map((k) => (
            <label
              key={k.key}
              className="flex h-10 flex-1 cursor-pointer items-center justify-center rounded-lg text-sm font-semibold text-ink-muted has-checked:bg-surface has-checked:text-ink has-checked:shadow has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
            >
              <input type="radio" name={`${id}-kind`} checked={kind === k.key} onChange={() => setKind(k.key)} className="sr-only" />
              {t.kinds[k.key]}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="mt-3 flex items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={badge} onChange={(e) => setBadge(e.target.checked)} className="size-4 accent-accent" />
        {t.badge}
      </label>

      {/* 이름이 옆에 있으니 그림은 장식 */}
      <div className="mt-4 flex items-center gap-3 rounded-xl bg-plate p-3">
        <span className="relative">
          <Avatar kind={kind} name={me} />
          {badge && (
            <span aria-hidden="true" className="absolute -top-0.5 -right-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-xs font-bold text-accent-ink ring-2 ring-plate">
              3
            </span>
          )}
        </span>
        <span>
          <span className="block font-bold">{me}</span>
          <span className="block text-sm text-ink-muted">{badge ? t.newCount : t.role}</span>
        </span>
      </div>

      {/* 겹친 아바타 묶음: 그룹 전체에 이름을 준다 */}
      <div className="mt-4 flex items-center gap-3">
        <div role="img" aria-label={t.group} className="flex -space-x-3">
          {t.names.map((n) => (
            <span key={n} className="rounded-full ring-2 ring-surface">
              <Avatar kind={kind} name={n} size="size-10" />
            </span>
          ))}
          <span className="grid size-10 place-items-center rounded-full bg-plate text-sm font-bold ring-2 ring-surface">+5</span>
        </div>
        <span className="text-sm text-ink-muted">{t.editing}</span>
      </div>
    </div>
  );
}
