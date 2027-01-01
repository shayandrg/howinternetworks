export const number = (n: number) => n.toLocaleString("en");

export const rounded = (n: number) => number(Math.round(n));

export const plural = (n: number, noun: string) => `${number(n)} ${noun}${n === 1 ? "" : "s"}`;

/** 1234567 becomes 1.2M. */
export const compact = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e4 ? `${Math.round(n / 1e3)}k` : rounded(n));

/** For search: lower case, without accents. */
export const plainText = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
