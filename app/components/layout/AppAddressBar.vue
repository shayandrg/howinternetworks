<script setup lang="ts">
defineEmits<{ go: [] }>();
const address = useAddress();
</script>

<template>
  <form class="address" @submit.prevent="$emit('go')">
    <BaseField v-model="address" class="address__field" label="Web address" type="text" icon="locked" mono />
    <button type="submit" class="button button--primary address__go">Go</button>
  </form>
</template>

<style scoped>
.address {
  flex: 1 1 260px;
  display: flex;
  gap: 8px;
  min-width: 0;
  max-width: 460px;
  --field-height: var(--address-height, 40px);
  --button-height: var(--address-height, 40px);
}

.address__field {
  flex: 1;
  min-width: 0;
  padding: 0 12px;
}

.address__go {
  padding: 0 18px;
  font-size: 15px;
}
</style>
