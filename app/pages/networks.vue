<script setup lang="ts">
useHead({ title: "Networks" });
useSeoMeta({ description: "See which networks carry traffic to an address, and follow a real route from six cities." });

const isPhone = useIsPhone();
const networks = useNetworks({ isPhone });
</script>

<template>
  <NetworksMobile v-if="isPhone" :networks="networks" />
  <NetworksDesktop v-else :networks="networks" />
</template>
