"use client";

import Link from "next/link";
import { useState, type ComponentProps } from "react";

/** 목록처럼 링크가 많은 곳용. 화면에 보일 때는 미리 불러오지 않고, 마우스를 올린 뒤에만 불러온다.
 *  (Next 16에서 prefetch={false}는 호버 때도 안 불러오므로, 올린 뒤 null(기본)로 바꾼다.) */
export function HoverLink({ onMouseEnter, ...props }: Omit<ComponentProps<typeof Link>, "prefetch">) {
  const [hot, setHot] = useState(false);
  return (
    <Link
      {...props}
      prefetch={hot ? null : false}
      onMouseEnter={(e) => {
        setHot(true);
        onMouseEnter?.(e);
      }}
    />
  );
}
