import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt({ ignores: ["design/**"] }, {
  rules: {
    // TypeScript already finds unknown names, and it understands generic components
    "no-undef": "off",
    // The only raw HTML is artwork from this repository
    "vue/no-v-html": "off",
    "vue/html-self-closing": ["warn", { html: { void: "always" } }],
    "vue/require-default-prop": "off",
  },
}).append({
  files: ["app/pages/**", "app/error.vue"],
  rules: { "vue/multi-word-component-names": "off" },
});
