var e=`// A round control that is only its glyph until it is pointed at or focused: .gz-orders__discard and .gz-dialogue__next,
// whose 2D buttons have a transparent background of their own.
import type * as React from "react";
import type { SpatialGlyphName } from "./paint";
import { SpatialGlyph } from "./glyph";
import { useSpatialControl } from "./input";
import type { GoozzSpatialMaterial } from "./material";
import { SpatialSurface, useSpatialFrame, type SpatialBox } from "./surface";
import { useGoozzSpatialTheme } from "./theme";

export type SpatialGhostButtonProps = {
  id: string;
  /** The control's name on the mirror. */
  label: string;
  glyph: SpatialGlyphName;
  /** Width of the glyph in design px. */
  glyphSize: number;
  tone?: React.ComponentProps<typeof SpatialGlyph>["tone"];
  rotation?: number;
  /** Where the button stands in the frame around it, in design px. */
  box: SpatialBox;
  material?: GoozzSpatialMaterial;
  onPress: () => void;
};

function SpatialGhostButton({ id, label, glyph, glyphSize, tone, rotation, box, material, onPress }: SpatialGhostButtonProps) {
  const frame = useSpatialFrame();
  const { tokens, px } = useGoozzSpatialTheme(material);
  const { state, pointerHandlers } = useSpatialControl({ id, label, onPress });
  if (!frame) return null;
  return (
    <>
      <group position={frame.place(box, 1)}>
        <SpatialSurface
          size={[px(box.width), px(box.height)]}
          tone="sunken"
          finish="plain"
          relief="flat"
          depth={0}
          border={0}
          radius={tokens.radius.full}
          band={0}
          animate={false}
          opacity={state.focused || state.phase !== "idle" ? 1 : 0}
          focus={state.focused}
          handlers={pointerHandlers}
          material={material}
        />
      </group>
      <SpatialGlyph glyph={glyph} size={glyphSize} tone={tone} rotation={rotation} at={{ x: box.x + box.width / 2, y: box.y + box.height / 2 }} lift={3} material={material} />
    </>
  );
}

export { SpatialGhostButton };
`;export{e as default};