# Spatial Context Menu

3D twin of Context Menu: the dropdown menu's board and rows, opened at the point pressed. Right click, press and hold for 0.7 s with a finger or a controller trigger, or press the menu key or Shift+F10 on the focused thing.

Docs: https://www.goozz.io/docs/components/spatial-context-menu/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/spatial-context-menu`

### Usage

```tsx
import { SpatialContextMenu, SpatialDropdownMenuItem, SpatialPanel } from "@goozz-ui/ui/spatial"

<SpatialContextMenu label="Plot 7" trigger={<SpatialPanel title="Plot 7, rice" />}>
  <SpatialDropdownMenuItem label="Water" shortcut="W" onSelect={water} />
</SpatialContextMenu>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| label | `string` | `required` | The accessible name of the menu and of its trigger. |
| trigger | `ReactNode \| ({ focused }) => ReactNode` | `required` | The thing the menu belongs to. It takes no pointer of its own. As a function it can show the keyboard focus. |
| children | `ReactNode` | `required` | The dropdown menu's rows: SpatialDropdownMenuItem (destructive too), SpatialMenuCheckboxItem, SpatialMenuLabel, SpatialMenuSeparator, SpatialMenuSub and radio rows. |
| onOpenChange | `(open: boolean) => void` | – | Called when the menu opens or closes. |
| width | `number` | `200` | The board's width in design px. |
| material | `"plastic" \| "glass"` | `inherits data-material` | Tactile plastic or Liquid Glass. |

Escape, Tab, a chosen row and a press outside close it, and the focus goes back to the trigger.

A held press is dropped when it strays more than 10 design px: a controller ray is never quite still.

### Example

```tsx
import * as React from "react";
import { SpatialContextMenu, SpatialDropdownMenuItem, SpatialMenuCheckboxItem, SpatialMenuSeparator, SpatialText } from "@/spatial";
import { SpatialSurface } from "@/spatial/surface";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";

export default function SpatialContextMenuDemo() {
  const [fence, setFence] = React.useState(true);
  const [last, setLast] = React.useState("Right click the plot, or press and hold it.");
  return (
    <SpatialDemoFrame status={last} camera={{ position: [0, 0.22, 2.3], fov: 38 }} target={[0, 0.22, 0]} orbit={{ minDistance: 0.6, maxDistance: 4.8 }}>
      <GoozzConsole />
      <group position={[0, 0.3, 0.04]}>
        <SpatialContextMenu
          id="demo-context"
          label="Plot 7"
          width={240}
          trigger={({ focused }) => (
            <SpatialSurface size={[1.4, 0.6]} tone="surface" finish="card" focus={focused}>
              <SpatialText variant="strong">Plot 7, rice</SpatialText>
            </SpatialSurface>
          )}
        >
          <SpatialDropdownMenuItem label="Water" shortcut="W" onSelect={() => setLast("Watered just now.")} />
          <SpatialDropdownMenuItem label="Copy to the next plot" onSelect={() => setLast("Copied to plot 8.")} />
          <SpatialDropdownMenuItem label="Harvest (2 days left)" disabled />
          <SpatialMenuCheckboxItem label="Show the fence" checked={fence} onCheckedChange={setFence} />
          <SpatialMenuSeparator />
          <SpatialDropdownMenuItem label="Clear the plot" variant="destructive" onSelect={() => setLast("Cleared.")} />
        </SpatialContextMenu>
      </group>
    </SpatialDemoFrame>
  );
}
```

### Source (spatial/components/spatial-context-menu.tsx)

```tsx
// The kit's context menu (.gz-menu--context, src/components/ui/context-menu.tsx on Radix): the dropdown menu's board
// and rows, opened at the point pressed by the secondary button, a long press, or the menu key on the focused
// trigger. This is how it is asked for and where it stands; everything else is SpatialDropdownMenu's.
import * as React from "react";
import * as THREE from "three";
import { CONTEXT_MENU, holdsForMenu, isMenuKey } from "../context-menu-state";
import { useOptionalSpatialContext, useSpatialControl, useSpatialPointerVoice } from "../input";
import type { GoozzSpatialMaterial } from "../material";
import { useGoozzSpatialTheme } from "../theme";
import { SpatialDropdownMenu } from "./spatial-dropdown-menu";

export type SpatialContextMenuProps = {
  id?: string;
  /** The accessible name of the menu and of its trigger. */
  label: string;
  /**
   * The thing the menu belongs to. It takes no pointer of its own (a card, a picture, a mesh). Given as a
   * function it is told when the keyboard is on it, to show its focus ring.
   */
  trigger: React.ReactNode | ((state: { focused: boolean }) => React.ReactNode);
  /** The rows: the dropdown menu's own (SpatialDropdownMenuItem, SpatialMenuCheckboxItem, SpatialMenuLabel, SpatialMenuSeparator, ...). */
  children: React.ReactNode;
  onOpenChange?: (open: boolean) => void;
  /** The board's width in design px. Default: the 200px of .gz-menu. */
  width?: number;
  material?: GoozzSpatialMaterial;
};

type TriggerEvent = { stopPropagation: () => void; point: THREE.Vector3; pointerId?: number; nativeEvent?: unknown };

function SpatialContextMenu({ id, label, trigger, children, onOpenChange, width, material }: SpatialContextMenuProps) {
  const autoId = React.useId();
  const controlId = id ?? `spatial-context-${autoId}`;
  const { px } = useGoozzSpatialTheme(material);
  const spatial = useOptionalSpatialContext();
  const voice = useSpatialPointerVoice(controlId);
  const root = React.useRef<THREE.Group>(null);
  const holder = React.useRef<THREE.Group>(null);
  // The point the board stands at: a mesh that draws nothing and can still be measured.
  const point = React.useRef<THREE.Mesh>(null);
  const [open, setOpen] = React.useState(false);
  const change = (next: boolean) => {
    setOpen(next);
    onOpenChange?.(next);
  };
  const { state } = useSpatialControl({ id: controlId, label, haspopup: "menu", expanded: open, sound: false });

  const openAt = (world: THREE.Vector3) => {
    if (!root.current || !point.current) return;
    point.current.position.copy(root.current.worldToLocal(world.clone()));
    // As a press focuses the 2D trigger: the board gives the focus back to it when it closes.
    spatial?.focusMirror(controlId);
    change(true);
  };

  const press = React.useRef<{ timer: ReturnType<typeof setTimeout>; start: THREE.Vector3 } | null>(null);
  const release = React.useCallback(() => {
    if (!press.current) return;
    clearTimeout(press.current.timer);
    press.current = null;
    window.removeEventListener("pointerup", release);
    window.removeEventListener("pointercancel", release);
  }, []);
  React.useEffect(() => release, [release]);

  React.useEffect(() => {
    if (typeof document === "undefined") return;
    const key = (event: KeyboardEvent) => {
      if (!isMenuKey(event.key, event.shiftKey)) return;
      if (document.activeElement?.getAttribute("data-spatial-mirror") !== controlId || !holder.current) return;
      // Kept from the browser, whose own menu this key opens.
      event.preventDefault();
      const bounds = new THREE.Box3().setFromObject(holder.current);
      const centre = bounds.getCenter(new THREE.Vector3());
      openAt(centre.setZ(bounds.max.z));
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  });

  return (
    <group ref={root}>
      <group
        ref={holder}
        name={controlId}
        onPointerDown={(event: TriggerEvent) => {
          event.stopPropagation();
          voice.down(event);
          const native = event.nativeEvent as PointerEvent | undefined;
          if (native?.button === 2) {
            // The secondary button pans the camera; here it asks for the menu.
            if (event.pointerId !== undefined) spatial?.holdNavigation(event.pointerId);
            return;
          }
          if (!holdsForMenu(native?.pointerType)) return;
          release();
          if (event.pointerId !== undefined) spatial?.holdNavigation(event.pointerId);
          const start = event.point.clone();
          press.current = {
            start,
            timer: setTimeout(() => {
              release();
              openAt(start);
            }, CONTEXT_MENU.longPressMs),
          };
          window.addEventListener("pointerup", release);
          window.addEventListener("pointercancel", release);
        }}
        onPointerMove={(event: TriggerEvent) => {
          if (press.current && press.current.start.distanceTo(event.point) > CONTEXT_MENU.slop * px(1)) release();
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onContextMenu={(event: TriggerEvent) => {
          event.stopPropagation();
          (event.nativeEvent as Event | undefined)?.preventDefault();
          release();
          openAt(event.point);
        }}
      >
        {typeof trigger === "function" ? trigger({ focused: state.focused }) : trigger}
      </group>
      <mesh ref={point} visible={false}>
        <planeGeometry args={[px(1), px(1)]} />
      </mesh>
      <SpatialDropdownMenu label={label} open={open} onOpenChange={change} at={point} width={width} material={material}>
        {children}
      </SpatialDropdownMenu>
    </group>
  );
}

export { SpatialContextMenu };
```

npm: `import { SpatialContextMenu } from "@goozz-ui/ui/spatial"` (after `npm install @goozz-ui/ui three @react-three/fiber @react-three/xr`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
