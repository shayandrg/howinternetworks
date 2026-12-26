<script setup>
import { createExplorer } from "@/explorers/cables";
definePageMeta({ layout: "explorer", path: "/cables/:mode(path)?", key: "cable-map" });
useHead({ title: "World cables" });

const route = useRoute();
const router = useRouter();
const isPath = () => route.path.startsWith("/cables/path");
const { mobile, view, model } = useExplorer((small) => {
  const map = createExplorer(small, isPath());
  map.onTab = (tab) => (tab === "path") !== isPath() && router.push({ path: tab === "path" ? "/cables/path/" : "/cables/", query: route.query });
  return map;
}, true);
watch(isPath, (path) => {
  if (path !== (model.value.state.tab === "path")) {
    view.value[path ? "set_path" : mobile.value ? "set_map" : "set_cables"]();
  }
});
</script>
<template>
  <ExplorerCablesMobileView v-if="mobile" :v="view" />
  <ExplorerCablesView v-else :v="view" />
</template>
