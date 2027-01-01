import type { TopicContent } from "../types";

// Every path follows roads drawn in public/scenes/<slug>.json, and every glow names an object in it.
const topics: Record<string, TopicContent> = {
  cookies: {
    line: "A small note a site leaves with you, to know you next time.",
    facts: [
      { label: "Size", value: "About 4 kB each" },
      { label: "Sent", value: "With every request" },
      { label: "Read by", value: "Only the site that set it" },
    ],
    sources: [
      { label: "RFC 6265", url: "https://www.rfc-editor.org/rfc/rfc6265" },
    ],
    steps: [
      {
        name: "First visit",
        caption: "The shop has never seen you",
        moves: [
          { label: "Page?", tone: "names", path: ["home", "web"] },
        ],
        glow: ["home"],
      },
      {
        name: "Note",
        caption: "It sends a page and a small note",
        moves: [
          { label: "Cookie", tone: "transport", path: ["web", "home"] },
        ],
        glow: ["cookie"],
      },
      {
        name: "Keep",
        caption: "Your browser keeps the note",
        moves: [],
        glow: ["home", "cookie"],
      },
      {
        name: "Show it",
        caption: "Next time the note goes along",
        moves: [
          { label: "Page? + cookie", tone: "transport", path: ["home", "web"] },
        ],
        glow: ["web"],
      },
      {
        name: "Remember",
        caption: "The shop finds your basket",
        moves: [
          { label: "8f3a?", tone: "names", path: ["web", "memory"] },
          { label: "Basket", tone: "apps", path: ["memory", "web"] },
        ],
        glow: ["memory"],
      },
      {
        name: "Welcome",
        caption: "You are still signed in",
        moves: [
          { label: "Page", tone: "apps", path: ["web", "home"] },
        ],
        glow: ["home"],
      },
    ],
  },
  caching: {
    line: "The fastest request is the one you never send.",
    facts: [
      { label: "Rule", value: "Cache-Control" },
      { label: "Check", value: "ETag" },
      { label: "Unchanged", value: "304, no body" },
    ],
    sources: [
      { label: "RFC 9111", url: "https://www.rfc-editor.org/rfc/rfc9111" },
      { label: "RFC 9110", url: "https://www.rfc-editor.org/rfc/rfc9110" },
    ],
    steps: [
      {
        name: "First time",
        caption: "The page comes from far away",
        moves: [
          { label: "Page?", tone: "names", path: ["home", "edge", "origin"] },
          { label: "Page", tone: "apps", path: ["origin", "edge", "home"] },
        ],
        glow: ["origin"],
      },
      {
        name: "Keep",
        caption: "Your browser puts a copy on its shelf",
        moves: [
          { label: "Copy", tone: "apps", path: ["home", "own"] },
        ],
        glow: ["own"],
      },
      {
        name: "Again",
        caption: "Back so soon? Straight from the shelf",
        moves: [
          { label: "Copy", tone: "apps", path: ["own", "home"] },
        ],
        glow: ["own", "home"],
      },
      {
        name: "Too old",
        caption: "After a while it asks: still the same?",
        moves: [
          { label: "Changed?", tone: "names", path: ["home", "edge"] },
        ],
        glow: ["edge"],
      },
      {
        name: "No",
        caption: "A tiny answer: keep yours",
        moves: [
          { label: "304", tone: "transport", path: ["edge", "home"] },
        ],
        glow: ["home"],
      },
    ],
  },
  cors: {
    line: "Your browser asks a site before letting another site read it.",
    facts: [
      { label: "Stands for", value: "Cross-origin resource sharing" },
      { label: "Enforced by", value: "The browser" },
      { label: "Header", value: "Access-Control-Allow-Origin" },
    ],
    sources: [
      { label: "Fetch standard", url: "https://fetch.spec.whatwg.org/#http-cors-protocol" },
    ],
    steps: [
      {
        name: "One page",
        caption: "A shop page wants data from elsewhere",
        moves: [],
        glow: ["page"],
      },
      {
        name: "Ask",
        caption: "The browser asks the weather site first",
        moves: [
          { label: "May shop read?", tone: "names", path: ["page", "gate", "api"] },
        ],
        glow: ["gate"],
      },
      {
        name: "Yes",
        caption: "It says yes, so the page may read it",
        moves: [
          { label: "Yes", tone: "security", path: ["api", "gate"] },
          { label: "Weather", tone: "apps", path: ["api", "gate", "page"] },
        ],
        glow: ["api"],
      },
      {
        name: "Try the bank",
        caption: "The same page tries your bank",
        moves: [
          { label: "Balance?", tone: "names", path: ["page", "gate", "bank"] },
        ],
        glow: ["bank"],
      },
      {
        name: "No",
        caption: "No permission, so the browser hides the answer",
        moves: [
          { label: "Hidden", tone: "lost", path: ["bank", "gate"] },
        ],
        glow: ["gate"],
      },
    ],
  },
  "http2-or-3": {
    line: "Same requests, but one lost piece no longer stops the rest.",
    facts: [
      { label: "HTTP/2", value: "Over TCP" },
      { label: "HTTP/3", value: "Over QUIC, on UDP" },
      { label: "Gain", value: "Lost pieces hurt less" },
    ],
    sources: [
      { label: "RFC 9113", url: "https://www.rfc-editor.org/rfc/rfc9113" },
      { label: "RFC 9114", url: "https://www.rfc-editor.org/rfc/rfc9114" },
    ],
    steps: [
      {
        name: "Together",
        caption: "Both send many files over one connection",
        moves: [
          { label: "Files?", tone: "names", path: ["home", "lanes", "web"] },
        ],
        glow: ["lanes"],
      },
      {
        name: "Lose one",
        caption: "One piece goes missing on the way",
        moves: [
          { label: "Lost", tone: "lost", path: ["web", "lanes"] },
        ],
        glow: ["lanes"],
      },
      {
        name: "HTTP/2 waits",
        caption: "All files stop until it arrives again",
        moves: [],
        glow: ["home"],
      },
      {
        name: "HTTP/3 goes on",
        caption: "Only that one file waits",
        moves: [
          { label: "Files", tone: "apps", path: ["web", "lanes", "home"] },
        ],
        glow: ["lanes", "home"],
      },
      {
        name: "Quick start",
        caption: "HTTP/3 also shakes hands in one trip",
        moves: [
          { label: "Hello", tone: "security", path: ["home", "lanes", "web"] },
          { label: "Hello", tone: "security", path: ["web", "lanes", "home"] },
        ],
        glow: ["web"],
      },
    ],
  },
  rendering: {
    line: "How text from a server becomes a picture on your screen.",
    facts: [
      { label: "Order", value: "Read, measure, paint" },
      { label: "Smooth", value: "60 pictures a second" },
      { label: "Slowed by", value: "Large scripts" },
    ],
    sources: [
      { label: "HTML standard", url: "https://html.spec.whatwg.org/" },
    ],
    steps: [
      {
        name: "Read",
        caption: "HTML becomes a tree of parts",
        moves: [],
        glow: ["html"],
      },
      {
        name: "Style",
        caption: "CSS says how each part looks",
        moves: [
          { label: "CSS", tone: "transport", path: ["html", "layout"] },
        ],
        glow: ["layout"],
      },
      {
        name: "Measure",
        caption: "Every box gets a size and a place",
        moves: [],
        glow: ["layout"],
      },
      {
        name: "Paint",
        caption: "Colours, words and pictures are filled in",
        moves: [
          { label: "Boxes", tone: "transport", path: ["layout", "paint"] },
        ],
        glow: ["paint"],
      },
      {
        name: "Show",
        caption: "The finished picture reaches the glass",
        moves: [
          { label: "Picture", tone: "apps", path: ["paint", "screen"] },
        ],
        glow: ["screen"],
      },
      {
        name: "Again",
        caption: "You scroll, and it repeats",
        moves: [],
        glow: ["screen"],
      },
    ],
  },
};

export default topics;
