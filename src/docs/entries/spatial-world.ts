import type { ComponentDoc } from "../content";
export const doc: ComponentDoc = {
  slug: "spatial-world",
  file: "spatial-world",
  title: "Spatial World",
  section: "Props & camera",
  order: 35,
  short:
    "Compose a miniature 3D scene with lighting, weather, camera presets and optional XR entry.",
  card: {
    what: "A miniature world with a desktop orbit and optional VR or AR entry.",
    props: "preset, material, camera, mood, weather, quality, time",
  },
  dependencies: ["three", "@react-three/fiber", "@react-three/xr"],
  description:
    "Build a miniature world from a preset or supply your own meshes. SpatialStage owns the canvas, accessible control mirror and optional XR session. SpatialWorld and SpatialDiorama run inside an existing canvas. The demos share the docs XR host.",
  examples: [
    {
      id: "spatial-world-demo",
      description:
        "Orbit the cottage, visit Paper Kingdom and drag the block or teacup across the table. The move buttons offer a keyboard alternative.",
    },
    {
      id: "spatial-follow-demo",
      title: "A camera that follows",
      description:
        "The camera and the shadows stay with the walker as it turns.",
    },
  ],
  usage: `import { SpatialStage, SpatialDiorama } from "@goozz-ui/ui/spatial"

<SpatialStage mode="auto">
  <SpatialDiorama preset="forest-cottage" mood="golden-hour" weather="leaves" />
</SpatialStage>`,
  props: [
    {
      name: "preset",
      type: "forest-cottage | paper-kingdom | toy-workshop | tea-room",
      default: "",
      description:
        "SpatialDiorama defaults to the cottage. Omit on SpatialWorld for an empty stage with lighting.",
    },
    {
      name: "camera",
      type: "orbit | slow-orbit | cinematic | isometric | follow | false",
      default: "orbit",
      description:
        "Disable for an external camera. Isometric uses a perspective lens at an isometric angle. With follow and a target ref, the camera stays behind the object as it moves and turns.",
    },
    {
      name: "target",
      type: "[x, y, z] | RefObject<Object3D>",
      default: "",
      description:
        "What the camera and the shadows stay round. A ref follows a moving object. SpatialCamera also takes distance, height and damping for the follow view.",
    },
    {
      name: "reach",
      type: "number",
      default: "2.4",
      description:
        "Metres round the target that cast and take shadows. The fog moves out with it. A wider reach spreads the same shadow map thinner. SpatialEnvironment takes fog={[near, far]} to set the fog alone.",
    },
    {
      name: "teleport",
      type: "boolean | number",
      default: "false",
      description:
        "SpatialStage, in VR: point a controller at the floor and select to stand there. A number is how far from the middle one may go, in metres. True is 6.",
    },
    {
      name: "material",
      type: "paper | clay | stone | plastic | metal | fabric | glass | wood",
      default: "clay",
      description:
        "Default SpatialSurface finish. Explicit part finishes override it.",
    },
    {
      name: "weather",
      type: "leaves | snow | rain | fireflies | burst | none",
      default: "none",
      description:
        "Instanced field. Set time in seconds to seek, or use SpatialWeather with seed and at.",
    },
    {
      name: "mood",
      type: "morning | golden-hour | moonlight",
      default: "morning",
      description:
        "Palette lighting, fog and shadows: a low warm sun, and shade the colour of the sky. A dark palette is always a night scene. Enable shadows on a custom canvas.",
    },
    {
      name: "quality",
      type: "low | balanced | high",
      default: "balanced",
      description:
        "Caps geometry, particles, shadows and adaptive pixel ratio. Small screens and immersive sessions use low.",
    },
    {
      name: "mode",
      type: "desktop | vr | ar | auto",
      default: "auto",
      description:
        "SpatialStage offers supported entry buttons. In AR aim at a tracked surface and select to place. Select again to reposition.",
    },
    {
      name: "comfort",
      type: "boolean",
      default: "",
      description:
        "Freeze automatic motion. Defaults on in immersive sessions. Pass time for deterministic desktop frames.",
    },
  ],
  notes: [
    "The cottage and the castle stand in Spatial Water. SpatialEnvironment sets the canvas to neutral tone mapping, which keeps the palette's soft colours as they are, and puts yours back when it unmounts.",
    "SpatialStage requires a secure WebXR context and a user gesture to enter XR. The desktop canvas remains available when XR is unavailable. Test on your target headset.",
    "Use SpatialGrab with a controlled position and onMove to drag on a horizontal plane. Supply a keyboard alternative. SpatialBillboard faces the camera.",
    "Wrap SpatialModel in Suspense while loading a GLB. Its optional material replaces PBR response and retains base colour and texture.",
  ],
};
