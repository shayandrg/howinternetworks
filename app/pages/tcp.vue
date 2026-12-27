<script setup>
import { createPlayback } from "@/explorers/playback";
import lesson from "@/explorers/tcp";
definePageMeta({ layout: "explorer" });
useHead({ title: "TCP" });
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
  <ExplorerTcpView :v="view" />
</template>
