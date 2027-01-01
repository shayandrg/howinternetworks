<script setup lang="ts">
import { FIRST_YEAR, LATEST_YEAR } from "@/cables/atlas";

/** How many cables became ready in each year. Dragging over the bars, or playing them, turns back the map. */
const { map, compact } = defineProps<{ map: CableMap; compact?: boolean }>();

const TICKS = [1998, 2005, 2010, 2015, 2020, 2025];
const yearCount = LATEST_YEAR - FIRST_YEAR + 1;
const tallest = Math.max(...map.perYear);
const position = (year: number) => `${((year - FIRST_YEAR + 0.5) / yearCount) * 100}%`;
const barState = (year: number) => (!map.isLatest && year === map.year ? "bar--now" : year <= map.year ? "bar--ready" : "");
</script>

<template>
  <div class="years" :class="{ 'years--compact': compact }">
    <button type="button" class="button button--primary years__play" :aria-label="map.isPlayingYears ? 'Pause the years' : 'Play the years'" @click="map.toggleYears"><BaseIcon :name="map.isPlayingYears ? 'pause' : 'play'" :size="22" /></button>
    <div class="years__now">
      <p class="years__year mono">{{ map.isLatest ? "Now" : map.year }}</p>
      <p class="years__count">{{ map.cableCount }} {{ compact ? "cables" : "sea cables" }}</p>
    </div>
    <div class="years__chart">
      <div class="bars" aria-hidden="true"><span v-for="(count, index) in map.perYear" :key="index" class="bar" :class="barState(FIRST_YEAR + index)" :style="{ height: `max(2px, ${(count / tallest) * 100}%)` }" /></div>
      <div class="ticks mono" aria-hidden="true"><span v-for="tick in TICKS" :key="tick" :style="{ left: position(tick) }">{{ tick }}</span></div>
      <span class="years__head" aria-hidden="true" :style="{ left: position(map.year) }" />
      <input class="years__slider" type="range" :min="FIRST_YEAR" :max="LATEST_YEAR" :value="map.year" aria-label="Show sea cables ready by this year" @input="map.setYear(Number(($event.target as HTMLInputElement).value))" />
    </div>
  </div>
</template>

<style scoped>
.years {
  --bars: 40px;

  display: flex;
  align-items: center;
  gap: 14px;
}

.years--compact {
  --bars: 34px;
}

.years__play {
  width: 56px;
  padding: 0;
}

.years--compact .years__play {
  width: 44px;
}

.years__now {
  flex: none;
  width: 108px;
}

.years--compact .years__now {
  width: 74px;
}

.years__year {
  font-size: 24px;
  font-weight: 500;
  line-height: 28px;
}

.years--compact .years__year {
  font-size: 20px;
}

.years__count {
  color: var(--ink-muted);
  font-size: 13px;
  line-height: 16px;
  white-space: nowrap;
}

.years__chart {
  position: relative;
  flex: 1;
  min-width: 0;
}

.bars {
  display: flex;
  align-items: flex-end;
  gap: 2px;
  height: var(--bars);
}

.bar {
  flex: 1;
  border-radius: 2px 2px 0 0;
  background: var(--line-strong);
}

.bar--ready {
  background: var(--tone-routing);
}

.bar--now {
  background: var(--ink);
}

.ticks {
  position: relative;
  height: 16px;
  margin-top: 4px;
  color: var(--ink-muted);
  font-size: 11px;
  line-height: 16px;
}

.ticks span {
  position: absolute;
  transform: translateX(-50%);
}

.years__head {
  position: absolute;
  top: -4px;
  width: 2px;
  height: calc(var(--bars) + 4px);
  margin-left: -1px;
  background: var(--ink);
}

/* Invisible, but it takes the pointer, the keyboard and the focus ring */
.years__slider {
  position: absolute;
  inset: -4px 0 0;
  width: 100%;
  height: calc(100% + 4px);
  opacity: 0.001;
  cursor: ew-resize;
}

.years__chart:has(:focus-visible) {
  outline: 2px solid var(--focus);
  outline-offset: 4px;
}
</style>
