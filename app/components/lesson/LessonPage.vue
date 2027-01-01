<script setup lang="ts">
import type { Lesson, LessonScene } from "@/lessons/types";

const { lesson } = defineProps<{ lesson: Lesson; scene: LessonScene }>();
const isPhone = useIsPhone();
const player = useLessonPlayer(lesson);
</script>

<template>
  <LessonMobile v-if="isPhone" :player="player" :scene="scene" />
  <LessonDesktop v-else :player="player" :scene="scene" />
</template>
