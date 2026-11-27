import Link from "next/link";
import { getTerm, librariesOf, termPath } from "@/content";
import { LIB_CHECKED, LIBS, VERDICTS } from "@/content/libraries";
import type { LibraryRef, Term } from "@/content/schema";
import { CopyButton } from "./CopyButton";

// 상세의 "라이브러리에서는" 구역 (T-14). 대응이 없는 항목에는 그리지 않는다.
// 사람이 보는 화면에는 이름·판정·메모만(대장님 결정) — 공식 문서 주소는 md·llms.txt에만 둔다.

const code = "rounded-md bg-plate px-1.5 py-0.5 font-mono text-[0.9em] [overflow-wrap:anywhere] select-all";
const groups = [
  { key: "web", title: "웹" },
  { key: "app", title: "앱" },
] as const;

function Name({ r }: { r: LibraryRef }) {
  return (
    <span className="inline-flex items-baseline gap-1.5">
      <code className={code}>{r.name}</code>
      <CopyButton text={r.name} label={`${LIBS[r.lib].name} ${r.name} 이름`} small />
    </span>
  );
}

export function LibraryNames({ term: t, H }: { term: Term; H: "h2" | "h3" }) {
  const refs = librariesOf(t.slug);
  if (!refs.length) return null;
  const homonyms = refs.filter((r) => r.verdict === "homonym");
  const Sub = H === "h2" ? "h3" : "h4";
  const id = `${t.slug}-libs`;

  return (
    <section aria-labelledby={id} className="mt-10">
      <H id={id} className="text-lg leading-[26px] font-bold">
        라이브러리에서는
      </H>

      {homonyms.length > 0 && (
        <div role="note" aria-label="이름이 같아도 다른 UI" className="mt-3 rounded-xl border border-warn bg-warn-soft px-4 py-3">
          <p className="font-bold text-warn">
            <span aria-hidden="true">⚠ </span>이름이 같아도 다른 UI예요
          </p>
          <ul className="mt-2 space-y-3">
            {homonyms.map((r) => {
              // 같은 라이브러리에서 이 사전의 뜻에 맞는 이름(조사 표의 '같음' 줄)
              const ours = refs.filter((x) => x.lib === r.lib && x.verdict === "same");
              const see = r.see ? getTerm(r.see) : undefined;
              return (
                <li key={`${r.lib}-${r.name}`} data-homonym={`${r.lib}:${r.name}`}>
                  <p>
                    <span className="font-semibold">{LIBS[r.lib].name}</span> <Name r={r} />
                  </p>
                  <p className="mt-1">{r.note}</p>
                  {(ours.length > 0 || see) && (
                    <p className="mt-1 text-sm">
                      {ours.length > 0 && (
                        <>
                          {LIBS[r.lib].name}에서 ‘{t.nameKo}’에 맞는 이름:{" "}
                          {ours.map((x, i) => (
                            <span key={x.name}>
                              {i > 0 && ", "}
                              <code className={code}>{x.name}</code>
                            </span>
                          ))}
                          .{" "}
                        </>
                      )}
                      {see && (
                        <Link href={termPath(see)} className="font-semibold text-accent underline-offset-4 hover:underline">
                          {r.name}에 해당하는 UI: {see.nameKo} →
                        </Link>
                      )}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {groups.map((g) => {
        // shadcn/ui를 웹 묶음 맨 앞에(대장님 결정). sort는 안정 정렬이라 나머지는 조사 표 순서 그대로
        const rows = refs
          .filter((r) => LIBS[r.lib].group === g.key && r.verdict !== "homonym")
          .sort((a, b) => Number(b.lib === "shadcn") - Number(a.lib === "shadcn"));
        if (!rows.length) return null;
        const noShadcn = g.key === "web" && rows[0].lib !== "shadcn";
        return (
          <div key={g.key} className="mt-5">
            <Sub className="font-bold">{g.title}</Sub>
            <ul className="mt-2 divide-y divide-line rounded-xl border border-line">
              {noShadcn && (
                <li data-no-shadcn className="px-4 py-3 text-sm text-ink-muted">
                  shadcn/ui — 공식 컴포넌트 없음({LIB_CHECKED} 확인)
                </li>
              )}
              {rows.map((r) => (
                <li key={`${r.lib}-${r.name}`} className="px-4 py-3">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="w-28 shrink-0 text-sm font-semibold text-ink-muted">{LIBS[r.lib].name}</span>
                    <Name r={r} />
                    <span className="text-[13px] font-medium text-ink-muted">{VERDICTS[r.verdict]}</span>
                  </div>
                  {r.note && <p className="mt-1 text-sm text-ink-muted">{r.note}</p>}
                </li>
              ))}
            </ul>
          </div>
        );
      })}

      <p className="mt-3 text-[13px] leading-[18px] text-ink-muted">
        공식 문서 기준, {LIB_CHECKED} 확인 ({Object.values(LIBS).map((l) => l.version).join(" · ")}). 같음·변형(다른 컴포넌트의 속성·조합)·부분(일부 기능만)으로 나눴어요.
      </p>
    </section>
  );
}
