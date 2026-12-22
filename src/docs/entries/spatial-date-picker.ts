import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  slug: "spatial-date-picker",
  title: "Spatial Date Picker",
  file: "spatial-date-picker",
  section: "Forms",
  order: 94,
  short: "3D date picker: the calendar on a floating board under a trigger that shows the day or the range.",
  card: {
    what: "Opens on the picked day; closes when the day or the range is complete.",
    props: "label, mode, selected, onSelect",
  },
  dependencies: ["three", "@react-three/fiber"],
  description:
    "3D twin of Date Picker: a trigger with the select's face that opens a Spatial Calendar, for one day or a range.",
  examples: [{ id: "spatial-date-picker-demo", description: "One day with Sundays off, and a range." }],
  usage: `import { SpatialDatePicker } from "@goozz-ui/ui/spatial"

<SpatialDatePicker label="Sowing day" selected={day} onSelect={setDay} />`,
  props: [
    { name: "label", type: "string", default: "required", description: "The accessible name of the trigger and its board. The picked day is its description." },
    { name: "mode", type: "\"single\" | \"range\"", default: "\"single\"", description: "One day, or a from–to range." },
    { name: "selected / defaultSelected / onSelect", type: "as on Spatial Calendar", default: "", description: "The picked day or range. Press the picked day again to clear it." },
    { name: "disabledDays", type: "(day: Date) => boolean", default: "", description: "Return true to turn a day off. disabled turns off the whole picker." },
    { name: "placeholder", type: "string", default: "\"Pick a date\"", description: "Shown while no day is picked." },
    { name: "month / defaultMonth / onMonthChange / marked / weekStartsOn / locale", type: "", default: "", description: "Passed on to the calendar." },
    { name: "width / height", type: "number", default: "1.44 / 0.18", description: "Size of the trigger in metres when `box` does not place it." },
    { name: "box / lift / position / rotation / scale", type: "", default: "", description: "As on every Spatial control." },
    { name: "material", type: "\"plastic\" | \"glass\"", default: "inherits data-material", description: "Tactile plastic or Liquid Glass." },
  ],
  notes: [
    "The board takes its month buttons' names from Spatial Calendar, in English; there is no labels prop.",
    "There is no name prop: a scene has no HTML form to send.",
  ],
};
