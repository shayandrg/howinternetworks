<script setup lang="ts">
defineProps<{ sources: { label: string; url: string }[] }>();
</script>

<template>
  <ul class="sources">
    <li v-for="source in sources" :key="source.url"><a :href="source.url">{{ source.label }}</a></li>
  </ul>
</template>

<style scoped>
.sources {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  color: var(--ink-soft);
  font-size: 13px;
  line-height: 24px;
}
</style>
