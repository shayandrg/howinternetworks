import { ExplorerModel } from "./model";
import seaMap from "./sea-map.json";
import directory from "./directory.json";

const COUNTS = [1, 0, 3, 6, 10, 4, 2, 2, 1, 2, 0, 5, 7, 7, 2, 3, 4, 3, 2, 5, 4, 5, 2, 4, 3, 5, 2, 0, 1, 0];
const SEA = "#55c2d4",
  LAND = "#f0ab4c",
  MICRO = "#a3acb9",
  CUT = "#ff6a5c",
  INK = "#eef0f2",
  SOFT = "#b3b8c0";
const NOW = 2026,
  Y0 = 1997,
  D = Math.PI / 180;
const GLASS = 204; // km of glass light crosses in a millisecond
const VIEWS = {
  world: [12, 20, 0],
  atlantic: [-38, 32, 7],
  americas: [-78, 4, 5.2],
  europe: [12, 50, 17],
  africa: [18, 2, 7.6],
  gulf: [52, 24, 17],
  asia: [112, 20, 9],
  pacific: [-172, 6, 6],
};
const FIRST =
  "London,New York,Tokyo,Singapore,Sydney,SÃ£o Paulo,Lagos,Mumbai,Dubai,Los Angeles,Cape Town,Moscow,Hong Kong,Nairobi,Miami,Marseille,Honolulu,Buenos Aires,Lima,Cairo,Seattle,Beijing,Perth,Auckland,Fortaleza,Dakar,Lisbon,Reykjavik,Jakarta,Johannesburg,Mexico City,Seoul,Suva,Santiago,HagÃ¥tÃ±a".split(
    ",",
  );
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const merc = (a) => Math.log(Math.tan(Math.PI / 4 + (clamp(a, -84, 84) * D) / 2)) / D;
const unmerc = (y) => (2 * Math.atan(Math.exp(y * D)) - Math.PI / 2) / D;
const wrap = (x) => ((((x + 180) % 360) + 360) % 360) - 180;
const ease = (t) => 1 - Math.pow(1 - t, 3);
const fmt = (n) => Math.round(n).toLocaleString("en");
const big = (n) => (n >= 1e6 ? (n / 1e6).toFixed(1) + "M" : n >= 1e4 ? Math.round(n / 1e3) + "k" : fmt(n));
const plain = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
const dist = (a, b, c, d) =>
  12742 *
  Math.asin(
    Math.sqrt(Math.sin(((d - b) * D) / 2) ** 2 + Math.cos(b * D) * Math.cos(d * D) * Math.sin(((c - a) * D) / 2) ** 2),
  );

function reader(s) {
  const b = atob(s);
  let i = 0;
  const u = () => {
    let v = 0,
      k = 1,
      c;
    do {
      c = b.charCodeAt(i++);
      v += (c & 127) * k;
      k *= 128;
    } while (c > 127);
    return v;
  };
  const z = () => {
    const v = u();
    return v & 1 ? -(v + 1) / 2 : v / 2;
  };
  const line = (q) => {
    const n = u(),
      o = [];
    let x = 0,
      y = 0;
    for (let k = 0; k < n; k++) {
      x += z();
      y += z();
      o.push([x / q, y / q]);
    }
    return o;
  };
  return { u, z, line };
}

// Flat arrays for many lines: degrees, Mercator height, and a unit vector for the globe.
function pack(lines) {
  const n = lines.reduce((a, l) => a + l.length, 0),
    p = {
      n,
      s: [0],
      x: new Float32Array(n),
      y: new Float32Array(n),
      a: new Float32Array(n),
      b: new Float32Array(n),
      c: new Float32Array(n),
      sx: new Float32Array(n),
      sy: new Float32Array(n),
      sz: new Float32Array(n),
    };
  let i = 0;
  lines.forEach((l) => {
    l.forEach(([x, y]) => {
      const c = Math.cos(y * D);
      p.x[i] = x;
      p.y[i] = merc(y);
      p.a[i] = c * Math.cos(x * D);
      p.b[i] = c * Math.sin(x * D);
      p.c[i] = Math.sin(y * D);
      i++;
    });
    p.s.push(i);
  });
  return p;
}

let ATLAS = null;
function atlas(m) {
  if (ATLAS) return ATLAS;
  let r = reader(m.outline);
  const many = (q) => Array.from({ length: r.u() }, () => r.line(q));
  const land = pack(many(40));
  r = reader(m.borders);
  const borders = pack(many(40));
  r = reader(m.nodes);
  const N = r.u(),
    pts = [];
  for (let i = 0, x = 0, y = 0; i < N; i++) {
    x += r.z();
    y += r.z();
    pts.push([x / 50, y / 50]);
  }
  const nodes = pack([pts]);
  r = reader(m.links);
  const links = [0, 1, 2, 3].map(() => {
    const n = r.u(),
      o = new Int32Array(n * 2);
    for (let i = 0, a = 0; i < n; i++) {
      a += r.u();
      o[2 * i] = a;
      o[2 * i + 1] = a + r.u();
    }
    return o;
  });
  r = reader(m.joins);
  const joins = Array.from({ length: r.u() }, () => 0).map(
    ((a) => () => {
      a += r.u();
      return [a, a + r.u()];
    })(0),
  );
  // From far away, links that fall on the same few pixels are one link.
  const cell = new Map(),
    rep = new Int32Array(N);
  pts.forEach(([x, y], i) => {
    const k = Math.round(x * 4) + "," + Math.round(y * 4);
    if (!cell.has(k)) cell.set(k, i);
    rep[i] = cell.get(k);
  });
  const far = links.map((l) => {
    const seen = new Set(),
      o = [];
    for (let i = 0; i < l.length; i += 2) {
      const a = Math.min(rep[l[i]], rep[l[i + 1]]),
        b = Math.max(rep[l[i]], rep[l[i + 1]]),
        k = a * N + b;
      if (a !== b && !seen.has(k)) {
        seen.add(k);
        o.push(a, b);
      }
    }
    return Int32Array.from(o);
  });
  r = reader(m.sea);
  const seaLines = [],
    cables = m.cables.map(([name, year, km, plan, meta, over, trunks, br], id) => {
      const segs = [];
      let ref = null,
        drawn = 0;
      for (let i = 0; i < meta.length; i += 3) {
        let l = r.line(50);
        const mid = l[l.length >> 1][0];
        if (ref == null) ref = mid;
        else {
          const o = 360 * Math.round((ref - mid) / 360);
          if (o) l = l.map(([x, y]) => [x + o, y]);
        }
        segs.push({ a: meta[i], b: meta[i + 1], km: meta[i + 2], line: seaLines.length, id, k: segs.length });
        drawn += meta[i + 2];
        seaLines.push(l);
      }
      const f = km / drawn,
        slack = km && f > 0.85 && f < 1.35 ? f : 1.06;
      segs.forEach((s) => {
        s.km *= slack;
      });
      const stops = [...new Set([...trunks.flat(), ...br])];
      return {
        id,
        name,
        year,
        km: km || Math.round((drawn * 1.06) / 100) * 100,
        exact: !!km,
        plan: !!plan,
        segs,
        over,
        stops,
        find: plain(name + " " + stops.map((t) => m.towns[t][0] + " " + m.towns[t][1]).join(" ")),
      };
    });
  const towns = m.towns.map(([n, c, x, y], id) => ({ id, n, c, x: x / 100, y: y / 100 }));
  const cities = m.cities.map(([n, c, x, y], id) => ({ id, n, c, x: x / 100, y: y / 100, find: plain(n + " " + c) }));
  const order = [
    ...FIRST.map((n) => cities.find((c) => c.n === n)).filter(Boolean),
    ...cities.filter((c) => !FIRST.includes(c.n)),
  ];
  ATLAS = {
    land,
    borders,
    nodes,
    links,
    far,
    joins,
    sea: pack(seaLines),
    seaLines,
    cables,
    towns,
    cities,
    order,
    spots: pack([towns.map((t) => [t.x, t.y])]),
    dots: pack([cities.map((t) => [t.x, t.y])]),
    km: m.km,
    count: m.count,
  };
  return ATLAS;
}

// One network from every live link, sea and land, so a path can cross both.
function network(A) {
  if (A.net) return A.net;
  const P = A.nodes,
    NL = P.n,
    NT = A.towns.length,
    NC = A.cities.length,
    ea = [],
    eb = [],
    ek = [],
    ew = [];
  const add = (a, b, km, k) => {
    ea.push(a);
    eb.push(b);
    ew.push(km);
    ek.push(k);
  };
  const lat = Float32Array.from(P.y, unmerc),
    L = A.links[0],
    used = new Uint8Array(NL);
  for (let i = 0; i < L.length; i += 2) {
    const a = L[i],
      b = L[i + 1];
    used[a] = used[b] = 1;
    add(a, b, dist(P.x[a], lat[a], P.x[b], lat[b]), 0);
  }
  A.joins.forEach(([a, b]) => add(a, b, dist(P.x[a], lat[a], P.x[b], lat[b]), -1));
  const G = 2,
    grid = new Map(),
    key = (x, y) => Math.floor(x * G) * 1000 + Math.floor(y * G);
  for (let i = 0; i < NL; i++)
    if (used[i]) {
      const k = key(P.x[i], lat[i]);
      if (!grid.has(k)) grid.set(k, []);
      grid.get(k).push(i);
    }
  const around = (x, y, km, r) => {
    const o = [];
    for (let u = -r; u <= r; u++)
      for (let v = -1 - (r > 1); v <= 1 + (r > 1); v++)
        (grid.get(key(x + u / G, y + v / G)) || []).forEach((i) => {
          const d = dist(x, y, P.x[i], lat[i]);
          if (d < km) o.push([d, i]);
        });
    return o.sort((p, q) => p[0] - q[0]);
  };
  for (let i = 0; i < NL; i++)
    if (used[i])
      around(P.x[i], lat[i], 12, 1)
        .slice(0, 7)
        .forEach(([d, j]) => {
          if (j > i) add(i, j, d, -1);
        });
  A.towns.forEach((t, i) =>
    around(t.x, t.y, 110, 3)
      .slice(0, 3)
      .forEach(([d, j]) => add(NL + i, j, d, -1)),
  );
  A.cities.forEach((c, i) => {
    around(c.x, c.y, 130, 3)
      .slice(0, 4)
      .forEach(([d, j]) => add(NL + NT + i, j, d, -1));
    A.towns.forEach((t, j) => {
      const d = dist(c.x, c.y, t.x, t.y);
      if (d < 110 && t.c === c.c) add(NL + NT + i, NL + j, d, -1);
    });
  });
  A.towns.forEach((t, i) =>
    A.towns.forEach((q, j) => {
      if (j > i && t.c === q.c) {
        const d = dist(t.x, t.y, q.x, q.y);
        if (d < 60) add(NL + i, NL + j, d, -1);
      }
    }),
  );
  let n = NL + NT + NC;
  const segs = [];
  A.cables.forEach((c) => {
    if (c.plan) return;
    const j = {};
    const at = (v) => (v >= 0 ? NL + v : (j[v] = j[v] || n++));
    c.segs.forEach((s) => {
      segs.push(s);
      add(at(s.a), at(s.b), s.km, segs.length);
    });
    c.over.forEach(([a, b]) => add(NL + a, NL + b, dist(A.towns[a].x, A.towns[a].y, A.towns[b].x, A.towns[b].y), 0));
  });
  const m = ea.length,
    start = new Int32Array(n + 1),
    to = new Int32Array(2 * m);
  for (let e = 0; e < m; e++) {
    start[ea[e] + 1]++;
    start[eb[e] + 1]++;
  }
  for (let i = 0; i < n; i++) start[i + 1] += start[i];
  const fill = start.slice();
  for (let e = 0; e < m; e++) {
    to[fill[ea[e]]++] = e;
    to[fill[eb[e]]++] = e;
  }
  A.net = { n, NL, NT, ea, eb, ek, ew, start, to, segs, lat };
  return A.net;
}

function shortest(A, from, to, cuts) {
  const g = network(A),
    S = g.NL + g.NT + from,
    T = g.NL + g.NT + to,
    best = new Float64Array(g.n).fill(Infinity),
    via = new Int32Array(g.n).fill(-1),
    heap = [[0, S]];
  best[S] = 0;
  const up = (i) => {
    while (i) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = () => {
    const r = heap[0],
      l = heap.pop();
    if (heap.length) {
      heap[0] = l;
      let i = 0;
      for (;;) {
        let c = 2 * i + 1;
        if (c >= heap.length) break;
        if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
        if (heap[i][0] <= heap[c][0]) break;
        [heap[c], heap[i]] = [heap[i], heap[c]];
        i = c;
      }
    }
    return r;
  };
  while (heap.length) {
    const [d, v] = pop();
    if (v === T) break;
    if (d > best[v]) continue;
    for (let p = g.start[v]; p < g.start[v + 1]; p++) {
      const e = g.to[p],
        k = g.ek[e];
      if (k > 0) {
        const s = g.segs[k - 1];
        if (cuts.includes(s.id + ":" + s.k)) continue;
      }
      const w = d + (k > 0 ? g.ew[e] + 25 : k ? g.ew[e] * 2 + 2 : g.ew[e] + 1),
        o = g.ea[e] === v ? g.eb[e] : g.ea[e];
      if (w < best[o]) {
        best[o] = w;
        via[o] = e;
        heap.push([w, o]);
        up(heap.length - 1);
      }
    }
  }
  if (!isFinite(best[T])) return null;
  const chain = [];
  for (let v = T; v !== S; ) {
    const e = via[v],
      u = g.ea[e] === v ? g.eb[e] : g.ea[e];
    chain.unshift([e, u, v]);
    v = u;
  }
  const where = (v) =>
    v < g.NL
      ? [g.x ? 0 : A.nodes.x[v], g.lat[v]]
      : v < g.NL + g.NT
        ? [A.towns[v - g.NL].x, A.towns[v - g.NL].y]
        : [A.cities[v - g.NL - g.NT].x, A.cities[v - g.NL - g.NT].y];
  const name = (v) =>
    v < g.NL
      ? null
      : v < g.NL + g.NT
        ? A.towns[v - g.NL].n
        : v < g.NL + g.NT + A.cities.length
          ? A.cities[v - g.NL - g.NT].n
          : null;
  const legs = [],
    line = [],
    kind = [];
  let ref = A.cities[from].x;
  const push = (p, k) => {
    let x = p[0];
    x += 360 * Math.round((ref - x) / 360);
    ref = x;
    line.push([x, p[1]]);
    kind.push(k);
  };
  push(where(S), 0);
  chain.forEach(([e, u, v]) => {
    const k = g.ek[e],
      sea = k > 0,
      s = sea && g.segs[k - 1],
      id = sea ? s.id : -1;
    let l = legs[legs.length - 1];
    if (!l || l.id !== id) {
      l = { id, km: 0, from: name(u) || (l && l.to), to: null, cut: null, top: 0 };
      legs.push(l);
    }
    l.km += g.ew[e];
    l.to = name(v) || l.to;
    if (sea) {
      if (s.km > l.top) {
        l.top = s.km;
        l.cut = s.id + ":" + s.k;
      }
      const q = A.seaLines[s.line];
      (g.ea[e] === u ? q : [...q].reverse()).forEach((p) => push(p, 1));
    } else push(where(v), 0);
  });
  legs.forEach((l, i) => {
    if (!l.from) l.from = i ? legs[i - 1].to : A.cities[from].n;
    if (!l.to) l.to = legs[i + 1] ? legs[i + 1].from : A.cities[to].n;
  });
  const sum = [0];
  for (let i = 1; i < line.length; i++) sum.push(sum[i - 1] + dist(...line[i - 1], ...line[i]));
  const sea = legs.reduce((a, l) => a + (l.id >= 0 ? l.km : 0), 0),
    km = legs.reduce((a, l) => a + l.km, 0);
  return { legs, line, kind, sum, km, sea, land: km - sea, ms: km / GLASS, P: pack([line]) };
}

export function createExplorer(PHONE, pathMode = false) {
  return new (class Cables extends ExplorerModel {
    constructor() {
      super();
      this.state = {
        ready: false,
        failed: false,
        tab: "cables",
        q: "",
        sea: true,
        land: false,
        micro: false,
        plan: false,
        year: NOW,
        playing: false,
        sel: null,
        over: null,
        from: "Singapore",
        to: "Chennai",
        pick: null,
        cuts: [],
        globe: false,
        spot: "world",
        ...(pathMode ? { tab: "path", globe: true } : PHONE ? { tab: "map" } : {}),
      };
    }

    view = { x: 12, y: 20, k: 3, g: 0 };
    box = { w: 0, h: 0 };
    cv = { current: null };
    sent = 1;

    mount() {
      this.A = atlas({
        ...seaMap,
        nodes: "AA==",
        links: "AAAAAA==",
        joins: "AA==",
        km: [0, 0, 0, 0],
        count: [0, 0, 0, 0],
      });
      this.begin();
    }

    dispose() {
      cancelAnimationFrame(this.raf);
      clearTimeout(this.timer);
      clearInterval(this.film);
      if (this.ro) this.ro.disconnect();
    }

    still() {
      return matchMedia("(prefers-reduced-motion: reduce)").matches;
    }

    begin() {
      const c = this.cv.current;
      this.ro = new ResizeObserver(() => this.size());
      this.ro.observe(c.parentElement);
      const at = (e) => {
        const r = c.getBoundingClientRect(),
          z = r.width / this.box.w || 1;
        return [(e.clientX - r.left) / z, (e.clientY - r.top) / z];
      };
      const live = new Map();
      let moved = 0,
        gap = 0;
      c.addEventListener("pointerdown", (e) => {
        try {
          c.setPointerCapture(e.pointerId);
        } catch {
          /* synthetic pointer */
        }
        live.set(e.pointerId, at(e));
        moved = 0;
        gap = 0;
        this.tween = null;
      });
      c.addEventListener("pointermove", (e) => {
        const p = at(e);
        if (!live.has(e.pointerId)) {
          this.hover(p);
          return;
        }
        const o = live.get(e.pointerId);
        live.set(e.pointerId, p);
        if (live.size === 2) {
          const [a, b] = [...live.values()],
            d = Math.hypot(a[0] - b[0], a[1] - b[1]);
          if (gap) this.zoom(d / gap, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]);
          gap = d;
          moved = 99;
          return;
        }
        moved += Math.abs(p[0] - o[0]) + Math.abs(p[1] - o[1]);
        if (moved > 4) {
          this.pan(p[0] - o[0], p[1] - o[1]);
          if (this.state.over) this.update({ over: null });
        }
      });
      const up = (e) => {
        const p = live.get(e.pointerId);
        live.delete(e.pointerId);
        gap = 0;
        if (p && moved <= 4 && e.type === "pointerup") this.tap(p);
      };
      c.addEventListener("pointerup", up);
      c.addEventListener("pointercancel", up);
      c.addEventListener("pointerleave", () => {
        if (this.state.over) this.update({ over: null });
        this.need();
      });
      c.addEventListener(
        "wheel",
        (e) => {
          e.preventDefault();
          this.tween = null;
          this.zoom(Math.exp(-clamp(e.deltaY, -120, 120) * 0.0022), at(e));
        },
        { passive: false },
      );
      c.addEventListener("keydown", (e) => {
        const s = 60,
          k = { ArrowLeft: [s, 0], ArrowRight: [-s, 0], ArrowUp: [0, s], ArrowDown: [0, -s] }[e.key];
        if (k) this.pan(...k);
        else if (e.key === "+" || e.key === "=") this.step(1.6);
        else if (e.key === "-") this.step(1 / 1.6);
        else if (e.key === "Escape" && this.state.sel != null) this.update({ sel: null });
        else return;
        e.preventDefault();
        this.need();
      });
      this.update({ ready: true });
      this.size();
      this.view.g = this.state.globe ? 1 : 0;
      this.solve();
      if (this.state.tab === "path") this.frame(true);
      else if (this.state.sel != null) {
        const k = this.A.cables.findIndex((x) => x.name === this.state.sel);
        this.update({ sel: k });
        this.showCable(k, true);
      } else this.fly(this.state.spot, true);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => this.need());
    }

    size() {
      const c = this.cv.current;
      if (!c) return;
      const p = c.parentElement,
        w = p.clientWidth,
        h = p.clientHeight,
        first = !this.box.w;
      if (!w || !h || (w === this.box.w && h === this.box.h)) return;
      this.box = { w, h };
      this.dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = w * this.dpr;
      c.height = h * this.dpr;
      if (!first && this.state.spot) this.fly(this.state.spot, true);
      this.need();
    }

    // The part of the map the panels leave free.
    free() {
      const { w, h } = this.box,
        s = this.state;
      if (PHONE)
        return {
          l: 8,
          r: w - 8,
          t: s.tab === "map" && s.sel == null ? 64 : 12,
          b: h - (s.sel != null ? 412 : { map: 274, path: 442, cables: 408 }[s.tab]),
        };
      return {
        l: w > 900 ? 296 : 8,
        r: w - (s.sel != null && w > 1000 ? 320 : 8),
        t: 56,
        b: h - (s.tab === "path" ? 52 : 116),
      };
    }

    mid() {
      const f = this.free();
      return [(f.l + f.r) / 2, (f.t + f.b) / 2, f.r - f.l, f.b - f.t];
    }

    need() {
      if (!this.raf)
        this.raf = requestAnimationFrame((t) => {
          this.raf = 0;
          this.paint(t);
        });
    }

    move(to, now) {
      const v = this.view,
        from = { ...v };
      if (to.x != null) to.x = from.x + wrap(to.x - from.x);
      if (now || this.still()) {
        Object.assign(v, to);
        this.tween = null;
        this.need();
        return;
      }
      this.tween = { from, to, t: performance.now(), d: 620 };
      this.need();
    }

    fly(name, now) {
      const [, , w, h] = this.mid(),
        globe = this.state.globe,
        [x, y, k] = VIEWS[name],
        fit = PHONE ? h / 190 : Math.min(w / 352, h / 176),
        ball = Math.min(w, h) * 0.47 * D;
      this.update({ spot: name });
      this.move(
        globe
          ? { x: name === "world" ? 12 : x, y: merc(name === "world" ? 22 : y), k: k ? Math.max(ball, k * 0.9) : ball }
          : {
              x: k || !PHONE ? x : -10,
              y: k ? merc(y) : 24,
              k: k ? k * (PHONE ? 0.5 : Math.min(1.15, w / 1060)) : fit,
            },
        now,
      );
    }

    fit(pts, now) {
      const [, , w, h] = this.mid(),
        xs = pts.map((p) => p[0]),
        ys = pts.map((p) => merc(p[1])),
        a = Math.min(...xs),
        b = Math.max(...xs),
        c = Math.min(...ys),
        d = Math.max(...ys),
        ball = Math.min(w, h) * 0.47 * D;
      const k = clamp(Math.min((w - 90) / Math.max(1, b - a), (h - 70) / Math.max(1, d - c)), PHONE ? 1 : 2.2, 26);
      this.update({ spot: null });
      this.move({ x: (a + b) / 2, y: (c + d) / 2, k: this.state.globe ? clamp(k, ball, 26) : k }, now);
    }

    pan(dx, dy) {
      const v = this.view;
      if (this.state.spot) this.update({ spot: null });
      v.x = wrap(v.x - dx / v.k / (v.g ? Math.max(0.3, Math.cos(unmerc(v.y) * D)) : 1));
      v.y = clamp(v.y + dy / v.k, -88, 128);
      this.need();
    }

    zoom(f, p) {
      const v = this.view,
        [cx, cy, w, h] = this.mid(),
        k = clamp(v.k * f, v.g ? Math.min(w, h) * 0.3 * D : Math.min(w / 380, 2.4), 90),
        r = 1 / v.k - 1 / k;
      if (this.state.spot) this.update({ spot: null });
      if (!v.g) {
        v.x = wrap(v.x + (p[0] - cx) * r);
        v.y = clamp(v.y - (p[1] - cy) * r, -88, 128);
      }
      v.k = k;
      this.need();
    }

    step(f) {
      const [cx, cy] = this.mid(),
        k = this.view.k;
      if (this.still()) {
        this.zoom(f, [cx, cy]);
        return;
      }
      this.update({ spot: null });
      this.move({ k: clamp(k * f, 1, 90) });
    }

    // Screen to degrees; null when the pointer is off the globe.
    unproject([px, py]) {
      const v = this.view,
        [cx, cy] = this.mid();
      if (!v.g) return [wrap(v.x + (px - cx) / v.k), v.y - (py - cy) / v.k];
      const R = v.k / D,
        x = (px - cx) / R,
        y = (cy - py) / R,
        q = x * x + y * y;
      if (q > 1) return null;
      const z = Math.sqrt(1 - q),
        p = unmerc(v.y) * D,
        sin = z * Math.sin(p) + y * Math.cos(p),
        a = z * Math.cos(p) - y * Math.sin(p);
      return [wrap(v.x + Math.atan2(x, a) / D), merc(Math.asin(clamp(sin, -1, 1)) / D)];
    }

    shown(c) {
      const s = this.state;
      return s.sea && (c.plan ? s.plan && s.year === NOW : !c.year || c.year <= s.year);
    }

    near(p) {
      const q = this.unproject(p);
      if (!q) return null;
      const A = this.A,
        S = A.sea,
        lim = (PHONE ? 16 : 8) / this.view.k;
      const hit = (ax, ay, bx, by, x, y) => {
        const dx = bx - ax,
          dy = by - ay,
          t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1);
        return Math.hypot(ax + dx * t - x, ay + dy * t - y);
      };
      let best = lim,
        out = null;
      A.cables.forEach((c) => {
        if (!this.shown(c)) return;
        c.segs.forEach((s) => {
          for (let i = S.s[s.line]; i < S.s[s.line + 1] - 1; i++) {
            const x = q[0] + 360 * Math.round((S.x[i] - q[0]) / 360),
              d = hit(S.x[i], S.y[i], S.x[i + 1], S.y[i + 1], x, q[1]);
            if (d < best) {
              best = d;
              out = { c: c.id };
            }
          }
        });
      });
      if (out) return out;
      const N = A.nodes,
        st = this.state;
      best = lim * 0.7;
      [
        [0, st.land],
        [1, st.land && st.plan],
        [2, st.micro],
        [3, st.micro && st.plan],
      ].forEach(([k, on]) => {
        if (!on || st.year !== NOW) return;
        const L = A.links[k];
        for (let i = 0; i < L.length; i += 2) {
          const a = L[i],
            b = L[i + 1];
          if (Math.min(N.y[a], N.y[b]) > q[1] + lim || Math.max(N.y[a], N.y[b]) < q[1] - lim) continue;
          const bx = N.x[a] + wrap(N.x[b] - N.x[a]),
            d = hit(N.x[a], N.y[a], bx, N.y[b], q[0], q[1]);
          if (d < best) {
            best = d;
            out = { l: k, km: dist(N.x[a], unmerc(N.y[a]), N.x[b], unmerc(N.y[b])) };
          }
        }
      });
      return out;
    }

    hover(p) {
      if (PHONE) return;
      const n = this.near(p),
        o = this.state.over;
      this.cv.current.style.cursor = n && n.c != null ? "pointer" : this.state.tab === "path" ? "crosshair" : "grab";
      if (!n) {
        if (o) {
          this.update({ over: null });
          this.need();
        }
        return;
      }
      if (o && o.c === n.c && o.l === n.l && Math.hypot(o.x - p[0], o.y - p[1]) < 24) return;
      this.update({ over: { ...n, x: p[0], y: p[1] } });
      this.need();
    }

    tap(p) {
      const s = this.state;
      if (s.tab === "path") {
        const q = this.unproject(p);
        if (!q) return;
        const y = unmerc(q[1]);
        const c = this.A.cities.reduce((a, b) => (dist(q[0], y, b.x, b.y) < dist(q[0], y, a.x, a.y) ? b : a));
        this.city(s.pick || (this.last === "from" ? "to" : "from"), c.n);
        return;
      }
      const n = this.near(p);
      if (n && n.c != null) this.choose(n.c);
      else if (s.sel != null) {
        this.update({ sel: null });
        this.need();
      }
    }

    choose(id) {
      this.update({ sel: id, over: null });
      this.showCable(id);
    }

    showCable(id, now) {
      this.fit(
        this.A.cables[id].segs.flatMap((s) => this.A.seaLines[s.line]),
        now,
      );
    }

    city(end, n) {
      const s = this.state,
        o = end === "from" ? "to" : "from",
        x = { [end]: n, pick: null, q: "", cuts: [] };
      if (s[o] === n) x[o] = s[end];
      this.last = end;
      this.update(x);
      this.solve();
      this.frame();
      this.send();
    }

    solve() {
      const A = this.A,
        s = this.state,
        id = (n) => A.cities.findIndex((c) => c.n === n);
      this.path = shortest(A, id(s.from), id(s.to), s.cuts);
      this.first = s.cuts.length ? shortest(A, id(s.from), id(s.to), []) : this.path;
      this.update({});
      this.need();
    }

    frame(now) {
      if (this.path) this.fit(this.path.line, now);
    }

    send() {
      this.t0 = performance.now();
      this.sent = this.still() ? 1 : 0;
      this.need();
    }

    cut(key) {
      this.update({ cuts: [...this.state.cuts, key] });
      this.solve();
      if (this.path) {
        this.frame();
        this.send();
      }
    }

    play() {
      clearInterval(this.film);
      if (this.state.playing) {
        this.update({ playing: false });
        return;
      }
      this.update({ playing: true, year: this.state.year >= NOW ? Y0 : this.state.year, sel: null });
      this.need();
      this.film = setInterval(() => {
        const y = this.state.year + 1;
        if (y >= NOW) clearInterval(this.film);
        this.update({ year: Math.min(y, NOW), playing: y < NOW });
        this.need();
      }, 380);
    }

    paint(t) {
      const c = this.cv.current;
      if (!c || !this.box.w || !this.A) return;
      const v = this.view,
        w = this.tween;
      if (w) {
        const p = clamp((t - w.t) / w.d, 0, 1),
          e = ease(p);
        Object.keys(w.to).forEach((k) => {
          v[k] =
            k === "k"
              ? Math.exp(Math.log(w.from.k) + (Math.log(w.to.k) - Math.log(w.from.k)) * e)
              : w.from[k] + (w.to[k] - w.from[k]) * e;
        });
        if (p < 1) this.need();
        else {
          this.tween = null;
          v.x = wrap(v.x);
        }
      }
      if (this.sent < 1) {
        this.sent = clamp((t - this.t0) / 2600, 0, 1);
        this.need();
      }
      if (v.g > 0) this.project();
      this.draw(c.getContext("2d"));
    }

    // Screen positions for the globe and for the turn between flat and round.
    project() {
      const A = this.A,
        v = this.view,
        [cx, cy] = this.mid(),
        g = v.g,
        R = v.k / D,
        l = v.x * D,
        p = unmerc(v.y) * D,
        cl = Math.cos(l),
        sl = Math.sin(l),
        cp = Math.cos(p),
        sp = Math.sin(p);
      const all = [A.land, A.borders, A.nodes, A.sea, A.spots, A.dots];
      if (this.path) all.push(this.path.P);
      all.forEach((q) => {
        for (let i = 0; i < q.n; i++) {
          const a = q.a[i] * cl + q.b[i] * sl,
            x = q.b[i] * cl - q.a[i] * sl,
            z = sp * q.c[i] + cp * a;
          let X = cx + R * x,
            Y = cy - R * (cp * q.c[i] - sp * a);
          if (g < 1) {
            X = X * g + (cx + wrap(q.x[i] - v.x) * v.k) * (1 - g);
            Y = Y * g + (cy - (q.y[i] - v.y) * v.k) * (1 - g);
          }
          q.sx[i] = X;
          q.sy[i] = Y;
          q.sz[i] = z;
        }
      });
    }

    // A line through points a..b of a set, in map degrees (flat) or pixels (globe).
    trail(P, q, a, b) {
      if (!this.view.g) {
        for (let i = a; i < b; i++)
          if (i === a) P.moveTo(q.x[i], q.y[i]);
          else P.lineTo(q.x[i], q.y[i]);
        return;
      }
      const jump = 180 * this.view.k * (1 - this.view.g);
      let pen = false;
      for (let i = a; i < b; i++) {
        const ok = q.sz[i] > 0 || this.view.g < 0.5;
        if (ok && pen && !(jump && Math.abs(q.sx[i] - q.sx[i - 1]) > jump)) P.lineTo(q.sx[i], q.sy[i]);
        else if (ok) P.moveTo(q.sx[i], q.sy[i]);
        pen = ok;
      }
    }

    // Flat paths never change, so the browser can keep them.
    flat(key, make) {
      const A = this.A;
      A.keep = A.keep || {};
      if (!A.keep[key]) {
        A.keep[key] = new Path2D();
        make(A.keep[key]);
      }
      return A.keep[key];
    }

    pairs(P, L, from, step) {
      const N = this.A.nodes,
        g = this.view.g,
        jump = 180 * this.view.k;
      for (let i = from * 2; i < L.length; i += step * 2) {
        const a = L[i],
          b = L[i + 1];
        if (!g) {
          P.moveTo(N.x[a], N.y[a]);
          P.lineTo(N.x[a] + wrap(N.x[b] - N.x[a]), N.y[b]);
        } else if ((N.sz[a] > 0 && N.sz[b] > 0) || (g < 0.5 && Math.abs(N.sx[a] - N.sx[b]) < jump)) {
          P.moveTo(N.sx[a], N.sy[a]);
          P.lineTo(N.sx[b], N.sy[b]);
        }
      }
    }

    draw(x) {
      const A = this.A,
        s = this.state,
        v = this.view,
        { w, h } = this.box,
        d = this.dpr,
        [cx, cy] = this.mid(),
        flat = !v.g,
        k = v.k;
      x.setTransform(d, 0, 0, d, 0, 0);
      x.globalAlpha = 1;
      x.fillStyle = v.g ? "#0b0c0e" : "#0e1013";
      x.fillRect(0, 0, w, h);
      x.lineJoin = x.lineCap = "round";
      const turns = flat
        ? [-720, -360, 0, 360, 720].filter((o) => cx + (o + 200 - v.x) * k > 0 && cx + (o - 200 - v.x) * k < w)
        : [0];
      const each = (fn) =>
        turns.forEach((o) => {
          if (flat) x.setTransform(k * d, 0, 0, -k * d, (cx + (o - v.x) * k) * d, (cy + v.y * k) * d);
          fn();
        });
      const px = flat ? 1 / k : 1;
      const stroke = (P, co, wd, al, dash) => {
        x.strokeStyle = co;
        x.lineWidth = wd * px;
        x.globalAlpha = al;
        x.setLineDash(dash ? dash.map((q) => q * px) : []);
        each(() => x.stroke(P));
      };
      const path = (key, make) => {
        if (flat) return this.flat(key, make);
        const P = new Path2D();
        make(P);
        return P;
      };
      if (v.g) {
        const R = k / D;
        x.globalAlpha = v.g;
        x.fillStyle = "#101317";
        x.beginPath();
        x.arc(cx, cy, R, 0, 7);
        x.fill();
        x.strokeStyle = "#2c3138";
        x.lineWidth = 1;
        x.stroke();
      }

      const L = A.land;
      x.fillStyle = "#1b1e23";
      x.globalAlpha = v.g > 0 && v.g < 1 ? Math.abs(2 * v.g - 1) : 1;
      if (flat) {
        const P = this.flat("land", (q) => {
          for (let i = 0; i < L.s.length - 1; i++) {
            this.trail(q, L, L.s[i], L.s[i + 1]);
            q.closePath();
          }
        });
        each(() => x.fill(P, "evenodd"));
      } else if (v.g === 1) this.ball(x, cx, cy);
      stroke(
        path("coast", (q) => {
          for (let i = 0; i < L.s.length - 1; i++) {
            if (!flat) {
              this.trail(q, L, L.s[i], L.s[i + 1]);
              continue;
            }
            let pen = false;
            for (let j = L.s[i]; j < L.s[i + 1]; j++) {
              if (pen && !(L.y[j] < -160 && L.y[j - 1] < -160)) q.lineTo(L.x[j], L.y[j]);
              else q.moveTo(L.x[j], L.y[j]);
              pen = true;
            }
          }
        }),
        "#343a42",
        0.8,
        1,
      );
      stroke(
        path("borders", (q) => {
          for (let i = 0; i < A.borders.s.length - 1; i++) this.trail(q, A.borders, A.borders.s[i], A.borders.s[i + 1]);
        }),
        "#2b3037",
        0.8,
        1,
      );

      const focus = s.tab === "path" && this.path ? 0.3 : s.sel != null ? 0.45 : 1,
        past = s.year < NOW ? 0.25 : 1,
        near = k > 9,
        lk = near ? A.links : A.far,
        tag = near ? "n" : "f";
      const grow = clamp(0.34 + 0.13 * Math.log2(k / 3), 0.3, 0.85),
        wd = clamp(0.55 + k / 40, 0.6, 1.3);
      if (s.micro)
        stroke(
          path("m" + tag, (q) => this.pairs(q, lk[2], 0, 1)),
          MICRO,
          wd,
          0.7 * focus * past,
          [1.5, 3],
        );
      if (s.land) {
        x.globalCompositeOperation = "lighter";
        for (let i = 0; i < 5; i++)
          stroke(
            path("l" + tag + i, (q) => this.pairs(q, lk[0], i, 5)),
            LAND,
            wd,
            grow * focus * past,
          );
        x.globalCompositeOperation = "source-over";
      }
      if (s.plan && s.year === NOW) {
        if (s.land)
          stroke(
            path("p" + tag, (q) => this.pairs(q, lk[1], 0, 1)),
            LAND,
            wd + 0.2,
            0.9 * focus,
            [4, 4],
          );
        if (s.micro)
          stroke(
            path("q" + tag, (q) => this.pairs(q, lk[3], 0, 1)),
            MICRO,
            wd,
            0.7 * focus,
            [1, 5],
          );
      }

      const cable = (c) =>
          path("c" + c.id, (q) => c.segs.forEach((g) => this.trail(q, A.sea, A.sea.s[g.line], A.sea.s[g.line + 1]))),
        sw = clamp(1.05 + k / 16, 1.1, 2.2),
        on = s.over && s.over.c;
      A.cables.forEach((c) => {
        if (this.shown(c)) {
          const fresh = s.year < NOW && c.year === s.year;
          stroke(
            cable(c),
            fresh ? INK : SEA,
            fresh ? sw + 0.8 : sw,
            s.tab === "path" && this.path ? 0.3 : s.sel != null ? 0.26 : 0.82,
            c.plan ? [5, 5] : null,
          );
        }
      });
      if (s.sel != null) {
        stroke(cable(A.cables[s.sel]), "#0b0c0e", sw + 5, 0.8);
        stroke(cable(A.cables[s.sel]), SEA, sw + 1.8, 1, A.cables[s.sel].plan ? [7, 6] : null);
      }
      if (on != null && on !== s.sel && this.shown(A.cables[on])) stroke(cable(A.cables[on]), "#c9f1f7", sw + 1, 1);

      const way = s.tab === "path" ? this.path : null;
      if (way) {
        const run = (kind) => (q) => {
            for (let i = 1; i < way.P.n; i++) if (way.kind[i] === kind) this.trail(q, way.P, i - 1, i + 1);
          },
          mk = (fn) => {
            const q = new Path2D();
            fn(q);
            return q;
          };
        const all = mk((q) => this.trail(q, way.P, 0, way.P.n));
        stroke(all, "#0b0c0e", 8, 0.85);
        stroke(mk(run(0)), LAND, 3.2, 1);
        stroke(mk(run(1)), SEA, 3.2, 1);
      }
      x.setTransform(d, 0, 0, d, 0, 0);
      x.setLineDash([]);
      x.globalAlpha = 1;
      this.names(x, turns);
      if (way) this.packet(x, way, turns);
    }

    // Land on the globe. Points behind the rim are pushed onto it so the fill stays closed.
    ball(x, cx, cy) {
      const L = this.A.land,
        R = this.view.k / D,
        ax = wrap(this.view.x + 180),
        ay = merc(-unmerc(this.view.y));
      x.beginPath();
      for (let i = 0; i < L.s.length - 1; i++) {
        const a = L.s[i],
          b = L.s[i + 1];
        let front = false,
          inside = false;
        for (let j = a, p = b - 1; j < b; p = j++) {
          if (L.sz[j] > 0) front = true;
          if (L.y[j] > ay !== L.y[p] > ay) {
            const at = ((L.x[p] - L.x[j]) * (ay - L.y[j])) / (L.y[p] - L.y[j]) + L.x[j];
            [-360, 0, 360].forEach((o) => {
              if (ax + o < at) inside = !inside;
            });
          }
        }
        if (!front && !inside) continue;
        for (let j = a; j < b; j++) {
          let X = L.sx[j],
            Y = L.sy[j];
          if (L.sz[j] < 0) {
            const dx = X - cx,
              dy = Y - cy,
              q = R / (Math.hypot(dx, dy) || 1);
            X = cx + dx * q;
            Y = cy + dy * q;
          }
          if (j === a) x.moveTo(X, Y);
          else x.lineTo(X, Y);
        }
        x.closePath();
        if (inside) {
          x.moveTo(cx + R, cy);
          x.arc(cx, cy, R, 0, 2 * Math.PI);
          x.closePath();
        }
      }
      x.fill("evenodd");
    }

    place(P, i, o) {
      const v = this.view,
        [cx, cy] = this.mid();
      return v.g
        ? P.sz[i] > 0.02 || v.g < 0.5
          ? [P.sx[i], P.sy[i]]
          : null
        : [cx + (P.x[i] + o - v.x) * v.k, cy - (P.y[i] - v.y) * v.k];
    }

    names(x, turns) {
      const A = this.A,
        s = this.state,
        k = this.view.k,
        { w, h } = this.box,
        room = this.free(),
        took = [],
        sel = s.sel != null ? A.cables[s.sel] : null,
        way = s.tab === "path" ? this.path : null;
      const dot = (p, r, co) => {
        x.beginPath();
        x.arc(p[0], p[1], r + 1.5, 0, 7);
        x.fillStyle = "#0b0c0e";
        x.fill();
        x.beginPath();
        x.arc(p[0], p[1], r, 0, 7);
        x.fillStyle = co;
        x.fill();
      };
      const label = (p, t, strong, r) => {
        x.font = (strong ? "600 13px" : "500 12px") + ' "Instrument Sans", system-ui, sans-serif';
        const m = x.measureText(t).width,
          bx = [p[0] + r + 5, p[1] - 8, m + 4, 16];
        if (p[0] < room.l || p[0] > room.r || p[1] < room.t || p[1] > room.b) return false;
        let ok = false;
        for (const [ox, oy] of [
          [0, 0],
          [-m - 2 * r - 12, 0],
          [-m / 2 - r - 6, 15],
          [-m / 2 - r - 6, -15],
        ]) {
          const q = [bx[0] + ox, bx[1] + oy, bx[2], bx[3]];
          if (!took.some((b) => q[0] < b[0] + b[2] && b[0] < q[0] + q[2] && q[1] < b[1] + b[3] && b[1] < q[1] + q[3])) {
            took.push(q);
            bx[0] = q[0];
            bx[1] = q[1];
            ok = true;
            break;
          }
        }
        if (!ok) return false;
        x.lineWidth = 3.5;
        x.strokeStyle = "rgba(11, 12, 14, .85)";
        x.strokeText(t, bx[0], bx[1] + 12);
        x.fillStyle = strong ? INK : SOFT;
        x.fillText(t, bx[0], bx[1] + 12);
        return true;
      };
      turns.forEach((o) => {
        if (way)
          [s.from, s.to].forEach((n) => {
            const p = this.place(
              A.dots,
              A.cities.findIndex((c) => c.n === n),
              o,
            );
            if (p) {
              took.push([p[0] - 7, p[1] - 7, 14, 14]);
              dot(p, 5, INK);
              label(p, n, true, 5);
            }
          });
        if (way)
          s.cuts.forEach((c) => {
            const [a, b] = c.split(":").map(Number),
              l = A.cables[a].segs[b].line,
              i = (A.sea.s[l] + A.sea.s[l + 1]) >> 1,
              p = this.place(A.sea, i, o);
            if (p) {
              took.push([p[0] - 9, p[1] - 9, 18, 18]);
              dot(p, 8, CUT);
              x.strokeStyle = "#0b0c0e";
              x.lineWidth = 2;
              x.beginPath();
              x.moveTo(p[0] - 3.5, p[1] - 3.5);
              x.lineTo(p[0] + 3.5, p[1] + 3.5);
              x.moveTo(p[0] + 3.5, p[1] - 3.5);
              x.lineTo(p[0] - 3.5, p[1] + 3.5);
              x.stroke();
              label(p, A.cables[a].name + " cut", true, 9);
            }
          });
        if (sel) {
          const ps = sel.stops.map((t) => [t, this.place(A.spots, t, o)]).filter((q) => q[1]);
          ps.forEach((q) => {
            dot(q[1], 3.5, INK);
            took.push([q[1][0] - 5, q[1][1] - 5, 10, 10]);
          });
          ps.forEach((q) => label(q[1], A.towns[q[0]].n, true, 3.5));
        }
        if (way)
          way.legs.forEach((l) => {
            if (l.id >= 0)
              [l.from, l.to].forEach((n) => {
                const t = A.towns.findIndex((q) => q.n === n),
                  p = t >= 0 && this.place(A.spots, t, o);
                if (p) {
                  dot(p, 3, INK);
                  label(p, n, false, 3);
                }
              });
          });
        if (!sel && !way && k > 11 && s.sea)
          A.towns.forEach((t, i) => {
            const p = this.place(A.spots, i, o);
            if (p && p[0] > 0 && p[0] < w && p[1] > 0 && p[1] < h) dot(p, 2, SEA);
          });
        const most = sel || way ? (k < 6 ? 0 : 14) : PHONE ? (k < 3 ? 9 : 30) : k < 4 ? 22 : k < 8 ? 60 : 200;
        const said = sel ? sel.stops.map((t) => A.towns[t].n) : [];
        A.order.slice(0, most).forEach((c) => {
          if (said.includes(c.n)) return;
          const p = this.place(A.dots, c.id, o);
          if (p && p[0] > 0 && p[0] < w && p[1] > 0 && p[1] < h && label(p, c.n, false, 1.5)) {
            x.beginPath();
            x.arc(p[0], p[1], 1.8, 0, 7);
            x.fillStyle = INK;
            x.fill();
          }
        });
      });
    }

    packet(x, way, turns) {
      const at = ease(this.sent) * way.sum[way.sum.length - 1];
      let i = way.sum.findIndex((q) => q >= at);
      if (i < 1) i = 1;
      const f = (at - way.sum[i - 1]) / (way.sum[i] - way.sum[i - 1] || 1);
      turns.forEach((o) => {
        const a = this.place(way.P, i - 1, o),
          b = this.place(way.P, i, o);
        if (!a || !b) return;
        const X = a[0] + (b[0] - a[0]) * f,
          Y = a[1] + (b[1] - a[1]) * f - 6;
        [
          ["#ffffff", [0, -10, 11, -4.5, 0, 1, -11, -4.5]],
          ["#b3b8c0", [-11, -4.5, 0, 1, 0, 13, -11, 7.5]],
          ["#6f7681", [11, -4.5, 0, 1, 0, 13, 11, 7.5]],
        ].forEach(([co, q]) => {
          x.beginPath();
          for (let j = 0; j < 8; j += 2) x.lineTo(X + q[j], Y + q[j + 1]);
          x.closePath();
          x.fillStyle = co;
          x.fill();
        });
      });
    }

    present() {
      const s = this.state,
        A = s.ready ? this.A : null,
        set = (o) => () => {
          this.update(o);
          this.need();
        };
      const v = {
        cv: (el) => { this.cv.current = el },
        ready: s.ready,
        loading: !s.ready && !s.failed,
        failed: s.failed,
        q: s.q,
        year: s.year,
        thisYear: s.year === NOW,
        pastYear: s.year < NOW,
        playing: s.playing,
        paused: !s.playing,
        retry: () => {
          this.mount();
        },
        setQ: (e) => this.update({ q: e.target.value }),
        setYear: (e) => {
          clearInterval(this.film);
          this.update({ year: +e.target.value, playing: false });
          this.need();
        },
        playYears: () => this.play(),
        zoomIn: () => this.step(1.6),
        zoomOut: () => this.step(1 / 1.6),
        setFlat: () => {
          this.update({ globe: false });
          this.move({ g: 0 });
          this.again();
        },
        setGlobe: () => {
          this.update({ globe: true });
          this.move({ g: 1 });
          this.again();
        },
        close: set({ sel: null }),
        swap: () => {
          this.update({ from: s.to, to: s.from, cuts: [] });
          this.solve();
          this.send();
        },
        repair: () => {
          this.update({ cuts: [] });
          this.solve();
          this.frame();
          this.send();
        },
        sendIt: () => {
          this.frame();
          this.send();
        },
        pickFrom: () => this.update({ pick: s.pick === "from" ? null : "from", q: "" }),
        pickTo: () => this.update({ pick: s.pick === "to" ? null : "to", q: "" }),
        stopPick: () => this.update({ pick: null, q: "" }),
        host: s.host == null ? "www.example.com" : s.host,
        setHost: (e) => this.update({ host: e.target.value }),
        from: s.from,
        to: s.to,
        picking: s.tab === "path" && !!s.pick,
        pickWord: s.pick === "to" ? "Where to" : "Where from",
      };
      const tab = (k, yes) => {
        v[k + "On"] = yes;
        v[k + "Bg"] = yes ? "#2e3238" : "transparent";
        v[k + "Co"] = yes ? INK : "#8a909a";
      };
      const sw = (k) => {
        const yes = s[k];
        v[k + "On"] = yes;
        v[k + "X"] = yes ? "16px" : "0px";
        v[k + "Tr"] = yes ? INK : "#3a3e46";
        v[k + "Kn"] = yes ? "#131417" : "#b3b8c0";
        v["t" + k] = () => {
          this.update({ [k]: !yes });
          this.need();
        };
      };
      ["sea", "land", "micro", "plan"].forEach(sw);
      ["map", "cables", "path"].forEach((k) => {
        const yes = s.tab === k;
        tab("tab_" + k, yes);
        v["is_" + k] = yes;
        v["set_" + k] = () => {
          if ((k === "path") !== (s.tab === "path")) this.onTab(k);
          this.update({ tab: k, sel: null, pick: null, q: "", year: k === "path" ? NOW : s.year });
          if (k === "path") {
            clearInterval(this.film);
            this.update({ playing: false });
            this.frame();
            this.send();
          } else if (s.tab === "path") this.fly("world");
          this.need();
        };
      });
      tab("flat", !s.globe);
      tab("globe", s.globe);
      Object.keys(VIEWS).forEach((k) => {
        tab("go_" + k, s.spot === k);
        v["fly_" + k] = () => this.fly(k);
      });
      const live = COUNTS.reduce((a, n, i) => a + (Y0 + i <= s.year ? n : 0), 0);
      COUNTS.forEach((n, i) => {
        const y = Y0 + i;
        v["y" + i] = y === s.year && s.year < NOW ? INK : y <= s.year ? SEA : "#3a3e46";
      });
      v.head = ((100 * (s.year - Y0 + 0.5)) / (NOW - Y0 + 1)).toFixed(2) + "%";
      v.live = live;
      v.yearText = s.year === NOW ? "Now" : String(s.year);
      v.landNote = s.year < NOW && s.land;
      v.rows = [];
      v.places = [];
      v.legs = [];
      v.stops = [];
      v.empty = false;
      v.has = false;
      v.noWay = false;
      v.noWayText = "";
      v.found = false;
      v.hasCuts = false;
      v.tip = false;
      v.idle = s.sel == null;
      v.browse = s.tab === "cables" && !(PHONE && s.sel != null);
      v.route = s.tab === "path" && !s.pick;
      v.dated = s.tab !== "path";
      v.low = v.dated ? "116px" : "52px";
      v.layers = s.tab === "map" && s.sel == null;
      v.shownRows = "";
      if (!A) return v;
      const q = plain(s.q.trim());
      if (s.tab === "cables") {
        const list = A.cables
          .filter((c) => this.shown({ ...c, plan: false, year: c.plan ? (s.plan ? 0 : 9999) : c.year }) || !s.sea)
          .filter((c) => !q || c.find.includes(q))
          .sort((a, b) => (b.year || 0) - (a.year || 0) || b.km - a.km);
        v.rows = list.map((c) => ({
          name: c.name,
          year: c.plan ? "Planned" : c.year || "",
          km: big(c.km),
          bg: s.sel === c.id ? "#2e3238" : "transparent",
          yc: s.sel === c.id ? INK : "#8a909a",
          on: s.sel === c.id,
          dash: c.plan ? "dashed" : "solid",
          pick: () => this.choose(c.id),
        }));
        v.shownRows = list.length;
        v.empty = !list.length;
      }
      if (v.picking) {
        v.places = A.cities
          .filter((c) => c.n !== s[s.pick] && (!q || c.find.includes(q)))
          .sort((a, b) => a.n.localeCompare(b.n))
          .map((c) => ({ n: c.n, c: c.c, pick: () => this.city(s.pick, c.n) }));
        v.empty = !v.places.length;
      }
      if (s.tab === "path") {
        const w = this.path;
        v.noWay = !w && !s.pick;
        v.noWayText = s.cuts.length
          ? "No path is left between these cities. Repair a cable to join them again."
          : "No mapped path joins these cities.";
        v.found = !!w;
        v.hasCuts = s.cuts.length > 0;
        if (w) {
          const was = this.first ? w.ms - this.first.ms : 0;
          Object.assign(v, {
            ms: fmt(w.ms),
            both: fmt(w.ms * 2),
            km: fmt(w.km / 10) * 1,
            kmText: fmt(Math.round(w.sea) + Math.round(w.land)),
            seaKm: fmt(w.sea),
            landKm: fmt(w.land),
            seaW: Math.max(1, Math.round(w.sea)),
            landW: Math.max(1, Math.round(w.land)),
            extra: "+" + fmt(was) + " ms",
            later: was >= 0.5,
          });
          v.legs = w.legs
            .filter((l) => l.km > 8)
            .map((l) => {
              const c = l.id >= 0 ? A.cables[l.id] : null;
              return {
                name: c ? c.name : "Local estimate",
                sub: l.from === l.to ? l.to : l.from + " to " + l.to,
                km: fmt(l.km) + " km",
                co: c ? SEA : LAND,
                w: c ? "4px" : "2px",
                cuttable: !!c,
                label: c ? "Cut " + c.name : "",
                cut: () => this.cut(l.cut),
              };
            });
        } else
          Object.assign(v, {
            ms: "",
            both: "",
            kmText: "",
            seaKm: "",
            landKm: "",
            seaW: 1,
            landW: 1,
            extra: "",
            later: false,
          });
      } else
        Object.assign(v, {
          found: false,
          hasCuts: false,
          ms: "",
          both: "",
          kmText: "",
          seaKm: "",
          landKm: "",
          seaW: 1,
          landW: 1,
          extra: "",
          later: false,
        });
      const c = typeof s.sel === "number" ? A.cables[s.sel] : null;
      v.has = !!c;
      Object.assign(v, {
        detailUrl: c && directory[c.name] ? "https://cablestatus.com/cables/" + directory[c.name] : "",
        cName: c ? c.name : "",
        cKm: c ? (c.exact ? "" : "~") + fmt(c.km) : "",
        cYear: c ? (c.plan ? "Planned" : c.year || "Not listed") : "",
        cStops: c ? c.stops.length : "",
        cMs: c ? fmt(c.km / GLASS) : "",
      });
      if (c)
        v.stops = c.stops.map((t) => {
          const o = A.towns[t];
          return {
            n: o.n,
            c: o.c === o.n ? "" : o.c,
            go: () => {
              this.update({ spot: null });
              this.move({ x: o.x, y: merc(o.y), k: Math.max(this.view.k, 22) });
            },
          };
        });
      const o = s.over;
      if (o) {
        const k = o.c != null ? A.cables[o.c] : null,
          right = o.x > this.box.w - 260;
        Object.assign(v, {
          tip: true,
          tipX: Math.round(right ? o.x - 14 : o.x + 14) + "px",
          tipY: Math.round(o.y + 14) + "px",
          tipShift: right ? "translateX(-100%)" : "none",
          tipName: k ? k.name : ["Land fibre", "Planned land fibre", "Microwave", "Planned microwave"][o.l],
          tipSub: k
            ? fmt(k.km) + " km" + (k.plan ? ", planned" : k.year ? ", since " + k.year : "")
            : fmt(o.km) + " km link",
          tipCo: k ? SEA : o.l < 2 ? LAND : MICRO,
        });
      }
      return v;
    }

    // After flat or globe is chosen, put the same subject back in view.
    again() {
      const s = this.state;
      const g = this.tween ? this.tween.to.g : this.view.g;
      if (s.tab === "path") this.frame();
      else if (typeof s.sel === "number") this.showCable(s.sel);
      else this.fly(s.spot || "world");
      if (this.tween) this.tween.to.g = g;
      else {
        this.view.g = g;
        this.need();
      }
    }
  })();
}
