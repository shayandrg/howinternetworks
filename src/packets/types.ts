import type { Family } from "@/lib/tone";
import type { Byte } from "./bytes";

/** How the meaning panel illustrates a field. */
export type FieldKind = "flags" | "sum" | "ip" | "mac" | "bits" | "labels" | "ttl" | "check" | "sealed" | "open" | "text" | "body";

export interface FieldDraft {
  /** The official name. */
  name: string;
  /** What it means to someone who never heard of it. */
  plain: string;
  bytes: Byte[];
  value: string;
  why: string;
  /** Share of the row it takes. */
  width: number;
  kind?: FieldKind;
  /** Selected first when its layer opens. */
  star?: boolean;
  /** The value differs in every real capture. */
  example?: boolean;
  /** Readable only with the key, so it has no bytes of its own on the wire. */
  inside?: boolean;
  /** Shares its byte with the field before it. */
  sharesByte?: boolean;
  flags?: { name: string; on: boolean }[];
  sum?: [number, number, number];
  ttl?: number;
}

export interface LayerDraft {
  name: string;
  family: Family;
  summary: string;
  rows: FieldDraft[][];
  /** Everything in this layer is encrypted. */
  locked?: boolean;
  /** Which part of a longer answer this message carries. */
  piece?: number;
}

export interface PacketField extends FieldDraft {
  id: string;
  offset: number;
  length: number;
  /** The value when the packet left its sender, if a router changed it. */
  was: string | null;
}

export interface PacketLayer extends Omit<LayerDraft, "rows"> {
  offset: number;
  length: number;
  rows: PacketField[][];
}

export interface PacketChange {
  fieldId: string;
  layer: number;
  name: string;
}

export interface OpenedPacket {
  says: string;
  frame: Byte[];
  layers: PacketLayer[];
  stops: string[];
  /** True when the packet travels from the first stop to the last. */
  outbound: boolean;
  routersPassed: number;
  parts: number;
  changes: PacketChange[];
  locked: boolean;
}
