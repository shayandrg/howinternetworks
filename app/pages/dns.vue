<script setup>
import { createPlayback } from "@/explorers/playback";
import lesson from "@/explorers/dns";
definePageMeta({ layout: "explorer" });
useHead({ title: "DNS" });
const { view, model } = useExplorer(() => createPlayback(lesson, navigateTo), false);
const route = useRoute();
watch(
  () => route.hash,
  () => model.value.mount(),
);
onNuxtReady(() => {
  if (location.hash) model.value.mount();
});
</script>
<template>
  <ExplorerDnsView :v="view" />
</template>
