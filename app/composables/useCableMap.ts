import { cablesPerYear, FIRST_YEAR, LATEST_YEAR, loadAtlas, type Cable } from "@/cables/atlas";
import { MapCamera, type RegionId, type ScreenPoint, type Viewport } from "@/cables/camera";
import { distanceKm, latitude, mercator, type LonLat } from "@/cables/geo";
import { cableAt } from "@/cables/hit-test";
import { MapPainter } from "@/cables/painter";
import { findRoute, GLASS_KM_PER_MS, type CutId } from "@/cables/route";
import { compact, plainText, rounded } from "@/lib/format";

export type CableTab = "map" | "cables" | "path";
export type RouteEnd = "from" | "to";

const YEAR_TIME = 380;
const PACKET_TIME = 2600;
const ZOOM_STEP = 1.6;
const ARROW_STEP = 60;

/** Room that the panels take, in pixels. */
const PHONE_PANELS = { map: 196, path: 442, cables: 408, details: 412 };
const DESKTOP_PANELS = { side: 296, details: 320, years: 116, sources: 52 };

/** The world map of sea cables: what is shown, what is selected, and the traced path. */
export function useCableMap({ isPhone, isTracing }: { isPhone: Ref<boolean>; isTracing: Ref<boolean> }) {
  const atlas = loadAtlas();
  const cityId = (name: string) => atlas.cities.findIndex((city) => city.name === name);

  // ---------- What the viewer chose
  const phoneTab = ref<"map" | "cables">("map");
  const tab = computed<CableTab>(() => (isTracing.value ? "path" : isPhone.value ? phoneTab.value : "cables"));
  const query = ref("");
  const showSea = ref(true);
  const showPlanned = ref(false);
  const year = ref(LATEST_YEAR);
  const isGlobe = ref(isTracing.value);
  const region = ref<RegionId | null>("world");
  const selected = ref<number | null>(null);
  const hovered = ref<{ cable: number; x: number; y: number } | null>(null);
  const ends = reactive<Record<RouteEnd, string>>({ from: "Singapore", to: "Chennai" });
  const picking = ref<RouteEnd | null>(null);
  const lastPicked = ref<RouteEnd>("to");
  const cuts = ref<CutId[]>([]);

  const isLatest = computed(() => year.value === LATEST_YEAR);
  const isVisible = (cable: Cable) => showSea.value && (cable.isPlanned ? showPlanned.value && isLatest.value : !cable.year || cable.year <= year.value);
  const route = computed(() => (isTracing.value ? findRoute(atlas, cityId(ends.from), cityId(ends.to), cuts.value) : null));
  const uncutRoute = computed(() => (isTracing.value && cuts.value.length ? findRoute(atlas, cityId(ends.from), cityId(ends.to)) : route.value));

  // ---------- The canvas
  const size = { width: 0, height: 0, pixelRatio: 1 };
  let canvas: HTMLCanvasElement | null = null;
  let painter: MapPainter | null = null;
  let frame = 0;
  let packetStart = -Infinity;

  function viewport(): Viewport {
    const { width, height } = size;
    const hasDetails = selected.value !== null;
    if (isPhone.value) {
      const panel = hasDetails ? PHONE_PANELS.details : PHONE_PANELS[tab.value];
      return { left: 8, right: width - 8, top: tab.value === "map" && !hasDetails ? 64 : 12, bottom: height - panel };
    }
    return {
      left: width > 900 ? DESKTOP_PANELS.side : 8,
      right: width - (hasDetails && width > 1000 ? DESKTOP_PANELS.details : 8),
      top: 56,
      bottom: height - (isTracing.value ? DESKTOP_PANELS.sources : DESKTOP_PANELS.years),
    };
  }
  let camera: MapCamera;

  const invalidate = () => {
    frame ||= requestAnimationFrame(paint);
  };
  function paint(now: number) {
    frame = 0;
    if (!painter || !size.width) return;
    const isMoving = camera.tick(now);
    const packet = prefersReducedMotion() ? 1 : Math.min(1, (now - packetStart) / PACKET_TIME);
    painter.draw(
      {
        isVisible,
        highlightedYear: isLatest.value ? null : year.value,
        selected: selected.value,
        hovered: hovered.value?.cable ?? null,
        trace: isTracing.value ? { route: route.value, ...ends, cuts: cuts.value, packet } : null,
        showTowns: showSea.value,
        isPhone: isPhone.value,
      },
      size,
      viewport(),
    );
    if (isMoving || packet < 1) invalidate();
  }

  function showRegion(id: RegionId, instantly = false) {
    region.value = id;
    camera.showRegion(id, { asGlobe: isGlobe.value, instantly });
    invalidate();
  }
  function fit(points: LonLat[], instantly = false) {
    region.value = null;
    camera.fit(points, { asGlobe: isGlobe.value, instantly });
    invalidate();
  }
  const pointsOf = (cable: number) => atlas.cables[cable]!.segments.flatMap(({ line }) => atlas.seaLines[line]!);

  /** Puts the subject of the page in view: the path, the chosen cable, or a region. */
  function showSubject(instantly = false) {
    if (route.value) fit(route.value.positions, instantly);
    else if (selected.value !== null) fit(pointsOf(selected.value), instantly);
    else showRegion(region.value ?? "world", instantly);
  }

  function resize(width: number, height: number) {
    if (!canvas || !width || !height || (width === size.width && height === size.height)) return;
    const isFirst = !size.width;
    const pixelRatio = Math.min(2, window.devicePixelRatio || 1);
    Object.assign(size, { width, height, pixelRatio });
    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;
    if (isFirst) showSubject(true);
    else if (region.value) showRegion(region.value, true);
    invalidate();
  }

  /** Called by the component that owns the canvas. */
  function attach(element: HTMLCanvasElement) {
    canvas = element;
    size.width = 0;
    camera = new MapCamera({ isPhone: isPhone.value, viewport, reducedMotion: prefersReducedMotion });
    painter = new MapPainter(element.getContext("2d")!, atlas, camera);
    resize(element.clientWidth, element.clientHeight);
    void document.fonts.ready.then(invalidate);
  }
  function detach() {
    cancelAnimationFrame(frame);
    frame = 0;
    canvas = painter = null;
  }

  // ---------- Moving around
  function pan(dx: number, dy: number) {
    region.value = null;
    hovered.value = null;
    camera.stop();
    camera.pan(dx, dy);
    invalidate();
  }
  function zoomAt(factor: number, point: ScreenPoint) {
    region.value = null;
    camera.stop();
    camera.zoomAt(factor, point);
    invalidate();
  }
  function zoomBy(factor: number) {
    region.value = null;
    camera.zoomBy(factor);
    invalidate();
  }
  function handleKey(key: string): boolean {
    const arrow = ({ ArrowLeft: [ARROW_STEP, 0], ArrowRight: [-ARROW_STEP, 0], ArrowUp: [0, ARROW_STEP], ArrowDown: [0, -ARROW_STEP] } as Record<string, [number, number]>)[key];
    if (arrow) pan(...arrow);
    else if (key === "+" || key === "=") zoomBy(ZOOM_STEP);
    else if (key === "-") zoomBy(1 / ZOOM_STEP);
    else if (key === "Escape" && selected.value !== null) selected.value = null;
    else return false;
    return true;
  }
  function setGlobe(on: boolean) {
    isGlobe.value = on;
    showSubject();
  }

  // ---------- Cables
  const cableUnder = (point: ScreenPoint) => {
    const place = camera.unproject(point);
    return place && cableAt(atlas, place, (isPhone.value ? 16 : 8) / camera.view.scale, isVisible);
  };
  function hover(point: ScreenPoint) {
    if (isPhone.value) return;
    const cable = cableUnder(point);
    hovered.value = cable && { cable: cable.id, x: point[0], y: point[1] };
  }
  function selectCable(id: number | null) {
    hovered.value = null;
    selected.value = id;
    if (id !== null) fit(pointsOf(id));
  }
  function tap(point: ScreenPoint) {
    if (!isTracing.value) return selectCable(cableUnder(point)?.id ?? null);
    const place = camera.unproject(point);
    if (!place) return;
    const position: LonLat = [place.lon, latitude(place.height)];
    const nearest = atlas.cities.reduce((best, city) => (distanceKm(position, city.position) < distanceKm(position, best.position) ? city : best));
    pickCity(nearest.name, picking.value ?? (lastPicked.value === "from" ? "to" : "from"));
  }
  function showLanding(town: number) {
    const [lon, lat] = atlas.towns[town]!.position;
    region.value = null;
    camera.moveTo({ lon, height: mercator(lat), scale: Math.max(camera.view.scale, 22) });
    invalidate();
  }

  // ---------- Years
  let film: ReturnType<typeof setInterval> | undefined;
  const isPlayingYears = ref(false);
  const stopYears = () => {
    clearInterval(film);
    isPlayingYears.value = false;
  };
  function toggleYears() {
    if (isPlayingYears.value) return stopYears();
    selected.value = null;
    if (isLatest.value) year.value = FIRST_YEAR;
    isPlayingYears.value = true;
    film = setInterval(() => {
      year.value++;
      if (isLatest.value) stopYears();
    }, YEAR_TIME);
  }

  // ---------- Paths
  function sendPacket() {
    if (route.value) fit(route.value.positions);
    packetStart = performance.now();
    invalidate();
  }
  function pickCity(name: string, end: RouteEnd) {
    const other = end === "from" ? "to" : "from";
    if (ends[other] === name) ends[other] = ends[end];
    ends[end] = name;
    lastPicked.value = end;
    picking.value = null;
    query.value = "";
    cuts.value = [];
    sendPacket();
  }

  watch(isTracing, (tracing) => {
    stopYears();
    selected.value = picking.value = null;
    query.value = "";
    if (tracing) {
      year.value = LATEST_YEAR;
      sendPacket();
    } else showRegion("world");
  });
  watch([tab, showSea, showPlanned, year, selected, hovered, ends, cuts], invalidate);
  onBeforeUnmount(() => {
    stopYears();
    detach();
  });

  // ---------- What the panels show
  const search = computed(() => plainText(query.value.trim()));
  const cableRows = computed(() =>
    atlas.cables
      .filter((cable) => (cable.isPlanned ? showPlanned.value : !cable.year || cable.year <= year.value) && cable.searchText.includes(search.value))
      .sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || b.km - a.km),
  );
  const cityRows = computed(() =>
    atlas.cities.filter(({ name, searchText }) => picking.value && name !== ends[picking.value] && searchText.includes(search.value)).sort((a, b) => a.name.localeCompare(b.name)),
  );
  const perYear = cablesPerYear(atlas);
  const readyCables = atlas.cables.filter(({ isPlanned }) => !isPlanned);

  return proxyRefs({
    atlas,
    tab,
    setPhoneTab: (next: "map" | "cables") => {
      phoneTab.value = next;
      selected.value = null;
      query.value = "";
    },
    query,
    setQuery: (text: string) => {
      query.value = text;
    },

    showSea,
    showPlanned,
    setShowSea: (on: boolean) => {
      showSea.value = on;
    },
    setShowPlanned: (on: boolean) => {
      showPlanned.value = on;
    },
    totals: { sea: `${compact(readyCables.reduce((sum, { km }) => sum + km, 0))} km`, planned: `${atlas.cables.length - readyCables.length} cables` },

    year,
    isLatest,
    perYear,
    cableCount: computed(() => readyCables.filter((cable) => !cable.year || cable.year <= year.value).length),
    isPlayingYears,
    toggleYears,
    setYear: (next: number) => {
      stopYears();
      year.value = next;
    },

    region,
    showRegion,
    isGlobe,
    setGlobe,
    zoomIn: () => zoomBy(ZOOM_STEP),
    zoomOut: () => zoomBy(1 / ZOOM_STEP),

    cableRows,
    selected: computed(() => (selected.value === null ? null : atlas.cables[selected.value]!)),
    selectCable,
    showLanding,
    tooltip: computed(() => hovered.value && { ...hovered.value, cable: atlas.cables[hovered.value.cable]!, isNearRightEdge: hovered.value.x > size.width - 260 }),
    lightTime: (km: number) => rounded(km / GLASS_KM_PER_MS),

    ends,
    picking,
    setPicking: (end: RouteEnd) => {
      picking.value = picking.value === end ? null : end;
      query.value = "";
    },
    cityRows,
    pickCity,
    swapEnds: () => {
      [ends.from, ends.to] = [ends.to, ends.from];
      cuts.value = [];
      sendPacket();
    },
    route,
    delay: computed(() => (route.value && uncutRoute.value ? route.value.ms - uncutRoute.value.ms : 0)),
    hasCuts: computed(() => cuts.value.length > 0),
    cut: (id: CutId) => {
      cuts.value = [...cuts.value, id];
      if (route.value) sendPacket();
    },
    repair: () => {
      cuts.value = [];
      sendPacket();
    },
    sendPacket,

    attach,
    detach,
    resize,
    pan,
    zoomAt,
    stopFlight: () => camera.stop(),
    hover,
    leave: () => {
      hovered.value = null;
    },
    tap,
    handleKey,
  });
}

export type CableMap = ReturnType<typeof useCableMap>;
