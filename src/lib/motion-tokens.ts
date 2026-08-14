// Shared motion vocabulary for the navigation system. Keeping one signature
// easing pair means every micro-interaction reads as part of the same system
// instead of a collection of one-off tweaks.

/** Entrance / layout transitions — settled, confident, never bouncy. */
export const EASE_ENTRANCE = [0.22, 1, 0.36, 1] as const;

/** Hover / press micro-interactions — quick and precise. */
export const EASE_MICRO = [0.4, 0, 0.2, 1] as const;

export const DURATION = {
  instant: 0.15,
  micro: 0.2,
  fast: 0.3,
  base: 0.4,
} as const;
