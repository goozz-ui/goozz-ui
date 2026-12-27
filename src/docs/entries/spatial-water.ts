import type { ComponentDoc } from "../content";
export const doc: ComponentDoc = {
  slug: "spatial-water",
  file: "spatial-water",
  title: "Spatial Water",
  section: "Props & camera",
  order: 36,
  short: "Illustrated water for a miniature scene: pale shallows, deep blue further out, light on the bed and foam on the shore.",
  card: {
    what: "Illustrated water with shallows and foam round the shores you name.",
    props: "shores, radius, reach, shallow, deep, t",
  },
  dependencies: ["three", "@react-three/fiber"],
  description:
    "Lay a round sheet of water under an island, a pier or a few rocks. Name what stands in it as circles, and the shallows, the foam and the light on the bed follow them.",
  examples: [
    {
      id: "spatial-water-demo",
      description: "Two islands and a rock. Move the small island and the shallows and foam go with it.",
    },
  ],
  usage: `import { SpatialWater, SpatialWorld } from "@goozz-ui/ui/spatial"

<SpatialWorld>
  {/* an island of 1.2 m in the middle, and a rock */}
  <SpatialWater shores={[[0, 0, 1.2], [2.1, 0.4, 0.2]]} />
</SpatialWorld>`,
  props: [
    { name: "shores", type: "[x, z, radius][]", default: "[]", description: "Circles that stand in the water, in metres from its middle. The widest 16 are drawn." },
    { name: "radius", type: "number", default: "6", description: "Metres from the middle to where the water has faded into the background." },
    { name: "reach", type: "number", default: "1.5", description: "Metres from a shore to the deep." },
    { name: "position", type: "[x, y, z]", default: "[0, 0, 0]", description: "Where the middle of the surface lies." },
    { name: "shallow, deep", type: "string", default: "from the palette", description: "Hex colours of the shore and of the deep." },
    { name: "t", type: "number", default: "", description: "Seconds, for a fixed frame. Follows the nearest SpatialClock, then the live clock, when omitted." },
  ],
  notes: [
    "It is one mesh with no depth pass, so it also runs in VR and AR. It does not reflect or refract the scene, and it takes no shadows.",
    "The water holds still under reduced motion and when the world's comfort setting is on.",
  ],
};
