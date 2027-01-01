export const clamp = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value));

export const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2);

export const easeOut = (t: number) => 1 - (1 - t) ** 3;
