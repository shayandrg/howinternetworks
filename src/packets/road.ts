import type { Host } from "./conversations";

/** The links between two hosts. Each link has its own pair of network cards. */
export interface Road {
  nearEnd: Host;
  stops: string[];
  boxes: string[];
  /** Last byte of the MAC address at either end of every link. */
  cards: [near: number, far: number][];
}

const FAR_ENDS: Partial<Record<Host, { box: string; stop: string; card: number }>> = {
  Root: { box: "Root server", stop: "At the root", card: 32 },
  ".com": { box: ".com server", stop: "At .com", card: 33 },
  Domain: { box: "Domain server", stop: "At example.com", card: 34 },
};

export function roadBetween(from: Host, to: Host): Road {
  const fromIsNear = from === "Laptop" || (from === "Resolver" && to !== "Laptop");
  const [nearEnd, farEnd] = fromIsNear ? [from, to] : [to, from];
  if (nearEnd === "Laptop" && farEnd === "Web") {
    return {
      nearEnd,
      stops: ["At home", "To the provider", "Under the sea", "Data centre"],
      boxes: ["Laptop", "Home router", "Provider", "Far router", "Web server"],
      cards: [[1, 2], [3, 4], [5, 6], [7, 8]],
    };
  }
  if (nearEnd === "Laptop") {
    return {
      nearEnd,
      stops: ["At home", "To the provider", "DNS network"],
      boxes: ["Laptop", "Home router", "Provider", farEnd === "DNS" ? "DNS server" : "Resolver"],
      cards: [[1, 2], [3, 4], [9, 10]],
    };
  }
  const end = FAR_ENDS[farEnd]!;
  return {
    nearEnd,
    stops: ["At the resolver", "On the way", end.stop],
    boxes: ["Resolver", "First router", "Last router", end.box],
    cards: [[10, 11], [12, 13], [14, end.card]],
  };
}
