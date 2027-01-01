<script setup lang="ts">
import type { NuxtError } from "#app";

const { error } = defineProps<{ error: NuxtError }>();
const isMissing = computed(() => error.statusCode === 404);

useHead({ title: () => (isMissing.value ? "Page not found" : "Something went wrong") });
</script>

<template>
  <main class="error">
    <BaseCube :size="48" />
    <h1 class="error__title">{{ isMissing ? "This address leads nowhere" : "Something went wrong" }}</h1>
    <p class="error__text">{{ isMissing ? "The page may have moved, or never existed." : "Loading the page again usually helps." }}</p>
    <button type="button" class="button button--primary" @click="clearError({ redirect: '/' })">Back to the dashboard</button>
  </main>
</template>

<style scoped>
.error {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100dvh;
  padding: 24px;
  text-align: center;
}

.error__title {
  margin-top: 20px;
  font-size: 26px;
  line-height: 32px;
}

.error__text {
  margin: 8px 0 24px;
  color: var(--ink-soft);
}
</style>
