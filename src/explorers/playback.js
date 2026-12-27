import { ExplorerModel } from "./model";
import { addPacket } from "./packetView";
import { firstPage, lessonPage, tileLink } from "./topics";
const TILES = [
  ["Eth", "local", "Ethernet", "MAC addresses, switch learning, and single-link frames"],
  ["Wi-Fi", "local", "Wi-Fi", "Radio discovery, association, and the 4-way handshake"],
  ["WPA3", "local", "WPA3", "Offline-proof SAE password exchange and protected management"],
  ["PPPoE", "local", "PPPoE", "Broadband router login, session framing, and 1,492-byte MTU"],
  ["DHCP", "local", "DHCP", "Automatically leasing an IP address and network settings"],
  ["Portal", "local", "Captive Portal", "Intercepting plain HTTP checks to show a Wi-Fi login page"],
  ["IP", "routing", "IP", "Addressing devices and forwarding packets hop by hop"],
  ["IPv6", "routing", "IPv6", "Self-configured 128-bit addresses without DHCP or NAT"],
  ["ICMP", "routing", "ICMP", "Error reports and probes powering ping and traceroute"],
  ["BGP", "routing", "BGP", "How autonomous networks advertise and choose internet routes"],
  ["IGMP", "routing", "IGMP", "Joining multicast TV channels without flooding idle ports"],
  ["TCP", "transport", "TCP", "Reliable, ordered byte delivery across IP networks"],
  ["UDP", "transport", "UDP", "Fast, connectionless datagrams without handshakes or retries"],
  ["QUIC", "transport", "QUIC & HTTP/3", "Multiplexed encrypted transport over UDP in one round trip"],
  ["SOCKS", "transport", "SOCKS5", "Relaying arbitrary TCP and UDP streams via a proxy"],
  ["DNS", "names", "DNS", "How domain names turn into IP addresses"],
  ["DoH", "names", "DNS over HTTPS", "Sealing DNS lookups inside encrypted HTTPS traffic"],
  ["DNSSEC", "names", "DNSSEC", "Cryptographic signatures verifying authentic DNS records"],
  ["NTP", "names", "NTP", "Synchronizing computer clocks across the network"],
  ["TLS", "security", "TLS", "Encrypting connections and verifying identity on the wire"],
  ["SSH", "security", "SSH", "Encrypted remote terminal login and authenticated channels"],
  ["WGuard", "security", "WireGuard", "Lightweight UDP VPN with single-RTT public-key handshakes"],
  ["IPsec", "security", "IPsec", "Encrypting IP packets with IKEv2 negotiation and ESP"],
  ["RADIUS", "security", "RADIUS & 802.1X", "Per-user Wi-Fi login bridging Layer 2 EAPOL and RADIUS"],
  ["HTTP", "apps", "HTTP", "Plain-text requests and responses that load web resources"],
  ["HTTPS", "apps", "HTTPS", "Web pages delivered inside an encrypted TLS connection"],
  ["WSock", "apps", "WebSocket", "Full-duplex framed messaging upgraded from HTTP"],
  ["Proxy", "apps", "HTTP Proxy", "Intermediaries fetching HTTP and tunneling HTTPS via CONNECT"],
  ["RProxy", "apps", "Reverse Proxy", "Terminating HTTPS at the edge before backend app servers"],
  ["SMTP", "apps", "SMTP", "Submitting outgoing mail and relaying it between domains"],
  ["IMAP", "apps", "IMAP", "Syncing folders, flags, and new mail on the server"],
  ["POP3", "apps", "POP3", "Downloading messages to one device and clearing the box"],
  ["FTP", "apps", "FTP", "Dual-connection file transfer and why encryption replaced it"],
  ["SMB", "apps", "SMB", "Authenticated local file sharing over TCP port 445"],
  ["WebRTC", "apps", "WebRTC", "Peer-to-peer browser video calls via ICE, DTLS, and SRTP"],
  ["SIP", "apps", "SIP", "Setting up internet phone calls and routing RTP voice"],
  ["RTSP", "apps", "RTSP", "Controlling live IP camera feeds streamed over RTP"],
  ["RTMP", "apps", "RTMP", "Chunked live video and audio ingest to streaming servers"],
  ["Modbus", "apps", "Modbus/TCP", "Reading sensors and commanding factory PLCs over TCP 502"],
];
const FAM = {
  local: "#a3acb9",
  routing: "#55c2d4",
  transport: "#f0ab4c",
  names: "#74a9ff",
  security: "#56c98d",
  apps: "#f58fb8",
  lost: "#ff6a5c",
};
export function createPlayback({ id, ST, M, R, USE, IDS, WAIT, initial }, open) {
  const TOTAL = ST[ST.length - 1][1];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const mix = (c, p) => "color-mix(in srgb, " + c + " " + p + "%, #131417)";
  const bytes = (n) => (n < 1000 ? [n, "B"] : [(n / 1000).toFixed(1), "kB"]);

  return new (class Playback extends ExplorerModel {
    constructor() {
      super();
      this.state = { stop: 0, part: 0, partOf: null, pLayer: null, field: null, ...initial };
    }

    mount() {
      const k = ["protocols", "journeys", "infrastructure", "addressing", "security", "web", "history"].indexOf(
        location.hash.slice(1),
      );
      if (k > 0) {
        open(firstPage(k), { replace: true });
        return;
      }
      this.update({ ready: true, subj: k >= 0 ? k : initial.subj });
    }

    dispose() {
      cancelAnimationFrame(this.raf);
    }

    skipped(k) {
      return (this.state.cache && ST[k][2] === "cache") || (this.state.plain && ST[k][2] === "tls");
    }

    stepAt(t) {
      const i = ST.findIndex((s) => t < s[1]);
      return i < 0 ? ST.length - 1 : i;
    }

    run() {
      cancelAnimationFrame(this.raf);
      let last = performance.now();
      const tick = (now) => {
        const s = this.state;
        if (!s.playing) return;
        let t = s.t + Math.max(0, Math.min(64, now - last)) * s.speed;
        const i = this.stepAt(t);
        const stop = s.until == null ? TOTAL - 1 : s.until;
        if (this.skipped(i) && i < ST.length - 1) t = ST[i][1];
        last = now;
        if (t >= stop) {
          this.update({ t: stop, playing: false, until: null });
          return;
        }
        this.update({ t });
        this.raf = requestAnimationFrame(tick);
      };
      this.raf = requestAnimationFrame(tick);
    }

    go(i, dir) {
      let k = clamp(i, 0, ST.length - 1);
      while (this.skipped(k)) k += dir || 1;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        this.update({ t: ST[k][1] - 1, playing: false, until: null, sel: null, layer: null });
        return;
      }
      this.update({ t: ST[k][0], until: ST[k][1] - 1, playing: true, sel: null, layer: null });
      this.run();
    }

    route(k) {
      this.paths = this.paths || {};
      if (!this.paths[k]) {
        const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
        p.setAttribute("d", R[k]);
        this.paths[k] = { p, len: p.getTotalLength() };
      }
      return this.paths[k];
    }

    layersOf(m) {
      let L = m.L;
      if (this.state.plain)
        L = L.filter((l) => l[1] !== "security").map((l) => [
          l[0],
          l[1],
          l[2].replace("443", "80"),
          0,
          l[4].map((f) => [f[0], f[1].replace("443", "80")]),
        ]);
      if (!this.state.spy) return L;
      const k = L.findIndex((l) => l[3]);
      if (k < 0) return L;
      return [
        ...L.slice(0, L[k][1] === "security" ? k : k - 1),
        [
          "Sealed",
          "sealed",
          "no key",
          1,
          [
            ["Contents", "Unreadable"],
            ["Size", m.b.toLocaleString("en") + " bytes"],
          ],
        ],
      ];
    }

    present() {
      const s = this.state,
        i = this.stepAt(s.t),
        set = (x) => () => this.update(x);
      const toggle = (key) => () => {
        const on = !s[key];
        const x = { [key]: on, layer: null, sel: null };
        this.update(x);
        if (this.skipped(this.stepAt(this.state.t))) this.go(this.stepAt(this.state.t));
      };
      const v = {
        playing: s.playing,
        paused: !s.playing,
        speed: s.speed,
        host: s.host,
        q: s.q,
        isScene: s.view === "scene",
        isList: s.view === "list",
        isPacket: s.view === "packet",
        setPacket: set({ view: "packet" }),
        setScene: set({ view: "scene" }),
        setList: set({ view: "list" }),
        isStack: s.view === "stack",
        isLib: s.view === "lib",
        setStack: set({ view: "stack" }),
        setLib: set({ view: "lib" }),
        setHost: (e) => this.update({ host: e.target.value }),
        setQ: (e) => this.update({ q: e.target.value }),
        setSpeed: () => this.update({ speed: s.speed === 1 ? 2 : s.speed === 2 ? 0.5 : 1 }),
        tSpy: () => this.update({ spy: !s.spy, layer: null }),
        tCache: toggle("cache"),
        tPlain: toggle("plain"),
        next: () => this.go(i < ST.length - 1 ? i + 1 : 0, 1),
        back: () => this.go(i > 0 ? i - 1 : 0, i > 1 ? -1 : 1),
        replay: () => {
          this.update({ t: 0, until: null, playing: true, sel: null, layer: null, view: "scene" });
          this.run();
        },
        toggle: () => {
          if (s.playing) {
            this.update({ playing: false, until: null });
            return;
          }
          this.update({ t: s.t >= TOTAL - 2 ? 0 : s.t, until: null, playing: true, sel: null, layer: null });
          this.run();
        },
        head: ((100 * s.t) / TOTAL).toFixed(2) + "%",
      };
      const on = (k, yes) => {
        v[k + "On"] = yes;
        v[k + "Bg"] = yes ? "#2e3238" : "transparent";
        v[k + "Co"] = yes ? "#eef0f2" : "#8a909a";
        v[k + "X"] = yes ? "16px" : "0px";
        v[k + "Tr"] = yes ? "#eef0f2" : "#3a3e46";
        v[k + "Kn"] = yes ? "#131417" : "#b3b8c0";
      };
      on("scene", v.isScene);
      on("list", v.isList);
      on("packet", v.isPacket);
      on("stack", s.view === "stack");
      on("lib", s.view === "lib");
      on("spy", s.spy);
      on("cache", s.cache);
      on("plain", s.plain);
      ST.forEach(([a, z], k) => {
        const p = clamp((s.t - a) / (z - a), 0, 1),
          off = this.skipped(k);
        v["s" + k] = k === i;
        v["go" + k] = () => this.go(k);
        v["f" + k] = off ? "0%" : (100 * p).toFixed(1) + "%";
        v["fc" + k] = off ? "#6f7681" : k === i ? "#eef0f2" : p > 0 ? "#b3b8c0" : "#8a909a";
        v["fd" + k] = off ? "line-through" : "none";
        v["w" + k] = off ? 0 : WAIT[k];
      });
      IDS.forEach((id) => {
        v["o_" + id] = USE[i].includes(id) ? 1 : 0.5;
      });

      for (let k = 0; k < 7; k++) {
        v["sub" + k] = s.subj === k;
        v["sp" + k] = k
          ? () => (k === initial.subj ? undefined : open(firstPage(k)))
          : () => (initial.subj === 0 ? this.update({ subj: 0 }) : open("/"));
        v["sb" + k] = s.subj === k ? "#26292e" : "transparent";
        v["sc" + k] = s.subj === k ? "#eef0f2" : "#8a909a";
      }
      const q = s.q.trim().toLowerCase();
      let shown = 0;
      const samePage = (to) => {
        const path = location.pathname;
        return (path.endsWith("/") ? path : `${path}/`) === to;
      };
      v.tiles = TILES.map(([code, family, label, description]) => {
        const match = (!q || [code,label,description].join(" ").toLowerCase().includes(q)) && (!s.fam || s.fam === family)
        if (match) shown++
        const active = s.tile === code
        const to = lessonPage(code)
        return {code,label, opacity:match?1:0.16,background:active?FAM[family]:"#1c1e22",
          color:active?"#0e0f11":"#eef0f2", dot:active?"#0e0f11":FAM[family], to, active,
          pick:() => {
            if (samePage(to)) this.update(this.state.view === "lib" ? { tile: code, view: "scene" } : { tile: code });
            else open(to);
          }}
      })
      const cur = TILES.find((t) => t[0] === s.tile) || TILES[0];
      Object.assign(v, { shown, tileName: cur[2], tileText: cur[3], tileTo: tileLink(cur[0]), tileCol: FAM[cur[1]] });
      ["local", "routing", "transport", "names", "security", "apps"].forEach((f) => {
        v["fam_" + f] = () => this.update({ fam: s.fam === f ? null : f });
        v["fb_" + f] = s.fam === f ? "#2e3238" : "transparent";
        v["fo_" + f] = !s.fam || s.fam === f ? 1 : 0.5;
      });
      ["HTTPS", "DNS", "TCP"].forEach((k) => {
        v["rp" + k] = s.tile === k;
      });
      v.full = () => {
        const e = document.documentElement;
        if (document.fullscreenElement) document.exitFullscreen();
        else if (e.requestFullscreen) e.requestFullscreen().catch(() => {});
      };
      [175, 325, 450, 555].forEach((e, k) => {
        v["e" + k] = (i > k ? e : 660) + 40 + "px";
        v["n" + k] = i > k;
      });
      for (let k = 0; k < 8; k++) {
        const q2 = (s.t / 900 + k * 0.37) % 1;
        v["g" + k] = -200 * (k % 2 ? 1 - q2 : q2);
      }
      v.lit = i === 5 ? 1 : 0;
      v.peeled = i;
      v.noop = () => {};
      ["#a4abb5", "#d3d8df", "#e39a5f", "#e9dfb4", "#74a9ff"].forEach((c, k) => {
        const yes = i === k + 1,
          past = i >= k + 1;
        Object.assign(v, {
          ["lt" + k]: shade(c, yes ? 1.2 : past ? 0.8 : 0.45),
          ["ll" + k]: shade(c, yes ? 0.8 : past ? 0.5 : 0.28),
          ["lr" + k]: shade(c, yes ? 0.58 : past ? 0.34 : 0.2),
          ["lx" + k]: yes ? "10px" : "0px",
          ["lb" + k]: yes ? "#eef0f2" : past ? "#b3b8c0" : "#8a909a",
          ["cb" + k]: past ? c : mix(c, 20),
          ["cc" + k]: past ? "#0e0f11" : c,
          ["cr" + k]: yes ? "0 0 0 2px #eef0f2" : "none",
        });
      });
      if (!M.length) return v;
      const run = M.filter((m) => !this.skipped(m.s));
      M.forEach((m, k) => {
        v["pick" + k] = () =>
          this.update({
            t: m.a + (m.z - m.a) * (m.lost ? 0.7 : 0.6),
            playing: false,
            until: null,
            sel: k,
            layer: null,
          });
        const off = this.skipped(m.s),
          gone = s.t >= m.z,
          now = s.t >= m.a && !gone;
        v["cb" + k] = off ? "#1c1e22" : gone || now ? m.c : mix(m.c, 22);
        v["cc" + k] = off ? "#6f7681" : gone || now ? "#0e0f11" : m.c;
        v["cr" + k] = now || s.sel === k ? "0 0 0 2px #eef0f2" : "none";
        v["rb" + k] = now ? "#26292e" : "transparent";
        v["ro" + k] = off ? 0.35 : 1;
      });
      const live = run.filter((m) => s.t >= m.a && s.t < m.z),
        past = run.filter((m) => m.z <= s.t);
      const m = (s.sel != null && M[s.sel]) || live[live.length - 1] || past[past.length - 1] || run[0];
      const x = s.ready && (live.includes(m) ? m : live[live.length - 1]);
      Object.assign(v, {
        pkOn: !!x,
        trailOn: x ? 1 : 0,
        trailD: R[m.r],
        trailDash: "0 9",
        trailOff: 0,
        trailCo: m.c,
        pkX: "0px",
        pkY: "0px",
        pkName: "",
        pkLock: false,
        camL: "0px",
        pkT: shade(m.c, 1.45),
        pkL: m.c,
        pkR: shade(m.c, 0.62),
      });
      let cx = 150;
      if (x) {
        let p = (s.t - x.a) / (x.z - x.a),
          dead = 0;
        if (x.lost) {
          dead = p > 0.42 ? (p - 0.42) / 0.58 : 0;
          p = Math.min(p, 0.42);
        }
        const { p: path, len } = this.route(x.r),
          e = p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2,
          at = e * len,
          pt = path.getPointAtLength(at),
          tail = Math.min(at, 96);
        const col = dead ? FAM.lost : x.c;
        cx = pt.x;
        Object.assign(v, {
          trailD: R[x.r],
          trailDash: tail.toFixed(1) + " " + (len * 2).toFixed(0),
          trailOff: -(at - tail).toFixed(1),
          trailOn: 1 - dead,
          trailCo: col,
          pkT: shade(col, 1.45),
          pkL: col,
          pkR: shade(col, 0.62),
          pkX: pt.x.toFixed(1) + "px",
          pkY: (pt.y + dead * 40).toFixed(1) + "px",
          pkName: dead ? "Lost" : x.n,
          pkLock: !!x.lock && !s.plain,
        });
      } else if (past.length) cx = past[past.length - 1].o === "Laptop" ? 150 : 600;
      v.camL = -clamp(cx - 195, 0, 394).toFixed(1) + "px";

      const cut = ST.reduce((n, q2, k) => n + (this.skipped(k) && k < i ? WAIT[k] : 0), 0);
      const pts = [[0, 0], ...M.map((q2) => [q2.a, q2.ms])];
      let ck = pts[pts.length - 1][1];
      for (let k = 1; k < pts.length; k++)
        if (s.t <= pts[k][0]) {
          const [a, b] = [pts[k - 1], pts[k]];
          ck = a[1] + ((b[1] - a[1]) * (s.t - a[0])) / (b[0] - a[0] || 1);
          break;
        }
      const [bn, bu] = bytes(past.reduce((n, q2) => n + (q2.lost ? 0 : q2.b), 0));
      Object.assign(v, {
        clock: Math.max(0, Math.round(ck - cut)),
        sum: WAIT.reduce((a, b, k) => a + (this.skipped(k) ? 0 : b), 0),
        done: past.length,
        all: run.length,
        got: bn,
        unit: bu,
      });

      const L = this.layersOf(m),
        sel = s.layer != null && s.layer < L.length ? s.layer : L.length - 1,
        sealed = !!m.lock && !s.plain;
      Object.assign(v, {
        inName: m.n,
        inFrom: m.f,
        inTo: m.o,
        inBytes: m.b.toLocaleString("en"),
        inLock: sealed,
        inOpen: !sealed,
        inCo: m.c,
      });
      for (let k = 0; k < 5; k++) {
        const l = L[k],
          c = !l ? "#24272c" : l[1] === "sealed" ? "#6f7681" : FAM[l[1]],
          yes = k === sel;
        Object.assign(v, {
          ["has" + k]: !!l,
          ["nm" + k]: l ? l[0] : "",
          ["vl" + k]: l ? l[2] : "",
          ["lt" + k]: shade(c, yes ? 1.25 : 0.9),
          ["ll" + k]: shade(c, yes ? 0.85 : 0.55),
          ["lr" + k]: shade(c, yes ? 0.6 : 0.36),
          ["lx" + k]: yes ? "10px" : "0px",
          ["lb" + k]: yes ? "#eef0f2" : "#b3b8c0",
          ["pl" + k]: set({ layer: k }),
        });
      }
      v.stackY = (L.length - 5) * 25 + "px";
      v.layName = L[sel][0];
      v.fields = L[sel][4].slice(0, 5).map((f) => ({ k: f[0], v: f[1] }));
      if (s.view === "packet" || s.view === "stack") addPacket(this, v, { lesson: id, M, run, m, phone: s.view === "stack" });
      return v;
    }
  })();

  function shade(c, k) {
    return (
      "rgb(" +
      [1, 3, 5]
        .map((n) => {
          const x = parseInt(c.slice(n, n + 2), 16);
          return Math.round(k <= 1 ? x * k : x + (255 - x) * (k - 1));
        })
        .join(",") +
      ")"
    );
  }
}
