import type { TopicContent } from "../types";

// Every path follows roads drawn in public/scenes/<slug>.json, and every glow names an object in it.
const topics: Record<string, TopicContent> = {
  arpanet: {
    line: "Four computers in 1969, and the first word was half a word.",
    facts: [
      { label: "First message", value: "29 October 1969" },
      { label: "Places in 1969", value: "4" },
      { label: "Built by", value: "ARPA and BBN" },
    ],
    sources: [
      { label: "RFC 1", url: "https://www.rfc-editor.org/rfc/rfc1" },
      { label: "Computer History Museum", url: "https://www.computerhistory.org/internethistory/1960s/" },
    ],
    steps: [
      {
        name: "First box",
        caption: "A refrigerator-sized router reaches Los Angeles",
        moves: [],
        glow: ["ucla"],
      },
      {
        name: "Second",
        caption: "One month later, Stanford gets one",
        moves: [],
        glow: ["sri"],
      },
      {
        name: "Type",
        caption: "They start to type LOGIN",
        moves: [
          { label: "L", tone: "names", path: ["ucla", "sri"] },
        ],
        glow: ["type"],
      },
      {
        name: "Again",
        caption: "The second letter arrives",
        moves: [
          { label: "O", tone: "names", path: ["ucla", "sri"] },
        ],
        glow: ["sri"],
      },
      {
        name: "Crash",
        caption: "Stanford’s computer crashes at the third",
        moves: [
          { label: "G", tone: "lost", path: ["ucla", "sri"] },
        ],
        glow: ["sri", "type"],
      },
      {
        name: "Four",
        caption: "By December four places are joined",
        moves: [
          { label: "Hello", tone: "apps", path: ["ucsb", "ucla"] },
          { label: "Hello", tone: "apps", path: ["utah", "sri"] },
        ],
        glow: ["ucla", "sri", "ucsb", "utah"],
      },
    ],
  },
  "tcp-ip-1983": {
    line: "The day separate networks began to speak one language.",
    facts: [
      { label: "Switch day", value: "1 January 1983" },
      { label: "Before", value: "NCP" },
      { label: "Idea by", value: "Vint Cerf and Bob Kahn" },
    ],
    sources: [
      { label: "RFC 801", url: "https://www.rfc-editor.org/rfc/rfc801" },
      { label: "RFC 9293", url: "https://www.rfc-editor.org/rfc/rfc9293" },
    ],
    steps: [
      {
        name: "Islands",
        caption: "Telephone lines, radio and satellite, each alone",
        moves: [],
        glow: ["arpa", "radio", "sat"],
      },
      {
        name: "Idea",
        caption: "Put a translator between every two",
        moves: [],
        glow: ["g1", "g2"],
      },
      {
        name: "One envelope",
        caption: "Everyone wraps data the same way",
        moves: [
          { label: "Packet", tone: "routing", path: ["arpa", "g1", "radio"] },
        ],
        glow: ["g1"],
      },
      {
        name: "Test",
        caption: "1977: one message crosses all three",
        moves: [
          { label: "Packet", tone: "routing", path: ["arpa", "g1", "radio", "g2", "sat"] },
        ],
        glow: ["g2"],
      },
      {
        name: "Switch",
        caption: "On 1 January 1983 everyone changes over",
        moves: [],
        glow: ["arpa"],
      },
      {
        name: "Internet",
        caption: "A network of networks",
        moves: [
          { label: "Packet", tone: "routing", path: ["sat", "g2", "radio", "g1", "arpa"] },
        ],
        glow: ["arpa", "g1", "radio", "g2", "sat"],
      },
    ],
  },
  "the-web-1989": {
    line: "One idea at CERN: pages that point to other pages.",
    facts: [
      { label: "Idea", value: "Tim Berners-Lee, March 1989" },
      { label: "First site", value: "info.cern.ch" },
      { label: "Free for all", value: "30 April 1993" },
    ],
    sources: [
      { label: "The 1989 proposal", url: "https://www.w3.org/History/1989/proposal.html" },
      { label: "The first website", url: "http://info.cern.ch/" },
    ],
    steps: [
      {
        name: "Problem",
        caption: "At CERN, notes were lost on many computers",
        moves: [],
        glow: ["cube"],
      },
      {
        name: "Idea",
        caption: "Let one page point to another",
        moves: [],
        glow: ["pages"],
      },
      {
        name: "Build",
        caption: "One black computer becomes the first server",
        moves: [],
        glow: ["cube"],
      },
      {
        name: "Click",
        caption: "Follow a link, and the page comes",
        moves: [
          { label: "Page?", tone: "names", path: ["world", "pages", "cube"] },
          { label: "Page", tone: "apps", path: ["cube", "pages", "world"] },
        ],
        glow: ["pages"],
      },
      {
        name: "Give away",
        caption: "In 1993 CERN makes it free for everyone",
        moves: [],
        glow: ["world"],
      },
    ],
  },
};

export default topics;
