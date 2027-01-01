<script setup lang="ts">
import { visibleLayers } from "@/lessons/clock";
import { toneColor } from "@/lib/tone";

/** The message on show, in short: its layers, and the main fields of one of them. */
const { player } = defineProps<{ player: LessonPlayer }>();

const FIELD_LIMIT = 5;
const layers = computed(() => visibleLayers(player.message, { plain: player.whatIf.plain, spying: player.isSpying }));
const picked = ref<number | null>(null);
watch([() => player.message, () => player.isSpying, () => player.whatIf.plain], () => {
  picked.value = null;
});
const selected = computed(() => picked.value ?? layers.value.length - 1);
const stack = computed(() => layers.value.map(({ name, summary, family }) => ({ name, summary, color: toneColor(family) })));
</script>

<template>
  <section class="inspector panel" aria-label="Message">
    <div class="inspector__head">
      <h2 class="inspector__title"><span class="swatch swatch--large" aria-hidden="true" :style="{ '--tone': toneColor(player.message.family) }" />{{ player.message.name }}</h2>
      <BaseSwitch label="Spy view" :model-value="player.isSpying" @update:model-value="player.setSpying" />
    </div>
    <p class="inspector__meta">
      {{ player.message.from }}<BaseIcon name="arrow" :size="16" />{{ player.message.to }}
      <span class="inspector__bytes mono">{{ player.message.bytes.toLocaleString("en") }} B</span>
      <span class="inspector__seal" :style="{ color: toneColor(player.isSealed ? 'security' : 'transport') }"><BaseIcon :name="player.isSealed ? 'locked' : 'unlocked'" :size="16" />{{ player.isSealed ? "Sealed" : "Open" }}</span>
    </p>
    <LayerStack class="inspector__stack" :layers="stack" :selected="selected" :reserve="5" @select="picked = $event" />
    <dl class="inspector__fields">
      <div v-for="field in layers[selected]!.fields.slice(0, FIELD_LIMIT)" :key="field.label" class="inspector__field">
        <dt>{{ field.label }}</dt>
        <dd class="mono ellipsis">{{ field.value }}</dd>
      </div>
    </dl>
    <button type="button" class="button inspector__open" @click="player.setView('packet')">Open packet</button>
  </section>
</template>

<style scoped>
.inspector {
  flex: 1 0 300px;
  overflow: hidden;
  padding: 12px 16px;
}

.inspector__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 40px;
}

.inspector__title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 20px;
  line-height: 26px;
}

.inspector__meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 2px;
  color: var(--ink-soft);
  font-size: 14px;
  line-height: 20px;
}

.inspector__bytes {
  margin-left: auto;
  font-size: 13px;
}

.inspector__seal {
  display: flex;
  align-items: center;
  gap: 4px;
}

.inspector__stack {
  margin-top: 14px;
}

.inspector__fields {
  padding-top: 8px;
  border-top: 1px solid var(--line);
}

.inspector__field {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 4px 0;
  font-size: 13px;
  line-height: 18px;
}

.inspector__field dt {
  flex: none;
  color: var(--ink-muted);
}

.inspector__open {
  width: 100%;
  margin-top: 12px;
}
</style>
