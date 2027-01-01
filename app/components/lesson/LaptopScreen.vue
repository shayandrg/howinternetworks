<script setup lang="ts">
/** The browser on the laptop in the scene, as real text so that it shows what the visitor typed. */
defineProps<{ text: string }>();
const address = useAddress();
</script>

<template>
  <div class="laptop-screen" aria-hidden="true">
    <div class="laptop-screen__bar">
      <div class="laptop-screen__address">{{ address }}{{ text ? "" : "|" }}</div>
    </div>
    <template v-if="text === 'page'">
      <div class="laptop-screen__banner" />
      <div class="laptop-screen__page"><i class="line line--dark" /><i class="picture" /><i class="line" /><i class="line" /></div>
    </template>
    <div v-else class="laptop-screen__status">{{ text }}</div>
  </div>
</template>

<style scoped>
/* Skewed onto the isometric grid */
.laptop-screen {
  position: absolute;
  overflow: hidden;
  background: #f4f5f6;
  color: var(--panel);
  transform: matrix(1, 0.5, 0, 1, 0, 0);
  transform-origin: 0 0;
}

.laptop-screen__bar {
  height: 17px;
  padding: 2px 4px;
  background: #d9dce0;
}

.laptop-screen__address {
  height: 13px;
  overflow: hidden;
  padding: 0 4px;
  border-radius: 3px;
  background: #fff;
  font-size: 9.5px;
  line-height: 13px;
  white-space: nowrap;
}

.laptop-screen__status {
  padding-top: 14px;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  text-align: center;
}

.laptop-screen__banner {
  height: 14px;
  background: #1f5fbf;
}

.laptop-screen__page {
  display: grid;
  grid-template-columns: 1fr 34px;
  gap: 4px 6px;
  padding: 6px;
}

.line {
  height: 4px;
  background: #c3c9d1;
}

.line--dark {
  background: #9aa1ac;
}

.picture {
  grid-row: span 3;
  background: var(--tone-transport);
}
</style>
