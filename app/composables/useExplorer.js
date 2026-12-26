import { computed, onMounted, onBeforeUnmount, shallowRef, watch } from "vue";

export function useExplorer(create, responsive = false) {
  const mobile = shallowRef(false);
  const model = shallowRef(create(false));
  const view = computed(() => model.value.present());
  let screen;
  function resize() {
    if (mobile.value === screen.matches) return;
    model.value.dispose();
    mobile.value = screen.matches;
    model.value = create(mobile.value);
  }
  onMounted(() => {
    if (responsive) {
      screen = window.matchMedia("(max-width: 720px)");
      screen.addEventListener("change", resize);
      if (screen.matches) return resize();
    }
    model.value.mount();
  });
  watch(model, (current) => current.mount(), { flush: "post" });
  onBeforeUnmount(() => {
    screen?.removeEventListener("change", resize);
    model.value.dispose();
  });
  return { mobile, view, model };
}
