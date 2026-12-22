# Spatial Rating

3D twin of Rating: stars that are a radio group. Point at one to light up to it, press it or use the arrow keys to pick it. With readOnly it is one picture with part-filled stars.

Docs: https://www.goozz.io/docs/components/spatial-rating/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/spatial-rating`

### Usage

```tsx
import { SpatialRating } from "@goozz-ui/ui/spatial"

<SpatialRating label="Rate the soup" onValueChange={(score) => save(score)} />
<SpatialRating readOnly label="Soup" value={4.3} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| label | `string` | `required` | The accessible name of the rating. |
| value / defaultValue | `number` | `0` | The score. 0 is not rated. |
| onValueChange | `(value: number) => void` | – | Called when a star is picked. |
| max | `number` | `5` | How many stars. |
| readOnly | `boolean` | `false` | Shows a score nobody can change here. |
| disabled | `boolean` | `false` | Dimmed, and picks nothing. |
| labels | `{ score }` | `3 of 5` | The name of one score. |
| sound | `boolean` | `true` | A cue on a pick, inside GoozzSoundProvider. |
| box / lift / position / rotation / scale | `` | – | As on every Spatial control. |
| material | `"plastic" \| "glass"` | `inherits data-material` | Tactile plastic or Liquid Glass. |

The stars have no face of their own, as in 2D: under both materials they stand on what is behind them.

### Example

```tsx
import * as React from "react";
import { SpatialRating, SpatialText } from "@/spatial";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";

export default function SpatialRatingDemo() {
  const [score, setScore] = React.useState(0);
  const [disabled, setDisabled] = React.useState(false);
  return (
    <SpatialDemoFrame
      toggles={[{ id: "disabled", label: "Disabled", checked: disabled, onChange: setDisabled }]}
      status={score ? `You gave it ${score} of 5` : "Pick a star"}
      camera={{ position: [0, 0.22, 2], fov: 38 }}
      target={[0, 0.22, 0]}
      orbit={{ minDistance: 0.6, maxDistance: 4.8 }}
    >
      <GoozzConsole />
      <SpatialText position={[0, 0.55, 0.04]}>Rate the pumpkin soup</SpatialText>
      <SpatialRating id="demo-rating" label="Rate the pumpkin soup" value={score} onValueChange={setScore} disabled={disabled} position={[0, 0.34, 0.04]} />
      <SpatialText position={[0, 0.12, 0.04]} tone="muted" variant="small">The village average: 4.3 of 5</SpatialText>
      <SpatialRating id="demo-rating-average" label="Pumpkin soup" value={4.3} readOnly position={[0, -0.04, 0.04]} />
    </SpatialDemoFrame>
  );
}
```

### Source (spatial/components/spatial-rating.tsx)

```tsx
// The kit's rating (.gz-rating in components.css, src/components/ui/rating.tsx) in depth: stars that are a radio
// group, or with `readOnly` one picture with part-filled stars. The stars are the kit's own Star icon.
import * as React from "react";
import { Star } from "@goozz-ui/icons";
import { SpatialIcon } from "../icon";
import { useSpatialControl, useSpatialGroup, useSpatialNote } from "../input";
import { resolveSpatialKeyframes, type GoozzSpatialMaterial } from "../material";
import { SpatialDimContext } from "../materials";
import { SpatialPoseGroup } from "../pose-group";
import { RATING, RATING_SCORE, ratingLanded, ratingName, ratingPart } from "../rating-state";
import { SpatialScaleGroup } from "../scale-group";
import { useSpatialValue } from "../state";
import { offsetFrame, SpatialSurface, SpatialSurfaceFrameContext, useSpatialFrame, useSpatialPlacement, type SpatialBox } from "../surface";
import { useGoozzSpatialTheme } from "../theme";
import { useSpatialPose } from "../use-motion";

export type SpatialRatingProps = {
  id?: string;
  /** The accessible name of the rating. */
  label: string;
  /** 0 is not rated. A read-only rating takes parts of a star too. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** How many stars. Default 5. */
  max?: number;
  /** Shows a score nobody can change here. */
  readOnly?: boolean;
  disabled?: boolean;
  /** Built-in strings: the name of one score. */
  labels?: { score?: (value: number, max: number) => string };
  sound?: boolean;
  box?: SpatialBox;
  lift?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  material?: GoozzSpatialMaterial;
};

// One element each, held: SpatialIcon draws an icon again when it is given another one.
const EMPTY = <Star size={16} tint={false} strokeWidth={RATING.stroke} fill="var(--gz-surface-sunken)" />;
const HOVERED = <Star size={16} tint={false} strokeWidth={RATING.stroke} fill={RATING.tint} />;

/** The lit part of a star: the same star, its box cut off at `part` of its width. */
function Lit({ part, at, color }: { part: number; at: { x: number; y: number }; color: string }) {
  const icon = React.useMemo(
    () => <Star size={16} tint={false} strokeWidth={RATING.stroke} fill="var(--gz-reward)" viewBox={`0 0 ${24 * part} 24`} preserveAspectRatio="none" />,
    [part],
  );
  if (part <= 0) return null;
  const width = RATING.star * part;
  return <SpatialIcon icon={icon} size={width} height={RATING.star} color={color} at={{ x: at.x - (RATING.star - width) / 2, y: at.y }} lift={2} />;
}

/** The empty star and what is lit of it, centred on `at`. */
function Art({ part, at, hovered, material }: { part: number; at: { x: number; y: number }; hovered?: boolean; material?: GoozzSpatialMaterial }) {
  const { colors } = useGoozzSpatialTheme(material);
  return (
    <>
      <SpatialIcon icon={hovered ? HOVERED : EMPTY} size={RATING.star} color={colors.textMuted} at={at} lift={1} material={material} />
      <Lit part={part} at={at} color={colors.outline} />
    </>
  );
}

type PickProps = {
  group: string;
  n: number;
  name: string;
  checked: boolean;
  lit: boolean;
  tinted: boolean;
  /** How long after the pick this star lands, in ms; null when it does not. */
  lands: number | null;
  take: number;
  box: SpatialBox;
  disabled: boolean;
  sound: boolean;
  material?: GoozzSpatialMaterial;
  onPick: (n: number) => void;
  onHover: (n: number, on: boolean) => void;
};

function Pick({ group, n, name, checked, lit, tinted, lands, take, box, disabled, sound, material, onPick, onHover }: PickProps) {
  const frame = useSpatialFrame();
  const { tokens, px } = useGoozzSpatialTheme(material);
  const { state, pointerHandlers } = useSpatialControl({ id: `${group}-${n}`, label: name, role: "radio", checked, group, disabled, sound, onPress: () => onPick(n) });
  const hovered = state.phase !== "idle";
  React.useEffect(() => onHover(n, hovered), [hovered]);
  const squish = useSpatialPose(
    lands === null ? null : { ...resolveSpatialKeyframes("squish", tokens), delayMs: lands, fill: "backwards" },
    take,
    lands !== null,
  );
  if (!frame) return null;
  const at = frame.place(box);
  const centre = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  return (
    <group position={at}>
      <SpatialSurface
        size={[box.width * px(1), box.height * px(1)]}
        tone="surface"
        finish="none"
        relief="flat"
        depth={0}
        band={0}
        border={0}
        radius={tokens.radius.sm}
        animate={false}
        focus={state.focused}
        handlers={pointerHandlers}
        hitPadding={0}
        material={material}
      />
      <SpatialScaleGroup to={state.phase === "pressed" ? RATING.pressed : 1} durationMs={tokens.motion.fast} ease={tokens.motion.easeBounce}>
        <SpatialPoseGroup pose={squish}>
          <SpatialSurfaceFrameContext.Provider value={offsetFrame(frame, at)}>
            <Art part={lit ? 1 : 0} at={centre} hovered={tinted} material={material} />
          </SpatialSurfaceFrameContext.Provider>
        </SpatialPoseGroup>
      </SpatialScaleGroup>
    </group>
  );
}

/** The score as one picture: a node of role img and the stars, part-filled. */
function ReadOnly({ id, name, value, stars, material }: { id: string; name: string; value: number; stars: number[]; material?: GoozzSpatialMaterial }) {
  useSpatialNote(id, "img", name);
  return stars.map((n) => <Art key={n} part={ratingPart(value, n)} at={{ x: (n - 0.5) * RATING.star, y: RATING.star / 2 }} material={material} />);
}

function Choice({ id, label, value, stars, max, score, disabled, sound, material, onPick }: { id: string; label: string; value: number; stars: number[]; max: number; score: (value: number, max: number) => string; disabled: boolean; sound: boolean; material?: GoozzSpatialMaterial; onPick: (n: number) => void }) {
  const { tokens } = useGoozzSpatialTheme(material);
  const [hover, setHover] = React.useState(0);
  // The stars above the old score land one after another; going down is immediate.
  const [moved, setMoved] = React.useState({ from: max, take: 0 });
  useSpatialGroup(id, label, "radiogroup", disabled);
  return stars.map((n) => (
    <Pick
      key={n}
      group={id}
      n={n}
      name={score(n, max)}
      checked={n === value}
      lit={n <= value}
      tinted={!disabled && n <= hover}
      lands={ratingLanded(n, value, moved.from) ? (n - moved.from - 1) * tokens.motion.stagger : null}
      take={moved.take}
      box={{ x: (n - 1) * RATING.pick, y: 0, width: RATING.pick, height: tokens.size.touch }}
      disabled={disabled}
      sound={sound}
      material={material}
      onHover={(k, on) => setHover((last) => (on ? k : last === k ? 0 : last))}
      onPick={(next) => {
        if (next === value) return;
        setMoved((last) => ({ from: value, take: last.take + 1 }));
        onPick(next);
      }}
    />
  ));
}

/** A score in stars: pick one with a press or the arrow keys, or show an average with `readOnly`. */
function SpatialRating({ id, label, value: valueProp, defaultValue = 0, onValueChange, max = 5, readOnly = false, disabled = false, labels, sound = true, box, lift = 0, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, material }: SpatialRatingProps) {
  const autoId = React.useId();
  const controlId = id ?? `spatial-rating-${autoId}`;
  const { tokens, px } = useGoozzSpatialTheme(material);
  const [value, setValue] = useSpatialValue(valueProp, defaultValue, onValueChange);
  const placed = useSpatialPlacement(box, lift, position, px(1));
  const score = labels?.score ?? RATING_SCORE;
  const stars = Array.from({ length: max }, (_, i) => i + 1);
  const width = max * (readOnly ? RATING.star : RATING.pick);
  const height = readOnly ? RATING.star : tokens.size.touch;
  return (
    <group position={placed.at} rotation={rotation} scale={scale} name={controlId} userData={{ spatialLabel: label }}>
      <SpatialSurface size={[width * px(1), height * px(1)]} tone="surface" finish="none" relief="flat" depth={0} band={0} border={0} radius={0} animate={false} material={material}>
        <SpatialDimContext.Provider value={disabled ? RATING.disabled : 1}>
          {readOnly ? (
            <ReadOnly id={controlId} name={ratingName(label, score(value, max))} value={value} stars={stars} material={material} />
          ) : (
            <Choice id={controlId} label={label} value={value} stars={stars} max={max} score={score} disabled={disabled} sound={sound} material={material} onPick={setValue} />
          )}
        </SpatialDimContext.Provider>
      </SpatialSurface>
    </group>
  );
}

export { SpatialRating };
```

npm: `import { SpatialRating } from "@goozz-ui/ui/spatial"` (after `npm install @goozz-ui/ui three @react-three/fiber @react-three/xr`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
