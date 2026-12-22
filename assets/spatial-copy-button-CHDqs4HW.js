var e=`// The kit's copy button (src/components/ui/copy-button.tsx: an outline small button, .gz-copy): copies a text and
// says so. Built from the button's parts, since its face holds a glyph that turns into a check.
import * as React from "react";
import { Check, Copy } from "@goozz-ui/icons";
import { BUTTON } from "../button-state";
import { COPY, COPY_LABELS, copyText, type SpatialCopyButtonLabels } from "../copy-button-state";
import { SpatialIcon } from "../icon";
import { useOptionalSpatialContext, useSpatialControl } from "../input";
import type { GoozzSpatialMaterial } from "../material";
import { SpatialScaleGroup } from "../scale-group";
import { offsetFrame, SpatialSurface, SpatialSurfaceFrameContext, useSpatialFrame, useSpatialPlacement, type SpatialBox } from "../surface";
import { SpatialText, useSpatialMeasure } from "../text";
import { useGoozzSpatialTheme } from "../theme";

export type SpatialCopyButtonProps = {
  id?: string;
  /** The text that goes to the clipboard. */
  value: string;
  /** The words beside the icon. Without them the button is an icon named by labels.copy. */
  label?: string;
  /** Built-in strings. */
  labels?: Partial<SpatialCopyButtonLabels>;
  disabled?: boolean;
  sound?: boolean;
  box?: SpatialBox;
  lift?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  material?: GoozzSpatialMaterial;
};

const COPY_ICON = <Copy size={COPY.icon} tint={false} />;
const CHECK_ICON = <Check size={COPY.icon} tint={false} />;

/** The two glyphs in one place: the one shown at full size, the other shrunk away. */
function Glyphs({ copied, x, material }: { copied: boolean; x: number; material?: GoozzSpatialMaterial }) {
  const frame = useSpatialFrame();
  const { tokens } = useGoozzSpatialTheme(material);
  if (!frame) return null;
  const centre = { x, y: frame.height / 2 };
  const at = frame.place({ x: x - COPY.icon / 2, y: centre.y - COPY.icon / 2, width: COPY.icon, height: COPY.icon });
  return (
    <group position={at}>
      <SpatialSurfaceFrameContext.Provider value={offsetFrame(frame, at)}>
        {[false, true].map((check) => (
          <group key={String(check)} visible={check === copied}>
            <SpatialScaleGroup to={check === copied ? 1 : COPY.hidden} durationMs={tokens.motion.base} ease={tokens.motion.easeOut}>
              <SpatialIcon icon={check ? CHECK_ICON : COPY_ICON} size={COPY.icon} at={centre} lift={1} material={material} />
            </SpatialScaleGroup>
          </group>
        ))}
      </SpatialSurfaceFrameContext.Provider>
    </group>
  );
}

/** Copies a text and says so: a check for two seconds, and "Copied" to a screen reader. */
function SpatialCopyButton({ id, value, label, labels, disabled = false, sound = true, box, lift = 0, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, material }: SpatialCopyButtonProps) {
  const L = { ...COPY_LABELS, ...labels };
  const autoId = React.useId();
  const controlId = id ?? \`spatial-copy-\${autoId}\`;
  const { tokens, px, colors } = useGoozzSpatialTheme(material);
  const measure = useSpatialMeasure();
  const spatial = useOptionalSpatialContext();
  const [copy, setCopy] = React.useState<"idle" | "copied" | "failed">("idle");
  React.useEffect(() => {
    if (copy === "idle") return;
    const timer = setTimeout(() => setCopy("idle"), COPY.resetMs);
    return () => clearTimeout(timer);
  }, [copy]);
  const { state, pointerHandlers } = useSpatialControl({
    id: controlId,
    label: label ?? L.copy,
    disabled,
    sound,
    onPress: () =>
      void copyText(typeof navigator === "undefined" ? undefined : navigator.clipboard, value).then((next) => {
        setCopy(next);
        spatial?.announce(L[next]);
      }),
  });
  const placed = useSpatialPlacement(box, lift, position, px(1));
  // .gz-button--sm: 36px tall, --gz-space-3 either side; .gz-button--icon.gz-button--sm: a square.
  const text = label ? measure(label, "label-sm") : null;
  const height = tokens.size.controlSm;
  const width = text ? 2 * BUTTON.padX.sm + COPY.icon + tokens.space["2"] + text.width : height;
  const extent: [number, number] = placed.size ?? [width * px(1), height * px(1)];
  const inside = extent[0] / px(1);
  const start = text ? (inside - (COPY.icon + tokens.space["2"] + text.width)) / 2 : (inside - COPY.icon) / 2;
  const flat = colors.isGlass;
  const pressed = state.phase === "pressed";
  return (
    <SpatialSurface
      size={extent}
      tone="surface"
      state={disabled ? "disabled" : pressed ? "pressed" : state.phase === "hovered" ? "hover" : "rest"}
      material={material}
      animate
      focus={state.focused && !disabled}
      invalid={copy === "failed"}
      depth={flat ? undefined : pressed ? tokens.depth.press : state.phase === "hovered" ? BUTTON.hoverLift.sm : BUTTON.lift.sm}
      radius={flat ? undefined : tokens.radius.sm}
      glint={flat ? undefined : BUTTON.glintSm}
      handlers={pointerHandlers}
      hitPadding={tokens.space["2"]}
      position={placed.at}
      rotation={rotation}
      scale={scale}
      name={controlId}
    >
      <Glyphs copied={copy === "copied"} x={start + COPY.icon / 2} material={material} />
      {label && text && (
        <SpatialText variant="label-sm" box={{ x: start + COPY.icon + tokens.space["2"], y: 0, width: text.width, height }} material={material}>
          {label}
        </SpatialText>
      )}
    </SpatialSurface>
  );
}

export { SpatialCopyButton };
`;export{e as default};