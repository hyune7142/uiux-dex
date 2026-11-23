"use client";

import { useId, useState } from "react";
import { panel } from "./ui";

const CITIES = ["서울", "부산", "대구", "인천", "광주", "대전", "울산", "세종", "수원", "성남", "고양", "용인", "창원", "청주", "전주", "천안", "포항", "제주", "춘천", "강릉"];

/** APG 콤보박스(목록 자동 완성): 초점은 입력칸에 두고 고르는 보기는 aria-activedescendant로 가리킨다. */
export default function Combobox() {
  const id = useId();
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [chosen, setChosen] = useState("");
  const list = CITIES.filter((c) => text && c.includes(text.trim())).slice(0, 8);

  const pick = (c: string) => {
    setText(c);
    setChosen(c);
    setOpen(false);
    setActive(-1);
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <label htmlFor={`${id}-in`} className="block text-sm font-bold">
        도시
      </label>
      <div className="relative mt-2">
        <input
          id={`${id}-in`}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open && list.length > 0}
          aria-controls={`${id}-list`}
          aria-activedescendant={active >= 0 ? `${id}-o${active}` : undefined}
          autoComplete="off"
          value={text}
          placeholder="예: 부, 주"
          onChange={(e) => {
            setText(e.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setOpen(true);
              setActive((a) => Math.min(a + 1, list.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, 0));
            } else if (e.key === "Enter" && active >= 0) {
              e.preventDefault();
              pick(list[active]);
            } else if (e.key === "Escape" && open) {
              e.preventDefault();
              e.stopPropagation(); // 상세 창까지 닫히지 않게
              setOpen(false);
            }
          }}
          onBlur={() => setOpen(false)}
          className="h-11 w-full rounded-xl border border-line bg-surface px-3"
        />
        <ul
          id={`${id}-list`}
          role="listbox"
          aria-label="도시 추천"
          hidden={!open || list.length === 0}
          className="absolute top-full right-0 left-0 z-10 mt-1 rounded-xl border border-line bg-surface p-1 shadow-xl"
        >
          {list.map((c, i) => (
            <li
              key={c}
              id={`${id}-o${i}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => {
                e.preventDefault();
                pick(c);
              }}
              className="flex h-10 cursor-pointer items-center rounded-lg px-3 text-sm font-semibold aria-selected:bg-accent-soft aria-selected:text-accent"
            >
              {c}
            </li>
          ))}
        </ul>
      </div>
      <p role="status" className="mt-3 min-h-5 text-sm text-ink-muted">
        {open && text ? `추천 ${list.length}개` : chosen ? `고른 도시: ${chosen}` : "글자를 치면 맞는 도시가 걸러져 나와요"}
      </p>
    </div>
  );
}
