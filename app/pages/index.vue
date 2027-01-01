<script setup lang="ts">
import lesson from "@/lessons/data/https.json";
import scene from "@/lessons/data/https.scene.json";
import type { Lesson, LessonScene } from "@/lessons/types";

useHead({ title: SITE_NAME, titleTemplate: null });
useSeoMeta({ description: "Press Enter and follow every message your browser sends, one step at a time." });
</script>

<template>
  <LessonPage :lesson="lesson as Lesson" :scene="scene as LessonScene" />
</template>
