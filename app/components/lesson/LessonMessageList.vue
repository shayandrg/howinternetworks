<script setup lang="ts">
import { isSkipped, isTravelling } from "@/lessons/clock";
import { toneColor } from "@/lib/tone";

const { player } = defineProps<{ player: LessonPlayer }>();
const arrival = ({ lost, sealed }: { lost: boolean; sealed: boolean }) => (lost ? "Lost" : sealed ? "Yes" : "No");
</script>

<template>
  <div class="messages scroll">
    <table class="messages__table">
      <thead>
        <tr>
          <th scope="col" class="number">ms</th>
          <th scope="col" class="messages__name">Message</th>
          <th scope="col">From</th>
          <th scope="col">To</th>
          <th scope="col" class="number">Bytes</th>
          <th scope="col">Sealed</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(message, index) in player.lesson.messages" :key="index" :class="{ current: isTravelling(message, player.time), skipped: isSkipped(player.lesson.steps[message.step]!, player.whatIf) }">
          <td class="number mono">{{ message.sentAtMs }}</td>
          <th scope="row">
            <button type="button" class="messages__button" @click="player.selectMessage(index)"><span class="swatch" aria-hidden="true" :style="{ '--tone': toneColor(message.lost ? 'lost' : message.family) }" />{{ message.name }}</button>
          </th>
          <td>{{ message.from }}</td>
          <td>{{ message.to }}</td>
          <td class="number mono">{{ message.bytes.toLocaleString("en") }}</td>
          <td>{{ arrival(message) }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.messages {
  height: 510px;
}

.messages__table {
  width: 100%;
  border-spacing: 0;
  table-layout: fixed;
  font-size: 13px;
  text-align: left;
}

thead th {
  height: 36px;
  padding: 0 12px;
  color: var(--ink-muted);
  font-weight: 500;
}

.messages__name {
  width: 23%;
}

tbody td,
tbody th {
  height: 36px;
  padding: 0 12px;
  border-top: 1px solid var(--line);
  color: var(--ink-soft);
}

tbody th {
  padding: 0 4px;
}

.number {
  text-align: right;
}

.current > * {
  background: var(--raised-strong);
}

.messages__button {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 32px;
  padding: 0 8px;
  border-radius: var(--radius-small);
  color: var(--ink);
  font-size: 14px;
  font-weight: 600;
}

.skipped .messages__button {
  opacity: 0.35;
}
</style>
