/** Protocol families. Each one has a colour in app/assets/css/tokens.css. */
export type Family = "local" | "routing" | "transport" | "names" | "security" | "apps";

/** A family colour, or the warning colour of something that did not arrive. */
export type Tone = Family | "lost" | "sealed";

/** For the `--tone` property that components paint themselves with. */
export const toneColor = (tone: Tone) => `var(--tone-${tone})`;
