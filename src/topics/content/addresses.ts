import type { TopicContent } from "../types";

// Every path follows roads drawn in public/scenes/<slug>.json, and every glow names an object in it.
const topics: Record<string, TopicContent> = {
  subnets: {
    line: "A block of addresses, cut into smaller blocks.",
    facts: [
      { label: "/24", value: "256 addresses" },
      { label: "/25", value: "128 addresses" },
      { label: "/26", value: "64 addresses" },
    ],
    sources: [
      { label: "RFC 4632", url: "https://www.rfc-editor.org/rfc/rfc4632" },
      { label: "RFC 950", url: "https://www.rfc-editor.org/rfc/rfc950" },
    ],
    steps: [
      {
        name: "The block",
        caption: "192.168.1.0/24 holds 256 addresses",
        moves: [],
        glow: ["block"],
      },
      {
        name: "Cut in half",
        caption: "The office takes the first 128",
        moves: [],
        glow: ["a"],
      },
      {
        name: "Cut again",
        caption: "Cameras get 64, guests get 64",
        moves: [],
        glow: ["b", "c"],
      },
      {
        name: "Inside",
        caption: "Same block? Talk directly",
        moves: [
          { label: "Hi", tone: "apps", path: ["a", "block"] },
        ],
        glow: ["a"],
      },
      {
        name: "Between",
        caption: "Another block? Go through the router",
        moves: [
          { label: "Hi", tone: "apps", path: ["a", "block", "router"] },
          { label: "Hi", tone: "apps", path: ["router", "block", "c"] },
        ],
        glow: ["router"],
      },
      {
        name: "Why",
        caption: "Guests never see the cameras",
        moves: [
          { label: "Blocked", tone: "lost", path: ["c", "block"] },
        ],
        glow: ["b"],
      },
    ],
  },
  nat: {
    line: "A whole home hides behind one public address.",
    facts: [
      { label: "Private", value: "192.168.x.x" },
      { label: "Public", value: "One for the home" },
      { label: "Remembers by", value: "Port number" },
    ],
    sources: [
      { label: "RFC 3022", url: "https://www.rfc-editor.org/rfc/rfc3022" },
      { label: "RFC 1918", url: "https://www.rfc-editor.org/rfc/rfc1918" },
    ],
    steps: [
      {
        name: "Inside",
        caption: "Home addresses do not work outside",
        moves: [],
        glow: ["home", "phone"],
      },
      {
        name: "Ask",
        caption: "The laptop asks for a page",
        moves: [
          { label: "From .10", tone: "names", path: ["home", "router"] },
        ],
        glow: ["router"],
      },
      {
        name: "Swap",
        caption: "The router puts its own address on it",
        moves: [],
        glow: ["router", "table"],
      },
      {
        name: "Out",
        caption: "The website sees only the router",
        moves: [
          { label: "From 192.0.2.7", tone: "names", path: ["router", "provider", "web"] },
        ],
        glow: ["web"],
      },
      {
        name: "Look up",
        caption: "The answer returns, and the list says who asked",
        moves: [
          { label: "Page", tone: "apps", path: ["web", "provider", "router"] },
        ],
        glow: ["table"],
      },
      {
        name: "Deliver",
        caption: "Back to the laptop",
        moves: [
          { label: "Page", tone: "apps", path: ["router", "home"] },
        ],
        glow: ["home"],
      },
    ],
  },
  ports: {
    line: "One address, many numbered doors.",
    facts: [
      { label: "Doors", value: "65,535" },
      { label: "Web", value: "443" },
      { label: "Names", value: "53" },
    ],
    sources: [
      { label: "RFC 6335", url: "https://www.rfc-editor.org/rfc/rfc6335" },
      { label: "IANA port list", url: "https://www.iana.org/assignments/service-names-port-numbers" },
    ],
    steps: [
      {
        name: "One address",
        caption: "The server has one address and many programs",
        moves: [],
        glow: ["server"],
      },
      {
        name: "Knock",
        caption: "Door 443 is for sealed web pages",
        moves: [
          { label: "Door 443", tone: "security", path: ["home", "provider", "server"] },
        ],
        glow: ["server"],
      },
      {
        name: "Answer",
        caption: "The web program answers",
        moves: [
          { label: "Page", tone: "apps", path: ["server", "provider", "home"] },
        ],
        glow: ["home"],
      },
      {
        name: "Reply door",
        caption: "Your laptop picked a door too, 52411",
        moves: [],
        glow: ["home"],
      },
      {
        name: "Closed",
        caption: "Door 22 stays shut to strangers",
        moves: [
          { label: "Door 22", tone: "lost", path: ["home", "provider", "server"] },
        ],
        glow: ["server"],
      },
    ],
  },
  "mac-addresses": {
    line: "A number for the network chip, used only inside the building.",
    facts: [
      { label: "Length", value: "6 bytes" },
      { label: "First half", value: "Who made it" },
      { label: "Reaches", value: "Only the next device" },
    ],
    sources: [
      { label: "RFC 7042", url: "https://www.rfc-editor.org/rfc/rfc7042" },
      { label: "IEEE", url: "https://standards.ieee.org/products-programs/regauth/" },
    ],
    steps: [
      {
        name: "Built in",
        caption: "Every network chip gets a number",
        moves: [],
        glow: ["chip"],
      },
      {
        name: "Send",
        caption: "The laptop writes the printer’s number on it",
        moves: [
          { label: "To …53:09", tone: "local", path: ["home", "switch"] },
        ],
        glow: ["home"],
      },
      {
        name: "Learn",
        caption: "The switch notes which cable the laptop is on",
        moves: [],
        glow: ["switch"],
      },
      {
        name: "Deliver",
        caption: "Only the printer gets it",
        moves: [
          { label: "To …53:09", tone: "local", path: ["switch", "printer"] },
        ],
        glow: ["printer"],
      },
      {
        name: "Outside",
        caption: "For the internet, it goes to the router",
        moves: [
          { label: "To …53:02", tone: "local", path: ["home", "switch", "router"] },
        ],
        glow: ["router"],
      },
      {
        name: "Stop",
        caption: "Beyond the router, the number is dropped",
        moves: [],
        glow: ["router"],
      },
    ],
  },
};

export default topics;
