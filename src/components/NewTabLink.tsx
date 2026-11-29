import type { ComponentProps } from "react";
import { dict } from "@/lib/dict";
import type { Locale } from "@/lib/i18n";

/** 보던 화면을 떠나지 않게 새 창으로 여는 링크(사이트 밖·AI용 원문). 눈에는 ↗, 화면 낭독기에는 '(새 창)'으로 알린다. */
export function NewTabLink({ children, locale = "ko", ...props }: ComponentProps<"a"> & { locale?: Locale }) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
      {/* 낱말 잇기 문자(U+2060)로 ↗가 앞 글자와 떨어져 혼자 다음 줄로 가지 않게 */}
      <span className="whitespace-nowrap">
        {"\u2060"}
        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="ml-0.5 inline-block align-[-1px]">
          <path d="M4 2.5h5.5V8M9.5 2.5 3 9" />
        </svg>
      </span>
      <span className="sr-only"> {dict(locale).newTab}</span>
    </a>
  );
}
