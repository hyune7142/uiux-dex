import { HoverLink } from "@/components/HoverLink";
import { librariesOf, termPath } from "@/content";
import { libraryNoteEn, termFor } from "@/content/en";
import { LIB_CHECKED, LIBS } from "@/content/libraries";
import { dict } from "@/lib/dict";
import { localePath, type Locale } from "@/lib/i18n";
import type { LibraryRef, Term } from "@/content/schema";
import { CopyButton } from "./CopyButton";

// 상세의 "라이브러리에서는" 구역 (T-14). 대응이 없는 항목에는 그리지 않는다.
// 사람이 보는 화면에는 이름·판정·메모만(대장님 결정) — 공식 문서 주소는 md·llms.txt에만 둔다.

const code = "rounded-md bg-plate px-1.5 py-0.5 font-mono text-[0.9em] [overflow-wrap:anywhere] select-all";
const groups = ["web", "app"] as const;
// 판 표기 중 한국어가 든 것의 영어(T-20)
const versionEn: Record<string, string> = {
  "iOS 27 SDK 문서(Swift Charts 포함)": "iOS 27 SDK docs (incl. Swift Charts)",
  "material3 문서 2026-11-18": "material3 docs 2026-11-18",
};

function Name({ r, locale }: { r: LibraryRef; locale: Locale }) {
  return (
    <span className="inline-flex items-baseline gap-1.5">
      <code className={code}>{r.name}</code>
      <CopyButton text={r.name} label={dict(locale).libs.copyName(LIBS[r.lib].name, r.name)} small locale={locale} />
    </span>
  );
}

export function LibraryNames({ term: t, H, locale = "ko" }: { term: Term; H: "h2" | "h3"; locale?: Locale }) {
  const en = locale === "en";
  const d = dict(locale).libs;
  // 영어판은 메모도 영어(content/en.ts가 메모 번역이 빠지지 않았는지 검사한다)
  const refs = librariesOf(t.slug).map((r) => (en ? { ...r, name: r.nameEn ?? r.name, note: r.note && libraryNoteEn(t.slug, `${r.lib}:${r.name}`) } : r));
  if (!refs.length) return null;
  const homonyms = refs.filter((r) => r.verdict === "homonym");
  const Sub = H === "h2" ? "h3" : "h4";
  const id = `${t.slug}-libs`;

  return (
    <section aria-labelledby={id} className="mt-10">
      <H id={id} className="text-lg leading-[26px] font-bold">
        {d.title}
      </H>

      {homonyms.length > 0 && (
        <div role="note" aria-label={d.homonymNote} className="mt-3 rounded-xl border border-warn bg-warn-soft px-4 py-3">
          <p className="font-bold text-warn">
            <span aria-hidden="true">⚠ </span>{d.homonymTitle}
          </p>
          <ul className="mt-2 space-y-3">
            {homonyms.map((r) => {
              // 같은 라이브러리에서 이 사전의 뜻에 맞는 이름(조사 표의 '같음' 줄)
              const ours = refs.filter((x) => x.lib === r.lib && x.verdict === "same");
              const see = r.see ? termFor(locale, r.see) : undefined;
              return (
                <li key={`${r.lib}-${r.name}`} data-homonym={`${r.lib}:${r.name}`}>
                  <p>
                    <span className="font-semibold">{LIBS[r.lib].name}</span> <Name r={r} locale={locale} />
                  </p>
                  <p className="mt-1">{r.note}</p>
                  {(ours.length > 0 || see) && (
                    <p className="mt-1 text-sm">
                      {ours.length > 0 && (
                        <>
                          {d.ours(LIBS[r.lib].name, en ? t.nameEn : t.nameKo)}{" "}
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
                        <HoverLink href={localePath(locale, termPath(see))} className="font-semibold text-accent underline-offset-4 hover:underline">
                          {d.seeTerm(r.name, en ? see.nameEn : see.nameKo)}
                        </HoverLink>
                      )}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {groups.map((key) => {
        const g = { key, title: d.groups[key] };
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
                  {d.noShadcn(LIB_CHECKED)}
                </li>
              )}
              {rows.map((r) => (
                <li key={`${r.lib}-${r.name}`} className="px-4 py-3">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="w-28 shrink-0 text-sm font-semibold text-ink-muted">{LIBS[r.lib].name}</span>
                    <Name r={r} locale={locale} />
                    <span className="text-[13px] font-medium text-ink-muted">{d.verdicts[r.verdict]}</span>
                  </div>
                  {r.note && <p className="mt-1 text-sm text-ink-muted">{r.note}</p>}
                </li>
              ))}
            </ul>
          </div>
        );
      })}

      <p className="mt-3 text-[13px] leading-[18px] text-ink-muted">
        {d.footer(LIB_CHECKED, Object.values(LIBS).map((l) => (en ? (versionEn[l.version] ?? l.version) : l.version)).join(" · "))}
      </p>
    </section>
  );
}
