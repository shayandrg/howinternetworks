<script setup lang="ts">
import { PROTOCOLS, STARTING_POINTS, type Protocol } from "@/navigation";
import { toneColor, type Family } from "@/lib/tone";

/** Every protocol as a tile, with a filter. */
const { current } = defineProps<{ current: string; compact?: boolean }>();
const emit = defineEmits<{ play: [] }>();

const FAMILIES: { id: Family; name: string }[] = [
  { id: "local", name: "Local" },
  { id: "routing", name: "Routing" },
  { id: "transport", name: "Transport" },
  { id: "names", name: "Names" },
  { id: "security", name: "Security" },
  { id: "apps", name: "Apps" },
];

const query = ref("");
const family = ref<Family | null>(null);
const matches = ({ code, name, description, family: own }: Protocol) =>
  (!family.value || own === family.value) && `${code} ${name} ${description}`.toLowerCase().includes(query.value.trim().toLowerCase());
const matching = computed(() => new Set(PROTOCOLS.filter(matches)));
const protocol = PROTOCOLS.find(({ code }) => code === current)!;

/** The open lesson has no page to go to, so its tile starts it instead. */
function playIfOpen(event: Event, { code }: Protocol) {
  if (code !== current) return;
  event.preventDefault();
  emit("play");
}
</script>

<template>
  <div class="protocols" :class="{ 'protocols--compact': compact }">
    <div class="protocols__head">
      <h2>Protocols</h2>
      <span class="protocols__count mono">{{ matching.size }}</span>
    </div>
    <BaseField v-model="query" label="Filter protocols" placeholder="Filter" />
    <div class="protocols__families" role="group" aria-label="Families">
      <button v-for="{ id, name } in FAMILIES" :key="id" type="button" class="family" :class="{ 'family--off': family && family !== id }" :aria-pressed="family === id" @click="family = family === id ? null : id">
        <span class="swatch" aria-hidden="true" :style="{ '--tone': toneColor(id) }" />{{ name }}
      </button>
    </div>
    <div class="protocols__tiles">
      <NuxtLink
        v-for="tile in PROTOCOLS"
        :key="tile.code"
        :to="tile.to"
        prefetch-on="interaction"
        class="tile"
        :class="{ 'tile--current': tile.code === current, 'tile--hidden': !matching.has(tile) }"
        :style="{ '--tone': toneColor(tile.family) }"
        :aria-label="tile.name"
        :aria-current="tile.code === current ? 'page' : undefined"
        @click.capture="playIfOpen($event, tile)"
      >
        {{ tile.code }}
      </NuxtLink>
    </div>
    <div v-if="!compact" class="protocols__start">
      <h3 class="protocols__subtitle">Start here</h3>
      <div class="path">
        <NuxtLink v-for="point in STARTING_POINTS" :key="point.code" :to="point.to" class="path__point" :class="{ 'path__point--current': point.code === current }" :style="{ '--tone': toneColor(point.family) }" @click.capture="playIfOpen($event, point)">{{ point.code }}</NuxtLink>
      </div>
    </div>
    <div class="protocols__current">
      <div class="protocols__name">
        <h3 :style="{ color: toneColor(protocol.family) }">{{ protocol.name }}</h3>
        <button type="button" class="button button--primary protocols__play" @click="emit('play')"><BaseIcon name="play" :size="16" />Play</button>
      </div>
      <p class="protocols__description">{{ protocol.description }}</p>
    </div>
  </div>
</template>

<style scoped>
.protocols {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.protocols__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  height: 24px;
  line-height: 24px;
}

.protocols__count {
  color: var(--ink-muted);
  font-size: 13px;
}

.protocols__families {
  display: grid;
  grid-template-columns: repeat(3, auto);
  justify-content: space-between;
  gap: 2px 0;
  margin: 0 -4px;
}

.family {
  display: flex;
  align-items: center;
  gap: 6px;
  height: var(--family-height, 28px);
  padding: 0 4px;
  border-radius: var(--radius-small);
  color: var(--ink-soft);
  font-size: 13px;
}

.family[aria-pressed="true"] {
  background: var(--selected);
}

.family--off {
  opacity: 0.5;
}

.protocols__tiles {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
}

.protocols--compact .protocols__tiles {
  grid-template-columns: repeat(6, minmax(0, 1fr));
}

.tile {
  position: relative;
  height: 44px;
  border-radius: var(--radius-small);
  background: var(--raised);
  font-size: 13px;
  font-weight: 500;
  font-stretch: 84%;
  line-height: 44px;
  text-align: center;
  text-decoration: none;
  transition: opacity 0.15s;
}

.tile::before {
  content: "";
  position: absolute;
  top: 6px;
  left: 6px;
  width: 5px;
  height: 5px;
  border-radius: 1px;
  background: var(--tone);
}

.tile--current {
  background: var(--tone);
  color: var(--ink-inverse);
}

.tile--current::before {
  background: var(--ink-inverse);
}

.tile--hidden {
  opacity: 0.16;
}

.protocols__start {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.protocols__subtitle {
  color: var(--ink-muted);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
}

.path {
  position: relative;
  display: flex;
  justify-content: space-between;
}

.path::before {
  content: "";
  position: absolute;
  top: 50%;
  right: 8px;
  left: 8px;
  height: 2px;
  background: var(--line-strong);
}

.path__point {
  position: relative;
  min-width: 26px;
  height: 28px;
  padding: 0 5px;
  border-radius: var(--radius-small);
  background: var(--raised);
  box-shadow: 0 0 0 1px var(--panel);
  font-size: 12px;
  font-weight: 500;
  font-stretch: 80%;
  line-height: 28px;
  text-align: center;
  text-decoration: none;
}

.path__point--current {
  background: var(--tone);
  color: var(--ink-inverse);
}

.protocols__current {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid var(--line);
}

.protocols__name {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 32px;
  line-height: 22px;
}

.protocols__play {
  gap: 4px;
  height: var(--play-height, 32px);
  padding: 0 12px 0 8px;
}

.protocols__description {
  min-height: 40px;
  margin-top: 4px;
  color: var(--ink-soft);
  font-size: 14px;
  line-height: 20px;
}
</style>
