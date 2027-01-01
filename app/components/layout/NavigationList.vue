<script setup lang="ts">
import { subjectEntries, type SubjectId } from "@/navigation";

const { subject, layout = "column" } = defineProps<{ subject: SubjectId; layout?: "column" | "row" | "tiles" }>();
const entries = computed(() => subjectEntries(subject));
</script>

<template>
  <ul class="nav-list" :class="`nav-list--${layout}`">
    <li v-for="entry in entries" :key="entry.to">
      <NuxtLink :to="entry.to" class="nav-list__link" exact-active-class="nav-list__link--current">{{ entry.title }}</NuxtLink>
    </li>
  </ul>
</template>

<style scoped>
.nav-list {
  display: flex;
  gap: 6px;
}

.nav-list--column {
  flex-direction: column;
}

.nav-list--row {
  overflow-x: auto;
  scrollbar-width: none;
}

.nav-list--row > li {
  flex: none;
}

.nav-list--tiles {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.nav-list__link {
  display: block;
  height: 44px;
  padding: 0 14px;
  border-radius: var(--radius);
  background: var(--raised);
  color: var(--ink);
  font-size: 15px;
  font-weight: 500;
  line-height: 44px;
  text-decoration: none;
  white-space: nowrap;
}

.nav-list--tiles .nav-list__link {
  padding: 0;
  font-size: 13px;
  font-stretch: 88%;
  text-align: center;
}

.nav-list__link--current {
  background: var(--ink);
  color: var(--ink-inverse);
}
</style>
