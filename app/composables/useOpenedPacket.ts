import { dumpRows, groupChanges, illustrate, isStandIn, noteFor, positionText, viewLayers, wrappingSize } from "@/packets/explain";
import { openPacket } from "@/packets/open";
import { number, plural } from "@/lib/format";

/** Room for the fields of one layer on desktop, where the page does not scroll. */
const FIELDS_HEIGHT = 394;
const FIELD_GAP = 4;
const TALLEST_FIELD = 46;
const PHONE_FIELD = 48;

/** The packet view: which link of the road, which layer and which field the viewer looks at. They stay when the message changes. */
export function useOpenedPacket(player: LessonPlayer, { phone = false } = {}) {
  const chosenStop = ref(0);
  const chosenPart = ref({ message: -1, part: 0 });
  const chosenLayer = ref<{ name: string; index: number } | null>(null);
  const chosenField = ref<string | null>(null);

  const index = computed(() => player.messageIndex);
  const plain = computed(() => player.whatIf.plain);
  const stop = computed(() => Math.min(chosenStop.value, openPacket(player.lesson.id, index.value, { plain: plain.value }).stops.length - 1));
  const part = computed(() => (chosenPart.value.message === index.value ? chosenPart.value.part : 0));
  const packet = computed(() => openPacket(player.lesson.id, index.value, { stop: stop.value, part: part.value, plain: plain.value }));

  const layers = computed(() => viewLayers(packet.value, player.isSpying));
  const layerIndex = computed(() => {
    const wanted = chosenLayer.value;
    if (!wanted) return layers.value.length - 1;
    if (layers.value[wanted.index]?.name === wanted.name) return wanted.index;
    const sameName = layers.value.findIndex((layer) => layer.name === wanted.name);
    return sameName < 0 ? layers.value.length - 1 : sameName;
  });
  const layer = computed(() => layers.value[layerIndex.value]!);
  const fields = computed(() => layer.value.rows.flat());
  const field = computed(() => fields.value.find(({ id }) => id === chosenField.value) ?? fields.value.find(({ star }) => star) ?? fields.value[0]!);

  const fieldRows = computed(() => (phone ? layer.value.rows.flatMap((row) => (row.length > 2 ? [row.slice(0, 2), row.slice(2)] : [row])) : layer.value.rows));
  const fieldHeight = computed(() => {
    const rows = layer.value.rows.length;
    return phone ? PHONE_FIELD : Math.min(TALLEST_FIELD, Math.floor((FIELDS_HEIGHT - FIELD_GAP * (rows - 1)) / rows));
  });

  function selectLayer(at: number) {
    chosenLayer.value = { name: layers.value[at]!.name, index: at };
    chosenField.value = null;
  }
  function selectField(id: string, at = layerIndex.value) {
    chosenLayer.value = { name: layers.value[at]!.name, index: at };
    chosenField.value = id;
  }
  const turnPart = (offset: 1 | -1) => {
    const { parts } = packet.value;
    chosenPart.value = { message: index.value, part: (part.value + offset + parts) % parts };
  };

  return proxyRefs({
    packet,
    size: computed(() => number(packet.value.frame.length)),
    part,
    nextPart: () => turnPart(1),
    previousPart: () => turnPart(-1),

    layers,
    layer,
    layerIndex,
    selectLayer,
    wrapping: computed(() => wrappingSize(packet.value)),

    fieldRows,
    fieldHeight,
    field,
    selectField,
    isStandIn,
    /** What a changed field was before. Long values only say that they changed. */
    wasText: (was: string) => (was.length > (phone ? 4 : 12) ? "changed" : `was ${was}`),
    valueText: computed(() => field.value.value),
    boxes: computed(() => illustrate(field.value, packet.value.frame)),
    note: computed(() => noteFor(field.value, player.isSpying)),
    position: computed(() => positionText(field.value)),
    routersText: computed(() => (packet.value.routersPassed ? `${plural(packet.value.routersPassed, "router")} so far, started at 64` : "No router yet, starts at 64")),

    dump: computed(() => dumpRows(packet.value.frame, layers.value)),

    stop,
    selectStop: (at: number) => {
      chosenStop.value = at;
    },
    changes: computed(() =>
      groupChanges(packet.value).map(({ name, changes }) => {
        const at = changes.findIndex(({ fieldId }) => fieldId === field.value.id);
        const next = changes[(at + 1) % changes.length]!;
        return { name, isSelected: at >= 0, showNext: () => selectField(next.fieldId, next.layer) };
      }),
    ),
  });
}

export type OpenedPacketView = ReturnType<typeof useOpenedPacket>;
