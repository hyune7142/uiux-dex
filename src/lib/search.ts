// 검색: 한글·영문 이름, 별칭, 요약, 라이브러리 컴포넌트 이름에서 찾고, 초성만 친 경우(ㅌㄱ → 토글)도 찾는다.

const CHOSUNG = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";

/** 대소문자·공백·하이픈·점 차이를 지운다 ("Bottom-sheet" = "bottomsheet"). */
export const normalize = (s: string) => s.toLowerCase().replace(/[\s\-_.·]/g, "");

/** 완성형 한글을 초성으로 바꾼다. 한글이 아닌 글자는 그대로 둔다. */
export function toChosung(s: string) {
  return [...s]
    .map((ch) => {
      const code = ch.charCodeAt(0) - 0xac00;
      return code >= 0 && code <= 11171 ? CHOSUNG[Math.floor(code / 588)] : ch;
    })
    .join("");
}

const isChosungOnly = (q: string) => [...q].every((ch) => CHOSUNG.includes(ch));

// libs: 라이브러리 컴포넌트 이름(T-14). 별칭과 다른 칸이라 별칭 겹침 검사 대상이 아니다.
type Searchable = { nameKo: string; nameEn: string; aliases: string[]; summary: string; libs?: string[] };

export function matches(term: Searchable, query: string) {
  const q = normalize(query);
  if (!q) return true;
  const names = [term.nameKo, term.nameEn, ...term.aliases].map(normalize);
  if (isChosungOnly(q)) return names.some((n) => toChosung(n).includes(q));
  return [...names, normalize(term.summary), ...(term.libs ?? []).map(normalize)].some((n) => n.includes(q));
}
