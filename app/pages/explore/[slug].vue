<script setup>
import { createTopic, loadTopic } from "@/explorers/topics";
definePageMeta({ layout: "explorer" });
const route = useRoute();
const { data: topic } = await useAsyncData("topic-" + route.params.slug, () => loadTopic(route.params.slug));
if (!topic.value) throw createError({ statusCode: 404, statusMessage: "No such topic", fatal: true });
useHead({ title: topic.value.title, meta: [{ name: "description", content: topic.value.line }] });
const { mobile, view } = useExplorer((phone) => createTopic(topic.value, phone, navigateTo), true);
</script>
<template>
  <ExplorerTopicMobileView v-if="mobile" :v="view" />
  <ExplorerTopicView v-else :v="view" />
</template>
