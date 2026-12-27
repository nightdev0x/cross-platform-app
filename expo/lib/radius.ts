// Corner radii every part picks from; tailwind.config.ts maps them to rounded-tag / -control / -bubble / -card / -sheet / -hero.
export const radius = { tag: 6, control: 14, bubble: 20, card: 20, sheet: 28, hero: 28 } as const;

// A corner inside another, inset by `inset`, stays concentric with it.
export function innerRadius(outer: number, inset: number): number {
  return Math.max(0, outer - inset);
}
