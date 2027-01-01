/** Every conversation the lessons show. Sequence numbers are worked out, never typed in. */
import type { LessonId } from "@/lessons/types";
import { ascii, dnsLabels, u16, u32 } from "./bytes";
import { byteLength, clientFinished, clientHello, dnsMessage, httpAnswer, httpRequest, serverHello, SITE, webLayers } from "./contents";
import type { LayerDraft } from "./types";

export type Host = "Laptop" | "DNS" | "Resolver" | "Root" | ".com" | "Domain" | "Web";

export const ADDRESSES: Record<Host, string> = {
  Laptop: "192.168.1.10",
  DNS: "8.8.8.8",
  Resolver: "8.8.8.8",
  Root: "198.41.0.4",
  ".com": "192.5.6.30",
  Domain: "198.51.100.53",
  Web: "203.0.113.10",
};

/** The largest piece of data one TCP packet carries on Ethernet. */
export const MAX_SEGMENT = 1460;
export const TCP_FLAG = { FIN: 1, SYN: 2, RST: 4, PSH: 8, ACK: 16, URG: 32, ECE: 64, CWR: 128 } as const;
const { FIN, SYN, PSH, ACK } = TCP_FLAG;

interface Exchange {
  from: Host;
  to: Host;
  /** What the message means, as one person would say it to another. */
  says: string;
  layers: LayerDraft[];
}

export interface UdpMessage extends Exchange {
  protocol: "udp";
  clientPort: number;
}

interface TcpOptions {
  /** Part of the TLS handshake, which plain HTTP does without. */
  handshake?: boolean;
  acknowledgment?: number;
  /** A range that arrived out of order. */
  selective?: [from: number, to: number];
  /** Sends bytes again that were sent before, from this number on. */
  resendFrom?: number;
}

export interface TcpMessage extends Exchange, TcpOptions {
  protocol: "tcp";
  flags: number;
}

/** A TCP message with its place in the two byte streams. */
export interface PlacedTcpMessage extends TcpMessage {
  sequence: number;
  acknowledgment: number;
  /** Where its data starts within the whole answer, and how long it is. */
  offset: number;
  length: number;
  /** How far it moves the sender's sequence number. */
  advance: number;
  /** The last message from the other side that moved its sequence number. */
  answers?: PlacedTcpMessage;
}

export type PlacedMessage = UdpMessage | PlacedTcpMessage;

interface Conversation<Message> {
  ports?: { laptop: number; web: number };
  messages: Message[];
}

const udp = (from: Host, to: Host, clientPort: number, says: string, layers: LayerDraft[]): UdpMessage => ({ protocol: "udp", from, to, clientPort, says, layers });
const tcp = (from: Host, to: Host, flags: number, says: string, layers: LayerDraft[] = [], options: TcpOptions = {}): TcpMessage => ({ protocol: "tcp", from, to, flags, says, layers, ...options });

const TWO_DAYS = 172800;
const ROOT_REFERRAL = [...dnsLabels("com"), ...u16(2), ...u16(1), ...u32(TWO_DAYS), ...u16(20), ...dnsLabels("a.gtld-servers.net")];
const comReferral = (n: number) => [0xc0, 16, ...u16(2), ...u16(1), ...u32(TWO_DAYS), ...u16(6), 3, ...ascii(`ns${n}`), 0xc0, 16];
const webAnswer = (ttl: number) => ({ ttl, ip: ADDRESSES.Web });

interface Script extends Conversation<UdpMessage | TcpMessage> {
  /** First sequence number of the laptop and of the web server. */
  start: [laptop: number, web: number];
}

const SCRIPTS: Record<LessonId, (plain: boolean) => Script> = {
  home: (plain) => ({
    ports: { laptop: 52411, web: plain ? 80 : 443 },
    start: [1000, 5000],
    messages: [
      udp("Laptop", "DNS", 61744, "Where is www.example.com?", dnsMessage(0x7c42, SITE)),
      udp("DNS", "Laptop", 61744, "At 203.0.113.10", dnsMessage(0x7c42, SITE, { reply: true, answer: webAnswer(1722) })),
      tcp("Laptop", "Web", SYN, "Can we talk?"),
      tcp("Web", "Laptop", SYN | ACK, "Yes. Can you hear me?"),
      tcp("Laptop", "Web", ACK, "Yes, go ahead"),
      tcp("Laptop", "Web", PSH | ACK, "Let’s speak in code", clientHello(), { handshake: true }),
      tcp("Web", "Laptop", PSH | ACK, "Here is proof it’s me", serverHello(), { handshake: true }),
      tcp("Laptop", "Web", PSH | ACK, "Good. Sealed from now on", clientFinished(), { handshake: true }),
      tcp("Laptop", "Web", PSH | ACK, "Send me the home page", webLayers(httpRequest(["Accept", "What I can read", "Accept: text/html", "A web page is fine."]), "GET / HTTP/1.1", plain)),
      tcp("Web", "Laptop", PSH | ACK, "Here it is", webLayers(httpAnswer(12500), "200 OK", plain)),
    ],
  }),
  dns: () => ({
    start: [0, 0],
    messages: [
      udp("Laptop", "Resolver", 54871, "Where is www.example.com?", dnsMessage(0x9a3e, SITE)),
      udp("Resolver", "Root", 38143, "Where is www.example.com?", dnsMessage(0x51c7, SITE, { recurse: false, edns: true })),
      udp("Root", "Resolver", 38143, "Not here. Ask .com", dnsMessage(0x51c7, SITE, { reply: true, recurse: false, edns: true, nameservers: [{ zone: ".com", host: "a.gtld-servers.net", bytes: ROOT_REFERRAL }], glue: [{ host: "a.gtld-servers.net", address: "192.5.6.30", pointer: [0xc0, 0x30] }] })),
      udp("Resolver", ".com", 41766, "Where is www.example.com?", dnsMessage(0x2b90, SITE, { recurse: false, edns: true })),
      udp(".com", "Resolver", 41766, "Ask example.com itself", dnsMessage(0x2b90, SITE, {
        reply: true,
        recurse: false,
        edns: true,
        nameservers: [1, 2].map((n) => ({ zone: "example.com", host: `ns${n}.example.com`, bytes: comReferral(n) })),
        glue: [{ host: "ns1", address: "198.51.100.53", pointer: [0xc0, 0x2d] }, { host: "ns2", address: "198.51.100.54", pointer: [0xc0, 0x3f] }],
      })),
      udp("Resolver", "Domain", 50911, "Where is www.example.com?", dnsMessage(0xe604, SITE, { recurse: false, edns: true })),
      udp("Domain", "Resolver", 50911, "At 203.0.113.10", dnsMessage(0xe604, SITE, { reply: true, recurse: false, authoritative: true, edns: true, answer: webAnswer(3600) })),
      udp("Resolver", "Laptop", 54871, "Found it: 203.0.113.10", dnsMessage(0x9a3e, SITE, { reply: true, answer: webAnswer(3600) })),
    ],
  }),
  tcp: () => {
    const wholeAnswer = httpAnswer(2820, true);
    const piece = (index: number): LayerDraft[] => [{ name: "HTTP", family: "apps", summary: `Piece ${index + 1} of 2`, rows: wholeAnswer, piece: index }];
    const request = httpRequest(["Accept", "What I can read", "Accept: */*", "Anything is fine."], ["Connection", "Then what", "Connection: close", "Hang up when done."]);
    return {
      ports: { laptop: 49152, web: 80 },
      start: [0, 0],
      messages: [
        tcp("Laptop", "Web", SYN, "Can we talk?"),
        tcp("Web", "Laptop", SYN | ACK, "Yes. Can you hear me?"),
        tcp("Laptop", "Web", ACK, "Yes, go ahead"),
        tcp("Laptop", "Web", PSH | ACK, "Send me the home page", webLayers(request, "GET / HTTP/1.1", true)),
        tcp("Web", "Laptop", ACK, "Got your 73 bytes"),
        tcp("Web", "Laptop", ACK, "Here is piece 1", piece(0)),
        tcp("Web", "Laptop", ACK, "Here is piece 2", piece(1)),
        tcp("Laptop", "Web", ACK, "Piece 1 is missing", [], { acknowledgment: 1, selective: [1461, 2921] }),
        tcp("Web", "Laptop", ACK, "Here is piece 1 again", piece(0), { resendFrom: 1 }),
        tcp("Laptop", "Web", ACK, "Now I have both"),
        tcp("Laptop", "Web", FIN | ACK, "I’m done"),
        tcp("Web", "Laptop", ACK, "Noted"),
        tcp("Web", "Laptop", FIN | ACK, "I’m done too"),
        tcp("Laptop", "Web", ACK, "Goodbye"),
      ],
    };
  },
};

/** Follows both byte streams, as two real computers would. */
function place(script: Script, plain: boolean): PlacedMessage[] {
  const next = new Map<Host, number>([["Laptop", script.start[0]], ["Web", script.start[1]]]);
  const latest = new Map<Host, PlacedTcpMessage>();
  return script.messages.map((message) => {
    if (message.protocol === "udp") return message;
    if (plain && message.handshake) return { ...message, sequence: 0, acknowledgment: 0, offset: 0, length: 0, advance: 0 };
    const total = byteLength(message.layers.flatMap((layer) => layer.rows));
    const piece = message.layers[0]?.piece;
    const offset = (piece ?? 0) * MAX_SEGMENT;
    const length = piece === undefined ? total : Math.min(MAX_SEGMENT, total - offset);
    const placed: PlacedTcpMessage = {
      ...message,
      sequence: message.resendFrom ?? next.get(message.from)!,
      acknowledgment: message.flags & ACK ? (message.acknowledgment ?? next.get(message.to)!) : 0,
      offset,
      length,
      advance: length + (message.flags & (SYN | FIN) ? 1 : 0),
      answers: latest.get(message.to),
    };
    if (message.resendFrom === undefined) next.set(message.from, placed.sequence + placed.advance);
    if (placed.advance) latest.set(message.from, placed);
    return placed;
  });
}

const cache = new Map<string, Conversation<PlacedMessage>>();

export function conversation(lesson: LessonId, plain = false): Conversation<PlacedMessage> {
  const key = `${lesson}:${plain}`;
  let found = cache.get(key);
  if (!found) {
    const script = SCRIPTS[lesson](plain);
    found = { ports: script.ports, messages: place(script, plain) };
    cache.set(key, found);
  }
  return found;
}
