import type { TopicContent } from "../types";

// Every path follows roads drawn in public/scenes/<slug>.json, and every glow names an object in it.
const topics: Record<string, TopicContent> = {
  "send-an-email": {
    line: "An email hops between post offices until it waits in the right box.",
    facts: [
      { label: "Sending", value: "SMTP" },
      { label: "Reading", value: "IMAP" },
      { label: "Finding the server", value: "DNS, MX record" },
    ],
    sources: [
      { label: "RFC 5321", url: "https://www.rfc-editor.org/rfc/rfc5321" },
      { label: "RFC 9051", url: "https://www.rfc-editor.org/rfc/rfc9051" },
    ],
    steps: [
      {
        name: "Write",
        caption: "Alice presses Send",
        moves: [],
        glow: ["home"],
      },
      {
        name: "Hand over",
        caption: "Her app gives it to her mail server",
        moves: [
          { label: "Email", tone: "apps", path: ["home", "provider", "out"] },
        ],
        glow: ["out"],
      },
      {
        name: "Find",
        caption: "Her server looks up where Bob’s mail lives",
        moves: [],
        glow: ["out", "in"],
      },
      {
        name: "Deliver",
        caption: "Server passes it to server, sealed",
        moves: [
          { label: "Email", tone: "security", path: ["out", "in"] },
        ],
        glow: ["in"],
      },
      {
        name: "Wait",
        caption: "It waits until Bob looks",
        moves: [],
        glow: ["in"],
      },
      {
        name: "Read",
        caption: "Bob’s phone asks, and there it is",
        moves: [
          { label: "Any mail?", tone: "names", path: ["bob", "in"] },
          { label: "Email", tone: "apps", path: ["in", "bob"] },
        ],
        glow: ["bob"],
      },
    ],
  },
  "video-call": {
    line: "A server introduces you, then video takes the shortest road.",
    facts: [
      { label: "Built on", value: "WebRTC" },
      { label: "Carried by", value: "UDP" },
      { label: "Feels natural", value: "Under 150 ms each way" },
    ],
    sources: [
      { label: "RFC 8825", url: "https://www.rfc-editor.org/rfc/rfc8825" },
      { label: "RFC 8445", url: "https://www.rfc-editor.org/rfc/rfc8445" },
    ],
    steps: [
      {
        name: "Call",
        caption: "You press Call",
        moves: [
          { label: "Call", tone: "names", path: ["home", "provider", "meet"] },
        ],
        glow: ["home", "meet"],
      },
      {
        name: "Ring",
        caption: "The server rings your friend",
        moves: [
          { label: "Ring", tone: "names", path: ["meet", "far", "friend"] },
        ],
        glow: ["friend"],
      },
      {
        name: "Exchange",
        caption: "Each side learns where the other is",
        moves: [
          { label: "Address", tone: "routing", path: ["friend", "far", "meet"] },
          { label: "Address", tone: "routing", path: ["meet", "provider", "home"] },
        ],
        glow: ["meet"],
      },
      {
        name: "Seal",
        caption: "Both agree on a secret key",
        moves: [
          { label: "Key", tone: "security", path: ["home", "provider", "meet", "far", "friend"] },
        ],
        glow: ["home", "friend"],
      },
      {
        name: "Talk",
        caption: "Face and voice, fifty small packets a second",
        moves: [
          { label: "Video", tone: "apps", path: ["home", "provider", "meet", "far", "friend"] },
          { label: "Video", tone: "apps", path: ["friend", "far", "meet", "provider", "home"] },
        ],
        glow: ["home", "friend"],
      },
      {
        name: "Lose one",
        caption: "A lost packet is skipped, never resent",
        moves: [
          { label: "Lost", tone: "lost", path: ["home", "provider", "meet"] },
        ],
        glow: [],
      },
    ],
  },
  "stream-a-film": {
    line: "The film is cut into short pieces and kept close to you.",
    facts: [
      { label: "Piece length", value: "2 to 10 seconds" },
      { label: "Quality", value: "Chosen piece by piece" },
      { label: "Carried by", value: "HTTPS" },
    ],
    sources: [
      { label: "RFC 8216", url: "https://www.rfc-editor.org/rfc/rfc8216" },
    ],
    steps: [
      {
        name: "Prepare",
        caption: "The film is cut into pieces, in many qualities",
        moves: [],
        glow: ["reel", "origin"],
      },
      {
        name: "Spread",
        caption: "Copies go out to cities at night",
        moves: [
          { label: "Pieces", tone: "apps", path: ["origin", "edge"] },
        ],
        glow: ["edge"],
      },
      {
        name: "Ask",
        caption: "Your TV asks for the list of pieces",
        moves: [
          { label: "List?", tone: "names", path: ["tv", "provider", "edge"] },
        ],
        glow: ["tv"],
      },
      {
        name: "Play",
        caption: "Pieces arrive faster than you watch",
        moves: [
          { label: "Piece 1", tone: "apps", path: ["edge", "provider", "tv"] },
          { label: "Piece 2", tone: "apps", path: ["edge", "provider", "tv"] },
        ],
        glow: ["tv"],
      },
      {
        name: "Adapt",
        caption: "Slow line? The next piece is smaller",
        moves: [
          { label: "Small piece", tone: "transport", path: ["edge", "provider", "tv"] },
        ],
        glow: ["tv"],
      },
      {
        name: "Enjoy",
        caption: "The film never stopped",
        moves: [],
        glow: ["tv"],
      },
    ],
  },
};

export default topics;
