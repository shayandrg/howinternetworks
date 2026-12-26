<script setup>
import { createExplorer } from "@/explorers/networks";
definePageMeta({ layout: "explorer" });
useHead({ title: "Networks" });
const { mobile, view } = useExplorer(createExplorer, true);
</script>
<template>
  <ExplorerNetworksMobileView v-if="mobile" :v="view" />
  <ExplorerNetworksView v-else :v="view" />
</template>
