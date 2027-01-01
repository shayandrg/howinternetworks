import { plural } from "@/lib/format";
import { easeInOut } from "@/lib/math";
import { measurePath, type Point } from "@/lib/svg-path";
import { isIpv4, isIpv4OrPrefix, prefixContains } from "@/networks/address";
import { EXAMPLES, isTier1, networkCountry, networkName } from "@/networks/directory";
import { desktopTrip, phoneLayout, phoneTrip } from "@/networks/layout";
import { lookUpBlock, NoRouteError } from "@/networks/ripe";
import { DIRECT_LINKS, type AddressBlock, type Asn } from "@/networks/types";

const HOP_TIME = 900;
const GROW_TIME = 520;
const RESULT_LIMIT = 7;
/** The packet counts as being at a stop when it is this close. */
const AT_STOP = 0.2;

export const LINE_WEIGHTS = [0, 1, 2, 3] as const;
export const lineWeight = (routes: number) => (routes < 3 ? 0 : routes < 10 ? 1 : routes < 30 ? 2 : 3);

export interface SearchResult {
  id: string;
  name: string;
  detail: string;
  isCurrent: boolean;
  choose: () => void;
}

/** How one block of addresses connects to the rest of the internet, and the route on show. */
export function useNetworks({ isPhone }: { isPhone: Ref<boolean> }) {
  const live = shallowRef<AddressBlock | null>(null);
  const blocks = computed(() => (live.value ? [...EXAMPLES, live.value] : EXAMPLES));
  const block = shallowRef<AddressBlock>(EXAMPLES[0]!);
  const query = ref("");
  const selected = ref<Asn | null>(null);
  const city = ref(0);
  const alternative = ref(0);
  /** Hops travelled, counting from the city. */
  const time = ref(0);
  const isPlaying = ref(false);
  /** The graph draws itself from left to right, from 0 to 1. */
  const growth = ref(1);
  const isMounted = ref(false);

  const focus = computed(() => selected.value ?? block.value.owner);
  const viewpoint = computed(() => block.value.viewpoints[city.value]!);
  const route = computed(() => viewpoint.value.routes[alternative.value % viewpoint.value.routes.length]!);
  const phone = computed(() => (isPhone.value ? phoneLayout(block.value) : null));
  const trip = computed(() => (phone.value ? phoneTrip(block.value, route.value, phone.value) : desktopTrip(block.value, route.value)));
  const title = computed(() => block.value.name || networkName(block.value.owner));

  // ---------- Playing
  let waited = 0;
  const loop = useAnimationLoop((elapsed) => {
    if (growth.value < 1) {
      growth.value = Math.min(1, growth.value + elapsed / GROW_TIME);
      return;
    }
    if (!isPlaying.value) return loop.stop();
    if (prefersReducedMotion()) {
      waited += elapsed;
      if (waited < HOP_TIME) return;
      waited = 0;
      time.value = Math.floor(time.value) + 1;
    } else time.value += elapsed / HOP_TIME;
    const end = trip.value.hops.length;
    if (time.value >= end) {
      time.value = end;
      pause();
    }
  });
  function pause() {
    loop.stop();
    isPlaying.value = false;
  }
  function play() {
    if (time.value >= trip.value.hops.length) time.value = 0;
    isPlaying.value = true;
    loop.start();
  }
  function goToStop(stop: number) {
    pause();
    growth.value = 1;
    time.value = stop;
  }
  function showRoute(nextCity: number, nextAlternative = 0) {
    city.value = nextCity;
    alternative.value = nextAlternative;
    time.value = 0;
    play();
  }

  function open(next: AddressBlock) {
    block.value = next;
    selected.value = null;
    query.value = "";
    city.value = alternative.value = time.value = 0;
    if (prefersReducedMotion()) return pause();
    growth.value = 0;
    isPlaying.value = true;
    loop.start();
  }

  // ---------- Searching
  const lookupStatus = ref("");
  const isLookingUp = ref(false);
  async function lookUp() {
    if (isLookingUp.value) return;
    const target = query.value.trim() || block.value.prefix;
    if (!isIpv4OrPrefix(target)) {
      lookupStatus.value = "Enter an IPv4 address or prefix.";
      return;
    }
    isLookingUp.value = true;
    lookupStatus.value = "Checking RIPE RIS…";
    try {
      const found = await lookUpBlock(target);
      live.value = found;
      open(found);
      lookupStatus.value = `RIPE RIS · ${found.lookedUpAt?.replace("T", " ")} UTC · dominant origin, top links`;
    } catch (error) {
      lookupStatus.value = error instanceof NoRouteError ? error.message : "RIS unavailable. Showing previous data.";
    } finally {
      isLookingUp.value = false;
    }
  }

  const openExample = (next: AddressBlock) => {
    lookupStatus.value = "";
    open(next);
  };
  const select = (asn: Asn) => {
    selected.value = asn === block.value.owner || asn === selected.value ? null : asn;
    query.value = "";
  };
  const blockResult = (entry: AddressBlock, detail: string): SearchResult => ({ id: entry.id, name: entry.name || entry.prefix, detail, isCurrent: entry === block.value, choose: () => openExample(entry) });

  const results = computed((): SearchResult[] => {
    const text = query.value.trim().toLowerCase();
    if (!text) return blocks.value.map((entry) => blockResult(entry, ""));
    const asNumber = text.replace(/^as\s*/, "");
    const isMatch = ({ name, prefix, address, owner }: AddressBlock) =>
      isIpv4(text) ? prefixContains(prefix, text) : name.toLowerCase().includes(text) || prefix.startsWith(text) || address.startsWith(text) || String(owner) === asNumber;
    const foundBlocks = blocks.value.filter(isMatch).map((entry) => blockResult(entry, entry.address || entry.prefix));
    const isNetworkMatch = (asn: Asn) => networkName(asn).toLowerCase().includes(text) || (/^\d+$/.test(asNumber) && String(asn).startsWith(asNumber));
    const foundNetworks = isIpv4(text)
      ? []
      : block.value.nodes
          .filter(({ asn }) => asn !== DIRECT_LINKS && asn !== block.value.owner && isNetworkMatch(asn))
          .map(({ asn }): SearchResult => ({ id: `as-${asn}`, name: networkName(asn), detail: `AS${asn}`, isCurrent: asn === selected.value, choose: () => select(asn) }));
    return [...foundBlocks, ...foundNetworks].slice(0, RESULT_LIMIT);
  });

  /** A full address opens its block at once. */
  function setQuery(text: string) {
    const address = text.trim();
    const match = isIpv4(address) ? blocks.value.find(({ prefix }) => prefixContains(prefix, address)) : undefined;
    if (match && match !== block.value) openExample(match);
    query.value = text;
  }

  // ---------- What is lit
  const lit = computed(() => {
    const branches = block.value.branches.filter((branch) => branch.includes(focus.value));
    const links = branches.flatMap((branch) => branch.slice(1).map((asn, index) => `${branch[index]}>${asn}`));
    return { networks: new Set([focus.value, ...branches.flat()]), links: new Set(links) };
  });

  /** Path data for every line weight, apart for the lines that are lit. */
  const lines = computed(() => {
    const plain = LINE_WEIGHTS.map(() => "");
    const bright = LINE_WEIGHTS.map(() => "");
    const add = (routes: number, isLit: boolean, path: string) => {
      (isLit ? bright : plain)[lineWeight(routes)] += path;
    };
    const { links } = block.value;
    if (!phone.value) for (const { from, to, routes, path } of links) add(routes, lit.value.links.has(`${from}>${to}`), path);
    else {
      // On a phone, all lines from one network to the Tier 1 box are one line
      const toTier1 = new Map<Asn, { routes: number; isLit: boolean }>();
      for (const { from, to, routes } of links) {
        if (isTier1(from)) continue;
        const isLit = lit.value.links.has(`${from}>${to}`);
        if (!isTier1(to)) add(routes, isLit, phone.value.lineDown(from, to));
        else {
          const sum = toTier1.get(from) ?? { routes: 0, isLit: false };
          toTier1.set(from, { routes: sum.routes + routes, isLit: sum.isLit || isLit });
        }
      }
      for (const [from, { routes, isLit }] of toTier1) add(routes, isLit, phone.value.lineDown(from, null));
    }
    return { plain, bright };
  });

  const packet = computed((): Point | null => {
    if (!isMounted.value || growth.value < 1) return null;
    const { hops } = trip.value;
    const index = Math.min(hops.length - 1, Math.floor(time.value));
    const hop = hops[index];
    if (!hop) return null;
    const share = prefersReducedMotion() ? Math.round(time.value - index) : easeInOut(time.value - index);
    const first = measurePath(hop.path);
    if (!hop.then) return first.pointAt(first.length * (hop.isReversed ? 1 - share : share));
    const second = measurePath(hop.then);
    const distance = share * (first.length + second.length);
    return distance <= first.length ? first.pointAt(distance) : second.pointAt(second.length - (distance - first.length));
  });

  /** The stop where the packet rests: a network, "city", or null while it travels. */
  const restingAt = computed((): Asn | "city" | null => {
    const stop = Math.round(time.value);
    if (Math.abs(time.value - stop) > AT_STOP || growth.value < 1) return null;
    if (!stop) return "city";
    if (phone.value && stop === 1 && route.value.length === 2 && trip.value.drawn.has(DIRECT_LINKS)) return DIRECT_LINKS;
    return route.value[stop - 1]!;
  });

  // ---------- The chosen network
  const byRoutes = (a: NetworkShare, b: NetworkShare) => b.routes - a.routes;
  const details = computed(() => {
    const { nodes, links, owner, routeCount, neighbourCount, directPeers, hiddenCarriers } = block.value;
    const asn = focus.value;
    const isOwner = asn === owner;
    const routes = isOwner ? routeCount : nodes.find((node) => node.asn === asn)!.routes;
    const share = (other: Asn, count: number): NetworkShare => ({ asn: other, name: networkName(other), routes: count, share: count / routes });
    return {
      name: networkName(asn),
      number: asn === DIRECT_LINKS ? `${neighbourCount} neighbours` : `AS${asn}`,
      country: networkCountry(asn),
      role: isOwner ? "Owner" : asn === DIRECT_LINKS ? "No carrier between" : isTier1(asn) ? "Tier 1" : "Carrier",
      routes,
      share: routes / routeCount,
      towardsOwner: links.filter(({ to }) => to === asn).map(({ from, routes: count }) => share(from, count)).sort(byRoutes),
      towardsWorld: links.filter(({ from }) => from === asn).map(({ to, routes: count }) => share(to, count)).sort(byRoutes),
      tier1: isOwner ? nodes.filter((node) => isTier1(node.asn)).map((node) => share(node.asn, node.routes)).sort(byRoutes) : [],
      directPeers: asn === DIRECT_LINKS ? directPeers : [],
      hiddenCarriers: isOwner ? hiddenCarriers : 0,
    };
  });

  onMounted(() => {
    isMounted.value = true;
    if (!prefersReducedMotion()) play();
  });
  // A phone opens on an example with a simpler graph
  watch(isPhone, (phoneNow) => {
    if (phoneNow && block.value === EXAMPLES[0]) open(EXAMPLES[1]!);
  });

  return proxyRefs({
    block,
    title,
    query,
    setQuery,
    results,
    lookUp,
    lookupStatus,
    isLookingUp,
    focus,
    select,
    lit,
    lines,
    growth,
    phone,
    trip,
    packet,
    restingAt,
    details,

    city,
    cities: computed(() => block.value.viewpoints.map((seen) => seen.city)),
    cityName: computed(() => viewpoint.value.city),
    showCity: (index: number) => showRoute(index),
    alternative: computed(() => alternative.value % viewpoint.value.routes.length),
    alternativeCount: computed(() => viewpoint.value.routes.length),
    nextAlternative: () => showRoute(city.value, (alternative.value + 1) % viewpoint.value.routes.length),
    hopText: computed(() => (route.value.length === 1 ? "Same network" : plural(route.value.length - 1, "hop"))),
    /** The route as a list of stops, from the city to the owner. */
    stops: computed(() => [{ name: viewpoint.value.city, detail: "Start" }, ...route.value.map((asn) => ({ name: networkName(asn), detail: `AS${asn}` }))]),
    currentStop: computed(() => Math.min(Math.floor(time.value + 1e-6), trip.value.hops.length)),
    goToStop,
    isPlaying,
    toggle: () => (isPlaying.value ? pause() : play()),
  });
}

export interface NetworkShare {
  asn: Asn;
  name: string;
  routes: number;
  /** Of all routes through the chosen network, from 0 to 1. */
  share: number;
}

export type NetworksView = ReturnType<typeof useNetworks>;
