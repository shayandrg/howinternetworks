<script setup>
defineProps({ v: { type: Object, required: true } });
</script>
<template>

  <button
v-for="tile in v.tiles" :key="tile.code" type="button" :aria-label="tile.label"
     :style="{background:tile.background, color:tile.color, opacity:tile.opacity}" @click="tile.pick">
    <span aria-hidden="true" :style="{background:tile.dot}" />{{ tile.code }}
  </button>

</template>
<style scoped>
.explorer button {
  position:relative; height:44px; border-radius:6px; font-size:13px;
  font-weight:500; font-stretch:84%; transition:opacity .15s;
}
span { position:absolute; left:6px; top:6px; width:5px; height:5px; border-radius:1px }
</style>
