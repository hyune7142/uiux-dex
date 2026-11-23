"use client";

import { useId, useState } from "react";
import { panel, primaryBtn } from "./ui";

const REGIONS = ["서울특별시", "부산광역시", "대구광역시", "인천광역시", "광주광역시", "대전광역시", "울산광역시", "세종특별자치시", "경기도", "강원특별자치도", "충청북도", "충청남도", "전북특별자치도", "전라남도", "경상북도", "경상남도", "제주특별자치도"];

/** 네이티브 <select>: 키보드·화면 낭독기·휴대폰 선택 화면을 브라우저가 맡는다. */
export default function Dropdown() {
  const id = useId();
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const [done, setDone] = useState("");

  return (
    <form
      noValidate
      className={`${panel} mx-auto max-w-md`}
      onSubmit={(e) => {
        e.preventDefault();
        setError(!value);
        setDone(value ? `${value}로 저장했어요` : "");
      }}
    >
      <label htmlFor={`${id}-r`} className="block text-sm font-bold">
        시·도
      </label>
      <select
        id={`${id}-r`}
        value={value}
        required
        aria-invalid={error}
        aria-describedby={error ? `${id}-e` : undefined}
        onChange={(e) => {
          setValue(e.target.value);
          setError(false);
          setDone("");
        }}
        className="mt-2 h-11 w-full rounded-xl border border-line bg-surface px-3 aria-invalid:border-accent"
      >
        <option value="">선택하세요</option>
        {REGIONS.map((r) => (
          <option key={r}>{r}</option>
        ))}
      </select>
      {error && (
        <p id={`${id}-e`} className="mt-2 text-sm font-semibold text-accent">
          시·도를 골라 주세요
        </p>
      )}
      <div className="mt-4 flex items-center gap-3">
        <button className={primaryBtn}>저장</button>
        <p role="status" className="text-sm text-ink-muted">
          {done}
        </p>
      </div>
    </form>
  );
}
