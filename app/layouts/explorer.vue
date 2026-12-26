<script setup>
const route = useRoute();
useHead(() => ({
  link: [
    { rel: "canonical", href: "https://howinternetworks.com" + route.path.replace(/\/?$/, "/") },
    {
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Instrument+Sans:wdth,wght@75..100,400..700&family=IBM+Plex+Mono:wght@400;500&display=swap",
    },
  ],
  bodyAttrs: { class: "explorer-page" },
}));
</script>
<template>
  <div class="explorer"><slot /></div>
</template>
<style>
body.explorer-page {
  margin: 0;
  background: #0b0c0e;
}
.explorer {
  font:
    16px/1.5 "Instrument Sans",
    "Segoe UI",
    system-ui,
    sans-serif;
  color: #eef0f2;
  color-scheme: dark;
}
.explorer button {
  font: inherit;
  color: inherit;
  border: 0;
  padding: 0;
  background: none;
  cursor: pointer;
}
.explorer button:hover,
.explorer a:hover {
  filter: brightness(1.18);
}
.explorer button:active {
  filter: brightness(0.9);
}
.explorer label {
  cursor: text;
}
.explorer input {
  font: inherit;
  outline: none;
}
.explorer a {
  color: #eef0f2;
  text-decoration: underline;
}
.explorer a:hover {
  color: white;
}
.explorer label:focus-within,
.explorer :focus-visible {
  outline: 2px solid #74a9ff;
  outline-offset: 2px;
}
.explorer label input:focus-visible {
  outline: none;
}
@media (prefers-reduced-motion: reduce) {
  .explorer * {
    transition: none !important;
  }
}
</style>
