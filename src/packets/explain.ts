/** Turns an opened packet into what a person looks at: fields, pictures of their bytes, and every byte of the frame. */
import type { Tone } from "@/lib/tone";
import { number, plural } from "@/lib/format";
import { hex, type Byte } from "./bytes";
import type { OpenedPacket, PacketField, PacketLayer } from "./types";

export interface ViewedLayer {
  name: string;
  summary: string;
  /** Colour of its fields and bytes. */
  tone: Tone;
  isSealed: boolean;
  isOpened: boolean;
  sizeText: string;
  length: number;
  rows: PacketField[][];
}

const firstInside = (layer: PacketLayer) => layer.rows.flat().find((field) => field.inside);

/** Without the key, a locked layer is one block. Even the number of lines inside is hidden. */
function seal(layer: PacketLayer): ViewedLayer {
  const readable = layer.rows.filter((row) => !row[0]!.inside);
  const base = { name: "Sealed", summary: "no key", isSealed: true, isOpened: false, sizeText: sizeText(layer), length: layer.length };
  if (readable.length) return { ...base, tone: layer.family, rows: readable };
  const inside = firstInside(layer)!;
  const contents: PacketField = { ...inside, id: "Sealed", name: "Contents", plain: "Locked contents", value: plural(inside.length, "byte"), why: "Without the key this is noise.", kind: "sealed", inside: false, was: null };
  return { ...base, tone: "sealed", rows: [[contents]] };
}

const sizeText = (layer: PacketLayer) => (layer.length ? plural(layer.length, "byte") : "inside the seal");

export const viewLayers = (packet: OpenedPacket, isSpying: boolean): ViewedLayer[] =>
  packet.layers.map((layer) =>
    layer.locked && isSpying
      ? seal(layer)
      : { name: layer.name, summary: layer.summary, tone: layer.family, isSealed: false, isOpened: !!layer.locked, sizeText: sizeText(layer), length: layer.length, rows: layer.rows },
  );

/** True for the block that stands for a whole locked layer. Its bytes belong to the layer below. */
export const isStandIn = (field: PacketField) => field.id === "Sealed";

/** How much of the frame is addressing and bookkeeping, and how much is the message itself. */
export function wrappingSize({ layers, frame }: OpenedPacket) {
  const padding = layers[0]!.rows.flat().find((field) => field.name === "Padding")?.length ?? 0;
  const wrapping = layers.slice(0, 3).reduce((sum, layer) => sum + layer.length, 0) + padding;
  return { wrapping, content: frame.length - wrapping };
}

export interface ByteBox {
  text: string;
  caption?: string;
  style: "plain" | "lit" | "dim" | "bare";
  width: number;
}

const box = (text: string, style: ByteBox["style"] = "plain", width = 1, caption?: string): ByteBox => ({ text, style, width, caption });

function domainNameBoxes(bytes: number[]): ByteBox[] {
  const boxes: ByteBox[] = [];
  for (let at = 0; at < bytes.length; ) {
    const length = bytes[at]!;
    boxes.push(box(String(length), "dim", 0.45));
    if (length) boxes.push(box(String.fromCharCode(...bytes.slice(at + 1, at + 1 + length)), "plain", length * 0.3));
    at += length + 1;
  }
  return boxes;
}

/** A small picture of how the bytes of a field carry its value. */
export function illustrate(field: PacketField, frame: Byte[]): ByteBox[] {
  if (field.kind === "flags") return field.flags!.map(({ name, on }) => box(name, on ? "lit" : "dim"));
  if (field.kind === "sum") {
    const [theirs, arrived, next] = field.sum!.map(number);
    return [box(theirs!, "plain", 1.6, "their number"), box("+", "bare", 0.35), box(arrived!, "plain", 1.2, "arrived"), box("=", "bare", 0.35), box(next!, "lit", 1.6, "next one")];
  }
  if (field.inside) return [];
  const bytes = frame.slice(field.offset, field.offset + field.length);
  const known = bytes.filter((byte): byte is number => byte !== null);
  if (known.length !== bytes.length) return [];
  switch (field.kind) {
    case "ip":
      return known.map((byte) => box(String(byte), "plain", 1, hex(byte)));
    case "mac":
      return known.map((byte) => box(hex(byte)));
    case "bits":
      return known.flatMap((byte) => [...byte.toString(2).padStart(8, "0")]).map((bit) => box(bit, bit === "1" ? "lit" : "dim"));
    case "labels":
      return domainNameBoxes(known);
    case undefined:
      return known.length <= 4 ? known.map((byte) => box(hex(byte))) : [];
    default:
      return [];
  }
}

export interface FieldNote {
  icon: "check" | "unlocked" | "locked" | "eye";
  text: string;
}

/** Who can read a field, or whether its checksum adds up. */
export function noteFor(field: PacketField, isSpying: boolean): FieldNote | null {
  if (field.kind === "check") return { icon: "check", text: "Adds up" };
  if (field.inside) return { icon: "unlocked", text: "Opened with the laptop’s key" };
  if (field.kind === "sealed") return { icon: "locked", text: isSpying ? "Nobody on the way can read this" : "Only the two ends can open it" };
  if (field.kind === "open") return { icon: "eye", text: "Anyone on the way can read this" };
  return null;
}

export function positionText({ offset, length }: PacketField): string {
  if (!length) return "";
  return length === 1 ? `Byte ${offset + 1}` : `Bytes ${number(offset + 1)} to ${number(offset + length)}`;
}

interface ByteOwner {
  field: PacketField;
  layer: number;
}

export type DumpRow =
  | { kind: "bytes"; offset: string; cells: (ByteOwner & { at: number; text: string })[]; text: string }
  /** A long run of one field, folded up. */
  | { kind: "gap"; owner: ByteOwner; text: string };

const ROW_LENGTH = 8;
const LONGEST_UNFOLDED = 40;

function printable(byte: Byte): string {
  if (byte === null) return "·";
  return byte >= 32 && byte < 127 ? String.fromCharCode(byte) : ".";
}

/** Every byte, eight to a row. */
export function dumpRows(frame: Byte[], layers: ViewedLayer[]): DumpRow[] {
  const owners: ByteOwner[] = new Array(frame.length);
  layers.forEach((layer, index) => {
    for (const field of layer.rows.flat()) {
      if (field.inside || field.sharesByte || isStandIn(field)) continue;
      for (let at = field.offset; at < field.offset + field.length; at++) owners[at] = { field, layer: index };
    }
  });
  const rows: DumpRow[] = [];
  let folded = 0;
  for (let start = 0; start < frame.length; start += ROW_LENGTH) {
    const end = Math.min(start + ROW_LENGTH, frame.length);
    const owner = owners[start]!;
    const fieldEnd = owner.field.offset + owner.field.length;
    if (owner.field.length > LONGEST_UNFOLDED && start >= owner.field.offset + ROW_LENGTH && end + ROW_LENGTH <= fieldEnd) {
      folded += ROW_LENGTH;
      if (end + 2 * ROW_LENGTH > fieldEnd) {
        rows.push({ kind: "gap", owner, text: `${number(folded)} more bytes` });
        folded = 0;
      }
      continue;
    }
    const bytes = frame.slice(start, end);
    rows.push({
      kind: "bytes",
      offset: start.toString(16).padStart(4, "0"),
      cells: bytes.map((byte, index) => ({ ...owners[start + index]!, at: start + index, text: hex(byte) })),
      text: bytes.map(printable).join(""),
    });
  }
  return rows;
}

const CHANGE_GROUPS: [name: string, pattern: RegExp][] = [
  ["MAC addresses", /^Ethernet/],
  ["TTL", /TTL/],
  ["Address", /^IP\.(Source|Destination)/],
  ["Checksums", /Checksum/],
];

/** What the routers changed, in groups a person can name. */
export const groupChanges = ({ changes }: OpenedPacket) =>
  CHANGE_GROUPS.map(([name, pattern]) => ({ name, changes: changes.filter(({ fieldId }) => pattern.test(fieldId)) })).filter((group) => group.changes.length);
