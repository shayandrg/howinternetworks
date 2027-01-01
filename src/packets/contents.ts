/** What each message carries above TCP or UDP: DNS, TLS and HTTP, field by field. */
import { number, plural } from "@/lib/format";
import { ascii, dnsLabels, exampleRandom, ipv4, secret, u16, u24, u32, type Byte } from "./bytes";
import type { FieldDraft, LayerDraft } from "./types";

export const SITE = "www.example.com";

export type FieldOptions = Partial<Omit<FieldDraft, "name" | "plain" | "bytes" | "value" | "why">>;

export const field = (name: string, plain: string, bytes: Byte[], value: string | number, why: string, options: FieldOptions = {}): FieldDraft => ({
  name,
  plain,
  bytes,
  value: String(value),
  why,
  width: 1,
  ...options,
});


// ---------- What each message carries ----------

interface DnsOptions {
  reply?: boolean;
  recurse?: boolean;
  authoritative?: boolean;
  answer?: { ttl: number; ip: string };
  nameservers?: { zone: string; host: string; bytes: number[] }[];
  glue?: { host: string; address: string; pointer: number[] }[];
  edns?: boolean;
}

export function dnsMessage(id: number, name: string, { reply = false, recurse = true, authoritative = false, answer, nameservers = [], glue = [], edns = false }: DnsOptions = {}): LayerDraft[] {
  const flags = (reply ? 0x8000 : 0) | (authoritative ? 0x0400 : 0) | (recurse ? 0x0100 : 0) | (reply && recurse ? 0x0080 : 0);
  const rows: FieldDraft[][] = [
    [field("ID", "Question number", u16(id), "0x" + id.toString(16), "The answer carries the same number, so the two match up.", { example: true }),
      field("Flags", "Question or answer", u16(flags), reply ? (authoritative ? "Answer, first hand" : "Answer") : recurse ? "Question" : "Question, no errands", reply ? (authoritative ? "This server owns the name, so its word is final." : recurse ? "An answer, looked up on your behalf." : "Not the answer yet, but where to ask next.") : recurse ? "Please do all the looking up for me." : "Just tell me what you know yourself.", { kind: "bits" })],
    [field("Questions", "Questions", u16(1), 1, "One name is being asked about."), field("Answers", "Answers", u16(answer ? 1 : 0), answer ? 1 : 0, answer ? "One answer follows." : "No answer in here.")],
    [field("Authority", "Servers to ask", u16(nameservers.length), nameservers.length, nameservers.length ? "Servers that know more, listed below." : "No other servers are named."), field("Additional", "Extras", u16(glue.length + (edns ? 1 : 0)), glue.length + (edns ? 1 : 0), "Helpful records at the end.")],
    [field("Name", "Asking about", dnsLabels(name), name, "Each part starts with its length, so no dots are sent.", { kind: "labels", star: !reply })],
    [field("Type", "Kind of answer", u16(1), "A", "An IPv4 address, please."), field("Class", "Class", u16(1), "IN", "Internet. It is always this.")],
  ];
  if (answer) rows.push(
    [field("Name", "About", [0xc0, 12], name, "Two bytes that point back to the name above. It saves space."), field("Type", "Kind of answer", u16(1), "A", "An IPv4 address follows.")],
    [field("Class", "Class", u16(1), "IN", "Internet. It is always this."), field("TTL", "Keep it for", u32(answer.ttl), number(answer.ttl) + " s", `Remember this for ${Math.round(answer.ttl / 60)} minutes, then ask again.`)],
    [field("Length", "Answer size", u16(4), "4 bytes", "An IPv4 address is always 4 bytes."), field("Address", "The answer", ipv4(answer.ip), answer.ip, `This is where ${name} lives.`, { kind: "ip", star: true })]);
  nameservers.forEach(({ zone, host, bytes }, i) => rows.push([field("Nameserver", "Ask this one next", bytes, host, `It answers for ${zone}.`, { star: i === 0 })]));
  glue.forEach(({ host, address, pointer }) => rows.push([field("Address", "Its address", [...pointer, ...u16(1), ...u16(1), ...u32(172800), ...u16(4), ...ipv4(address)], `${host} is ${address}`, "Saves you one more lookup.")]));
  if (edns) rows.push([field("EDNS", "Extra abilities", [0, ...u16(41), ...u16(1232), 0, 0, 0, 0, 0, 0], "Up to 1,232 bytes", "I can take answers bigger than the old limit of 512.")]);
  return [{ name: "DNS", family: "names", summary: name, rows }];
}

const extension = (type: number, body: number[]) => [...u16(type), ...u16(body.length), ...body];

export function clientHello(): LayerDraft[] {
  const sni = extension(0, [...u16(SITE.length + 3), 0, ...u16(SITE.length), ...ascii(SITE)]);
  const groups = extension(10, [...u16(2), ...u16(29)]), signs = extension(13, [...u16(6), 4, 3, 8, 4, 4, 1]);
  const alpn = extension(16, [...u16(12), 2, ...ascii("h2"), 8, ...ascii("http/1.1")]), vers = extension(43, [2, 3, 4]), psk = extension(45, [1, 1]);
  const share = extension(51, [...u16(36), ...u16(29), ...u16(32), ...exampleRandom(77, 32)]);
  const used = [sni, groups, signs, alpn, vers, psk, share].reduce((n, e) => n + e.length, 0), pad = extension(21, new Array(512 - 81 - used - 4).fill(0));
  return [{ name: "TLS", family: "security", summary: "ClientHello", rows: [
    [field("Record", "TLS envelope", [22, 3, 1, ...u16(512)], "Handshake, 512 bytes", "TLS packs everything in records. This one is a handshake."), field("Message", "Which step", [1, ...u24(508)], "ClientHello", "The laptop speaks first and says what it can do.")],
    [field("Version", "Old version field", [3, 3], "TLS 1.2", "Kept for old equipment. The real version is further down.", { width: 0.7 }), field("Random", "Fresh random number", exampleRandom(11, 32), "32 random bytes", "New every time, so nobody can replay an old visit.", { example: true, width: 1.3 })],
    [field("Session ID", "Leftover ID", [32, ...exampleRandom(23, 32)], "32 bytes", "Not needed in TLS 1.3. Sent so old equipment stays calm.", { example: true, width: 0.8 }), field("Ciphers", "Locks I know", [...u16(4), 0x13, 1, 0x13, 3], "AES-128, ChaCha20", "The server picks one of these to seal the data.", { width: 1.2 }), field("Compression", "Compression", [1, 0], "None", "Turned off, because it once leaked secrets.", { width: 0.8 })],
    [field("Server name", "Which site", [...u16(512 - 81), ...sni], SITE, "Not sealed. Anyone on the way can read which site you visit.", { star: true, kind: "open" })],
    [field("Groups", "Key type", groups, "X25519", "How the two sides will agree on a key."), field("Signatures", "Proofs I accept", signs, "3 kinds", "Ways the server may prove who it is.")],
    [field("App protocol", "Language inside", alpn, "h2, http/1.1", "What we could speak once sealed."), field("TLS version", "Real version", vers, "TLS 1.3", "The newest one, and the only one offered.")],
    [field("Key mode", "Reuse of keys", psk, "With fresh keys", "Even a returning visit gets a new key.", { width: 0.8 }), field("Key share", "My half of the key", share, "32 bytes", "Safe to show. Useless without the secret half that stays home.", { example: true, width: 1.2 })],
    [field("Padding", "Filler", pad, `${pad.length - 4} zeros`, "Rounds it up to 512, which some old servers need.")],
  ] }];
}

const sealedField = (length: number, name = "Sealed data") => field(name, "Locked contents", secret(length), plural(length, "byte"), "Scrambled with a key only the two ends have.", { kind: "sealed", star: true });
const changeCipher = () => field("Change cipher", "Old signal", [20, 3, 3, 0, 1, 1], "From here on, sealed", "Means nothing in TLS 1.3. Sent so old equipment stays calm.");
/** Readable only with the key. */
export const insideSeal = (name: string, plain: string, value: string, why: string, more: FieldOptions = {}) => field(name, plain, [], value, why, { inside: true, ...more });

export function serverHello(): LayerDraft[] {
  const share = extension(51, [...u16(29), ...u16(32), ...exampleRandom(131, 32)]), vers = extension(43, [3, 4]);
  return [{ name: "TLS", family: "security", summary: "ServerHello", rows: [
    [field("Record", "TLS envelope", [22, 3, 3, ...u16(122)], "Handshake, 122 bytes", "The last part of the handshake sent in the open."), field("Message", "Which step", [2, ...u24(118)], "ServerHello", "The server answers and makes its choices.")],
    [field("Version", "Old version field", [3, 3], "TLS 1.2", "Kept for old equipment.", { width: 0.7 }), field("Random", "Fresh random number", exampleRandom(41, 32), "32 random bytes", "The server adds its own.", { example: true, width: 1.3 })],
    [field("Session ID", "Leftover ID", [32, ...exampleRandom(23, 32)], "Same as yours", "Copied back from the laptop, unused.", { example: true, width: 0.8 }), field("Cipher", "Chosen lock", [0x13, 1], "AES-128", "From now on, this lock seals the data.", { width: 1.2 }), field("Compression", "Compression", [0], "None", "Turned off, because it once leaked secrets.", { width: 0.8 })],
    [field("Key share", "Their half of the key", [...u16(46), ...share], "32 bytes", "Both sides can now make the same key. Nobody else can.", { example: true, star: true }), field("TLS version", "Real version", vers, "TLS 1.3", "Agreed.")],
    [changeCipher()],
  ] }, { name: "TLS", family: "security", summary: "Certificate", locked: true, rows: [
    [field("Record", "TLS envelope", [23, 3, 3, ...u16(1462)], "Sealed, 1,462 bytes", "Labelled as plain data, so spies learn nothing from it.")],
    [sealedField(1462, "Sealed handshake")],
    [insideSeal("Settings", "Language chosen", "http/1.1", "What we will speak inside.", { width: 0.9 }), insideSeal("Certificate", "Proof of identity", SITE, "Signed by an authority your laptop already trusts.", { width: 1.1 })],
    [insideSeal("Signature", "Proof it is really me", "Valid", "Only the real owner of the certificate could sign this.", { width: 0.9 }), insideSeal("Finished", "Nothing was changed", "Matches", "A check over the whole handshake.", { width: 1.1 })],
  ] }];
}

export const clientFinished = (): LayerDraft[] => [{ name: "TLS", family: "security", summary: "Finished", locked: true, rows: [
  [changeCipher()],
  [field("Record", "TLS envelope", [23, 3, 3, ...u16(53)], "Sealed, 53 bytes", "Labelled as plain data, so spies learn nothing from it.")],
  [sealedField(53, "Sealed handshake")],
  [insideSeal("Finished", "Nothing was changed", "Matches", "The laptop checked everything too. The door is locked now.")],
] }];

const headerLine = (s: string) => ascii(s + '\r\n');
/** Official name, plain name, the line itself, and why it is there. */
type HeaderLine = [name: string, plain: string, line: string, why: string];

const REQUEST: HeaderLine[] = [["Request", "What I want", "GET / HTTP/1.1", "The home page, please."], ["Host", "Which site", "Host: " + SITE, "One server can hold many sites."]];
const headers = (list: HeaderLine[], body?: number): FieldDraft[][] => {
  const fields = list.map(([name, plain, s, why], i) => field(name, plain, headerLine(s), s, why, { kind: "text", star: i === 0 }));
  fields.push(field("Blank line", "End of the headers", headerLine(""), "Empty", body ? "After this comes the page." : "That is the whole request."));
  if (body) fields.push(field("Body", "The page", secret(body), plural(body, "byte"), "The page itself, in HTML.", { kind: "body" }));
  return fields.map((f) => [f]);
};
/** An answer with a page of n bytes. */
export const httpAnswer = (n: number, close = false) => headers([["Status", "How it went", "HTTP/1.1 200 OK", "Found it. Here it comes."], ["Content-Type", "What it is", "Content-Type: text/html; charset=utf-8", "A web page."], ["Content-Length", "How big", `Content-Length: ${n}`, "So you know when it is complete."], ...(close ? ([["Connection", "Then what", "Connection: close", "We hang up after this."]] as HeaderLine[]) : [])], n);
export const httpRequest = (...more: HeaderLine[]) => headers([...REQUEST, ...more]);
export const byteLength = (rows: FieldDraft[][]) => rows.flat().reduce((n, f) => n + f.bytes.length, 0);

// HTTP on its own, or locked inside a TLS record
export function webLayers(rows: FieldDraft[][], summary: string, plain: boolean): LayerDraft[] {
  const http = { name: "HTTP", family: "apps" as const, summary, rows };
  if (plain) return [http];
  const n = byteLength(rows), body = n + 1;
  return [{ name: "TLS", family: "security", summary: "Sealed record", rows: [
    [field("Type", "Looks like", [23], "Application data", "All anyone else can tell is that it is data.", { width: 1.2 }), field("Version", "Old version field", [3, 3], "TLS 1.2", "Kept for old equipment.", { width: 0.8 }), field("Length", "Sealed size", u16(body + 16), plural(body + 16, "byte"), "The size stays visible.", { width: 1 })],
    [sealedField(body)],
    [field("Seal", "Tamper check", secret(16), "16 bytes", "Change one bit on the way and this no longer fits.", { kind: "sealed" })],
  ] }, { ...http, locked: true, rows: rows.map((r) => r.map((f) => ({ ...f, bytes: [], inside: true }))) }];
}
