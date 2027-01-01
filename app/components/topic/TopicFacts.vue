<script setup lang="ts">
defineProps<{ facts: { label: string; value: string }[] }>();
</script>

<template>
  <dl class="facts">
    <div v-for="fact in facts" :key="fact.label">
      <dt>{{ fact.label }}</dt>
      <dd>{{ fact.value }}</dd>
    </div>
  </dl>
</template>

<style scoped>
.facts {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

dt {
  color: var(--ink-note);
  font-size: 13px;
  line-height: 18px;
}

dd {
  font-size: 15px;
  font-weight: 500;
  line-height: 21px;
}
</style>
