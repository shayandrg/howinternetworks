/** A frame that took longer than this, such as in a background tab, does not make the picture jump. */
const LONGEST_FRAME = 64;

/** Calls `onFrame` with the milliseconds since the last frame, until stopped or unmounted. */
export function useAnimationLoop(onFrame: (elapsed: number) => void) {
  let request = 0;
  const stop = () => {
    cancelAnimationFrame(request);
    request = 0;
  };
  const start = () => {
    stop();
    let last = performance.now();
    const tick = (now: number) => {
      const elapsed = Math.min(LONGEST_FRAME, Math.max(0, now - last));
      last = now;
      request = requestAnimationFrame(tick);
      onFrame(elapsed);
    };
    request = requestAnimationFrame(tick);
  };
  onBeforeUnmount(stop);
  return { start, stop };
}
