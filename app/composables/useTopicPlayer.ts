import { easeInOut } from "@/lib/math";
import { pointAlong } from "@/lib/svg-path";
import type { Topic, TopicScene, TopicStep } from "@/topics/types";

const MOVE_TIME = 1500;
const REST_TIME = 900;
const READING_TIME = 2600;
/** A lost packet stops at this share of its way. */
const LOST_AT = 0.62;

const stepLength = ({ moves }: TopicStep) => (moves.length ? moves.length * MOVE_TIME + REST_TIME : READING_TIME);

/** Plays the steps of a topic. The drawing arrives separately, after the page. */
export function useTopicPlayer(topic: Topic) {
  const { data: scene, status, refresh } = useLazyFetch<TopicScene>(`/scenes/${topic.slug}.json`, { server: false, key: `scene-${topic.slug}` });

  const stepIndex = ref(0);
  const time = ref(0);
  const isPlaying = ref(false);
  const lastStep = topic.steps.length - 1;
  const step = computed(() => topic.steps[stepIndex.value]!);

  const loop = useAnimationLoop((elapsed) => {
    const length = stepLength(step.value);
    if (time.value + elapsed < length) time.value += elapsed;
    else if (stepIndex.value < lastStep) {
      stepIndex.value++;
      time.value = 0;
    } else {
      time.value = length;
      pause();
    }
  });

  function pause() {
    loop.stop();
    isPlaying.value = false;
  }
  function play() {
    isPlaying.value = true;
    loop.start();
  }
  function goToStep(index: number) {
    const count = topic.steps.length;
    pause();
    stepIndex.value = (index + count) % count;
    if (prefersReducedMotion()) time.value = stepLength(step.value);
    else {
      time.value = 0;
      play();
    }
  }
  function toggle() {
    const isFinished = stepIndex.value === lastStep && time.value >= stepLength(step.value);
    if (isPlaying.value) pause();
    else if (isFinished || prefersReducedMotion()) goToStep(stepIndex.value + 1);
    else play();
  }

  const moveIndex = computed(() => Math.min(step.value.moves.length - 1, Math.floor(time.value / MOVE_TIME)));
  const packet = computed(() => {
    const move = step.value.moves[moveIndex.value];
    if (!move || !scene.value) return null;
    const { routes } = scene.value;
    const roads = move.path.slice(1).flatMap((stop, index) => routes[`${move.path[index]}>${stop}`] ?? []);
    if (!roads.length) return null;
    const progress = Math.min(1, time.value / MOVE_TIME - moveIndex.value);
    const isLost = move.tone === "lost";
    const point = pointAlong(roads, easeInOut(progress) * (isLost ? LOST_AT : 1));
    return { ...point, tone: move.tone, route: roads.join(""), label: isLost && progress > 0.9 ? `${move.label}, stopped` : move.label };
  });

  return proxyRefs({
    topic,
    scene,
    hasFailed: computed(() => status.value === "error"),
    reload: () => refresh(),
    stepIndex,
    step,
    isPlaying,
    moveIndex,
    packet,
    /** How far a step has played, from 0 to 1. */
    progressOf: (index: number) => (index < stepIndex.value ? 1 : index > stepIndex.value ? 0 : Math.min(1, time.value / stepLength(step.value))),
    hasStarted: (index: number, move: number) => index < stepIndex.value || (index === stepIndex.value && time.value >= move * MOVE_TIME),
    nameOf: (object: string) => scene.value?.labels.find(({ id }) => id === object)?.text ?? "",
    goToStep,
    next: () => goToStep(stepIndex.value + 1),
    previous: () => goToStep(stepIndex.value - 1),
    toggle,
  });
}

export type TopicPlayer = ReturnType<typeof useTopicPlayer>;
