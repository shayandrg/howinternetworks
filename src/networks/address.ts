const toNumber = (address: string) => address.split(".").reduce((sum, part) => sum * 256 + Number(part), 0);

export const isIpv4 = (text: string) => /^\d{1,3}(\.\d{1,3}){3}$/.test(text) && text.split(".").every((part) => Number(part) < 256);

/** An address such as 1.1.1.1, or a block such as 1.1.1.0/24. */
export function isIpv4OrPrefix(text: string): boolean {
  const [address = "", length, ...rest] = text.split("/");
  return isIpv4(address) && !rest.length && (length === undefined || (/^\d{1,2}$/.test(length) && Number(length) <= 32));
}

export function prefixContains(prefix: string, address: string): boolean {
  const [start = "", length] = prefix.split("/");
  const size = 2 ** (32 - Number(length));
  return Math.floor(toNumber(start) / size) === Math.floor(toNumber(address) / size);
}
