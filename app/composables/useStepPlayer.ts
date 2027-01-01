/** Plays steps of equal length, one after the other. */
export function useStepPlayer(stepCount: number, stepTime: number, { step: firstStep, offset }: { step: number; offset: number }) {
  const total = stepCount * stepTime;
  const time = ref(firstStep * stepTime + offset);
  const isPlaying = ref(false);
  const stopAt = ref(total - 1);
  const stepIndex = computed(() => Math.min(stepCount - 1, Math.floor(time.value / stepTime)));

  const loop = useAnimationLoop((elapsed) => {
    time.value = Math.min(stopAt.value, time.value + elapsed);
    if (time.value >= stopAt.value) pause();
  });
  function pause() {
    loop.stop();
    isPlaying.value = false;
  }
  function play(from: number, until = total - 1) {
    time.value = from;
    stopAt.value = until;
    isPlaying.value = true;
    loop.start();
  }
  function goToStep(index: number) {
    const start = ((index + stepCount) % stepCount) * stepTime;
    const end = start + stepTime - 1;
    if (!prefersReducedMotion()) return play(start, end);
    pause();
    time.value = end;
  }

  return proxyRefs({
    time,
    isPlaying,
    stepIndex,
    progress: computed(() => time.value / total),
    goToStep,
    next: () => goToStep(stepIndex.value + 1),
    previous: () => goToStep(Math.max(0, stepIndex.value - 1)),
    toggle: () => (isPlaying.value ? pause() : play(time.value >= total - 2 ? 0 : time.value)),
  });
}
