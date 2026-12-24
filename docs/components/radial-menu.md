# Radial Menu

Actions on a ring around the button that opens them, for a tile, a unit or a tool.

Docs: https://www.goozz.io/docs/components/radial-menu/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/radial-menu`

### Usage

```tsx
import { RadialMenu, RadialMenuTrigger, RadialMenuContent, RadialMenuItem } from "@/components/ui/radial-menu"

<RadialMenu>
  <RadialMenuTrigger asChild><Button>Actions</Button></RadialMenuTrigger>
  <RadialMenuContent>
    <RadialMenuItem label="Water" icon={<Droplets />} onSelect={water} />
    <RadialMenuItem label="Plant" icon={<Sprout />} onSelect={plant} />
  </RadialMenuContent>
</RadialMenu>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| RadialMenuContent · radius | `number` | – | Distance in px from the centre to each item. Default 88; it grows when items would touch. |
| RadialMenuItem · label | `string` | – | Shown under the icon. Keep it to one short word. |
| RadialMenuItem · icon | `ReactNode` | – | Decoration above the label. |
| onSelect / disabled | `DropdownMenu item props` | – | As on a Dropdown Menu item. |

Right and Left go round the ring; Up, Down, typing and Escape work as in a menu.

Up to 8 items. Only RadialMenuItem goes inside.

Near the edge of the screen the ring moves just enough to stay on it.

### Example

```tsx
import { useState } from "react";
import { Droplets, Search, ShoppingBasket, Sprout, Trash2, Wrench } from "@goozz-ui/icons";
import { Button } from "@/components/ui/button";
import { RadialMenu, RadialMenuContent, RadialMenuItem, RadialMenuTrigger } from "@/components/ui/radial-menu";

export default function RadialMenuDemo() {
  const [done, setDone] = useState("Tile has four actions, Tools has six.");
  return (
    <div className="grid justify-items-center gap-4">
      <div className="flex flex-wrap justify-center gap-4">
        <RadialMenu>
          <RadialMenuTrigger asChild><Button>Tile</Button></RadialMenuTrigger>
          <RadialMenuContent aria-label="Tile actions">
            <RadialMenuItem label="Water" icon={<Droplets />} onSelect={() => setDone("Watered the tile.")} />
            <RadialMenuItem label="Plant" icon={<Sprout />} onSelect={() => setDone("Planted rice.")} />
            <RadialMenuItem label="Harvest" icon={<ShoppingBasket />} disabled />
            <RadialMenuItem label="Look" icon={<Search />} onSelect={() => setDone("Dry soil, rich in clay.")} />
          </RadialMenuContent>
        </RadialMenu>
        <RadialMenu>
          <RadialMenuTrigger asChild><Button variant="secondary">Tools</Button></RadialMenuTrigger>
          <RadialMenuContent aria-label="Tools">
            <RadialMenuItem label="Can" icon={<Droplets />} onSelect={() => setDone("Holding the watering can.")} />
            <RadialMenuItem label="Seeds" icon={<Sprout />} onSelect={() => setDone("Holding the seed bag.")} />
            <RadialMenuItem label="Basket" icon={<ShoppingBasket />} onSelect={() => setDone("Holding the basket.")} />
            <RadialMenuItem label="Lens" icon={<Search />} onSelect={() => setDone("Holding the lens.")} />
            <RadialMenuItem label="Wrench" icon={<Wrench />} onSelect={() => setDone("Holding the wrench.")} />
            <RadialMenuItem label="Clear" icon={<Trash2 />} onSelect={() => setDone("Cleared your hands.")} />
          </RadialMenuContent>
        </RadialMenu>
      </div>
      <p role="status" className="gz-hint m-0">{done}</p>
    </div>
  );
}
```

### Source (components/ui/radial-menu.tsx)

```tsx
import * as React from "react";
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";
import { useControllable } from "@/lib/controllable";
import { radialPoints } from "@/lib/radial";
import { PortalTheme } from "./portal-theme";

const ITEM = 64; // px, the size of .gz-radial__item
const EDGE = 8;

type Ctx = {
  open: boolean; setOpen: (open: boolean) => void; trigger: React.RefObject<HTMLButtonElement | null>;
  /** Where the press that opened the ring went down. */
  press: React.RefObject<{ x: number; y: number } | null>;
};
const RadialContext = React.createContext<Ctx | null>(null);
const PointContext = React.createContext({ x: 0, y: 0 });
function useRadial() {
  const ctx = React.useContext(RadialContext);
  if (!ctx) throw new Error("RadialMenu parts must be inside <RadialMenu>");
  return ctx;
}

/** A menu whose actions sit on a ring around the button that opens it. Built on DropdownMenu. */
function RadialMenu({ open: openProp, defaultOpen = false, onOpenChange, ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) {
  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const press = React.useRef<{ x: number; y: number } | null>(null);
  return (
    <RadialContext.Provider value={{ open, setOpen, trigger, press }}>
      <DropdownMenuPrimitive.Root data-slot="radial-menu" {...props} open={open} onOpenChange={setOpen} />
    </RadialContext.Provider>
  );
}

const RadialMenuTrigger = React.forwardRef<HTMLButtonElement, React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Trigger>>(function RadialMenuTrigger(props, ref) {
  const { trigger, press } = useRadial();
  React.useImperativeHandle(ref, () => trigger.current!);
  return (
    <DropdownMenuPrimitive.Trigger
      ref={trigger}
      data-slot="radial-menu-trigger"
      {...props}
      onPointerDown={(e) => { press.current = { x: e.clientX, y: e.clientY }; props.onPointerDown?.(e); }}
    />
  );
});

/** A clear square centred on the trigger. Its children are RadialMenuItem only; up to 8 read well. */
function RadialMenuContent({ className, children, radius = 88, style, onKeyDown, onClick, onPointerDown, ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.Content> & { radius?: number }) {
  const { open, setOpen, trigger, press } = useRadial();
  const items = React.Children.toArray(children);
  const ring = radialPoints(items.length, radius, ITEM);
  const side = 2 * ring.radius + ITEM;
  // The trigger's height, and how far up or down the ring must move to stay on the screen (Radix only shifts it sideways).
  const [place, setPlace] = React.useState({ height: 0, nudge: 0 });
  React.useLayoutEffect(() => {
    if (!open || !trigger.current) return;
    const box = trigger.current.getBoundingClientRect();
    const centre = box.top + box.height / 2;
    const pad = EDGE * 2 + side / 2; // the second EDGE absorbs the trigger's press travel; touching the collision edge would flip the ring
    const nudge = Math.max(pad, Math.min(window.innerHeight - pad, centre)) - centre;
    setPlace({ height: trigger.current.offsetHeight, nudge });
  }, [open, side, trigger]);
  return (
    <PortalTheme>{(theme) => (
      <DropdownMenuPrimitive.Portal>
        <DropdownMenuPrimitive.Content {...theme}
          data-slot="radial-menu-content"
          side="bottom"
          align="center"
          sideOffset={place.nudge - (side + place.height) / 2}
          collisionPadding={EDGE}
          loop
          className={cn("gz-radial", className)}
          style={{ width: side, height: side, ...style }}
          onKeyDown={(e) => {
            onKeyDown?.(e);
            if (e.defaultPrevented || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
            e.preventDefault(); // Right goes clockwise, Left the other way
            const all = [...e.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]:not([data-disabled])')];
            const at = all.indexOf(document.activeElement as HTMLElement);
            const next = e.key === "ArrowRight" ? at + 1 : Math.max(at, 0) - 1;
            all[(next + all.length) % all.length]?.focus();
          }}
          onPointerDown={(e) => { press.current = null; onPointerDown?.(e); }}
          onClick={(e) => {
            onClick?.(e);
            // the middle of the ring covers the trigger: a new press there closes (a tap's late click from the opening does not)
            if (e.target === e.currentTarget && !press.current) setOpen(false);
          }}
          {...props}
        >
          {items.map((item, i) => (
            <PointContext.Provider key={(item as React.ReactElement).key ?? i} value={ring.points[i]}>{item}</PointContext.Provider>
          ))}
        </DropdownMenuPrimitive.Content>
      </DropdownMenuPrimitive.Portal>
    )}</PortalTheme>
  );
}

/** One action: an icon over a short visible label. */
function RadialMenuItem({ className, label, icon, style, onPointerUp, onClick, ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & { label: string; icon?: React.ReactNode }) {
  const { x, y } = React.useContext(PointContext);
  const { press } = useRadial();
  return (
    <DropdownMenuPrimitive.Item
      data-slot="radial-menu-item"
      textValue={label}
      className={cn("gz-radial__item", className)}
      style={{ left: `calc(50% + ${x - ITEM / 2}px)`, top: `calc(50% + ${y - ITEM / 2}px)`, "--gz-radial-from": `${-x}px ${-y}px`, ...style } as React.CSSProperties}
      {...props}
      onClick={(e) => {
        onClick?.(e);
        if (press.current && e.detail > 0) e.preventDefault(); // a touch screen sends the opening tap's click to what appeared under it
      }}
      onPointerUp={(e) => {
        onPointerUp?.(e);
        // A wide trigger reaches under the ring: letting go where the opening press went down picks nothing. Dragging to an item does.
        if (press.current && Math.hypot(e.clientX - press.current.x, e.clientY - press.current.y) < 10) e.preventDefault();
      }}
    >
      {icon && <span className="gz-radial__icon" aria-hidden>{icon}</span>}
      <span className="gz-radial__label">{label}</span>
    </DropdownMenuPrimitive.Item>
  );
}

export { RadialMenu, RadialMenuTrigger, RadialMenuContent, RadialMenuItem };
```

npm: `import { RadialMenu, RadialMenuTrigger, RadialMenuContent, RadialMenuItem } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
