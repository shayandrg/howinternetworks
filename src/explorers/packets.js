// Builds every packet of a lesson byte by byte, with real lengths and checksums.
// A byte is null when nobody outside the conversation could know it: sealed data, keys' output, page contents.

const ADDRESS = { Laptop: '192.168.1.10', DNS: '8.8.8.8', Resolver: '8.8.8.8', Root: '198.41.0.4', '.com': '192.5.6.30', Domain: '198.51.100.53', Web: '203.0.113.10' };
const HOME = '192.0.2.7';
const WHO = { Laptop: 'laptop', DNS: 'DNS server', Resolver: 'resolver', Root: 'root server', '.com': '.com server', Domain: 'example.com server', Web: 'web server' };
const SITE = 'www.example.com';
const MSS = 1460;

const u16 = (n) => [(n >> 8) & 255, n & 255];
const u24 = (n) => [(n >> 16) & 255, ...u16(n)];
const u32 = (n) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
const ip = (s) => s.split('.').map(Number);
const text = (s) => [...s].map((c) => c.charCodeAt(0));
const secret = (n) => new Array(n).fill(null);
const labels = (s) => [...s.split('.').flatMap((p) => [p.length, ...text(p)]), 0];
const mac = (n) => [0, 0, 0x5e, 0, 0x53, n];
const hex = (b) => b.map((x) => (x == null ? '··' : x.toString(16).padStart(2, '0')));
const big = (n) => n.toLocaleString('en');
const count = (n, one) => `${big(n)} ${one}${n === 1 ? '' : 's'}`;

// Example random bytes: always the same ones, so the picture never jumps
const random = (seed, n) => { let x = seed; return Array.from({ length: n }, () => { x = (Math.imul(x, 1103515245) + 12345) >>> 0; return (x >>> 16) & 255; }); };

// The internet checksum: add up 16-bit words, fold the carry, flip every bit
export function checksum(bytes) {
  if (bytes.includes(null)) return null;
  let s = 0;
  for (let i = 0; i < bytes.length; i += 2) s += (bytes[i] << 8) | (bytes[i + 1] || 0);
  while (s > 0xffff) s = (s & 0xffff) + (s >>> 16);
  return ~s & 0xffff;
}

// One field: official name, plain name, its bytes, the value people read, and one sentence on why it is there
const it = (name, plain, bytes, v, why, more = {}) => ({ name, plain, bytes, v: String(v), why, w: 1, ...more });

// ---------- What each message carries ----------

function question(id, name, { reply = false, rec = true, auth = false, answer = null, ns = [], glue = [], edns = false } = {}) {
  const flags = (reply ? 0x8000 : 0) | (auth ? 0x0400 : 0) | (rec ? 0x0100 : 0) | (reply && rec ? 0x0080 : 0);
  const rows = [
    [it('ID', 'Question number', u16(id), '0x' + id.toString(16), 'The answer carries the same number, so the two match up.', { ex: true }),
      it('Flags', 'Question or answer', u16(flags), reply ? (auth ? 'Answer, first hand' : 'Answer') : rec ? 'Question' : 'Question, no errands', reply ? (auth ? 'This server owns the name, so its word is final.' : rec ? 'An answer, looked up on your behalf.' : 'Not the answer yet, but where to ask next.') : rec ? 'Please do all the looking up for me.' : 'Just tell me what you know yourself.', { kind: 'bits' })],
    [it('Questions', 'Questions', u16(1), 1, 'One name is being asked about.'), it('Answers', 'Answers', u16(answer ? 1 : 0), answer ? 1 : 0, answer ? 'One answer follows.' : 'No answer in here.')],
    [it('Authority', 'Servers to ask', u16(ns.length), ns.length, ns.length ? 'Servers that know more, listed below.' : 'No other servers are named.'), it('Additional', 'Extras', u16(glue.length + (edns ? 1 : 0)), glue.length + (edns ? 1 : 0), 'Helpful records at the end.')],
    [it('Name', 'Asking about', labels(name), name, 'Each part starts with its length, so no dots are sent.', { kind: 'labels', star: !reply })],
    [it('Type', 'Kind of answer', u16(1), 'A', 'An IPv4 address, please.'), it('Class', 'Class', u16(1), 'IN', 'Internet. It is always this.')],
  ];
  if (answer) rows.push(
    [it('Name', 'About', [0xc0, 12], name, 'Two bytes that point back to the name above. It saves space.'), it('Type', 'Kind of answer', u16(1), 'A', 'An IPv4 address follows.')],
    [it('Class', 'Class', u16(1), 'IN', 'Internet. It is always this.'), it('TTL', 'Keep it for', u32(answer.ttl), big(answer.ttl) + ' s', `Remember this for ${Math.round(answer.ttl / 60)} minutes, then ask again.`)],
    [it('Length', 'Answer size', u16(4), '4 bytes', 'An IPv4 address is always 4 bytes.'), it('Address', 'The answer', ip(answer.ip), answer.ip, `This is where ${name} lives.`, { kind: 'ip', star: true })]);
  ns.forEach(([zone, host, bytes], i) => rows.push([it('Nameserver', 'Ask this one next', bytes, host, `It answers for ${zone}.`, { star: i === 0 })]));
  glue.forEach(([host, addr, ptr]) => rows.push([it('Address', 'Its address', [...ptr, ...u16(1), ...u16(1), ...u32(172800), ...u16(4), ...ip(addr)], `${host} is ${addr}`, 'Saves you one more lookup.')]));
  if (edns) rows.push([it('EDNS', 'Extra abilities', [0, ...u16(41), ...u16(1232), 0, 0, 0, 0, 0, 0], 'Up to 1,232 bytes', 'I can take answers bigger than the old limit of 512.')]);
  return [{ name: 'DNS', fam: 'names', val: name, rows }];
}

const ext = (type, body) => [...u16(type), ...u16(body.length), ...body];

function clientHello() {
  const sni = ext(0, [...u16(SITE.length + 3), 0, ...u16(SITE.length), ...text(SITE)]);
  const groups = ext(10, [...u16(2), ...u16(29)]), signs = ext(13, [...u16(6), 4, 3, 8, 4, 4, 1]);
  const alpn = ext(16, [...u16(12), 2, ...text('h2'), 8, ...text('http/1.1')]), vers = ext(43, [2, 3, 4]), psk = ext(45, [1, 1]);
  const share = ext(51, [...u16(36), ...u16(29), ...u16(32), ...random(77, 32)]);
  const used = [sni, groups, signs, alpn, vers, psk, share].reduce((n, e) => n + e.length, 0), pad = ext(21, new Array(512 - 81 - used - 4).fill(0));
  return [{ name: 'TLS', fam: 'security', val: 'ClientHello', rows: [
    [it('Record', 'TLS envelope', [22, 3, 1, ...u16(512)], 'Handshake, 512 bytes', 'TLS packs everything in records. This one is a handshake.'), it('Message', 'Which step', [1, ...u24(508)], 'ClientHello', 'The laptop speaks first and says what it can do.')],
    [it('Version', 'Old version field', [3, 3], 'TLS 1.2', 'Kept for old equipment. The real version is further down.', { w: .7 }), it('Random', 'Fresh random number', random(11, 32), '32 random bytes', 'New every time, so nobody can replay an old visit.', { ex: true, w: 1.3 })],
    [it('Session ID', 'Leftover ID', [32, ...random(23, 32)], '32 bytes', 'Not needed in TLS 1.3. Sent so old equipment stays calm.', { ex: true, w: .8 }), it('Ciphers', 'Locks I know', [...u16(4), 0x13, 1, 0x13, 3], 'AES-128, ChaCha20', 'The server picks one of these to seal the data.', { w: 1.2 }), it('Compression', 'Compression', [1, 0], 'None', 'Turned off, because it once leaked secrets.', { w: .8 })],
    [it('Server name', 'Which site', [...u16(512 - 81), ...sni], SITE, 'Not sealed. Anyone on the way can read which site you visit.', { star: true, kind: 'open' })],
    [it('Groups', 'Key type', groups, 'X25519', 'How the two sides will agree on a key.'), it('Signatures', 'Proofs I accept', signs, '3 kinds', 'Ways the server may prove who it is.')],
    [it('App protocol', 'Language inside', alpn, 'h2, http/1.1', 'What we could speak once sealed.'), it('TLS version', 'Real version', vers, 'TLS 1.3', 'The newest one, and the only one offered.')],
    [it('Key mode', 'Reuse of keys', psk, 'With fresh keys', 'Even a returning visit gets a new key.', { w: .8 }), it('Key share', 'My half of the key', share, '32 bytes', 'Safe to show. Useless without the secret half that stays home.', { ex: true, w: 1.2 })],
    [it('Padding', 'Filler', pad, `${pad.length - 4} zeros`, 'Rounds it up to 512, which some old servers need.')],
  ] }];
}

const sealed = (n, name = 'Sealed data') => it(name, 'Locked contents', secret(n), count(n, 'byte'), 'Scrambled with a key only the two ends have.', { kind: 'sealed', star: true });
const switchOver = () => it('Change cipher', 'Old signal', [20, 3, 3, 0, 1, 1], 'From here on, sealed', 'Means nothing in TLS 1.3. Sent so old equipment stays calm.');
const inner = (name, plain, v, why, more) => it(name, plain, [], v, why, { inside: true, ...more });

function serverHello() {
  const share = ext(51, [...u16(29), ...u16(32), ...random(131, 32)]), vers = ext(43, [3, 4]);
  return [{ name: 'TLS', fam: 'security', val: 'ServerHello', rows: [
    [it('Record', 'TLS envelope', [22, 3, 3, ...u16(122)], 'Handshake, 122 bytes', 'The last part of the handshake sent in the open.'), it('Message', 'Which step', [2, ...u24(118)], 'ServerHello', 'The server answers and makes its choices.')],
    [it('Version', 'Old version field', [3, 3], 'TLS 1.2', 'Kept for old equipment.', { w: .7 }), it('Random', 'Fresh random number', random(41, 32), '32 random bytes', 'The server adds its own.', { ex: true, w: 1.3 })],
    [it('Session ID', 'Leftover ID', [32, ...random(23, 32)], 'Same as yours', 'Copied back from the laptop, unused.', { ex: true, w: .8 }), it('Cipher', 'Chosen lock', [0x13, 1], 'AES-128', 'From now on, this lock seals the data.', { w: 1.2 }), it('Compression', 'Compression', [0], 'None', 'Turned off, because it once leaked secrets.', { w: .8 })],
    [it('Key share', 'Their half of the key', [...u16(46), ...share], '32 bytes', 'Both sides can now make the same key. Nobody else can.', { ex: true, star: true }), it('TLS version', 'Real version', vers, 'TLS 1.3', 'Agreed.')],
    [switchOver()],
  ] }, { name: 'TLS', fam: 'security', val: 'Certificate', lock: true, rows: [
    [it('Record', 'TLS envelope', [23, 3, 3, ...u16(1462)], 'Sealed, 1,462 bytes', 'Labelled as plain data, so spies learn nothing from it.')],
    [sealed(1462, 'Sealed handshake')],
    [inner('Settings', 'Language chosen', 'http/1.1', 'What we will speak inside.', { w: .9 }), inner('Certificate', 'Proof of identity', SITE, 'Signed by an authority your laptop already trusts.', { w: 1.1 })],
    [inner('Signature', 'Proof it is really me', 'Valid', 'Only the real owner of the certificate could sign this.', { w: .9 }), inner('Finished', 'Nothing was changed', 'Matches', 'A check over the whole handshake.', { w: 1.1 })],
  ] }];
}

const clientFinished = () => [{ name: 'TLS', fam: 'security', val: 'Finished', lock: true, rows: [
  [switchOver()],
  [it('Record', 'TLS envelope', [23, 3, 3, ...u16(53)], 'Sealed, 53 bytes', 'Labelled as plain data, so spies learn nothing from it.')],
  [sealed(53, 'Sealed handshake')],
  [inner('Finished', 'Nothing was changed', 'Matches', 'The laptop checked everything too. The door is locked now.')],
] }];

const line = (s) => text(s + '\r\n');
const REQUEST = [['Request', 'What I want', 'GET / HTTP/1.1', 'The home page, please.'], ['Host', 'Which site', 'Host: ' + SITE, 'One server can hold many sites.']];
const lines = (list, body) => {
  const L = list.map(([name, plain, s, why], i) => it(name, plain, line(s), s, why, { kind: 'text', star: i === 0 }));
  L.push(it('Blank line', 'End of the headers', line(''), 'Empty', body ? 'After this comes the page.' : 'That is the whole request.'));
  if (body) L.push(it('Body', 'The page', secret(body), count(body, 'byte'), 'The page itself, in HTML.', { kind: 'body' }));
  return L.map((f) => [f]);
};
const page = (n, close) => lines([['Status', 'How it went', 'HTTP/1.1 200 OK', 'Found it. Here it comes.'], ['Content-Type', 'What it is', 'Content-Type: text/html; charset=utf-8', 'A web page.'], ['Content-Length', 'How big', `Content-Length: ${n}`, 'So you know when it is complete.'], ...(close ? [['Connection', 'Then what', 'Connection: close', 'We hang up after this.']] : [])], n);
const ask = (more) => lines([...REQUEST, ...more]);
const size = (rows) => rows.flat().reduce((n, f) => n + f.bytes.length, 0);

// HTTP on its own, or locked inside a TLS record
function web(rows, val, plain) {
  const http = { name: 'HTTP', fam: 'apps', val, rows };
  if (plain) return [http];
  const n = size(rows), body = n + 1;
  return [{ name: 'TLS', fam: 'security', val: 'Sealed record', rows: [
    [it('Type', 'Looks like', [23], 'Application data', 'All anyone else can tell is that it is data.', { w: 1.2 }), it('Version', 'Old version field', [3, 3], 'TLS 1.2', 'Kept for old equipment.', { w: .8 }), it('Length', 'Sealed size', u16(body + 16), count(body + 16, 'byte'), 'The size stays visible.', { w: 1 })],
    [sealed(body)],
    [it('Seal', 'Tamper check', secret(16), '16 bytes', 'Change one bit on the way and this no longer fits.', { kind: 'sealed' })],
  ] }, { ...http, lock: true, rows: rows.map((r) => r.map((f) => ({ ...f, bytes: [], real: f.bytes, inside: true }))) }];
}

// ---------- The conversations ----------

const SYN = 2, ACK = 16, PSH = 8, FIN = 1;
const udp = (from, to, port, say, app) => ({ from, to, port, say, app });
const tcp = (from, to, flags, say, app = [], more = {}) => ({ from, to, flags, say, app, ...more });
const NSROOT = [...labels('com'), ...u16(2), ...u16(1), ...u32(172800), ...u16(20), ...labels('a.gtld-servers.net')];
const NSCOM = (n) => [0xc0, 16, ...u16(2), ...u16(1), ...u32(172800), ...u16(6), 3, ...text('ns' + n), 0xc0, 16];

export const TALKS = {
  home: (plain) => ({ ports: [52411, plain ? 80 : 443], start: [1000, 5000], list: [
    udp('Laptop', 'DNS', 61744, 'Where is www.example.com?', question(0x7c42, SITE)),
    udp('DNS', 'Laptop', 61744, 'At 203.0.113.10', question(0x7c42, SITE, { reply: true, answer: { ttl: 1722, ip: ADDRESS.Web } })),
    tcp('Laptop', 'Web', SYN, 'Can we talk?'),
    tcp('Web', 'Laptop', SYN | ACK, 'Yes. Can you hear me?'),
    tcp('Laptop', 'Web', ACK, 'Yes, go ahead'),
    tcp('Laptop', 'Web', PSH | ACK, 'Let’s speak in code', clientHello(), { tls: true }),
    tcp('Web', 'Laptop', PSH | ACK, 'Here is proof it’s me', serverHello(), { tls: true }),
    tcp('Laptop', 'Web', PSH | ACK, 'Good. Sealed from now on', clientFinished(), { tls: true }),
    tcp('Laptop', 'Web', PSH | ACK, 'Send me the home page', web(ask([['Accept', 'What I can read', 'Accept: text/html', 'A web page is fine.']]), 'GET / HTTP/1.1', plain)),
    tcp('Web', 'Laptop', PSH | ACK, 'Here it is', web(page(12500), '200 OK', plain)),
  ] }),
  dns: () => ({ list: [
    udp('Laptop', 'Resolver', 54871, 'Where is www.example.com?', question(0x9a3e, SITE)),
    udp('Resolver', 'Root', 38143, 'Where is www.example.com?', question(0x51c7, SITE, { rec: false, edns: true })),
    udp('Root', 'Resolver', 38143, 'Not here. Ask .com', question(0x51c7, SITE, { reply: true, rec: false, edns: true, ns: [['.com', 'a.gtld-servers.net', NSROOT]], glue: [['a.gtld-servers.net', '192.5.6.30', [0xc0, 0x30]]] })),
    udp('Resolver', '.com', 41766, 'Where is www.example.com?', question(0x2b90, SITE, { rec: false, edns: true })),
    udp('.com', 'Resolver', 41766, 'Ask example.com itself', question(0x2b90, SITE, { reply: true, rec: false, edns: true, ns: [['example.com', 'ns1.example.com', NSCOM(1)], ['example.com', 'ns2.example.com', NSCOM(2)]], glue: [['ns1', '198.51.100.53', [0xc0, 0x2d]], ['ns2', '198.51.100.54', [0xc0, 0x3f]]] })),
    udp('Resolver', 'Domain', 50911, 'Where is www.example.com?', question(0xe604, SITE, { rec: false, edns: true })),
    udp('Domain', 'Resolver', 50911, 'At 203.0.113.10', question(0xe604, SITE, { reply: true, rec: false, auth: true, edns: true, answer: { ttl: 3600, ip: ADDRESS.Web } })),
    udp('Resolver', 'Laptop', 54871, 'Found it: 203.0.113.10', question(0x9a3e, SITE, { reply: true, answer: { ttl: 3600, ip: ADDRESS.Web } })),
  ] }),
  tcp: () => {
    const whole = page(2820, true), part = (i) => [{ name: 'HTTP', fam: 'apps', val: `Piece ${i + 1} of 2`, rows: whole, cut: i }];
    return { ports: [49152, 80], start: [0, 0], list: [
      tcp('Laptop', 'Web', SYN, 'Can we talk?'),
      tcp('Web', 'Laptop', SYN | ACK, 'Yes. Can you hear me?'),
      tcp('Laptop', 'Web', ACK, 'Yes, go ahead'),
      tcp('Laptop', 'Web', PSH | ACK, 'Send me the home page', web(ask([['Accept', 'What I can read', 'Accept: */*', 'Anything is fine.'], ['Connection', 'Then what', 'Connection: close', 'Hang up when done.']]), 'GET / HTTP/1.1', true)),
      tcp('Web', 'Laptop', ACK, 'Got your 73 bytes'),
      tcp('Web', 'Laptop', ACK, 'Here is piece 1', part(0), { lost: true }),
      tcp('Web', 'Laptop', ACK, 'Here is piece 2', part(1)),
      tcp('Laptop', 'Web', ACK, 'Piece 1 is missing', [], { ack: 1, sack: [1461, 2921] }),
      tcp('Web', 'Laptop', ACK, 'Here is piece 1 again', part(0), { seq: 1, again: true }),
      tcp('Laptop', 'Web', ACK, 'Now I have both'),
      tcp('Laptop', 'Web', FIN | ACK, 'I’m done'),
      tcp('Web', 'Laptop', ACK, 'Noted'),
      tcp('Web', 'Laptop', FIN | ACK, 'I’m done too'),
      tcp('Laptop', 'Web', ACK, 'Goodbye'),
    ] };
  },
};

// Sequence numbers follow from what was sent before, as they do on a real connection
const memo = {};
function talk(lesson, plain) {
  const key = lesson + !!plain; if (memo[key]) return memo[key];
  const T = TALKS[lesson](plain), next = { Laptop: T.start && T.start[0], Web: T.start && T.start[1] }, last = {};
  T.list.forEach((m) => {
    if (m.flags == null || (plain && m.tls)) return;
    const rows = m.app.flatMap((l) => l.rows), all = size(rows), cut = m.app[0] && m.app[0].cut;
    m.off = cut ? cut * MSS : 0; m.len = cut == null ? all : Math.min(MSS, all - m.off);
    m.seq = m.seq == null ? next[m.from] : m.seq; m.ackn = !(m.flags & ACK) ? 0 : m.ack != null ? m.ack : next[m.to];
    const step = m.len + (m.flags & (SYN | FIN) ? 1 : 0); m.step = step; m.before = last[m.to];
    if (!m.again) next[m.from] = m.seq + step;
    if (step) last[m.from] = m;
  });
  return (memo[key] = T);
}

// ---------- The road ----------

function road(from, to) {
  const left = from === 'Laptop' || (from === 'Resolver' && to !== 'Laptop') ? from : to, right = left === from ? to : from;
  if (left === 'Laptop' && right === 'Web') return { left, stops: ['At home', 'To the provider', 'Under the sea', 'Data centre'], boxes: ['Laptop', 'Home router', 'Provider', 'Far router', 'Web server'], ports: [[1, 2], [3, 4], [5, 6], [7, 8]] };
  if (left === 'Laptop') return { left, stops: ['At home', 'To the provider', 'DNS network'], boxes: ['Laptop', 'Home router', 'Provider', right === 'DNS' ? 'DNS server' : 'Resolver'], ports: [[1, 2], [3, 4], [9, 10]] };
  const end = { Root: ['Root server', 32], '.com': ['.com server', 33], Domain: ['Domain server', 34] }[right];
  return { left, stops: ['At the resolver', 'On the way', { Root: 'At the root', '.com': 'At .com', Domain: 'At example.com' }[right]], boxes: ['Resolver', 'First router', 'Last router', end[0]], ports: [[10, 11], [12, 13], [14, end[1]]] };
}

// ---------- One packet ----------

const FLAGS = [['CWR', 128], ['ECE', 64], ['URG', 32], ['ACK', 16], ['PSH', 8], ['RST', 4], ['SYN', 2], ['FIN', 1]];
const MEANS = { 2: 'SYN asks to open a connection.', 18: 'ACK says yes. SYN asks the same back.', 16: 'ACK says your bytes arrived.', 24: 'PSH says hand this to the app right away.', 17: 'FIN says I have nothing more to send.' };
const SERVICE = { 53: 'DNS', 80: 'HTTP', 443: 'HTTPS' };

export function parts(lesson, k, plain) { const m = talk(lesson, plain).list[k]; return m.flags == null || !m.len ? 1 : Math.ceil(m.len / MSS); }

function build(lesson, k, stop, part, plain) {
  const T = talk(lesson, plain), m = T.list[k], R = road(m.from, m.to), out = m.from === R.left, hops = out ? stop : R.stops.length - 1 - stop, isTcp = m.flags != null;
  const here = (who) => (who === 'Laptop' && stop > 0 ? HOME : ADDRESS[who]), src = here(m.from), dst = here(m.to);
  const [pa, pb] = R.ports[stop], [ba, bb] = [R.boxes[stop], R.boxes[stop + 1]], [sm, dm, sb, db] = out ? [pa, pb, ba, bb] : [pb, pa, bb, ba];

  // The slice of the app's data that travels in this packet
  const from = (m.off || 0) + part * MSS, to = isTcp ? Math.min(from + MSS, (m.off || 0) + m.len) : Infinity;
  const total = isTcp ? m.len : 0, many = isTcp ? Math.ceil(total / MSS) : 1; let at = 0;
  const apps = m.app.map((l) => {
    const rows = l.rows.map((r) => r.flatMap((f) => {
      if (f.inside) return l.lock && part ? [] : [f];
      const a = at, b = at + f.bytes.length; at = b; if (b <= from || a >= to) return [];
      const bytes = f.bytes.slice(Math.max(0, from - a), to - a), whole = bytes.length === f.bytes.length;
      return [whole ? f : { ...f, bytes, v: count(bytes.length, 'byte'), why: a < from ? 'Carries on from the packet before.' : 'The rest follows in the next packet.', star: f.star || a < from }];
    })).filter((r) => r.length);
    return { ...l, rows };
  }).filter((l) => l.rows.length || l.lock);
  // A lock with nothing readable left in this packet still shows what it is part of
  apps.forEach((l) => { if (l.lock && !l.rows.length) l.rows = [[inner('Body', 'The page, continued', `Packet ${part + 1} of ${many}`, 'More of the same page.', { star: true })]]; });
  const data = apps.flatMap((l) => l.rows.flat().filter((f) => !f.inside).flatMap((f) => f.bytes));

  let mid;
  if (isTcp) {
    const [lp, wp] = T.ports, sp = m.from === 'Laptop' ? lp : wp, dp = m.from === 'Laptop' ? wp : lp, seq = m.seq + part * MSS, syn = m.flags & SYN, prev = m.before;
    const port = (n) => (SERVICE[n] ? `${n}, ${SERVICE[n]}` : String(n)), door = (n, who) => (SERVICE[n] ? `The door for ${SERVICE[n]} on the ${WHO[who]}.` : 'A number the laptop picked for this conversation.');
    const opts = syn ? [[it('Max segment', 'Biggest piece', [2, 4, ...u16(MSS)], '1,460 bytes', 'The most I can take in one packet.')], [it('No-op', 'Spacer', [1], 'Spacer', 'An empty byte that keeps things lined up.', { w: .5 }), it('Window scale', 'Room multiplier', [3, 3, 7], '× 128', 'Multiply the window by 128 from now on.', { w: 1.5 })], [it('No-op', 'Spacer', [1], 'Spacer', 'An empty byte that keeps things lined up.', { w: .5 }), it('No-op', 'Spacer', [1], 'Spacer', 'An empty byte that keeps things lined up.', { w: .5 }), it('SACK allowed', 'Can report gaps', [4, 2], 'Yes', 'I can tell you exactly which piece is missing.', { w: 1 })]]
      : m.sack ? [[it('No-op', 'Spacer', [1], 'Spacer', 'An empty byte that keeps things lined up.', { w: .5 }), it('No-op', 'Spacer', [1], 'Spacer', 'An empty byte that keeps things lined up.', { w: .5 }), it('SACK', 'Report of a gap', [5, 10], '1 block', 'What follows arrived out of order.', { w: 1 })], [it('From', 'First byte I have', u32(m.sack[0]), big(m.sack[0]), 'Everything from here arrived.', { star: true }), it('To', 'Up to', u32(m.sack[1]), big(m.sack[1]), 'The first byte I do not have after that.')]] : [];
    const n = 20 + size(opts), names = FLAGS.filter(([, b]) => m.flags & b).map(([x]) => x).join(', ');
    mid = { name: 'TCP', fam: 'transport', val: 'port ' + dp, rows: [
      [it('Source port', SERVICE[sp] ? 'Which service' : 'Reply to this door', u16(sp), port(sp), door(sp, m.from), { ex: !SERVICE[sp] }), it('Destination port', SERVICE[dp] ? 'Which service' : 'Reply to this door', u16(dp), port(dp), door(dp, m.to), { ex: !SERVICE[dp] })],
      [it('Sequence', 'My byte number', u32(seq), big(seq), syn ? 'I count my bytes from here. Real ones start at a random number.' : m.again ? 'The same number as before, because it is the same piece.' : data.length ? 'The number of the first byte in here.' : 'Where my next byte will be.', { ex: true })],
      [it('Acknowledgment', 'Next byte I expect', u32(m.ackn), big(m.ackn), !(m.flags & ACK) ? 'Not used yet. Nothing has arrived.' : m.sack ? 'Still waiting for this one.' : 'Everything before this number has arrived.', prev && !m.sack && m.flags & ACK ? { kind: 'sum', sum: [prev.seq, prev.step, m.ackn] } : {})],
      [it('Header', 'Header size', [(n / 4) << 4], `${n} bytes`, 'Where the header ends and the data begins.', { w: .8 }), it('Flags', 'What kind of message', [m.flags], names, MEANS[m.flags], { kind: 'flags', on: FLAGS.map(([x, b]) => [x, !!(m.flags & b)]), star: !m.sack, w: .9 }), it('Window', 'Room to receive', u16(65535), '65,535', 'How much you may send before you wait for me.', { w: .9 })],
      [it('Checksum', 'Does it add up?', [0, 0], '', 'Covers this whole message. One wrong bit and it is dropped.', { kind: 'check' }), it('Urgent', 'Urgent data', [0, 0], '0', 'A leftover. Almost nobody uses it.')],
      ...opts,
    ] };
  } else {
    const sp = m.from === 'Laptop' || (m.from === 'Resolver' && m.to !== 'Laptop') ? m.port : 53, dp = sp === 53 ? m.port : 53, port = (n) => (n === 53 ? '53, DNS' : String(n)), door = (n) => (n === 53 ? 'The door for DNS questions.' : 'A number picked for this one question.');
    mid = { name: 'UDP', fam: 'transport', val: 'port ' + dp, rows: [
      [it('Source port', sp === 53 ? 'Which service' : 'Reply to this door', u16(sp), port(sp), door(sp), { ex: sp !== 53 }), it('Destination port', dp === 53 ? 'Which service' : 'Reply to this door', u16(dp), port(dp), door(dp), { ex: dp !== 53, star: true })],
      [it('Length', 'Size from here', u16(8 + data.length), count(8 + data.length, 'byte'), 'This header and everything inside it.'), it('Checksum', 'Does it add up?', [0, 0], '', 'Covers this whole message. One wrong bit and it is dropped.', { kind: 'check' })],
    ] };
  }
  const proto = isTcp ? 6 : 17, seg = [...mid.rows.flat().flatMap((f) => f.bytes), ...data], pseudo = [...ip(src), ...ip(dst), 0, proto, ...u16(seg.length)], sum = checksum([...pseudo, ...seg]), ck = mid.rows.flat().find((f) => f.name === 'Checksum');
  Object.assign(ck, sum == null ? { bytes: [null, null], v: 'Not shown', why: 'It covers the sealed bytes too, so it can’t be worked out here.', kind: null } : { bytes: u16(sum), v: '0x' + sum.toString(16).padStart(4, '0') });

  const len = 20 + seg.length, id = (0x3a10 + k * 0x1d + part) & 0xffff, swapped = stop > 0;
  const lap = 'Your laptop. This address only works inside your home.', pub = 'Your home, as the internet sees it. The router swapped it.';
  const ipl = { name: 'IP', fam: 'routing', val: dst, rows: [
    [it('Version', 'IP version', [0x45], '4', 'Addresses with four numbers, like 203.0.113.10.', { w: .5, half: 0 }), it('Header', 'Header size', [], '20 B', 'Twenty bytes, so nothing extra was added.', { w: .5, half: 1 }), it('Priority', 'Priority', [0], 'Normal', 'No special treatment on the way.', { w: .8 }), it('Total length', 'Packet size', u16(len), count(len, 'byte'), 'From here to the end of the data.', { w: 1.2 })],
    [it('Identification', 'Packet number', u16(id), '0x' + id.toString(16), 'Helps to rebuild a packet that was split.', { ex: true }), it('Flags', 'May it be split?', [0x40, 0], 'Don’t fragment', 'Too big for a road? Then drop it and tell me.', { kind: 'bits' })],
    [it('TTL', 'Hops left', [64 - hops], String(64 - hops), 'Each router takes one away. At zero the packet is dropped.', { kind: 'ttl', ttl: 64 - hops, w: .8 }), it('Protocol', 'What is inside', [proto], isTcp ? 'TCP' : 'UDP', `Hand it to ${isTcp ? 'TCP' : 'UDP'} when it arrives.`, { w: .8 }), it('Checksum', 'Header check', [0, 0], '', 'Every router works it out again, because the TTL changed.', { kind: 'check', w: 1.2 })],
    [it('Source', 'Sent from', ip(src), src, m.from === 'Laptop' ? (swapped ? pub : lap) : `The ${WHO[m.from]}.`, { kind: 'ip' })],
    [it('Destination', 'Going to', ip(dst), dst, m.to === 'Laptop' ? (swapped ? pub : lap) : `The ${WHO[m.to]}. No router on the way changes this.`, { kind: 'ip', star: true })],
  ] };
  const head = checksum(ipl.rows.flat().flatMap((f) => f.bytes)); Object.assign(ipl.rows[2][2], { bytes: u16(head), v: '0x' + head.toString(16).padStart(4, '0') });

  const pad = Math.max(0, 46 - len), addr = (n) => hex(mac(n)).join(':');
  const eth = { name: 'Ethernet', fam: 'local', val: 'to ' + db, rows: [
    [it('Destination', 'Next stop', mac(dm), addr(dm), `${db}. This changes on every link.`, { kind: 'mac', star: true, ex: true })],
    [it('Source', 'Sent by', mac(sm), addr(sm), `${sb}, for this link only.`, { kind: 'mac', ex: true })],
    [it('Type', 'What is inside', [8, 0], 'IPv4', 'An IP packet is inside.')],
  ] };
  const tail = pad ? it('Padding', 'Filler', new Array(pad).fill(0), `${pad} zeros`, 'A frame may not be shorter than 60 bytes.') : null;
  if (tail) eth.rows[2].push(tail);

  // Lay the bytes out in wire order
  const frame = [], layers = [eth, ipl, mid, ...apps];
  layers.forEach((l, li) => { l.at = frame.length; let lock = null; l.rows.flat().forEach((f, i) => {
    if (f === tail) return; f.id = `${l.name}${li > 3 ? 2 : ''}.${f.name}.${i}`;
    if (f.inside) { const s = lock || layers[li - 1].rows.flat().find((x) => x.kind === 'sealed'); if (s) { f.at = s.at; f.n = s.n; } else { f.at = l.at; f.n = 0; } return; }
    if (f.half === 1) { f.at = frame.length - 1; f.n = 1; return; }
    f.at = frame.length; f.n = f.bytes.length; frame.push(...f.bytes); if (f.kind === 'sealed' && !lock) lock = f;
  }); l.n = frame.length - l.at; });
  if (tail) { tail.id = 'Ethernet.Padding'; tail.at = frame.length; tail.n = pad; frame.push(...tail.bytes); }
  return { frame, layers, road: R, out, hops, many, total, m };
}

/**
 * Everything the packet view shows.
 * lesson: 'home' | 'dns' | 'tcp'; k: message number; stop: which link of the road; part: which packet, when the message needs several
 */
export function openPacket(lesson, k, { stop = 0, part = 0, plain = false } = {}) {
  const P = build(lesson, k, stop, part, plain), first = P.out ? 0 : P.road.stops.length - 1, S = first === stop ? P : build(lesson, k, first, part, plain), was = {};
  S.layers.forEach((l) => l.rows.flat().forEach((f) => { was[f.id] = f.v; }));
  const changed = [];
  P.layers.forEach((l) => l.rows.flat().forEach((f) => { f.was = was[f.id] !== f.v ? was[f.id] : null; if (f.was != null) changed.push({ id: f.id, layer: P.layers.indexOf(l), name: l.name + ' ' + f.name.toLowerCase() }); }));
  return { say: P.m.say, from: P.m.from, to: P.m.to, frame: P.frame, layers: P.layers, stops: P.road.stops, out: P.out, hops: P.hops, parts: P.many || 1, total: P.total, changed, locked: P.layers.some((l) => l.lock) };
}
