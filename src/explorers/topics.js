import { ExplorerModel } from "./model";
import topics from "@/content/topics";

const SUBJECTS = ["Protocols", "Journeys", "Hardware", "Addresses", "Security", "The web", "History"];
const TONE = { local: "#a3acb9", routing: "#55c2d4", transport: "#f0ab4c", names: "#74a9ff", security: "#56c98d", apps: "#f58fb8", lost: "#ff6a5c" };
// Pages that already exist outside this list
const ELSEWHERE = {
  Journeys: [{ title: "Open a website", to: "/" }],
  Hardware: [{ title: "World cable map", to: "/cables/" }, { title: "Sea cables", to: "/submarine-cables/" }],
};
// Protocol tiles on the dashboard, and the lesson each one opens
const LESSON = {
  Eth: "ethernet", "Wi-Fi": "wifi", WPA3: "wpa3", PPPoE: "pppoe", DHCP: "dhcp", Portal: "captive-portal", IP: "ip", IPv6: "ipv6", ICMP: "icmp", BGP: "bgp", IGMP: "igmp", UDP: "udp", QUIC: "quic", SOCKS: "socks5", DoH: "dns-over-https", DNSSEC: "dnssec", NTP: "ntp", TLS: "tls", SSH: "ssh", WGuard: "wireguard", IPsec: "ipsec", RADIUS: "radius", HTTP: "http", WSock: "websocket", Proxy: "http-proxy", RProxy: "reverse-proxy", SMTP: "smtp", IMAP: "imap", POP3: "pop3", FTP: "ftp", SMB: "smb", WebRTC: "webrtc", SIP: "sip", RTSP: "rtsp", RTMP: "rtmp", Modbus: "modbus",
};
const MOVE = 1500, REST = 900, READ = 2600;

export const tileLink = (code) => (LESSON[code] ? `/explore/${LESSON[code]}/` : "");
export const lessonPage = (code) => (code === "HTTPS" ? "/" : code === "DNS" ? "/dns/" : code === "TCP" ? "/tcp/" : tileLink(code));
export const firstPage = (k) => {
  if (!k) return "/";
  const first = topics.find((t) => t.menu === SUBJECTS[k]);
  return first ? `/explore/${first.slug}/` : "/";
};
export const topicList = (menu) => menu === "Protocols" ? [{ title: "HTTPS", to: "/" }, { title: "DNS", to: "/dns/" }, { title: "TCP", to: "/tcp/" }, ...Object.entries(LESSON).map(([title, slug]) => ({ title, slug, to: `/explore/${slug}/` }))] : [...(ELSEWHERE[menu] || []), ...topics.filter((t) => t.menu === menu).map((t) => ({ title: t.title, slug: t.slug, to: `/explore/${t.slug}/` }))];

/** Finds a topic, or turns a protocol lesson from src/content/flows into the same shape. */
export async function loadTopic(slug) {
  const found = topics.find((t) => t.slug === slug);
  if (found) return found;
  if (!Object.values(LESSON).includes(slug)) return null;
  const { getTopic } = await import("@/content");
  return fromFlow(getTopic(slug));
}

const TONES = { lookup: "names", handshake: "transport", request: "apps", response: "apps", secure: "security", control: "routing", data: "apps", error: "lost" };
function fromFlow(flow) {
  const near = {};
  flow.scene.links.forEach((l) => { (near[l.from] ||= []).push(l.to); (near[l.to] ||= []).push(l.from); });
  // The shortest way between two actors along the links that are drawn
  const way = (a, b) => { const from = { [a]: null }, queue = [a]; while (queue.length) { const x = queue.shift(); if (x === b) break; for (const y of near[x] || []) if (!(y in from)) { from[y] = x; queue.push(y); } } const p = []; for (let x = b; x != null; x = from[x]) p.unshift(x); return p[0] === a ? p : []; };
  const flat = (e) => (e.events ? e.events.flatMap(flat) : [e]);
  return {
    slug: flow.meta.slug, menu: "Protocols", title: flow.meta.title, line: flow.meta.tagline, facts: flow.facts.slice(0, 3), sources: flow.meta.sources.map((s) => ({ label: s.label.split(":")[0], url: s.url })),
    steps: flow.steps.map((s) => {
      const events = s.events.flatMap(flat);
      const moves = events.filter((e) => e.type === "packet" || e.type === "stream").map((e) => ({ label: e.label, tone: e.lost ? "lost" : TONES[e.tone] || "apps", path: [e.from, ...(e.via || []), e.to].reduce((p, x) => (p.length ? [...p, ...way(p[p.length - 1], x).slice(1)] : [x]), []) })).filter((m) => m.path.length > 1);
      return { name: s.title, caption: s.title, moves, glow: moves.length ? [] : [...new Set(events.filter((e) => e.type === "highlight").flatMap((e) => e.actors))] };
    }),
  };
}

const shade = (c, k) => "rgb(" + [1, 3, 5].map((n) => { const x = parseInt(c.slice(n, n + 2), 16); return Math.round(k <= 1 ? x * k : x + (255 - x) * (k - 1)); }).join(",") + ")";

export function createTopic(topic, phone, open) {
  return new (class Topic extends ExplorerModel {
    constructor() {
      super();
      this.pens = {};
      this.state = { step: 0, t: 0, on: false, subj: SUBJECTS.indexOf(topic.menu), host: "www.example.com", scene: null, failed: false };
    }

    mount() {
      this.still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      this.load();
    }

    dispose() {
      this.gone = true;
      cancelAnimationFrame(this.raf);
    }

    async load() {
      this.update({ failed: false });
      try {
        const r = await fetch(`/scenes/${topic.slug}.json`);
        if (!r.ok) throw new Error(String(r.status));
        const scene = await r.json();
        if (!this.gone) this.update({ scene });
      } catch {
        if (!this.gone) this.update({ failed: true });
      }
    }

    // The scene is one drawing; a step only fades what it is not about
    paint(el) {
      this.el = el || this.el;
      const { scene, step } = this.state, box = this.el;
      if (!box || !scene) return;
      if (!box.firstChild) box.innerHTML = scene.svg;
      const s = topic.steps[step], lit = new Set([...s.glow, ...s.moves.flatMap((m) => m.path)]);
      box.querySelectorAll("[data-object], [data-label], [data-plate]").forEach((g) => {
        const id = g.dataset.object || g.dataset.label || g.dataset.plate;
        g.style.transition = "opacity .3s";
        g.style.opacity = !lit.size || lit.has(id) ? 1 : g.dataset.label ? 0.6 : 0.4;
      });
    }

    length(i) {
      const n = topic.steps[i].moves.length;
      return n ? n * MOVE + REST : READ;
    }

    go(i, play) {
      const n = topic.steps.length, step = (i + n) % n;
      cancelAnimationFrame(this.raf);
      this.update({ step, t: this.still ? this.length(step) : 0, on: !!play && !this.still });
      this.paint();
      if (play && !this.still) this.run();
    }

    toggle() {
      const s = this.state;
      if (s.on) {
        cancelAnimationFrame(this.raf);
        this.update({ on: false });
        return;
      }
      const end = s.step === topic.steps.length - 1 && s.t >= this.length(s.step);
      if (end || this.still) {
        this.go(s.step + 1, true);
        return;
      }
      this.update({ on: true });
      this.run();
    }

    run() {
      let last = performance.now();
      const tick = (now) => {
        const s = this.state;
        if (!s.on || this.gone) return;
        const t = s.t + Math.min(60, now - last), max = this.length(s.step);
        last = now;
        if (t < max) this.update({ t });
        else if (s.step < topic.steps.length - 1) {
          this.update({ step: s.step + 1, t: 0 });
          this.paint();
        } else {
          this.update({ t: max, on: false });
          return;
        }
        this.raf = requestAnimationFrame(tick);
      };
      this.raf = requestAnimationFrame(tick);
    }

    // A move runs along the roads between its stops, one after the other
    spot(m, p) {
      const legs = m.path.slice(1).map((b, i) => this.state.scene.routes[m.path[i] + ">" + b]).filter(Boolean).map((d) => {
        if (!this.pens[d]) {
          const e = document.createElementNS("http://www.w3.org/2000/svg", "path");
          e.setAttribute("d", d);
          this.pens[d] = { e, n: e.getTotalLength() };
        }
        return { d, ...this.pens[d] };
      });
      if (!legs.length) return null;
      const all = legs.reduce((n, l) => n + l.n, 0), e = p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2;
      let at = e * all * (m.tone === "lost" ? 0.62 : 1), i = 0;
      while (i < legs.length - 1 && at > legs[i].n) at -= legs[i++].n;
      return { q: legs[i].e.getPointAtLength(at), d: legs.map((l) => l.d).join("") };
    }

    present() {
      const s = this.state, n = topic.steps.length, st = topic.steps[s.step], names = Object.fromEntries((s.scene?.labels || []).map((l) => [l.id, l.text]));
      const v = { host: s.host, setHost: (e) => this.update({ host: e.target.value }), replay: () => open("/"), setStage: (el) => this.paint(el) };
      SUBJECTS.forEach((_, i) => {
        v["sub" + i] = i === s.subj;
        v["sb" + i] = i === s.subj ? "#26292e" : "transparent";
        v["sc" + i] = i === s.subj ? "#eef0f2" : "#8a909a";
        v["sp" + i] = () => (i === s.subj ? undefined : open(firstPage(i)));
      });
      v.menu = SUBJECTS[s.subj];
      v.slug = topic.slug;
      v.subjects = SUBJECTS.slice(1).map((name, i) => ({ name, on: i + 1 === s.subj, bg: i + 1 === s.subj ? "#2e3238" : "#1c1e22", co: i + 1 === s.subj ? "#eef0f2" : "#b3b8c0", go: () => (i + 1 === s.subj ? undefined : open(firstPage(i + 1))) }));
      Object.assign(v, { title: topic.title, line: topic.line, caption: st.caption, stepName: st.name, count: `${s.step + 1}/${n}`, facts: topic.facts, sources: topic.sources, paused: !s.on, playing: s.on, waiting: !s.scene && !s.failed, failed: s.failed, retry: () => this.load(), toggle: () => this.toggle(), next: () => this.go(s.step + 1, true), back: () => this.go(s.step - 1, true) });
      v.steps = topic.steps.map((x, i) => ({
        name: x.name, on: i === s.step, go: () => this.go(i, true), fill: i < s.step ? "100%" : i > s.step ? "0%" : Math.min(100, (s.t / this.length(i)) * 100) + "%", co: i === s.step ? "#eef0f2" : i < s.step ? "#b3b8c0" : "#8a909a",
        chips: x.moves.slice(0, x.moves.length > 3 ? 2 : 3).map((m, j) => { const past = i < s.step || (i === s.step && s.t >= j * MOVE); return { name: m.label, bg: past ? TONE[m.tone] : `color-mix(in srgb, ${TONE[m.tone]} 22%, #131417)`, co: past ? "#0e0f11" : TONE[m.tone] }; }).concat(x.moves.length > 3 ? [{ name: `+${x.moves.length - 2}`, bg: "#2e3238", co: "#b3b8c0" }] : []),
      }));
      const j = Math.min(st.moves.length - 1, Math.floor(s.t / MOVE)), m = st.moves[j], p = m ? Math.min(1, s.t / MOVE - j) : 0, first = Math.max(0, Math.min(j - 1, st.moves.length - 3));
      v.now = st.moves.slice(first, first + 3).map((x, i) => ({ name: x.label, from: names[x.path[0]] || "", to: names[x.path[x.path.length - 1]] || "", dot: TONE[x.tone], co: i + first === j ? "#eef0f2" : "#b3b8c0" }));
      v.quiet = !st.moves.length;
      v.busy = !v.quiet;
      const c = m ? TONE[m.tone] : "#ffffff", at = m && s.scene ? this.spot(m, p) : null, x = at ? at.q.x : 392, y = at ? at.q.y : 250;
      Object.assign(v, { pk: !!at, trail: at ? at.d : "M0 0", trailO: at ? 0.55 : 0, px: x + "px", py: y + "px", pName: m ? (m.tone === "lost" && p > 0.9 ? m.label + ", stopped" : m.label) : "", pT: shade(c, 1.45), pL: c, pR: shade(c, 0.62), tone: c });
      v.pan = phone ? `translateX(${-Math.max(0, Math.min(784 * 0.8 - 390, x * 0.8 - 195))}px) scale(.8)` : "none";
      return v;
    }
  })();
}
