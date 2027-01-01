<script setup lang="ts">
/** With a title, the page is a detour from the dashboard. Without one, it shows the site's name. */
defineProps<{ title?: string; dashboardLink?: boolean }>();
</script>

<template>
  <header class="mobile-header">
    <h1 v-if="title" class="mobile-header__title"><BaseCube />{{ title }}</h1>
    <AppLogo v-else />
    <NuxtLink v-if="title || dashboardLink" to="/" class="mobile-header__link">Dashboard</NuxtLink>
    <AppSourceLink v-else />
  </header>
</template>

<style scoped>
.mobile-header {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 48px;
  padding: 0 6px 0 16px;
}

.mobile-header__title {
  display: flex;
  align-items: center;
  gap: 10px;
}

.mobile-header__link {
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 10px;
  border-radius: var(--radius);
  color: var(--ink-soft);
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
}
</style>
