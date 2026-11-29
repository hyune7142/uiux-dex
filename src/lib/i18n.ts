// 언어(T-20, docs/adr/0003-i18n.md): 한국어는 지금 주소 그대로, 영어는 /en 접두.
export type Locale = "ko" | "en";

/** 한국어 주소를 그 언어의 주소로. "/"·"/?c=all"은 "/en"·"/en?c=all"로. */
export function localePath(locale: Locale, path: string) {
  if (locale === "ko") return path;
  return path === "/" || path.startsWith("/?") ? `/en${path.slice(1)}` : `/en${path}`;
}

/** 영어 주소를 한국어 주소로(언어 전환·hreflang 짝). 영어 주소가 아니면 그대로. */
export function koPath(path: string) {
  if (path === "/en" || path.startsWith("/en?")) return `/${path.slice(3)}`;
  return path.startsWith("/en/") ? path.slice(3) : path;
}
