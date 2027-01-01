<script setup lang="ts">
import lesson from "@/lessons/data/tcp.json";
import scene from "@/lessons/data/tcp.scene.json";
import type { Lesson, LessonScene } from "@/lessons/types";

useHead({ title: "TCP" });
useSeoMeta({ description: "See how TCP numbers every byte, notices a lost piece and sends it again." });
</script>

<template>
  <LessonPage :lesson="lesson as Lesson" :scene="scene as LessonScene" />
</template>
