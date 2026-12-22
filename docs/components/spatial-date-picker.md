# Spatial Date Picker

3D twin of Date Picker: a trigger with the select's face that opens a Spatial Calendar, for one day or a range.

Docs: https://www.goozz.io/docs/components/spatial-date-picker/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/spatial-date-picker`

### Usage

```tsx
import { SpatialDatePicker } from "@goozz-ui/ui/spatial"

<SpatialDatePicker label="Sowing day" selected={day} onSelect={setDay} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| label | `string` | `required` | The accessible name of the trigger and its board. The picked day is its description. |
| mode | `"single" \| "range"` | `"single"` | One day, or a from–to range. |
| selected / defaultSelected / onSelect | `as on Spatial Calendar` | – | The picked day or range. Press the picked day again to clear it. |
| disabledDays | `(day: Date) => boolean` | – | Return true to turn a day off. disabled turns off the whole picker. |
| placeholder | `string` | `"Pick a date"` | Shown while no day is picked. |
| month / defaultMonth / onMonthChange / marked / weekStartsOn / locale / labels | `` | – | Passed on to the calendar. |
| width / height | `number` | `1.44 / 0.18` | Size of the trigger in metres when `box` does not place it. |
| box / lift / position / rotation / scale | `` | – | As on every Spatial control. |
| material | `"plastic" \| "glass"` | `inherits data-material` | Tactile plastic or Liquid Glass. |

There is no name prop: a scene has no HTML form to send.

### Example

```tsx
import * as React from "react";
import { SpatialDatePicker, SpatialFormField } from "@/spatial";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";

export default function SpatialDatePickerDemo() {
  const [disabled, setDisabled] = React.useState(false);
  const [day, setDay] = React.useState<Date | undefined>();
  return (
    <SpatialDemoFrame
      toggles={[{ id: "disabled", label: "Disabled", checked: disabled, onChange: setDisabled }]}
      status={`Sowing day: ${day ? day.toDateString() : "none"}`}
      camera={{ position: [0.16, 0.24, 2.1], fov: 38 }}
      target={[0, 0.22, 0]}
      orbit={{ minDistance: 0.7, maxDistance: 4.8 }}
    >
      <GoozzConsole />
      <SpatialFormField label="Sowing day" description="Sundays are off." disabled={disabled} position={[0, 0.5, 0.03]}>
        <SpatialDatePicker id="demo-day" label="Sowing day" selected={day} onSelect={setDay} disabledDays={(d) => d.getDay() === 0} />
      </SpatialFormField>
      <SpatialDatePicker id="demo-range" label="Harvest week" mode="range" placeholder="Pick the harvest week" disabled={disabled} position={[0, 0.08, 0.03]} />
    </SpatialDemoFrame>
  );
}
```

### Source (spatial/components/spatial-date-picker.tsx)

```tsx
// The kit's date picker (.gz-datepicker, drawn in 2D by src/components/ui/date-picker.tsx): a trigger with the
// select's face (.gz-select) and the calendar icon, and SpatialCalendar as the board under it. The board is a
// floating layer of the menu's kind (side bottom, align start, no arrow) with no room of its own, the calendar
// standing whole on it. A day, or the end of a range, closes it.
import * as React from "react";
import * as THREE from "three";
import { Calendar as CalendarIcon } from "@goozz-ui/icons";
import type { CalendarLabels } from "@/components/ui/calendar";
import { calendarBoardSize, calendarKey, type CalendarDateRange } from "../calendar-state";
import { cssPx } from "../css";
import { DATE_PICKER, datePickerText } from "../date-picker-state";
import { FIELD } from "../field";
import { SpatialIcon } from "../icon";
import { SpatialTriggerDescribedContext, useOptionalSpatialContext, useSpatialControl, useSpatialNote } from "../input";
import { SpatialLayer, useSpatialLayerSpace } from "../layer";
import { ellipsize } from "../layout";
import type { SpatialFeedback, SpatialSurfaceState } from "../material";
import { mirrorLayerDom, mirrorNoteDom } from "../mirror-state";
import { paintSelectTriggerFace } from "../select-paint";
import { SELECT } from "../select-state";
import { SPATIAL_PLANE_GAP, spatialBorderPx, SpatialSurface, useSpatialFrame, useSpatialPlacement, type SpatialBox, type SpatialSurfaceHandlers } from "../surface";
import { SpatialText, useSpatialMeasure } from "../text";
import { useGoozzSpatialTheme, type GoozzSpatialMaterial } from "../theme";
import { SpatialCalendar } from "./spatial-calendar";

/** The calendar whole on its board, drawn smaller where the view is not tall enough for the board (the layer stops it there). */
function Fit({ height, border, onFit, children }: { height: number; border: number; onFit: (scale: number) => void; children: React.ReactNode }) {
  const space = useSpatialLayerSpace();
  const scale = space ? Math.min(1, (space.height + 2 * border) / height) : 1;
  React.useLayoutEffect(() => onFit(scale), [onFit, scale]);
  return (
    <group position={[0, 0, SPATIAL_PLANE_GAP]} scale={scale}>
      {children}
    </group>
  );
}

type Common = {
  id?: string;
  /** The accessible name of the trigger and of the board. */
  label: string;
  /** Shown while no day is picked. */
  placeholder?: string;
  /** Return true to turn a day off. `disabled` turns the whole picker off. */
  disabledDays?: (day: Date) => boolean;
  disabled?: boolean;
  invalid?: boolean;
  /** Accepted for SpatialFormField; a button has no aria-required. */
  required?: boolean;
  month?: Date;
  defaultMonth?: Date;
  onMonthChange?: (month: Date) => void;
  marked?: Date[];
  weekStartsOn?: 0 | 1;
  locale?: string;
  /** Built-in strings of the calendar, for other languages. */
  labels?: Partial<CalendarLabels>;
  material?: GoozzSpatialMaterial;
  box?: SpatialBox;
  lift?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  /** Size of the trigger in metres when `box` does not place it. Default: 384 by 48px. */
  width?: number;
  height?: number;
};

export type SpatialDatePickerProps = Common &
  (
    | { mode?: "single"; selected?: Date; defaultSelected?: Date; onSelect?: (day: Date | undefined) => void }
    | { mode: "range"; selected?: CalendarDateRange; defaultSelected?: CalendarDateRange; onSelect?: (range: CalendarDateRange) => void }
  );

type Picked = Date | CalendarDateRange | undefined;

type TriggerProps = { id: string; label: string; text: string; empty: boolean; open: boolean; layer: string; disabled: boolean; invalid?: boolean; size: [number, number]; at: [number, number, number]; rotation: [number, number, number]; scale: number; material?: GoozzSpatialMaterial; anchor: React.Ref<THREE.Group>; onPress: () => void };

/** The value on the trigger's face at the left, the calendar at the right. */
function Face({ text, empty, material }: { text: string; empty: boolean; material?: GoozzSpatialMaterial }) {
  const frame = useSpatialFrame();
  const { tokens, colors } = useGoozzSpatialTheme(material);
  const measure = useSpatialMeasure();
  const icon = React.useMemo(() => <CalendarIcon tint={false} aria-hidden />, []);
  if (!frame) return null;
  const left = tokens.space["4"];
  const right = tokens.space["3"];
  const room = Math.max(0, frame.width - left - right - DATE_PICKER.icon - tokens.space["2"]);
  return (
    <>
      <SpatialText variant="label" tone={empty ? "muted" : "auto"} material={material} box={{ x: left, y: frame.height / 2 }}>
        {ellipsize(text, room, (word) => measure(word, "label").width)}
      </SpatialText>
      <SpatialIcon icon={icon} size={DATE_PICKER.icon} color={empty ? colors.textMuted : colors.text} at={{ x: frame.width - right - DATE_PICKER.icon / 2, y: frame.height / 2 }} lift={1} material={material} />
    </>
  );
}

/** .gz-select as the trigger: raised on its wall, pressed in on the well while the board is open. */
function Trigger({ id, label, text, empty, open, layer, disabled, invalid, size, at, rotation, scale, material, anchor, onPress }: TriggerProps) {
  const { tokens, px, colors } = useGoozzSpatialTheme(material);
  const glass = colors.isGlass;
  const { state, pointerHandlers } = useSpatialControl({ id, label, disabled, haspopup: "dialog", expanded: open, controls: open ? mirrorLayerDom(layer) : undefined, onPress });
  const pressed = !disabled && open;
  const hovered = !disabled && !open && state.phase === "hovered";
  const surface: SpatialSurfaceState = pressed ? "pressed" : hovered ? "hover" : "rest";
  const drop = pressed ? SELECT.openDrop : hovered ? SELECT.restDrop + SELECT.hoverRise : SELECT.restDrop;
  const feedback = React.useMemo<SpatialFeedback>(() => ({ brightness: 1, saturate: 1, scaleX: 1, scaleY: 1, lift: drop }), [drop]);
  const wide = size[0] / px(1);
  const tall = size[1] / px(1);
  const paint = React.useCallback(
    (ctx: CanvasRenderingContext2D, k: number) =>
      paintSelectTriggerFace(ctx, k, {
        width: wide,
        height: tall,
        radius: glass ? tokens.radius.full : tokens.radius.md,
        border: tokens.border.thick,
        face: glass ? null : colors.surface,
        dome: glass ? null : tokens.shadow.plastic,
        light: glass ? null : tokens.shadow.rim,
        well: tokens.shadow.well,
        wall: glass ? null : colors.outline,
        open,
        dashed: disabled,
      }),
    [wide, tall, glass, tokens, colors.surface, colors.outline, open, disabled],
  );
  return (
    <SpatialSurface
      ref={anchor}
      size={size}
      tone="surface"
      state={surface}
      material={material}
      finish={glass ? "plastic" : "none"}
      relief="raised"
      radius={glass ? tokens.radius.full : tokens.radius.md}
      border={tokens.border.thick}
      wall={colors.surfaceWall}
      depth={drop}
      feedback={feedback}
      instantPress={false}
      animate
      invalid={invalid}
      invalidAlpha={FIELD.invalidAlpha}
      opacity={disabled ? SELECT.disabledOpacity : undefined}
      focus={state.focused && !disabled}
      paint={paint}
      handlers={pointerHandlers as SpatialSurfaceHandlers}
      position={at}
      rotation={rotation}
      scale={scale}
      name={id}
    >
      <Face text={text} empty={empty} material={material} />
    </SpatialSurface>
  );
}

/**
 * A SpatialCalendar behind a trigger that shows the picked day or range. It opens with the focus on the day, closes
 * when the choice is complete, and gives the focus back to the trigger.
 */
function SpatialDatePicker(props: SpatialDatePickerProps) {
  const { id, label, placeholder = "Pick a date", disabledDays, disabled = false, invalid, month, defaultMonth, onMonthChange, marked, weekStartsOn, locale, labels, material, box, lift = 0, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, width, height } = props;
  const auto = React.useId();
  const controlId = id ?? `spatial-date-picker-${auto}`;
  const layerId = `${controlId}-board`;
  const calendarId = `${controlId}-calendar`;
  const noteId = `${controlId}-value`;
  const { tokens, px, colors, read } = useGoozzSpatialTheme(material);
  const spatial = useOptionalSpatialContext();
  const outer = React.useContext(SpatialTriggerDescribedContext);
  const placed = useSpatialPlacement(box, lift, position, px(1));
  const size: [number, number] = placed.size ?? [width ?? px(FIELD.width), height ?? px(tokens.size[FIELD.height])];
  const anchor = React.useRef<THREE.Group>(null);
  const [open, setOpen] = React.useState(false);
  const [fit, setFit] = React.useState(1); // how much smaller the view makes the calendar: the board narrows with it
  const [inner, setInner] = React.useState<Picked>(props.defaultSelected);
  const range = props.mode === "range";
  const value: Picked = "selected" in props ? props.selected : inner;
  const from = range ? (value as CalendarDateRange | undefined)?.from : (value as Date | undefined);
  const text = datePickerText(value, range, placeholder, locale);
  useSpatialNote(noteId, "text", text);

  const length = (words: string) => {
    const found = cssPx(words, read);
    if (found === null) throw new Error(`Goozz Spatial: "${words}" cannot be read as a length of the calendar`);
    return found;
  };
  const board = calendarBoardSize(length, colors.isGlass);
  const border = spatialBorderPx("popover", colors.isGlass, tokens);

  /** Closes and gives the focus back to the trigger. */
  const close = () => {
    setOpen(false);
    spatial?.focusMirror(controlId);
  };
  const toggle = () => {
    if (open) return close();
    // The trigger first, so the board knows where the focus came from; then the day, as soon as it is drawn.
    spatial?.focusMirror(controlId);
    setOpen(true);
    spatial?.focusMirror(`${calendarId}-day-${calendarKey(from ?? month ?? defaultMonth ?? new Date())}`);
  };
  const pick = (next: Picked) => {
    setInner(next);
    (props.onSelect as ((next: Picked) => void) | undefined)?.(next);
    spatial?.announce(datePickerText(next, range, placeholder, locale));
    if (range ? (next as CalendarDateRange).to : next) close();
  };

  return (
    <>
      <SpatialTriggerDescribedContext.Provider value={[mirrorNoteDom(noteId), outer].filter(Boolean).join(" ")}>
        <Trigger id={controlId} label={label} text={text} empty={!from} open={open} layer={layerId} disabled={disabled} invalid={invalid} size={size} at={placed.at} rotation={rotation} scale={scale} material={material} anchor={anchor} onPress={toggle} />
      </SpatialTriggerDescribedContext.Provider>
      <SpatialLayer
        kind="menu"
        role="dialog"
        id={layerId}
        anchor={anchor}
        open={open}
        onOpenChange={(next) => {
          // Escape leaves from inside the board; a press outside has its own place for the focus.
          if (!next) document.getElementById(mirrorLayerDom(layerId))?.contains(document.activeElement) ? close() : setOpen(false);
        }}
        // "auto" so that the layer stops the board at the view's edges: it holds the calendar outside its window.
        size={{ width: board.width * fit, height: "auto" }}
        padding={{ top: 0, right: 0, bottom: 0, left: 0 }}
        sideOffset={DATE_PICKER.sideOffset}
        label={label}
        material={material}
        autoFocus={false}
        unscrolledHeight={board.height - 2 * border}
        unscrolled={
          <Fit height={board.height} border={border} onFit={setFit}>
            <SpatialCalendar
              id={calendarId}
              {...({ mode: props.mode ?? "single", selected: value, onSelect: pick } as { mode: "single"; selected?: Date; onSelect: (day: Date | undefined) => void })}
              month={month}
              defaultMonth={defaultMonth}
              onMonthChange={onMonthChange}
              disabled={disabledDays}
              marked={marked}
              weekStartsOn={weekStartsOn}
              locale={locale}
              labels={labels}
              material={material}
              aria-label={label}
            />
          </Fit>
        }
      >
        {null}
      </SpatialLayer>
    </>
  );
}

export { SpatialDatePicker };
```

npm: `import { SpatialDatePicker } from "@goozz-ui/ui/spatial"` (after `npm install @goozz-ui/ui three @react-three/fiber @react-three/xr`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
