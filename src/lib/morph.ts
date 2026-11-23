// 카드 ↔ 상세 창 컨테이너 변형(container transform).
// 판·내용·카드 얼굴을 담은 상자(root)를 최종 자리에 두고 clip-path inset(... round 20px)으로 카드 자리에서 넓힌다
// — 모서리가 늘어나지 않고, 줄어들 때 내용이 판 밖으로 비치지 않는다. 그림자는 상자 밖 형제라 잘리지 않는다.
// 카드 복제(얼굴)는 판의 왼쪽 위를 따라 움직이며 사라지고, 내용은 판이 거의 다 커진 뒤 페이드 인한다.
// 움직이는 값은 clip-path(빈 판 하나라 다시 그리기 비용이 작다)·transform·opacity뿐이다.

export const RADIUS = 20;
const EASE = "cubic-bezier(0.2, 0, 0, 1)"; // 빠르게 출발해 끝에서 부드럽게 멈춤, 튕김 없음
const OPEN_MS = 340;
const CLOSE_MS = 280;
const FADE_MS = 160;

export type MorphParts = {
  root: HTMLElement; // 판·내용을 담고 잘라 내는 상자 (최종 크기)
  shadow: HTMLElement; // root와 같은 자리의 형제 — 잘리지 않는다
  content: HTMLElement;
  backdrop: HTMLElement;
};

const visible = (r: DOMRect) => r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;

/** 열기(open) 또는 닫기(close). 끝나면 풀리는 약속을 돌려준다. */
export function morph(parts: MorphParts, card: HTMLElement | null, dir: "open" | "close", reduced: boolean) {
  const { root, shadow, content, backdrop } = parts;
  const open = dir === "open";
  const p = root.getBoundingClientRect();
  const c = card?.getBoundingClientRect();
  const anims: Animation[] = [];
  // 움직임(판·얼굴)은 감속 곡선, 투명도는 시간 기준으로 구간을 잡는다(곡선이 구간을 앞당기지 않게)
  const play = (el: Element, frames: Keyframe[], ms: number, easing = EASE) =>
    anims.push(el.animate(frames, { duration: ms, easing, fill: "both" }));
  const at = (offset: number, opacity: number): Keyframe => ({ offset, opacity });
  const fade = (from: number, to: number): Keyframe[] => [{ opacity: from }, { opacity: to }];

  if (reduced || !c || !visible(c)) {
    // 움직임 줄이기(또는 카드가 화면 밖): 짧은 페이드만
    for (const el of [root, shadow, backdrop]) play(el, open ? fade(0, 1) : fade(1, 0), FADE_MS);
    return Promise.all(anims.map((a) => a.finished)).then(() => undefined);
  }

  const ms = open ? OPEN_MS : CLOSE_MS;
  const t = c.top - p.top;
  const l = c.left - p.left;
  const atCard = `inset(${t}px ${p.right - c.right}px ${p.bottom - c.bottom}px ${l}px round ${RADIUS}px)`;
  const full = `inset(0px 0px 0px 0px round ${RADIUS}px)`;
  const ordered = <T,>(a: T, b: T) => (open ? [a, b] : [b, a]);

  play(root, ordered({ clipPath: atCard }, { clipPath: full }), ms);
  play(backdrop, open ? fade(0, 1) : fade(1, 0), ms, "ease-out");
  // 그림자·내용은 판이 거의 다 커졌을 때만(열기), 줄기 시작하자마자 사라진다(닫기)
  play(shadow, open ? [at(0, 0), at(0.6, 0), at(1, 1)] : [at(0, 1), at(0.2, 0), at(1, 0)], ms, "linear");
  // 본문: 흐림·투명에서 시작해 판이 거의 다 펼쳐질 무렵(92%) 선명해진다. 닫을 땐 처음 100ms에 빠르게 흐려지며 사라진다.
  // 흐림은 전환 동안 내용 층 하나에만 걸고, 끝나면 애니메이션을 풀어 filter가 남지 않는다.
  const blur = (px: number, opacity: number, y: number, offset: number): Keyframe => ({
    offset,
    opacity,
    filter: `blur(${px}px)`,
    transform: y ? `translateY(${y}px)` : "none",
  });
  play(
    content,
    open
      ? [blur(12, 0, 8, 0), { ...blur(12, 0, 8, 0.3), easing: "ease-out" }, blur(0, 1, 0, 0.92), blur(0, 1, 0, 1)]
      : [{ ...blur(0, 1, 0, 0), easing: "ease-out" }, blur(10, 0, 8, 100 / ms), blur(10, 0, 8, 1)],
    ms,
    "linear",
  );

  // 카드 얼굴: 실제 카드의 복제가 판의 왼쪽 위를 따라 이동하며 사라진다(닫을 땐 반대로 나타난다)
  const face = card!.cloneNode(true) as HTMLElement;
  face.removeAttribute("href");
  face.removeAttribute("data-term"); // 진짜 카드만 찾히게
  face.querySelectorAll("[id]").forEach((e) => e.removeAttribute("id"));
  Object.assign(face.style, {
    position: "absolute",
    left: `${l}px`,
    top: `${t}px`,
    width: `${c.width}px`,
    height: `${c.height}px`,
    margin: "0",
    pointerEvents: "none",
    visibility: "visible",
  });
  face.setAttribute("aria-hidden", "true");
  face.inert = true;
  root.insertBefore(face, content);
  play(face, ordered({ transform: "translate(0px, 0px)" }, { transform: `translate(${-l}px, ${-t}px)` }), ms);
  // 카드 얼굴은 크기 그대로 위치만 이동하며, 열 땐 흐려지며 물러나고 닫을 땐 흐림에서 선명해지며 카드가 된다
  const faceFx = (px: number, opacity: number, offset: number): Keyframe => ({ offset, opacity, filter: `blur(${px}px)` });
  play(
    face,
    open
      ? [faceFx(0, 1, 0), faceFx(10, 0.8, 0.45), faceFx(10, 0, 0.75), faceFx(10, 0, 1)]
      : [faceFx(10, 0, 0), faceFx(10, 0, 0.3), faceFx(10, 0.8, 0.6), faceFx(0, 1, 1)],
    ms,
    "linear",
  );

  return Promise.all(anims.map((a) => a.finished)).then(() => {
    face.remove();
    // 끝난 모양을 유지하던 애니메이션을 풀어 원래 스타일로 돌린다
    anims.forEach((a) => a.cancel());
  });
}
