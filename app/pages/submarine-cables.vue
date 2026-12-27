<script setup>
import { createPlayback } from "@/explorers/playback";
import lesson from "@/explorers/submarine-cables";
definePageMeta({ layout: "explorer" });
useHead({ title: "Submarine cables" });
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
  <ExplorerSubmarineCablesView :v="view" />
</template>
