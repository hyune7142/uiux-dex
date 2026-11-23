"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/lib/theme";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * 카드 미리보기: 화면에 보일 때만 소리 없이 반복 재생, 밖이면 정지.
 * 움직임 줄이기면 정지 그림만. 정지 그림은 CSS로 모드를 골라 스크립트 전에도 맞는 색이 보인다.
 */
export function PreviewVideo({ slug }: { slug: string }) {
  const theme = useTheme();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? video.play().catch(() => {}) : video.pause()),
      { threshold: 0.25 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [theme, reduced]);

  const base = `/previews/${slug}`;
  const img = "absolute inset-0 h-full w-full object-cover";
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-plate">
      {/* eslint-disable-next-line @next/next/no-img-element -- 정적 파일 그대로, 최적화 서버 불필요 */}
      <img src={`${base}-light.webp`} alt="" loading="lazy" className={`${img} dark:hidden`} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${base}-dark.webp`} alt="" loading="lazy" className={`${img} hidden dark:block`} />
      {theme && !reduced && (
        <video
          key={theme}
          ref={ref}
          src={`${base}-${theme}.mp4`}
          poster={`${base}-${theme}.webp`}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className={img}
        />
      )}
    </div>
  );
}
