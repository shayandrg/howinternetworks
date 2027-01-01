/** Builds one packet as it looks on one link of its way, byte by byte, and explains every field. */
import type { LessonId } from "@/lessons/types";
import { number, plural } from "@/lib/format";
import { checksum, documentationMac, hex, hex16, ipv4, u16, u32, type Byte } from "./bytes";
import { byteLength, field, insideSeal } from "./contents";
import { ADDRESSES, conversation, MAX_SEGMENT, TCP_FLAG, type Host, type PlacedMessage, type PlacedTcpMessage, type UdpMessage } from "./conversations";
import { roadBetween } from "./road";
import type { FieldDraft, LayerDraft, OpenedPacket, PacketField, PacketLayer } from "./types";

/** The home's address on the internet, which the router puts in place of the laptop's. */
const HOME_ADDRESS = "192.0.2.7";
const FIRST_TTL = 64;
const SHORTEST_FRAME = 60;
const ETHERNET_HEADER = 14;
const SERVICES: Record<number, string> = { 53: "DNS", 80: "HTTP", 443: "HTTPS" };
const HOST_NAMES: Record<Host, string> = { Laptop: "laptop", DNS: "DNS server", Resolver: "resolver", Root: "root server", ".com": ".com server", Domain: "example.com server", Web: "web server" };
const FLAG_ORDER = ["CWR", "ECE", "URG", "ACK", "PSH", "RST", "SYN", "FIN"] as const;
const FLAG_MEANINGS: Record<number, string> = {
  2: "SYN asks to open a connection.",
  18: "ACK says yes. SYN asks the same back.",
  16: "ACK says your bytes arrived.",
  24: "PSH says hand this to the app right away.",
  17: "FIN says I have nothing more to send.",
};

export interface PacketView {
  /** Which link of the road to look at. */
  stop?: number;
  /** Which packet, when the message needs several. */
  part?: number;
  plain?: boolean;
}

const messageAt = (lesson: LessonId, index: number, plain: boolean) => conversation(lesson, plain).messages[index]!;
const partCount = (message: PlacedMessage) => (message.protocol === "udp" || !message.length ? 1 : Math.ceil(message.length / MAX_SEGMENT));

export const packetParts = (lesson: LessonId, index: number, plain = false) => partCount(messageAt(lesson, index, plain));
export const messageCount = (lesson: LessonId, plain = false) => conversation(lesson, plain).messages.length;

/** The slice of the app's data that travels in this packet. */
function contentsOf(message: PlacedMessage, part: number): LayerDraft[] {
  const start = message.protocol === "tcp" ? message.offset + part * MAX_SEGMENT : 0;
  const end = message.protocol === "tcp" ? Math.min(start + MAX_SEGMENT, message.offset + message.length) : Infinity;
  let position = 0;
  const clip = (whole: FieldDraft): FieldDraft[] => {
    const from = position;
    const to = (position += whole.bytes.length);
    if (to <= start || from >= end) return [];
    const bytes = whole.bytes.slice(Math.max(0, start - from), end - from);
    if (bytes.length === whole.bytes.length) return [whole];
    const continues = from < start;
    return [{ ...whole, bytes, value: plural(bytes.length, "byte"), why: continues ? "Carries on from the packet before." : "The rest follows in the next packet.", star: whole.star || continues }];
  };
  const layers = message.layers.map((layer) => ({
    ...layer,
    rows: layer.rows.map((row) => row.flatMap((item) => (item.inside ? (layer.locked && part ? [] : [item]) : clip(item)))).filter((row) => row.length),
  }));
  return layers
    .filter((layer) => layer.rows.length || layer.locked)
    .map((layer) => (layer.rows.length ? layer : { ...layer, rows: [[insideSeal("Body", "The page, continued", `Packet ${part + 1} of ${partCount(message)}`, "More of the same page.", { star: true })]] }));
}

const portText = (port: number) => (SERVICES[port] ? `${port}, ${SERVICES[port]}` : String(port));
const portField = (name: string, port: number, why: string, star = false) =>
  field(name, SERVICES[port] ? "Which service" : "Reply to this door", u16(port), portText(port), why, { example: !SERVICES[port], star });
const spacer = () => field("No-op", "Spacer", [1], "Spacer", "An empty byte that keeps things lined up.", { width: 0.5 });
/** Filled in by writeChecksums once the rest of the packet exists. */
const checksumField = (plain: string, why: string, width = 1) => field("Checksum", plain, [0, 0], "", why, { kind: "check", width });

function tcpOptions(message: PlacedTcpMessage): FieldDraft[][] {
  if (message.flags & TCP_FLAG.SYN) {
    return [
      [field("Max segment", "Biggest piece", [2, 4, ...u16(MAX_SEGMENT)], "1,460 bytes", "The most I can take in one packet.")],
      [spacer(), field("Window scale", "Room multiplier", [3, 3, 7], "× 128", "Multiply the window by 128 from now on.", { width: 1.5 })],
      [spacer(), spacer(), field("SACK allowed", "Can report gaps", [4, 2], "Yes", "I can tell you exactly which piece is missing.")],
    ];
  }
  if (!message.selective) return [];
  const [from, to] = message.selective;
  return [
    [spacer(), spacer(), field("SACK", "Report of a gap", [5, 10], "1 block", "What follows arrived out of order.")],
    [field("From", "First byte I have", u32(from), number(from), "Everything from here arrived.", { star: true }), field("To", "Up to", u32(to), number(to), "The first byte I do not have after that.")],
  ];
}

function tcpLayer(message: PlacedTcpMessage, ports: { laptop: number; web: number }, part: number, hasData: boolean): LayerDraft {
  const [sourcePort, destinationPort] = message.from === "Laptop" ? [ports.laptop, ports.web] : [ports.web, ports.laptop];
  const door = (port: number, host: Host) => (SERVICES[port] ? `The door for ${SERVICES[port]} on the ${HOST_NAMES[host]}.` : "A number the laptop picked for this conversation.");
  const sequence = message.sequence + part * MAX_SEGMENT;
  const acknowledges = !!(message.flags & TCP_FLAG.ACK);
  const sequenceWhy = message.flags & TCP_FLAG.SYN
    ? "I count my bytes from here. Real ones start at a random number."
    : message.resendFrom !== undefined
      ? "The same number as before, because it is the same piece."
      : hasData ? "The number of the first byte in here." : "Where my next byte will be.";
  const acknowledgmentWhy = !acknowledges ? "Not used yet. Nothing has arrived." : message.selective ? "Still waiting for this one." : "Everything before this number has arrived.";
  const { answers } = message;
  const sum = answers && acknowledges && !message.selective ? { kind: "sum" as const, sum: [answers.sequence, answers.advance, message.acknowledgment] as [number, number, number] } : {};
  const options = tcpOptions(message);
  const headerLength = 20 + byteLength(options);
  const flags = FLAG_ORDER.map((name) => ({ name, on: !!(message.flags & TCP_FLAG[name]) }));
  return {
    name: "TCP",
    family: "transport",
    summary: `port ${destinationPort}`,
    rows: [
      [portField("Source port", sourcePort, door(sourcePort, message.from)), portField("Destination port", destinationPort, door(destinationPort, message.to))],
      [field("Sequence", "My byte number", u32(sequence), number(sequence), sequenceWhy, { example: true })],
      [field("Acknowledgment", "Next byte I expect", u32(message.acknowledgment), number(message.acknowledgment), acknowledgmentWhy, sum)],
      [
        field("Header", "Header size", [(headerLength / 4) << 4], `${headerLength} bytes`, "Where the header ends and the data begins.", { width: 0.8 }),
        field("Flags", "What kind of message", [message.flags], flags.filter((flag) => flag.on).map((flag) => flag.name).join(", "), FLAG_MEANINGS[message.flags]!, { kind: "flags", flags, star: !message.selective, width: 0.9 }),
        field("Window", "Room to receive", u16(65535), "65,535", "How much you may send before you wait for me.", { width: 0.9 }),
      ],
      [checksumField("Does it add up?", "Covers this whole message. One wrong bit and it is dropped."), field("Urgent", "Urgent data", [0, 0], "0", "A leftover. Almost nobody uses it.")],
      ...options,
    ],
  };
}

function udpLayer(message: UdpMessage, dataLength: number): LayerDraft {
  const asks = message.from === "Laptop" || (message.from === "Resolver" && message.to !== "Laptop");
  const [sourcePort, destinationPort] = asks ? [message.clientPort, 53] : [53, message.clientPort];
  const door = (port: number) => (port === 53 ? "The door for DNS questions." : "A number picked for this one question.");
  return {
    name: "UDP",
    family: "transport",
    summary: `port ${destinationPort}`,
    rows: [
      [portField("Source port", sourcePort, door(sourcePort)), portField("Destination port", destinationPort, door(destinationPort), true)],
      [field("Length", "Size from here", u16(8 + dataLength), plural(8 + dataLength, "byte"), "This header and everything inside it."), checksumField("Does it add up?", "Covers this whole message. One wrong bit and it is dropped.")],
    ],
  };
}

interface IpDetails {
  message: PlacedMessage;
  source: string;
  destination: string;
  protocol: "TCP" | "UDP";
  length: number;
  identification: number;
  ttl: number;
  translated: boolean;
}

function ipLayer({ message, source, destination, protocol, length, identification, ttl, translated }: IpDetails): LayerDraft {
  const laptopWhy = translated ? "Your home, as the internet sees it. The router swapped it." : "Your laptop. This address only works inside your home.";
  return {
    name: "IP",
    family: "routing",
    summary: destination,
    rows: [
      [
        field("Version", "IP version", [0x45], "4", "Addresses with four numbers, like 203.0.113.10.", { width: 0.5 }),
        field("Header", "Header size", [], "20 B", "Twenty bytes, so nothing extra was added.", { width: 0.5, sharesByte: true }),
        field("Priority", "Priority", [0], "Normal", "No special treatment on the way.", { width: 0.8 }),
        field("Total length", "Packet size", u16(length), plural(length, "byte"), "From here to the end of the data.", { width: 1.2 }),
      ],
      [
        field("Identification", "Packet number", u16(identification), `0x${identification.toString(16)}`, "Helps to rebuild a packet that was split.", { example: true }),
        field("Flags", "May it be split?", [0x40, 0], "Don’t fragment", "Too big for a road? Then drop it and tell me.", { kind: "bits" }),
      ],
      [
        field("TTL", "Hops left", [ttl], ttl, "Each router takes one away. At zero the packet is dropped.", { kind: "ttl", ttl, width: 0.8 }),
        field("Protocol", "What is inside", [protocol === "TCP" ? 6 : 17], protocol, `Hand it to ${protocol} when it arrives.`, { width: 0.8 }),
        checksumField("Header check", "Every router works it out again, because the TTL changed.", 1.2),
      ],
      [field("Source", "Sent from", ipv4(source), source, message.from === "Laptop" ? laptopWhy : `The ${HOST_NAMES[message.from]}.`, { kind: "ip" })],
      [field("Destination", "Going to", ipv4(destination), destination, message.to === "Laptop" ? laptopWhy : `The ${HOST_NAMES[message.to]}. No router on the way changes this.`, { kind: "ip", star: true })],
    ],
  };
}

function ethernetLayer(from: { box: string; card: number }, to: { box: string; card: number }): LayerDraft {
  const text = (card: number) => documentationMac(card).map(hex).join(":");
  return {
    name: "Ethernet",
    family: "local",
    summary: `to ${to.box}`,
    rows: [
      [field("Destination", "Next stop", documentationMac(to.card), text(to.card), `${to.box}. This changes on every link.`, { kind: "mac", star: true, example: true })],
      [field("Source", "Sent by", documentationMac(from.card), text(from.card), `${from.box}, for this link only.`, { kind: "mac", example: true })],
      [field("Type", "What is inside", [8, 0], "IPv4", "An IP packet is inside.")],
    ],
  };
}

const bytesOf = (layers: LayerDraft[]) => layers.flatMap((layer) => layer.rows.flat().flatMap((item) => item.bytes));

function writeChecksum(layer: LayerDraft, covered: Byte[]) {
  const target = layer.rows.flat().find((item) => item.name === "Checksum")!;
  const sum = checksum(covered);
  Object.assign(target, sum === null
    ? { bytes: [null, null], value: "Not shown", why: "It covers the sealed bytes too, so it can’t be worked out here.", kind: undefined }
    : { bytes: u16(sum), value: hex16(sum) });
}

/** Gives every field its place in the frame. Padding comes last on the wire, although Ethernet owns it. */
function assemble(drafts: LayerDraft[], padding: number): { frame: Byte[]; layers: PacketLayer[] } {
  const frame: Byte[] = [];
  const layers = drafts.map((draft, layerIndex): PacketLayer => {
    const start = frame.length;
    let count = 0;
    const rows = draft.rows.map((row) => row.map((item): PacketField => {
      const id = `${draft.name}${layerIndex > 3 ? 2 : ""}.${item.name}.${count++}`;
      if (item.sharesByte) return { ...item, id, offset: frame.length - 1, length: 1, was: null };
      const placed = { ...item, id, offset: frame.length, length: item.bytes.length, was: null };
      frame.push(...item.bytes);
      return placed;
    }));
    return { ...draft, rows, offset: start, length: frame.length - start };
  });
  // What is inside a seal has the seal's place on the wire
  layers.forEach((layer, index) => {
    const seal = [layer, layers[index - 1]].flatMap((owner) => owner?.rows.flat() ?? []).find((item) => item.kind === "sealed");
    for (const item of layer.rows.flat()) if (item.inside) Object.assign(item, { offset: seal?.offset ?? layer.offset, length: seal?.length ?? 0 });
  });
  if (padding) {
    layers[0]!.rows[2]!.push({ ...field("Padding", "Filler", new Array(padding).fill(0), `${padding} zeros`, "A frame may not be shorter than 60 bytes."), id: "Ethernet.Padding", offset: frame.length, length: padding, was: null });
    frame.push(...new Array<Byte>(padding).fill(0));
  }
  return { frame, layers };
}

function build(lesson: LessonId, index: number, stop: number, part: number, plain: boolean) {
  const { ports } = conversation(lesson, plain);
  const message = messageAt(lesson, index, plain);
  const road = roadBetween(message.from, message.to);
  const outbound = message.from === road.nearEnd;
  const routersPassed = outbound ? stop : road.stops.length - 1 - stop;
  const addressOf = (host: Host) => (host === "Laptop" && stop > 0 ? HOME_ADDRESS : ADDRESSES[host]);
  const [source, destination] = [addressOf(message.from), addressOf(message.to)];

  const contents = contentsOf(message, part);
  const data = bytesOf(contents);
  const transport = message.protocol === "tcp" ? tcpLayer(message, ports!, part, data.length > 0) : udpLayer(message, data.length);
  const segmentLength = byteLength(transport.rows) + data.length;
  const pseudoHeader = [...ipv4(source), ...ipv4(destination), 0, message.protocol === "tcp" ? 6 : 17, ...u16(segmentLength)];
  writeChecksum(transport, [...pseudoHeader, ...bytesOf([transport]), ...data]);

  const length = 20 + segmentLength;
  const ip = ipLayer({ message, source, destination, protocol: message.protocol === "tcp" ? "TCP" : "UDP", length, identification: (0x3a10 + index * 0x1d + part) & 0xffff, ttl: FIRST_TTL - routersPassed, translated: stop > 0 });
  writeChecksum(ip, bytesOf([ip]));

  const near = { box: road.boxes[stop]!, card: road.cards[stop]![0] };
  const far = { box: road.boxes[stop + 1]!, card: road.cards[stop]![1] };
  const ethernet = outbound ? ethernetLayer(near, far) : ethernetLayer(far, near);
  const padding = Math.max(0, SHORTEST_FRAME - ETHERNET_HEADER - length);
  return { ...assemble([ethernet, ip, transport, ...contents], padding), message, road, outbound, routersPassed };
}

export function openPacket(lesson: LessonId, index: number, { stop = 0, part = 0, plain = false }: PacketView = {}): OpenedPacket {
  const packet = build(lesson, index, stop, part, plain);
  const firstStop = packet.outbound ? 0 : packet.road.stops.length - 1;
  const changes: OpenedPacket["changes"] = [];
  if (stop !== firstStop) {
    const sent = new Map(build(lesson, index, firstStop, part, plain).layers.flatMap((layer) => layer.rows.flat()).map((item) => [item.id, item.value]));
    packet.layers.forEach((layer, layerIndex) => {
      for (const item of layer.rows.flat()) {
        const was = sent.get(item.id);
        if (was === undefined || was === item.value) continue;
        item.was = was;
        changes.push({ fieldId: item.id, layer: layerIndex, name: `${layer.name} ${item.name.toLowerCase()}` });
      }
    });
  }
  return {
    says: packet.message.says,
    frame: packet.frame,
    layers: packet.layers,
    stops: packet.road.stops,
    outbound: packet.outbound,
    routersPassed: packet.routersPassed,
    parts: partCount(packet.message),
    changes,
    locked: packet.layers.some((layer) => layer.locked),
  };
}
