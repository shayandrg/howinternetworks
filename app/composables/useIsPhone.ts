/** True on a phone-sized screen. Always false until the page is mounted, so that it matches the prerendered HTML. */
export function useIsPhone() {
  const isPhone = ref(false);
  let query: MediaQueryList | undefined;
  const update = () => {
    isPhone.value = !!query?.matches;
  };
  onMounted(() => {
    query = window.matchMedia("(max-width: 720px)");
    query.addEventListener("change", update);
    update();
  });
  onBeforeUnmount(() => query?.removeEventListener("change", update));
  return isPhone;
}
