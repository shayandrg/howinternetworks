import { openPacket } from "./packets";

// Turns an opened packet into what the packet view draws. State used: stop, part, partOf, pLayer, field, spy, plain.
const TONE = { local: '#a3acb9', routing: '#55c2d4', transport: '#f0ab4c', names: '#74a9ff', security: '#56c98d', apps: '#f58fb8', sealed: '#8a909a' };
const HATCH = 'repeating-linear-gradient(135deg, #24272c 0 6px, #1c1e22 6px 12px)';
const GROUPS = [['MAC addresses', /^Ethernet/], ['TTL', /TTL/], ['Address', /^IP\.(Source|Destination)/], ['Checksums', /Checksum/]];

const own0 = (L) => { const p = L[0].rows.flat().find((q) => q.name === 'Padding'); return p ? p.n : 0; };

function packetView(self, lesson, k, all, room, phone) {
  const s = self.state, key = [k, s.stop, s.part, s.partOf, s.pLayer, s.field, s.spy, s.plain, all.length].join();
  if (!self.packet || self.packet.key !== key) self.packet = { key, v: drawPacket(self, lesson, k, all, room, phone) };
  return self.packet.v;
}

function drawPacket(self, lesson, k, all, room, phone) {
  const s = self.state, stop = Math.max(0, s.stop || 0), part = s.partOf === k ? s.part : 0, set = (x) => () => self.update(x);
  const max = openPacket(lesson, k, { plain: s.plain }).stops.length - 1, at = Math.min(stop, max), P = openPacket(lesson, k, { stop: at, part, plain: s.plain });
  // Without the key, a locked layer is one block: even the number of lines inside is hidden
  const L = P.layers.map((l) => {
    if (!l.lock || !s.spy) return l;
    const open = l.rows.filter((r) => !r[0].inside), q = l.rows.flat().find((x) => x.inside);
    return { ...l, name: 'Sealed', fam: open.length ? l.fam : 'sealed', val: 'no key', rows: open.length ? open : [[{ ...q, id: 'Sealed', name: 'Contents', plain: 'Locked contents', v: `${q.n.toLocaleString('en')} bytes`, why: 'Without the key this is noise.', kind: 'sealed', inside: false, twin: true, star: true }]] };
  }), dark = '#0e0f11';
  const found = L.findIndex((l, i) => l.name + i === s.pLayer), li = found >= 0 ? found : s.pLayer && L.findIndex((l) => l.name === s.pLayer.slice(0, -1)) >= 0 ? L.findIndex((l) => l.name === s.pLayer.slice(0, -1)) : L.length - 1;
  const lay = L[li], tone = TONE[lay.fam], fields = lay.rows.flat();
  const f = fields.find((x) => x.id === s.field) || fields.find((x) => x.star) || fields[0];
  const v = { pkKey: [k, at, part, s.pLayer, s.field, s.spy, s.plain].join(), pkSay: P.say, pkSize: P.frame.length.toLocaleString('en'), pkMany: P.parts > 1, pkPart: part + 1, pkParts: P.parts, pkTotal: P.total.toLocaleString('en'), pkCan: P.locked };
  v.partBack = () => self.update({ partOf: k, part: (part + P.parts - 1) % P.parts }); v.partNext = () => self.update({ partOf: k, part: (part + 1) % P.parts });

  // The open stack
  for (let i = 0; i < 5; i++) {
    const l = L[i], shut = l && l.lock && s.spy, c = !l ? '#24272c' : shut ? TONE.sealed : TONE[l.fam], yes = i === li;
    Object.assign(v, { ['has' + i]: !!l, ['nm' + i]: l ? l.name : '', ['vl' + i]: l ? l.val : '', ['lt' + i]: shade(c, yes ? 1.25 : 0.9), ['ll' + i]: shade(c, yes ? 0.85 : 0.55), ['lr' + i]: shade(c, yes ? 0.6 : 0.36), ['lx' + i]: yes ? '10px' : '0px', ['lb' + i]: yes ? '#eef0f2' : '#b3b8c0', ['pl' + i]: () => l && self.update({ pLayer: l.name + i, field: null }) });
  }
  v.stackY = (L.length - 5) * 27 + 'px';
  v.pTabs = L.map((l, i) => ({ name: l.name, on: i === li, bg: i === li ? '#2e3238' : '#1c1e22', co: i === li ? '#eef0f2' : '#b3b8c0', dot: l.lock && s.spy ? TONE.sealed : TONE[l.fam], go: () => self.update({ pLayer: l.name + i, field: null }) }));

  // How the whole packet divides
  const wrap = L.slice(0, 3).reduce((x, l) => x + l.n, 0) + (own0(L) || 0), rest = P.frame.length - wrap;
  v.share = L.filter((l) => l.n).map((l) => ({ w: Math.max(l.n, P.frame.length * 0.02), c: TONE[l.fam] }));
  v.wrap = wrap.toLocaleString('en') + ' B'; v.rest = rest.toLocaleString('en') + ' B';

  // The fields, in the order they travel
  const n = lay.rows.length, h = phone ? 48 : Math.min(46, Math.floor((room - 4 * (n - 1)) / n));
  v.mName = lay.name; v.mCo = tone; v.mSize = lay.n ? lay.n.toLocaleString('en') + (lay.n === 1 ? ' byte' : ' bytes') : 'inside the seal'; v.mH = h + 'px';
  v.mLock = !!lay.lock && s.spy; v.mOpen = !!lay.lock && !s.spy;
  v.pad = phone ? '0 8px' : '0 10px'; v.vSize = phone ? '13px' : '14px';
  v.rows = lay.rows.flatMap((r) => (phone && r.length > 2 ? [r.slice(0, 2), r.slice(2)] : [r])).map((r) => ({ cells: r.map((q) => {
    const on = q === f, shut = q.kind === 'sealed', gone = q.was != null;
    return { name: q.name, v: q.v || '\u00a0', h: q.twin ? '132px' : h + 'px', lock: shut, w: phone ? 1 : q.w, was: gone ? (String(q.was).length > (phone ? 4 : 12) ? 'changed' : 'was ' + q.was) : '', gone, bg: q.twin ? HATCH : on ? tone : shut ? HATCH : '#1c1e22', co: on && !q.twin ? dark : '#eef0f2', sc: on && !q.twin ? dark : '#a2a8b1', ring: q.twin ? 'inset 0 0 0 2px #8a909a' : gone && !on ? 'inset 0 0 0 1.5px ' + tone : 'none', on, pick: set({ field: q.id, pLayer: lay.name + li }) };
  }) }));

  // What the chosen field means
  const known = f.at != null && !f.inside ? P.frame.slice(f.at, f.at + f.n) : [], hx = (b) => (b == null ? '··' : b.toString(16).padStart(2, '0'));
  const box = (a, b = '', on = false, w = 1) => ({ a, b, w, bg: on ? tone : a === '+' || a === '=' ? 'transparent' : '#24272c', co: on ? dark : '#eef0f2', bc: on ? dark : '#a2a8b1', has: b !== '' });
  let boxes = [], note = null;
  {
    if (f.kind === 'flags') boxes = f.on.map(([a, on]) => ({ ...box(a, '', on), co: on ? dark : '#8a909a', bg: on ? tone : '#1c1e22' }));
    else if (f.kind === 'sum') boxes = [box(f.sum[0].toLocaleString('en'), 'their number', false, 1.6), box('+', '', false, .35), box(f.sum[1].toLocaleString('en'), 'arrived', false, 1.2), box('=', '', false, .35), box(f.sum[2].toLocaleString('en'), 'next one', true, 1.6)];
    else if (f.kind === 'ip') boxes = known.map((b) => box(String(b), hx(b)));
    else if (f.kind === 'mac') boxes = known.map((b) => box(hx(b)));
    else if (f.kind === 'bits') boxes = known.flatMap((b) => [...b.toString(2).padStart(8, '0')]).map((b) => ({ ...box(b, '', b === '1'), co: b === '1' ? dark : '#8a909a', bg: b === '1' ? tone : '#1c1e22' }));
    else if (f.kind === 'labels') { let i = 0; while (i < known.length) { const len = known[i]; boxes.push({ ...box(String(len), '', false, .45), co: '#8a909a', bg: '#1c1e22' }); if (len) boxes.push(box(String.fromCharCode(...known.slice(i + 1, i + 1 + len)), '', false, len * .3)); i += len + 1; } }
    else if (!f.kind && known.length && known.length <= 4 && !known.includes(null)) boxes = known.map((b) => box(hx(b)));
  }
  if (f.kind === 'check') note = ['check', 'Adds up'];
  else if (f.inside) note = ['open', 'Opened with the laptop’s key'];
  else if (f.kind === 'sealed') note = ['lock', s.spy ? 'Nobody on the way can read this' : 'Only the two ends can open it'];
  else if (f.kind === 'open') note = ['eye', 'Anyone on the way can read this'];
  const val = f.v || hx(known[0]);
  Object.assign(v, { fPlain: f.plain, fName: f.name, fWhy: f.why, fVal: val, fSize: val.length > 40 ? '14px' : val.length > 22 ? '16px' : '22px', fAt: f.n ? (f.n === 1 ? `Byte ${f.at + 1}` : `Bytes ${(f.at + 1).toLocaleString('en')} to ${(f.at + f.n).toLocaleString('en')}`) : '', fEx: !!f.ex, fCo: tone,
    boxes, hasBoxes: boxes.length > 0, hasBar: f.kind === 'ttl', barW: (f.ttl || 0) / 64 * 100 + '%', barText: P.hops ? `${P.hops} router${P.hops === 1 ? '' : 's'} so far, started at 64` : 'No router yet, starts at 64', hasNote: !!note, note: note ? note[1] : '', nCheck: !!note && note[0] === 'check', nLock: !!note && note[0] === 'lock', nOpen: !!note && note[0] === 'open', nEye: !!note && note[0] === 'eye', wasOn: f.was != null, wasV: f.was });

  // Every byte, eight to a row. Long runs of one field fold up.
  const own = new Array(P.frame.length); L.forEach((l, i) => l.rows.flat().forEach((q) => { if (q.inside || q.twin || q.half === 1) return; for (let j = q.at; j < q.at + q.n; j++) own[j] = [q, i]; }));
  const lit = (j) => j >= f.at && j < f.at + f.n, total = Math.ceil(own.length / 8), dump = []; let skip = 0, hit = 0;
  for (let r = 0; r < total; r++) {
    const a = r * 8, b = Math.min(a + 8, own.length), q = own[a][0], mid = q.n > 40 && a >= q.at + 8 && b + 8 <= q.at + q.n;
    if (mid) { skip++; if (b + 16 > q.at + q.n) { dump.push({ row: false, gap: true, text: `${(skip * 8).toLocaleString('en')} more bytes`, go: set({ field: q.id, pLayer: L[own[a][1]].name + own[a][1] }), co: q === f ? tone : '#a2a8b1' }); skip = 0; } continue; }
    const cells = []; let asc = '';
    for (let j = a; j < b; j++) { const [o, i] = own[j], c = P.frame[j]; if (lit(j) && !hit) hit = dump.length + 1; cells.push({ h: hx(c), bg: lit(j) ? tone : 'transparent', co: lit(j) ? dark : TONE[L[i].fam], l: lit(j) && (j === f.at || j === a) ? '4px' : '0px', r: lit(j) && (j === f.at + f.n - 1 || j === b - 1) ? '4px' : '0px', go: set({ field: o.id, pLayer: L[i].name + i }) }); asc += c == null ? '·' : c > 32 && c < 127 ? String.fromCharCode(c) : c === 32 ? ' ' : '.'; }
    dump.push({ row: true, gap: false, off: a.toString(16).padStart(4, '0'), cells, asc });
  }
  self.dumpRef = self.dumpRef || { current: null };
  v.dump = dump; v.dumpSet = (el) => { self.dumpRef.current = el; };
  const mark = [k, at, part, f.id].join(); if (self.mark !== mark) { self.mark = mark; if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => { const e = self.dumpRef.current; if (e) e.scrollTop = Math.max(0, (hit - 1) * 20 - 60); }); }

  // Where on the way we are looking
  const done = P.out ? (i) => i <= at : (i) => i >= at;
  v.stops = P.stops.map((name, i) => ({ name, on: i === at, first: i > 0, line: (P.out ? i <= at : i > at) ? '#eef0f2' : '#4a5059', bg: i === at ? '#2e3238' : 'transparent', co: i === at ? '#eef0f2' : done(i) ? '#b3b8c0' : '#8a909a', go: set({ stop: i }) }));
  const g = GROUPS.map(([name, re]) => [name, P.changed.filter((c) => re.test(c.id))]).filter(([, c]) => c.length);
  v.diffs = g.map(([name, c]) => { const i = c.findIndex((x) => x.id === f.id); return { name, on: i >= 0, bg: i >= 0 ? '#2e3238' : '#1c1e22', co: i >= 0 ? '#eef0f2' : '#b3b8c0', go: () => { const x = c[(i + 1) % c.length]; self.update({ field: x.id, pLayer: L[x.layer].name + x.layer }); } }; });
  v.same = !g.length; v.sameText = 'Exactly as it was sent'; v.differs = g.length > 0;
  const seq = all.indexOf(k); v.pkPos = seq + 1; v.pkAll = all.length;
  return v;
}

function shade(c, k) {
  return 'rgb(' + [1, 3, 5].map((n) => { const x = parseInt(c.slice(n, n + 2), 16); return Math.round(k <= 1 ? x * k : x + (255 - x) * (k - 1)); }).join(',') + ')';
}

/** Adds the packet view to what present() returns. run: the messages this lesson plays now; m: the one on show. */
export function addPacket(self, v, { lesson, M, run, m, phone }) {
  const nth = run.map((x) => M.indexOf(x)), here = M.indexOf(m), j = Math.max(0, nth.indexOf(here));
  Object.assign(v, packetView(self, lesson, here, nth, 394, phone), { pkBack: v["pick" + nth[(j + nth.length - 1) % nth.length]], pkNext: v["pick" + nth[(j + 1) % nth.length]] });
}
