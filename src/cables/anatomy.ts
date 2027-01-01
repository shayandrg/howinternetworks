/** What a deep-sea cable is made of, from the outside in. */
export interface CableLayer {
  name: string;
  color: string;
  material: string;
  purpose: string;
  /** Radius in the drawing. */
  radius: number;
  facts: { label: string; value: string }[];
}

export const CABLE_LAYERS: readonly CableLayer[] = [
  { name: "Plastic", color: "#a4abb5", material: "Polyethylene", purpose: "Keeps the sea out", radius: 112, facts: [{ label: "Made of", value: "Polyethylene" }] },
  { name: "Steel", color: "#d3d8df", material: "Wires", purpose: "Takes the strain", radius: 88, facts: [{ label: "Made of", value: "Steel wire" }, { label: "Main threat", value: "Fishing, anchors" }] },
  { name: "Copper", color: "#e39a5f", material: "Tube", purpose: "Carries the power", radius: 62, facts: [{ label: "Made of", value: "Copper or aluminium" }, { label: "Powers", value: "Repeaters" }] },
  { name: "Gel", color: "#e9dfb4", material: "Petroleum jelly", purpose: "Cushions the glass", radius: 44, facts: [{ label: "Made of", value: "Petroleum jelly" }] },
  { name: "Glass", color: "#74a9ff", material: "Thin as a hair", purpose: "Carries the light", radius: 82, facts: [{ label: "Made of", value: "Glass" }, { label: "Direction", value: "One fibre each way" }] },
];

export const WHOLE_CABLE = {
  name: "Whole",
  caption: "As wide as a garden hose",
  facts: [
    { label: "Width", value: "About 25 mm" },
    { label: "Weight", value: "1.4 t per km" },
  ],
};

export const CAPTIONS = [WHOLE_CABLE.caption, "Plastic keeps the sea out", "Steel takes the strain", "Copper carries the power", "Gel cushions the glass", "Glass carries every message"];

export const SOURCE = { label: "TeleGeography", url: "https://www2.telegeography.com/submarine-cable-faqs-frequently-asked-questions" };
