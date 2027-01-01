<script setup lang="ts">
import { subjectTitle, type SubjectId } from "@/navigation";

defineProps<{ subject: SubjectId }>();
</script>

<template>
  <section class="subject panel" aria-label="Library">
    <h2 class="subject__title">{{ subjectTitle(subject) }}</h2>
    <NavigationList :subject="subject" :layout="subject === 'protocols' ? 'tiles' : 'column'" />
  </section>
</template>

<style scoped>
.subject {
  flex: none;
  width: 240px;
  padding: 12px;
}

.subject__title {
  margin-bottom: 10px;
  line-height: 24px;
}
</style>
