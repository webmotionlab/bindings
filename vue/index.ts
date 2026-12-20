import { defineComponent, h, ref, onMounted } from "vue"
import { motion, useReducedMotion } from "motion-v"

export const Disclosure = defineComponent({
  name: "Disclosure",
  props: { label: { type: String, required: true } },
  emits: { change: (open: boolean) => typeof open === "boolean" },
  setup(props, { slots, emit }) {
    return () =>
      h(
        "details",
        {
          onToggle: (event: Event) =>
            emit("change", (event.currentTarget as HTMLDetailsElement).open),
        },
        [h("summary", props.label), slots.default?.()],
      )
  },
})

export const SaveButton = defineComponent({
  name: "SaveButton",
  props: { label: { type: String, default: "Bookmark" } },
  setup(props) {
    const saved = ref(false)
    const reduce = useReducedMotion()
    const mounted = ref(false)
    onMounted(() => {
      mounted.value = true
    })
    return () =>
      h(
        motion.button,
        {
          type: "button",
          "aria-pressed": saved.value,
          "data-motion": !mounted.value || reduce.value ? "reduced" : "full",
          whilePress: { scale: reduce.value ? 1 : 0.94 },
          onClick: () => {
            saved.value = !saved.value
          },
        },
        {
          default: () => [
            h("span", { "aria-hidden": "true" }, saved.value ? "★" : "☆"),
            " " + props.label,
          ],
        },
      )
  },
})
