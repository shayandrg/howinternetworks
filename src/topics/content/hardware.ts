import type { TopicContent } from "../types";

// Every path follows roads drawn in public/scenes/<slug>.json, and every glow names an object in it.
const topics: Record<string, TopicContent> = {
  "exchange-points": {
    line: "One room where networks plug into each other directly.",
    facts: [
      { label: "Inside", value: "One very fast switch" },
      { label: "Speaks", value: "BGP" },
      { label: "Why", value: "Shorter and cheaper roads" },
    ],
    sources: [
      { label: "Euro-IX", url: "https://www.euro-ix.net/" },
      { label: "RFC 7947", url: "https://www.rfc-editor.org/rfc/rfc7947" },
    ],
    steps: [
      {
        name: "Meet",
        caption: "Many networks bring a cable to one place",
        moves: [],
        glow: ["a", "b", "c", "d", "ix"],
      },
      {
        name: "Introduce",
        caption: "Each one says which addresses it holds",
        moves: [
          { label: "Mine", tone: "routing", path: ["a", "ix", "c"] },
          { label: "Mine", tone: "routing", path: ["c", "ix", "a"] },
        ],
        glow: ["ix"],
      },
      {
        name: "Swap",
        caption: "Traffic crosses the room, not the country",
        moves: [
          { label: "Film", tone: "apps", path: ["c", "ix", "a"] },
        ],
        glow: ["a", "c"],
      },
      {
        name: "Everyone",
        caption: "One cable reaches everybody here",
        moves: [
          { label: "Data", tone: "apps", path: ["b", "ix", "d"] },
          { label: "Data", tone: "apps", path: ["d", "ix", "b"] },
        ],
        glow: ["b", "d"],
      },
      {
        name: "Save",
        caption: "No one in the middle to pay",
        moves: [],
        glow: ["ix"],
      },
    ],
  },
  cdns: {
    line: "Popular pages are copied close to the people who read them.",
    facts: [
      { label: "Stands for", value: "Content delivery network" },
      { label: "Near", value: "A few ms" },
      { label: "Far", value: "Often over 100 ms" },
    ],
    sources: [
      { label: "RFC 9111", url: "https://www.rfc-editor.org/rfc/rfc9111" },
    ],
    steps: [
      {
        name: "Far away",
        caption: "The original sits across an ocean",
        moves: [],
        glow: ["origin"],
      },
      {
        name: "First visit",
        caption: "The nearby copy does not have it yet",
        moves: [
          { label: "Page?", tone: "names", path: ["home", "provider", "edge", "origin"] },
        ],
        glow: ["edge"],
      },
      {
        name: "Fetch once",
        caption: "It crosses the sea one time",
        moves: [
          { label: "Page", tone: "apps", path: ["origin", "edge", "provider", "home"] },
        ],
        glow: ["edge"],
      },
      {
        name: "Next visit",
        caption: "Now the answer comes from your city",
        moves: [
          { label: "Page?", tone: "names", path: ["home", "provider", "edge"] },
          { label: "Page", tone: "apps", path: ["edge", "provider", "home"] },
        ],
        glow: ["edge", "home"],
      },
      {
        name: "Refresh",
        caption: "After a while it checks for a newer one",
        moves: [
          { label: "Changed?", tone: "names", path: ["edge", "origin"] },
          { label: "No", tone: "apps", path: ["origin", "edge"] },
        ],
        glow: ["origin"],
      },
    ],
  },
  "data-centres": {
    line: "A building that keeps thousands of computers powered, cool and connected.",
    facts: [
      { label: "Batteries last", value: "A few minutes" },
      { label: "Generators start in", value: "Under a minute" },
      { label: "Biggest worry", value: "Heat" },
    ],
    sources: [
      { label: "Uptime Institute", url: "https://uptimeinstitute.com/tiers" },
    ],
    steps: [
      {
        name: "Machines",
        caption: "Rows of computers, day and night",
        moves: [],
        glow: ["hall"],
      },
      {
        name: "Connect",
        caption: "Fibre enters by two separate roads",
        moves: [
          { label: "Request", tone: "names", path: ["fibre", "hall"] },
          { label: "Page", tone: "apps", path: ["hall", "fibre"] },
        ],
        glow: ["fibre"],
      },
      {
        name: "Cool",
        caption: "Heat is carried out all the time",
        moves: [
          { label: "Heat", tone: "lost", path: ["hall", "cool"] },
          { label: "Cold air", tone: "routing", path: ["cool", "hall"] },
        ],
        glow: ["cool"],
      },
      {
        name: "Power cut",
        caption: "Batteries take over at once",
        moves: [
          { label: "Power", tone: "transport", path: ["battery", "hall"] },
        ],
        glow: ["battery"],
      },
      {
        name: "Keep going",
        caption: "The generator starts and fills them",
        moves: [
          { label: "Power", tone: "transport", path: ["power", "battery", "hall"] },
        ],
        glow: ["power"],
      },
    ],
  },
  "last-mile": {
    line: "The final stretch of cable, from your street to your sofa.",
    facts: [
      { label: "Fibre", value: "Light, fastest" },
      { label: "Cable and copper", value: "Older wires, slower" },
      { label: "One fibre", value: "Often shared by 32 homes" },
    ],
    sources: [
      { label: "ITU-T G.984.1", url: "https://www.itu.int/rec/T-REC-G.984.1" },
    ],
    steps: [
      {
        name: "Exchange",
        caption: "Your provider’s building in town",
        moves: [],
        glow: ["exchange"],
      },
      {
        name: "Out",
        caption: "One fibre leaves for your area",
        moves: [
          { label: "Light", tone: "routing", path: ["exchange", "street"] },
        ],
        glow: ["street"],
      },
      {
        name: "Split",
        caption: "A cabinet splits it between homes",
        moves: [],
        glow: ["street"],
      },
      {
        name: "Along",
        caption: "By pole or under the pavement",
        moves: [
          { label: "Light", tone: "routing", path: ["street", "pole", "home"] },
        ],
        glow: ["pole"],
      },
      {
        name: "Home",
        caption: "A small box turns light into Wi-Fi",
        moves: [],
        glow: ["home"],
      },
      {
        name: "Back",
        caption: "Your clicks take the same road",
        moves: [
          { label: "Click", tone: "names", path: ["home", "pole", "street", "exchange"] },
        ],
        glow: ["exchange"],
      },
    ],
  },
  "wifi-radio": {
    line: "Your router is a small radio station that also listens.",
    facts: [
      { label: "2.4 GHz", value: "Reaches far, slower" },
      { label: "5 GHz", value: "Faster, hates walls" },
      { label: "Turn taking", value: "One speaks at a time" },
    ],
    sources: [
      { label: "IEEE 802.11", url: "https://www.ieee802.org/11/" },
    ],
    steps: [
      {
        name: "Announce",
        caption: "The router says its name ten times a second",
        moves: [
          { label: "Hello", tone: "routing", path: ["ap", "phone"] },
          { label: "Hello", tone: "routing", path: ["ap", "home"] },
        ],
        glow: ["ap"],
      },
      {
        name: "Take turns",
        caption: "Devices listen first, then speak",
        moves: [
          { label: "Data", tone: "apps", path: ["home", "ap"] },
        ],
        glow: ["home"],
      },
      {
        name: "Wait",
        caption: "The phone waits for a quiet moment",
        moves: [
          { label: "Data", tone: "apps", path: ["phone", "ap"] },
        ],
        glow: ["phone"],
      },
      {
        name: "Wall",
        caption: "A thick wall swallows the fast band",
        moves: [
          { label: "Weak", tone: "lost", path: ["ap", "tv"] },
        ],
        glow: ["wall"],
      },
      {
        name: "Slow down",
        caption: "So the TV uses the band that reaches",
        moves: [
          { label: "Film", tone: "transport", path: ["ap", "tv"] },
        ],
        glow: ["tv"],
      },
      {
        name: "Noise",
        caption: "A microwave oven shouts over 2.4 GHz",
        moves: [],
        glow: ["oven"],
      },
    ],
  },
  "root-servers": {
    line: "Thirteen names that every address lookup can start from.",
    facts: [
      { label: "Names", value: "13, A to M" },
      { label: "Machines", value: "Over 1,800, worldwide" },
      { label: "Run by", value: "12 organisations" },
    ],
    sources: [
      { label: "Root servers", url: "https://root-servers.org/" },
      { label: "RFC 7720", url: "https://www.rfc-editor.org/rfc/rfc7720" },
    ],
    steps: [
      {
        name: "Ask",
        caption: "Where is www.example.com?",
        moves: [
          { label: "Where?", tone: "names", path: ["home", "resolver"] },
        ],
        glow: ["resolver"],
      },
      {
        name: "Start at the top",
        caption: "The resolver asks any root server",
        moves: [
          { label: "Where?", tone: "names", path: ["resolver", "root-f"] },
        ],
        glow: ["root-f"],
      },
      {
        name: "Point the way",
        caption: "The root only knows who runs .com",
        moves: [
          { label: "Ask .com", tone: "names", path: ["root-f", "resolver"] },
        ],
        glow: ["root-f"],
      },
      {
        name: "Everywhere",
        caption: "Each letter is many machines, sharing one address",
        moves: [],
        glow: ["root-a", "root-b", "root-c", "root-d", "root-e", "root-f", "root-g", "root-h", "root-i", "root-j", "root-k", "root-l", "root-m"],
      },
      {
        name: "Remember",
        caption: "The resolver keeps the answer for two days",
        moves: [],
        glow: ["resolver"],
      },
    ],
  },
};

export default topics;
