/** A byte, or null when nobody outside the conversation could know it: sealed data, page contents. */
export type Byte = number | null;

export const u16 = (n: number) => [(n >> 8) & 255, n & 255];
export const u24 = (n: number) => [(n >> 16) & 255, ...u16(n)];
export const u32 = (n: number) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
export const ipv4 = (address: string) => address.split(".").map(Number);
export const ascii = (text: string) => [...text].map((char) => char.charCodeAt(0));
export const secret = (length: number): Byte[] => new Array(length).fill(null);
/** A domain name as DNS sends it: every part starts with its length. */
export const dnsLabels = (name: string) => [...name.split(".").flatMap((part) => [part.length, ...ascii(part)]), 0];
/** Addresses reserved for documentation (RFC 7042). */
export const documentationMac = (n: number) => [0, 0, 0x5e, 0, 0x53, n];

export const hex = (byte: Byte) => (byte === null ? "··" : byte.toString(16).padStart(2, "0"));
export const hex16 = (n: number) => `0x${n.toString(16).padStart(4, "0")}`;

/** Example random bytes. They never change, so the picture never jumps. */
export function exampleRandom(seed: number, length: number): number[] {
  let state = seed;
  return Array.from({ length }, () => {
    state = (Math.imul(state, 1103515245) + 12345) >>> 0;
    return (state >>> 16) & 255;
  });
}

/** The internet checksum: add up 16-bit words, fold the carry, flip every bit. Null when a byte is secret. */
export function checksum(bytes: Byte[]): number | null {
  let sum = 0;
  for (let i = 0; i < bytes.length; i += 2) {
    const high = bytes[i];
    const low = i + 1 < bytes.length ? bytes[i + 1] : 0;
    if (high == null || low == null) return null;
    sum += (high << 8) | low;
  }
  while (sum > 0xffff) sum = (sum & 0xffff) + (sum >>> 16);
  return ~sum & 0xffff;
}
