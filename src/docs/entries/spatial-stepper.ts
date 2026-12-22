import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  slug: "spatial-stepper",
  title: "Spatial Stepper",
  file: "spatial-stepper",
  section: "Navigation",
  order: 40,
  short: "3D stepper: where you are in a task of several steps, in a row or, in a narrow place, in a column.",
  card: {
    what: "Numbered discs on a line; a finished step takes you back.",
    props: "label, steps, step, onStepChange",
  },
  dependencies: ["three", "@react-three/fiber"],
  description:
    "3D twin of Stepper: discs on a line, green up to where you are. From 32rem of width the steps stand in a row, below that under each other. With onStepChange a finished step is a button.",
  examples: [{ id: "spatial-stepper-demo", description: "An order. Turn on the narrow place, and press a finished step to go back." }],
  usage: `import { SpatialStepper } from "@goozz-ui/ui/spatial"

<SpatialStepper label="Order" step={1} steps={[{ title: "Basket" }, { title: "Delivery" }, { title: "Payment" }]} />`,
  props: [
    { name: "label", type: "string", default: "required", description: "The accessible name of the list of steps." },
    { name: "steps", type: "{ title: string, description?: string }[]", default: "required", description: "The steps in order." },
    { name: "step", type: "number", default: "required", description: "The current one, from 0. Give steps.length when all are done." },
    { name: "onStepChange", type: "(step: number) => void", default: "", description: "Makes the finished steps buttons that go back." },
    { name: "labels", type: "{ done }", default: "done", description: "Said after a finished step." },
    { name: "width", type: "number", default: "2", description: "Width in metres when `box` does not place it. A row from 512 design px (1.92 m)." },
    { name: "box / lift / position / rotation / scale", type: "", default: "", description: "As on every Spatial control." },
    { name: "material", type: '"plastic" | "glass"', default: "inherits data-material", description: "Tactile plastic or Liquid Glass." },
  ],
  notes: [
    "The mirror is a list: each step is an item, the current one says aria-current=\"step\", and a finished one says done.",
    "The title and the line under it are text in the scene, so they are plain strings.",
  ],
};
