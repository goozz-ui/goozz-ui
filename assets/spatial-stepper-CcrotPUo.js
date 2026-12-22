var e=`// The kit's stepper (.gz-stepper in components.css, src/components/ui/stepper.tsx) in depth: numbered discs on a
// line, in a row where there is 32rem of width and in a column where there is not.
import * as React from "react";
import { SpatialGlyph } from "../glyph";
import { SpatialGroupContext, useSpatialControl, useSpatialGroup, useSpatialNote } from "../input";
import type { GoozzSpatialMaterial } from "../material";
import { SpatialPaint } from "../paint-plane";
import { SpatialScaleGroup } from "../scale-group";
import { STEPPER, STEPPER_DONE, stepName, stepperLayout, stepState, type StepperStep } from "../stepper-state";
import { SpatialSurface, useSpatialFrame, useSpatialPlacement, type SpatialBox } from "../surface";
import { SpatialText, useSpatialMeasure } from "../text";
import { useGoozzSpatialTheme } from "../theme";

export type SpatialStepperProps = {
  id?: string;
  /** The accessible name of the list of steps. */
  label: string;
  steps: readonly { title: string; description?: string }[];
  /** 0-based index of the current step. Give \`steps.length\` when all are done. */
  step: number;
  /** Makes the finished steps buttons that go back. */
  onStepChange?: (step: number) => void;
  /** Built-in strings. */
  labels?: { done?: string };
  /** Width in metres when \`box\` does not place it. From 32rem (512 design px) the steps stand in a row. Default 2 m. */
  width?: number;
  box?: SpatialBox;
  lift?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  material?: GoozzSpatialMaterial;
};

const TONE = { done: "success", current: "primary", next: "surface" } as const;

/** The line on to the next step: green once its step is done. */
function Line({ box, color }: { box: SpatialBox; color: string }) {
  const frame = useSpatialFrame();
  const paint = React.useCallback(
    (ctx: CanvasRenderingContext2D, k: number) => {
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, box.width * k, box.height * k);
    },
    [color, box.width, box.height],
  );
  if (!frame) return null;
  return (
    <group position={frame.place(box)}>
      <SpatialPaint size={{ width: box.width, height: box.height }} paint={paint} />
    </group>
  );
}

/** A finished step that can be gone back to: a button on the mirror and under the pointer. */
function Back({ id, name, box, onPress, onState, material }: { id: string; name: string; box: SpatialBox; onPress: () => void; onState: (state: { hovered: boolean; pressed: boolean }) => void; material?: GoozzSpatialMaterial }) {
  const frame = useSpatialFrame();
  const { tokens, px } = useGoozzSpatialTheme(material);
  const { state, pointerHandlers } = useSpatialControl({ id, label: name, onPress });
  React.useEffect(() => onState({ hovered: state.phase !== "idle", pressed: state.phase === "pressed" }), [state.phase]);
  React.useEffect(() => () => onState({ hovered: false, pressed: false }), []);
  if (!frame) return null;
  return (
    <group position={frame.place(box)}>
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
    </group>
  );
}

function Said({ id, name }: { id: string; name: string }) {
  useSpatialNote(id, "text", name);
  return null;
}

type StepProps = {
  id: string;
  index: number;
  title: string;
  description?: string;
  step: number;
  place: StepperStep;
  row: boolean;
  heights: { title: { width: number; height: number }; description: number };
  done: string;
  onStepChange?: (step: number) => void;
  material?: GoozzSpatialMaterial;
};

function Step({ id, index, title, description, step, place, row, heights, done, onStepChange, material }: StepProps) {
  const frame = useSpatialFrame();
  const { tokens, px, colors } = useGoozzSpatialTheme(material);
  const [pointer, setPointer] = React.useState({ hovered: false, pressed: false });
  const state = stepState(index, step);
  // The list item on the mirror, which says which step is the current one (aria-current="step").
  const group = useSpatialGroup(id, title, "listitem", false, state === "current" ? "step" : undefined);
  if (!frame) return null;
  const name = stepName(title, state === "done" ? done : null, description);
  const { marker, text, line } = place;
  const at = frame.place(marker, 2);
  const align = row ? "center" : "left";
  const titleY = text.y + heights.title.height / 2;
  const underline = { x: row ? text.x - heights.title.width / 2 : text.x, y: titleY + tokens.font.sizeMd / 2 + STEPPER.underline, width: heights.title.width, height: 1 };
  return (
    <SpatialGroupContext.Provider value={group}>
      {line && <Line box={line} color={state === "done" ? colors.success : colors.outlineSoft} />}
      {state === "done" && onStepChange ? (
        <Back id={\`\${id}-back\`} name={name} box={place.box} onPress={() => onStepChange(index)} onState={setPointer} material={material} />
      ) : (
        <Said id={\`\${id}-said\`} name={name} />
      )}
      <group position={at}>
        <SpatialScaleGroup to={pointer.pressed ? STEPPER.pressed : 1} durationMs={tokens.motion.fast} ease={tokens.motion.easeBounce}>
          <SpatialSurface size={[marker.width * px(1), marker.height * px(1)]} shape="circle" tone={TONE[state]} finish="plain" relief="flat" sheen={false} depth={0} band={0} border={tokens.border.thin} animate={false} material={material}>
            {state === "done" ? (
              <SpatialGlyph glyph="check" size={16} material={material} />
            ) : (
              <SpatialText variant="small" tone={state === "next" ? "muted" : "auto"} align="center" box={{ x: marker.width / 2, y: marker.height / 2 }} material={material}>
                {String(index + 1)}
              </SpatialText>
            )}
          </SpatialSurface>
        </SpatialScaleGroup>
      </group>
      <SpatialText variant="label" tone={state === "next" ? "muted" : "auto"} align={align} maxWidth={text.width} box={{ x: text.x, y: titleY }} lift={1} material={material}>
        {title}
      </SpatialText>
      {description && (
        <SpatialText variant="small" tone="muted" align={align} maxWidth={text.width} box={{ x: text.x, y: text.y + heights.title.height + STEPPER.textGap + heights.description / 2 }} lift={1} material={material}>
          {description}
        </SpatialText>
      )}
      {pointer.hovered && <Line box={underline} color={colors.text} />}
    </SpatialGroupContext.Provider>
  );
}

/** Where you are in a task of several steps. In a narrow place the steps stand under each other. */
function SpatialStepper({ id, label, steps, step, onStepChange, labels, width: metres = 2, box, lift = 0, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, material }: SpatialStepperProps) {
  const autoId = React.useId();
  const listId = id ?? \`spatial-stepper-\${autoId}\`;
  const { tokens, px } = useGoozzSpatialTheme(material);
  const measure = useSpatialMeasure();
  const placed = useSpatialPlacement(box, lift, position, px(1));
  const group = useSpatialGroup(listId, label, "list");
  const width = box?.width ?? metres / px(1);
  const heights: StepProps["heights"][] = [];
  const layout = stepperLayout(
    width,
    steps.length,
    { column: tokens.space["1"], side: tokens.space["2"], row: tokens.space["3"], below: tokens.space["5"] },
    (i, textWidth) => {
      const title = measure(steps[i].title, "label", textWidth);
      const description = steps[i].description ? measure(steps[i].description!, "small", textWidth).height : 0;
      heights[i] = { title, description };
      return { title: title.height, description };
    },
  );
  return (
    <group position={placed.at} rotation={rotation} scale={scale} name={listId} userData={{ spatialLabel: label }}>
      <SpatialSurface size={[width * px(1), layout.height * px(1)]} tone="surface" finish="none" relief="flat" depth={0} band={0} border={0} radius={0} animate={false} material={material}>
        <SpatialGroupContext.Provider value={group}>
          {steps.map((s, i) => (
            <Step
              // A new layout is a new step: a line's plane and a hit box are cut for their size.
              key={\`\${i}-\${layout.row}\`}
              id={\`\${listId}-\${i}\`}
              index={i}
              title={s.title}
              description={s.description}
              step={step}
              place={layout.steps[i]}
              row={layout.row}
              heights={heights[i]}
              done={labels?.done ?? STEPPER_DONE}
              onStepChange={onStepChange}
              material={material}
            />
          ))}
        </SpatialGroupContext.Provider>
      </SpatialSurface>
    </group>
  );
}

export { SpatialStepper };
`;export{e as default};