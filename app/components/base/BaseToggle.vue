<script setup lang="ts">
/** The moving part of a switch. The button around it carries the meaning. */
defineProps<{ on: boolean }>();
</script>

<template>
  <span class="toggle" :class="{ 'toggle--on': on }" aria-hidden="true"><span class="toggle__knob" /></span>
</template>

<style scoped>
.toggle {
  flex: none;
  width: 36px;
  height: 20px;
  padding: 3px;
  border-radius: 10px;
  background: var(--line-strong);
  transition: background-color 0.15s;
}

.toggle__knob {
  display: block;
  width: 14px;
  height: 14px;
  border-radius: 7px;
  background: var(--ink-soft);
  transition: transform 0.15s;
}

.toggle--on {
  background: var(--ink);
}

.toggle--on .toggle__knob {
  background: var(--panel);
  transform: translateX(16px);
}
</style>
