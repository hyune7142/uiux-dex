"use client";

import { useEffect, useId, useRef, useState } from "react";
import { panel } from "./ui";

type Item = { id: number; name: string; size: number; progress: number; error?: string };
const MAX = 5 * 1024 * 1024;
const sizeOf = (b: number) => (b < 1024 * 1024 ? `${Math.max(1, Math.round(b / 1024))}KB` : `${(b / 1024 / 1024).toFixed(1)}MB`);

/** 파일 업로드: 네이티브 <input type="file">(키보드·화면 낭독기 기본 지원) + 끌어다 놓기 영역(보조) + 파일마다 진행 막대. */
export default function FileUpload() {
  const id = useId();
  const seq = useRef(0);
  const [items, setItems] = useState<Item[]>([]);
  const [over, setOver] = useState(false);

  const add = (list: FileList | null) => {
    if (!list?.length) return;
    const next = [...list].map((f) => ({
      id: ++seq.current,
      name: f.name,
      size: f.size,
      progress: 0,
      error: f.size > MAX ? "5MB보다 커서 올릴 수 없어요" : undefined,
    }));
    setItems((s) => [...s, ...next]);
  };

  // 올리는 흉내: 0.2초마다 25%씩
  const uploading = items.some((i) => !i.error && i.progress < 100);
  useEffect(() => {
    if (!uploading) return;
    const t = setInterval(
      () => setItems((s) => s.map((i) => (i.error || i.progress >= 100 ? i : { ...i, progress: i.progress + 25 }))),
      200,
    );
    return () => clearInterval(t);
  }, [uploading]);

  const ok = items.filter((i) => !i.error);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          add(e.dataTransfer.files);
        }}
        className={`rounded-xl border-2 border-dashed p-4 text-center ${over ? "border-accent bg-accent-soft" : "border-line bg-plate"}`}
      >
        <input
          id={`${id}-file`}
          type="file"
          multiple
          accept="image/*,.pdf"
          aria-describedby={`${id}-hint`}
          onChange={(e) => {
            add(e.target.files);
            e.target.value = ""; // 같은 파일을 다시 골라도 바뀜이 일어나게
          }}
          className="peer sr-only"
        />
        <label
          htmlFor={`${id}-file`}
          className="inline-flex h-10 cursor-pointer items-center rounded-xl bg-accent px-4 text-sm font-semibold text-accent-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent"
        >
          파일 선택
        </label>
        <p id={`${id}-hint`} className="mt-2 text-sm text-ink-muted">
          또는 여기로 끌어다 놓기 · 그림·PDF, 한 파일 5MB까지
        </p>
      </div>
      <p role="status" className="mt-3 text-sm text-ink-muted">
        {!items.length ? "아직 고른 파일이 없어요." : uploading ? `${ok.length}개 중 올리는 중…` : `${ok.length}개 모두 올렸어요.`}
      </p>
      {items.length > 0 && (
        <ul aria-label="고른 파일" className="mt-2 space-y-2">
          {items.map((i) => (
            <li key={i.id} className="rounded-xl border border-line p-3 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="min-w-0 truncate font-semibold">{i.name}</span>
                <span className="shrink-0 text-ink-muted tabular-nums">{sizeOf(i.size)}</span>
                <button
                  type="button"
                  aria-label={`${i.name} 빼기`}
                  onClick={() => setItems((s) => s.filter((x) => x.id !== i.id))}
                  className="h-8 shrink-0 rounded-lg border border-line px-2 text-xs font-semibold hover:border-ink-muted"
                >
                  빼기
                </button>
              </div>
              {i.error ? (
                <p className="mt-1 font-semibold text-ink">⚠ {i.error}</p>
              ) : (
                <div className="mt-2 flex items-center gap-2">
                  <progress value={Math.min(100, i.progress)} max={100} aria-label={`${i.name} 올리기`} className="h-2 flex-1 accent-accent" />
                  <span className="w-10 text-right text-xs text-ink-muted tabular-nums">{i.progress >= 100 ? "완료" : `${i.progress}%`}</span>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
