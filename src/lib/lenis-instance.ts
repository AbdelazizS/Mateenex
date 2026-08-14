import type Lenis from "lenis";

// Lenis animates the native scroll position itself and keeps its own internal
// target/velocity state. A raw `window.scrollTo()` moves the browser's scroll
// position but leaves Lenis unaware, so on its next animation frame it can
// fight back toward its stale target. Anything resetting scroll (like route
// transitions) needs to go through Lenis's own `scrollTo`, not the native API.
let instance: Lenis | null = null;

export function setLenisInstance(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenisInstance() {
  return instance;
}
