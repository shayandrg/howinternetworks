<script setup lang="ts">
import { loadTopic } from "@/topics/load";

const route = useRoute("explore-slug");
const { slug } = route.params;
const { data: topic } = await useAsyncData(`topic-${slug}`, () => loadTopic(slug));
if (!topic.value) throw createError({ statusCode: 404, statusMessage: "No such topic", fatal: true });

useHead({ title: topic.value.title });
useSeoMeta({ description: topic.value.line });

const isPhone = useIsPhone();
const player = useTopicPlayer(topic.value);
</script>

<template>
  <TopicMobile v-if="isPhone" :player="player" />
  <TopicDesktop v-else :player="player" />
</template>
