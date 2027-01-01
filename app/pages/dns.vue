<script setup lang="ts">
import lesson from "@/lessons/data/dns.json";
import scene from "@/lessons/data/dns.scene.json";
import type { Lesson, LessonScene } from "@/lessons/types";

useHead({ title: "DNS" });
useSeoMeta({ description: "Follow one address lookup from your laptop to the root servers and back." });
</script>

<template>
  <LessonPage :lesson="lesson as Lesson" :scene="scene as LessonScene" />
</template>
