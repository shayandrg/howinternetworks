<script setup lang="ts">
definePageMeta({ path: "/cables/:mode(path)?", key: "cables" });

const route = useRoute();
const isPhone = useIsPhone();
const isTracing = computed(() => route.path.startsWith("/cables/path"));
const map = useCableMap({ isPhone, isTracing });

useHead({ title: () => (isTracing.value ? "Trace a path" : "World cables") });
useSeoMeta({
  description: () => (isTracing.value ? "Send a packet through real sea cables, cut one, and see the detour." : "Every major submarine cable on one map, from 1997 to today."),
});
</script>

<template>
  <CablesMobile v-if="isPhone" :map="map" />
  <CablesDesktop v-else :map="map" />
</template>
