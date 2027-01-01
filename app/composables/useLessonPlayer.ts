import { elapsedMs, isSkipped, isTravelling, locate, messageAt, playableStep, sentMessages, stepIndexAt, totalTime, type WhatIfState } from "@/lessons/clock";
import type { Lesson, WhatIf } from "@/lessons/types";

/** "list" exists on desktop only, and "library" on phones only. Either one falls back to the scene elsewhere. */
export type LessonView = "scene" | "list" | "packet" | "library";

const SPEEDS = [1, 2, 0.5];

/** Plays one lesson: its clock, the message on show, and what the viewer changed about it. */
export function useLessonPlayer(lesson: Lesson) {
  const end = totalTime(lesson);
  const lastStep = lesson.steps.length - 1;

  const view = ref<LessonView>("scene");
  const time = ref(lesson.initialTime);
  const isPlaying = ref(false);
  /** Playing stops here. Without it, the lesson plays to its end. */
  const stopAt = ref<number | null>(null);
  const speed = ref(SPEEDS[0]!);
  const selected = ref<number | null>(null);
  const isSpying = ref(false);
  const whatIf = reactive<WhatIfState>({ cached: false, plain: false });
  const isMounted = ref(false);
  onMounted(() => {
    isMounted.value = true;
  });

  const loop = useAnimationLoop((elapsed) => {
    let next = time.value + elapsed * speed.value;
    const index = stepIndexAt(lesson, next);
    if (index < lastStep && isSkipped(lesson.steps[index]!, whatIf)) next = lesson.steps[index]!.end;
    const stop = stopAt.value ?? end - 1;
    time.value = Math.min(next, stop);
    if (next >= stop) pause();
  });

  function pause() {
    loop.stop();
    isPlaying.value = false;
    stopAt.value = null;
  }

  function play(from: number, until: number | null = null) {
    selected.value = null;
    time.value = from;
    stopAt.value = until;
    isPlaying.value = true;
    loop.start();
  }

  /** Plays a single step, or shows its end to people who asked for less motion. */
  function goToStep(index: number, direction: 1 | -1 = 1) {
    const step = lesson.steps[playableStep(lesson, index, direction, whatIf)]!;
    if (prefersReducedMotion()) {
      pause();
      selected.value = null;
      time.value = step.end - 1;
    } else play(step.start, step.end - 1);
  }

  const stepIndex = computed(() => stepIndexAt(lesson, time.value));
  const sent = computed(() => sentMessages(lesson, whatIf));
  const arrived = computed(() => sent.value.filter((message) => message.end <= time.value));
  const message = computed(() => (selected.value === null ? messageAt(sent.value, time.value) : lesson.messages[selected.value]!));

  const packet = computed(() => {
    if (!isMounted.value) return null;
    const travelling = isTravelling(message.value, time.value) ? message.value : sent.value.findLast((candidate) => isTravelling(candidate, time.value));
    return travelling ? { message: travelling, ...locate(lesson, travelling, time.value) } : null;
  });

  function selectMessage(index: number) {
    pause();
    const target = lesson.messages[index]!;
    time.value = target.start + (target.end - target.start) * (target.lost ? 0.7 : 0.6);
    selected.value = index;
  }

  function selectNeighbour(offset: 1 | -1) {
    const at = sent.value.indexOf(message.value);
    const count = sent.value.length;
    selectMessage(lesson.messages.indexOf(sent.value[(at + offset + count) % count]!));
  }

  return proxyRefs({
    lesson,
    view,
    time,
    isPlaying,
    speed,
    isSpying,
    whatIf,
    stepIndex,
    step: computed(() => lesson.steps[stepIndex.value]!),
    sent,
    arrived,
    message,
    messageIndex: computed(() => lesson.messages.indexOf(message.value)),
    packet,
    progress: computed(() => time.value / end),
    elapsed: computed(() => elapsedMs(lesson, time.value, whatIf)),
    dataMoved: computed(() => arrived.value.reduce((sum, { lost, bytes }) => sum + (lost ? 0 : bytes), 0)),
    isSealed: computed(() => message.value.sealed && !whatIf.plain),

    toggle: () => (isPlaying.value ? pause() : play(time.value >= end - 2 ? 0 : time.value)),
    replay: () => {
      view.value = "scene";
      play(0);
    },
    next: () => goToStep(stepIndex.value < lastStep ? stepIndex.value + 1 : 0),
    previous: () => goToStep(Math.max(0, stepIndex.value - 1), stepIndex.value > 1 ? -1 : 1),
    goToStep,
    selectMessage,
    nextMessage: () => selectNeighbour(1),
    previousMessage: () => selectNeighbour(-1),
    changeSpeed: () => {
      speed.value = SPEEDS[(SPEEDS.indexOf(speed.value) + 1) % SPEEDS.length]!;
    },
    setView: (next: LessonView) => {
      view.value = next;
    },
    setSpying: (on: boolean) => {
      isSpying.value = on;
    },
    setWhatIf: (key: WhatIf, on: boolean) => {
      whatIf[key] = on;
      selected.value = null;
      if (isSkipped(lesson.steps[stepIndex.value]!, whatIf)) goToStep(stepIndex.value);
    },
  });
}

export type LessonPlayer = ReturnType<typeof useLessonPlayer>;
