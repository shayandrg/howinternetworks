<script setup lang="ts">
import type { IconName } from "~/components/base/icons";
import { SUBJECTS, subjectHome, type SubjectId } from "@/navigation";

export type RailItem = SubjectId | "cables" | "networks";

const { active } = defineProps<{ active: RailItem }>();
const route = useRoute();

interface Item {
  id: RailItem;
  title: string;
  icon: IconName;
  to: string;
}

const [protocols, ...others] = SUBJECTS.map((subject): Item => ({ ...subject, icon: subject.id, to: subjectHome(subject.id) }));
const items: Item[] = [protocols!, { id: "cables", title: "Cables", icon: "cables", to: "/cables/" }, { id: "networks", title: "Networks", icon: "networks", to: "/networks/" }, ...others];
</script>

<template>
  <nav class="rail panel" aria-label="Subjects">
    <!-- The open subject keeps the page you are on -->
    <NuxtLink v-for="item in items" :key="item.id" :to="item.id === active ? route.path : item.to" class="rail__link" :class="{ 'rail__link--active': item.id === active }" :aria-current="item.id === active ? 'true' : undefined">
      <BaseIcon :name="item.icon" />{{ item.title }}
    </NuxtLink>
  </nav>
</template>

<style scoped>
.rail {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 68px;
  padding: 6px;
}

.rail__link {
  flex: 1 0 60px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  max-height: 60px;
  border-radius: var(--radius);
  color: var(--ink-muted);
  font-size: 12px;
  font-weight: 500;
  font-stretch: 88%;
  line-height: 14px;
  text-decoration: none;
}

.rail__link--active {
  background: var(--raised-strong);
  color: var(--ink);
}
</style>
