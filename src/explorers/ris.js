// Adapt a bounded sample of RIS peer observations to the artboard's graph.
// Keep the full AS sequence for playback even beyond the displayed columns.
function risGraph(data, catalog, tier) {
  const observations = data.bgp_state
    .filter((row) => row.path.length && row.path.every(Number.isSafeInteger))
    .map((row) => ({
      collector: "RRC" + row.source_id.split("-")[0],
      path: row.path.filter((asn, i, path) => asn !== path[i - 1]),
      prefix: row.target_prefix,
    }));
  const counts = new Map();
  for (const row of observations) {
    const key = row.prefix + "|" + row.path.at(-1);
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  if (!counts.size) throw Error("No RIS routes found.");
  const [pre, origin] = [...counts].sort((a, b) => b[1] - a[1])[0][0].split("|");
  const own = Number(origin);
  const groups = new Map(),
    frequency = new Map(),
    depth = new Map();
  let hops = 0,
    n = 0;
  for (const { collector, path, prefix } of observations) {
    if (prefix !== pre || path.at(-1) !== own) continue;
    if (!groups.has(collector)) groups.set(collector, []);
    groups.get(collector).push(path);
    n++;
    hops += path.length - 1;
    for (const asn of path) catalog.names[asn] ??= ["AS" + asn, ""];
    for (const [i, a] of [...path].reverse().entries()) {
      frequency.set(a, (frequency.get(a) || 0) + 1);
      depth.set(a, Math.min(i, depth.get(a) ?? Infinity));
      if (i && tier.has(a)) break;
    }
  }
  const ranked = [...frequency.keys()].filter((a) => a !== own).sort((a, b) => frequency.get(b) - frequency.get(a));
  const columns = [[own]];
  for (let d = 1; d <= 2; d++) {
    const layer = ranked.filter((a) => depth.get(a) === d && !tier.has(a)).slice(0, 7);
    if (layer.length) columns.push(layer);
  }
  const m = columns.length - 1;
  const top = ranked.filter((a) => tier.has(a)).slice(0, 14);
  columns.push(top.slice(0, 7));
  if (top.length > 7) columns.push(top.slice(7));
  const X = columns.map((_, i) => 95 + (858 * i) / (columns.length - 1));
  const nodes = columns.flatMap((layer, c) =>
    layer.map((a, i) => [a, c, 260 + (i - (layer.length - 1) / 2) * 62, frequency.get(a)]),
  );
  const at = new Map(nodes.map((node) => [node[0], node]));
  const edges = new Map(),
    cuts = [],
    neighbors = new Set();
  for (const path of [...groups.values()].flat()) {
    if (path.length > 1) neighbors.add(path.at(-2));
    const cut = [own];
    for (const b of path.slice(0, -1).reverse()) {
      const a = cut.at(-1);
      if (!at.has(b)) break;
      const [, i, y] = at.get(a),
        [, j, z] = at.get(b);
      if (j <= i) break;
      const x = X[i],
        w = X[j],
        mid = (x + w) / 2;
      const key = a + "-" + b;
      if (!edges.has(key))
        edges.set(key, [a, b, 0, "M" + x + " " + y + "C" + mid + " " + y + " " + mid + " " + z + " " + w + " " + z]);
      edges.get(key)[2]++;
      cut.push(b);
      if (tier.has(b)) break;
    }
    cuts.push([cut, 1]);
  }
  return {
    own,
    pre,
    n,
    k: Date.now(),
    name: catalog.names[own][0],
    ip: "",
    collectors: [...groups.keys()],
    R: [...groups.values()].map((paths) => [paths.length, paths]),
    nodes,
    edges: [...edges.values()],
    cuts,
    X,
    m,
    hops: hops / n,
    nbr: neighbors.size,
    t1: ranked.filter((a) => tier.has(a)).length,
    direct: [],
    more: 0,
    timestamp: data.timestamp,
  };
}

export function attachRIS(view, catalog, tier) {
  const button = document.getElementById("ris");
  const input = document.getElementById("find");
  const status = document.getElementById("ris-status");
  let disposed = false;
  const slot = catalog.g.length;
  async function lookup() {
    if (button.disabled) return;
    const query = input.value.trim() || view.g.pre;
    if (
      !/^(?:\d{1,3}\.){3}\d{1,3}(?:\/(?:[0-9]|[12]\d|3[0-2]))?$/.test(query) ||
      query
        .split("/")[0]
        .split(".")
        .some((part) => Number(part) > 255)
    ) {
      status.textContent = "Enter an IPv4 address or prefix.";
      return;
    }
    button.disabled = true;
    status.textContent = "Checking RIPE RIS…";
    try {
      const endpoint = "https://stat.ripe.net/data/";
      const fetchData = async (type, resource) => {
        const res = await fetch(endpoint + type + "/data.json?resource=" + encodeURIComponent(resource), {
          signal: AbortSignal.timeout(15000),
          referrerPolicy: "no-referrer",
        });
        if (!res.ok) throw Error();
        return (await res.json()).data;
      };
      const prefix = query.includes("/") ? query : (await fetchData("network-info", query)).prefix;
      if (!prefix) throw Error("No RIS routes found.");
      const data = await fetchData("bgp-state", prefix);
      data.bgp_state = data.bgp_state.filter((row) => row.target_prefix === prefix);
      const graph = risGraph(data, catalog, tier);
      catalog.g[slot] = graph;
      if (!disposed) view.load(slot);
    } catch (e) {
      status.textContent = e.message === "No RIS routes found." ? e.message : "RIS unavailable. Showing previous data.";
    } finally {
      button.disabled = false;
    }
  }
  const events = new AbortController();
  button.addEventListener(
    "click",
    (e) => {
      e.preventDefault();
      lookup();
    },
    { signal: events.signal },
  );
  input.addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Enter") lookup();
    },
    { signal: events.signal },
  );
  return () => {
    disposed = true;
    events.abort();
  };
}
