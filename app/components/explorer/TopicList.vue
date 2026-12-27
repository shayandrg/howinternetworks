<script setup>
import { computed } from "vue";
import { topicList } from "@/explorers/topics";
const props = defineProps({ menu: { type: String, required: true }, slug: { type: String, default: "" }, row: Boolean });
const tiles = computed(() => props.menu === "Protocols" && !props.row);
const list = computed(() => topicList(props.menu));
</script>
<template>
<ul :style="row ? 'list-style: none; margin: 0; padding: 0 16px 8px; display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none' : tiles ? 'list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px' : 'list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px'">
    <li v-for="t in list" :key="t.to" style="flex: none">
      <NuxtLink :to="t.to" :aria-current="t.slug === slug ? 'page' : undefined" :style="`display: block; height: 44px; box-sizing: border-box; padding: 0 14px; border-radius: 8px; font-size: 15px; line-height: 44px; font-weight: 500; text-decoration: none; white-space: nowrap; background: ${t.slug && t.slug === slug ? '#eef0f2' : '#1c1e22'}; color: ${t.slug && t.slug === slug ? '#0e0f11' : '#eef0f2'}${tiles ? '; padding: 0; text-align: center; font-size: 13px; font-stretch: 88%' : ''}`">{{ t.title }}</NuxtLink>
    </li>
  </ul>
</template>
