const ST = [
  [0, 2400, ""],
  [2400, 4800, ""],
  [4800, 7200, ""],
  [7200, 9600, ""],
  [9600, 12000, ""],
  [12000, 14400, ""],
];
const M = [];
const R = [];
const USE = [];
const IDS = [];
const WAIT = [0, 0, 0, 0, 0, 0];
export default {
  ST,
  M,
  R,
  USE,
  IDS,
  WAIT,
  initial: {
    t: 12900,
    playing: false,
    until: null,
    speed: 1,
    view: "scene",
    layer: null,
    sel: null,
    spy: false,
    cache: false,
    plain: false,
    host: "www.example.com",
    tile: "IP",
    fam: null,
    q: "",
    subj: 2,
  },
};
