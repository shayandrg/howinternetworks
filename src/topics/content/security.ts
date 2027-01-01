import type { TopicContent } from "../types";

// Every path follows roads drawn in public/scenes/<slug>.json, and every glow names an object in it.
const topics: Record<string, TopicContent> = {
  keys: {
    line: "Two matching keys: one for everyone, one only for you.",
    facts: [
      { label: "Public", value: "Locks" },
      { label: "Private", value: "Opens" },
      { label: "Also", value: "Private signs, public checks" },
    ],
    sources: [
      { label: "RFC 8017", url: "https://www.rfc-editor.org/rfc/rfc8017" },
      { label: "RFC 7748", url: "https://www.rfc-editor.org/rfc/rfc7748" },
    ],
    steps: [
      {
        name: "Make two",
        caption: "Your device makes a matching pair",
        moves: [],
        glow: ["private", "public"],
      },
      {
        name: "Share one",
        caption: "Anyone may have the green key",
        moves: [
          { label: "Green key", tone: "security", path: ["home", "box", "friend"] },
        ],
        glow: ["public", "friend"],
      },
      {
        name: "Lock",
        caption: "Your friend locks a message with it",
        moves: [],
        glow: ["friend", "box"],
      },
      {
        name: "Send",
        caption: "On the way, nobody can open it",
        moves: [
          { label: "Locked", tone: "security", path: ["friend", "box", "home"] },
        ],
        glow: ["box"],
      },
      {
        name: "Open",
        caption: "Only your red key opens it",
        moves: [],
        glow: ["private", "home"],
      },
      {
        name: "Never share",
        caption: "The red key never travels",
        moves: [],
        glow: ["private"],
      },
    ],
  },
  certificates: {
    line: "A signed card that proves a website is who it says.",
    facts: [
      { label: "Lasts", value: "Often 90 days" },
      { label: "Signed by", value: "An authority" },
      { label: "Checked by", value: "Your browser" },
    ],
    sources: [
      { label: "RFC 5280", url: "https://www.rfc-editor.org/rfc/rfc5280" },
      { label: "RFC 8555", url: "https://www.rfc-editor.org/rfc/rfc8555" },
    ],
    steps: [
      {
        name: "Ask",
        caption: "The site asks for a certificate",
        moves: [
          { label: "Sign me", tone: "names", path: ["web", "cert", "ca"] },
        ],
        glow: ["web", "ca"],
      },
      {
        name: "Prove",
        caption: "It proves that it controls the name",
        moves: [
          { label: "Proof", tone: "security", path: ["ca", "cert", "web"] },
        ],
        glow: ["ca"],
      },
      {
        name: "Sign",
        caption: "The authority signs the card",
        moves: [
          { label: "Certificate", tone: "security", path: ["ca", "cert", "web"] },
        ],
        glow: ["cert"],
      },
      {
        name: "Show",
        caption: "The site shows it to every visitor",
        moves: [
          { label: "Certificate", tone: "security", path: ["web", "home"] },
        ],
        glow: ["web"],
      },
      {
        name: "Check",
        caption: "Your browser knows that signature",
        moves: [],
        glow: ["home", "ca"],
      },
      {
        name: "Trust",
        caption: "Names match, so the padlock appears",
        moves: [],
        glow: ["home"],
      },
    ],
  },
  padlock: {
    line: "What the lock in your browser promises, and what it does not.",
    facts: [
      { label: "Promises", value: "Private, unchanged, right site" },
      { label: "Does not promise", value: "An honest site" },
      { label: "Made by", value: "TLS" },
    ],
    sources: [
      { label: "RFC 8446", url: "https://www.rfc-editor.org/rfc/rfc8446" },
    ],
    steps: [
      {
        name: "Meet",
        caption: "Browser and server agree on a key",
        moves: [
          { label: "Hello", tone: "security", path: ["home", "lock", "web"] },
          { label: "Hello", tone: "security", path: ["web", "lock", "home"] },
        ],
        glow: ["home", "web"],
      },
      {
        name: "Seal",
        caption: "Everything travels inside a closed tube",
        moves: [
          { label: "Sealed", tone: "security", path: ["home", "lock", "web"] },
        ],
        glow: ["lock"],
      },
      {
        name: "Listen",
        caption: "Someone on the Wi-Fi sees noise",
        moves: [],
        glow: ["watcher"],
      },
      {
        name: "Still visible",
        caption: "They can see which site, not which page",
        moves: [],
        glow: ["watcher", "web"],
      },
      {
        name: "Careful",
        caption: "A fake shop can have a padlock too",
        moves: [],
        glow: ["lock"],
      },
    ],
  },
  vpns: {
    line: "A closed tube to a server you trust, which speaks for you.",
    facts: [
      { label: "Hides from", value: "The café and provider" },
      { label: "Does not hide from", value: "The VPN itself" },
      { label: "Common kinds", value: "WireGuard, IPsec" },
    ],
    sources: [
      { label: "RFC 4301", url: "https://www.rfc-editor.org/rfc/rfc4301" },
      { label: "WireGuard", url: "https://www.wireguard.com/protocol/" },
    ],
    steps: [
      {
        name: "Before",
        caption: "The café can see where you go",
        moves: [],
        glow: ["watcher", "home"],
      },
      {
        name: "Dig",
        caption: "A sealed tube to the VPN server",
        moves: [
          { label: "Key", tone: "security", path: ["home", "provider", "vpn"] },
          { label: "Key", tone: "security", path: ["vpn", "provider", "home"] },
        ],
        glow: ["vpn"],
      },
      {
        name: "Inside",
        caption: "Your request travels in the tube",
        moves: [
          { label: "Sealed", tone: "security", path: ["home", "provider", "vpn"] },
        ],
        glow: ["provider"],
      },
      {
        name: "Out",
        caption: "The VPN asks the website for you",
        moves: [
          { label: "Page?", tone: "names", path: ["vpn", "web"] },
        ],
        glow: ["web"],
      },
      {
        name: "Seen as",
        caption: "The website sees the VPN’s address",
        moves: [
          { label: "Page", tone: "apps", path: ["web", "vpn"] },
        ],
        glow: ["web", "vpn"],
      },
      {
        name: "Back",
        caption: "The answer returns through the tube",
        moves: [
          { label: "Sealed", tone: "security", path: ["vpn", "provider", "home"] },
        ],
        glow: ["home"],
      },
    ],
  },
  tor: {
    line: "Three helpers, and no one knows both you and the site.",
    facts: [
      { label: "Relays", value: "3 in a row" },
      { label: "Run by", value: "Volunteers" },
      { label: "Price", value: "Slower" },
    ],
    sources: [
      { label: "Tor Project", url: "https://support.torproject.org/" },
    ],
    steps: [
      {
        name: "Wrap",
        caption: "Your message gets three locks, one inside another",
        moves: [],
        glow: ["onion", "home"],
      },
      {
        name: "Guard",
        caption: "The first relay opens one, and knows you",
        moves: [
          { label: "Locked ×3", tone: "security", path: ["home", "guard"] },
        ],
        glow: ["guard"],
      },
      {
        name: "Middle",
        caption: "The second knows neither end",
        moves: [
          { label: "Locked ×2", tone: "security", path: ["guard", "middle"] },
        ],
        glow: ["middle"],
      },
      {
        name: "Exit",
        caption: "The third opens the last lock",
        moves: [
          { label: "Locked ×1", tone: "security", path: ["middle", "exit"] },
        ],
        glow: ["exit"],
      },
      {
        name: "Visit",
        caption: "The site sees only the exit",
        moves: [
          { label: "Page?", tone: "names", path: ["exit", "web"] },
        ],
        glow: ["web"],
      },
      {
        name: "Return",
        caption: "The answer is wrapped again on the way back",
        moves: [
          { label: "Page", tone: "security", path: ["web", "exit", "middle", "guard", "home"] },
        ],
        glow: ["home"],
      },
    ],
  },
  ddos: {
    line: "Thousands of hijacked gadgets knock at once, so nobody gets in.",
    facts: [
      { label: "Stands for", value: "Distributed denial of service" },
      { label: "Uses", value: "Hijacked cameras, routers" },
      { label: "Answer", value: "Filter and spread" },
    ],
    sources: [
      { label: "RFC 4732", url: "https://www.rfc-editor.org/rfc/rfc4732" },
    ],
    steps: [
      {
        name: "Hijack",
        caption: "Badly protected gadgets are taken over",
        moves: [],
        glow: ["b1", "b2", "b3", "b4", "b5"],
      },
      {
        name: "Flood",
        caption: "They all knock at the same second",
        moves: [
          { label: "Junk", tone: "lost", path: ["b1", "shield"] },
          { label: "Junk", tone: "lost", path: ["b2", "shield"] },
          { label: "Junk", tone: "lost", path: ["b3", "shield"] },
          { label: "Junk", tone: "lost", path: ["b4", "shield"] },
        ],
        glow: ["shield"],
      },
      {
        name: "Jam",
        caption: "Real visitors cannot get through",
        moves: [
          { label: "Hello", tone: "names", path: ["you", "shield"] },
        ],
        glow: ["you"],
      },
      {
        name: "Filter",
        caption: "A large network soaks up the junk",
        moves: [],
        glow: ["shield"],
      },
      {
        name: "Through",
        caption: "Only real visitors pass",
        moves: [
          { label: "Hello", tone: "names", path: ["you", "shield", "web"] },
          { label: "Page", tone: "apps", path: ["web", "shield", "you"] },
        ],
        glow: ["web", "you"],
      },
    ],
  },
  firewalls: {
    line: "A gatekeeper with a list of who may pass.",
    facts: [
      { label: "Looks at", value: "Address, port, direction" },
      { label: "Remembers", value: "What you asked for" },
      { label: "Default", value: "Closed" },
    ],
    sources: [
      { label: "RFC 2979", url: "https://www.rfc-editor.org/rfc/rfc2979" },
    ],
    steps: [
      {
        name: "Rule",
        caption: "Out is fine. In needs an invitation",
        moves: [],
        glow: ["wall"],
      },
      {
        name: "Ask",
        caption: "You ask a website for a page",
        moves: [
          { label: "Page?", tone: "names", path: ["home", "wall", "web"] },
        ],
        glow: ["home"],
      },
      {
        name: "Remember",
        caption: "The firewall notes that you asked",
        moves: [],
        glow: ["wall"],
      },
      {
        name: "Let in",
        caption: "The answer may pass",
        moves: [
          { label: "Page", tone: "apps", path: ["web", "wall", "home"] },
        ],
        glow: ["web"],
      },
      {
        name: "Turn away",
        caption: "A stranger knocks, and nobody asked",
        moves: [
          { label: "Let me in", tone: "lost", path: ["stranger", "wall"] },
        ],
        glow: ["stranger"],
      },
    ],
  },
};

export default topics;
