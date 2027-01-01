<script setup lang="ts">
/** Steps through a numbered series, such as the messages of a lesson. */
defineProps<{ label: string; text: string }>();
defineEmits<{ previous: []; next: [] }>();
</script>

<template>
  <div class="pager" role="group" :aria-label="label">
    <button type="button" class="pager__button" :aria-label="`Previous ${label.toLowerCase()}`" @click="$emit('previous')">
      <BaseIcon name="left" :size="18" />
    </button>
    <span class="pager__text mono">{{ text }}</span>
    <button type="button" class="pager__button" :aria-label="`Next ${label.toLowerCase()}`" @click="$emit('next')">
      <BaseIcon name="right" :size="18" />
    </button>
  </div>
</template>

<style scoped>
.pager {
  flex: none;
  display: flex;
  align-items: center;
  border-radius: var(--radius);
  background: var(--raised);
}

.pager__button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--pager-size, 36px);
  height: var(--pager-size, 36px);
  border-radius: var(--radius);
}

.pager__text {
  min-width: 44px;
  color: var(--ink-soft);
  font-size: 13px;
  text-align: center;
  white-space: nowrap;
}
</style>
