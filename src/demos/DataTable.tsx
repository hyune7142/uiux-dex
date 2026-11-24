"use client";

import { useId, useState } from "react";
import { panel } from "./ui";

const ROWS = [
  { no: "A-1042", item: "머그컵", qty: 2, price: 18000, state: "배송 중" },
  { no: "A-1043", item: "텀블러", qty: 1, price: 24000, state: "결제 완료" },
  { no: "A-1044", item: "컵받침", qty: 6, price: 9000, state: "배송 완료" },
  { no: "A-1045", item: "드리퍼", qty: 1, price: 15000, state: "배송 중" },
  { no: "A-1046", item: "원두", qty: 3, price: 42000, state: "결제 완료" },
];
type Row = (typeof ROWS)[number];
const COLS = [
  { key: "item", label: "상품", num: false },
  { key: "qty", label: "수량", num: true },
  { key: "price", label: "금액", num: true },
] as const;
type Key = (typeof COLS)[number]["key"];

/** 데이터 표: 진짜 <table>(캡션·열 머리 th scope). 정렬은 머리 칸 안의 버튼, 정렬된 열에만 aria-sort (APG Sortable Table). */
export default function DataTable() {
  const id = useId();
  const [sort, setSort] = useState<{ key: Key; dir: "ascending" | "descending" }>({ key: "price", dir: "descending" });
  const rows = [...ROWS].sort((a: Row, b: Row) => {
    const x = a[sort.key];
    const y = b[sort.key];
    const r = typeof x === "number" ? x - (y as number) : String(x).localeCompare(String(y), "ko");
    return sort.dir === "ascending" ? r : -r;
  });

  return (
    <div className={`${panel} mx-auto max-w-xl`}>
      {/* 좁은 화면에서는 표만 옆으로 밀린다. 키보드로도 밀 수 있게 초점을 받는 영역 */}
      <div role="region" aria-labelledby={`${id}-cap`} tabIndex={0} className="overflow-x-auto rounded-xl border border-line">
        <table className="w-full min-w-[30rem] text-sm">
          <caption id={`${id}-cap`} className="px-3 pt-3 text-left font-bold">
            이번 주 주문 <span className="font-normal text-ink-muted">— 머리 칸을 눌러 정렬</span>
          </caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="px-3 py-2 text-left font-semibold text-ink-muted">
                주문 번호
              </th>
              {COLS.map((c) => {
                const on = sort.key === c.key;
                return (
                  <th key={c.key} scope="col" aria-sort={on ? sort.dir : undefined} className={`px-1 py-1 ${c.num ? "text-right" : "text-left"}`}>
                    <button
                      type="button"
                      onClick={() => setSort({ key: c.key, dir: on && sort.dir === "ascending" ? "descending" : "ascending" })}
                      className={`inline-flex h-8 items-center gap-1 rounded-lg px-2 font-semibold hover:bg-plate ${on ? "text-ink" : "text-ink-muted"}`}
                    >
                      {c.label}
                      <span aria-hidden="true" className="w-3 text-xs">
                        {on ? (sort.dir === "ascending" ? "▲" : "▼") : "↕"}
                      </span>
                    </button>
                  </th>
                );
              })}
              <th scope="col" className="px-3 py-2 text-left font-semibold text-ink-muted">
                상태
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.no} className="border-b border-line last:border-0">
                <th scope="row" className="px-3 py-2 text-left font-normal text-ink-muted tabular-nums">
                  {r.no}
                </th>
                <td className="px-3 py-2 font-semibold">{r.item}</td>
                <td className="px-3 py-2 text-right tabular-nums">{r.qty}</td>
                <td className="px-3 py-2 text-right tabular-nums">{r.price.toLocaleString("ko-KR")}원</td>
                <td className="px-3 py-2">{r.state}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
