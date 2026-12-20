# App Shell

A responsive app frame with Sidebar, Workspace, SplitPane, Inspector and PropertyGrid. Change plots or resize the editor without losing edits.

Docs: https://www.goozz.io/docs/components/app-shell/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/app-shell`

### Usage

```tsx
import { AppShell, Sidebar, Workspace, SplitPane, Inspector, PropertyGrid } from "@goozz-ui/ui"

<AppShell toolbar="Garden studio" sidebar={<Sidebar aria-label="Plots"><a href="#plot">Plot one</a></Sidebar>}>
  <SplitPane defaultSize={55} secondary={<Inspector aria-label="Details">
    <PropertyGrid><dt>Water</dt><dd>Daily</dd></PropertyGrid>
  </Inspector>}>
    <Workspace id="plot">Pumpkin</Workspace>
  </SplitPane>
</AppShell>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| AppShell · toolbar / sidebar | `ReactNode` | – | Header content and optional collapsible navigation. |
| AppShell · sidebarOpen / defaultSidebarOpen / onSidebarOpenChange | `boolean / boolean / (open: boolean) => void` | – | Sidebar visibility. Controlled when sidebarOpen is given. |
| AppShell · labels | `Partial<AppShellLabels>` | `{ menu: "Navigation" }` | `menu` names the sidebar toggle button. |
| SplitPane · secondary | `ReactNode` | – | Second panel. Both panels stay mounted when they stack. |
| defaultSize / size | `number` | `60` | Primary panel percentage, bounded to 25–75. `size` is controlled; pair it with onSizeChange. |
| storageKey | `string` | – | Optional local storage key for the committed width. Use one per workspace. |
| onSizeChange | `(percent: number) => void` | – | Reports width changes during resizing. |
| SplitPane · labels | `Partial<SplitPaneLabels>` | `{ resize: "Resize panels" }` | `resize` is the accessible name of the drag handle. |

Use Left and Right for two percentage points, Shift for ten, Home and End for bounds. Double-click resets the width. Navigation folds at 40rem and split panels stack at 32rem of their own container.

### Example

```tsx
import { useState } from "react";
import {
  AppShell,
  Sidebar,
  Inspector,
  Workspace,
  SplitPane,
  PropertyGrid,
  Button,
  Switch,
  Input,
  CommandPalette,
} from "@/index";
import { Plate } from "../art/plate";
const crops = ["Pumpkin", "Corn", "Rice"];
export default function GardenStudio() {
  const [id, pick] = useState(0);
  const [plots, setPlots] = useState(() =>
    crops.map((name, i) => ({ name, water: i !== 1 })),
  );
  const plot = plots[id];
  function edit(change: Partial<typeof plot>) {
    setPlots((old) => old.map((p, i) => (i === id ? { ...p, ...change } : p)));
  }
  return (
    <AppShell
      aria-label="Garden studio"
      labels={{ menu: "Plots" }}
      toolbar={
        <>
          <strong>Garden studio</strong>
          <CommandPalette
            title="Find a plot"
            trigger={
              <Button size="sm" variant="reward">
                Find plot
              </Button>
            }
            commands={crops.map((crop, i) => ({
              id: crop,
              label: plots[i].name || crop,
              keywords: [crop],
              onSelect: () => pick(i),
            }))}
          />
        </>
      }
      sidebar={
        <Sidebar aria-label="Plots">
          {crops.map((crop, i) => (
            <Button
              type="button"
              key={crop}
              variant={i === id ? "success" : "outline"}
              size="sm"
              aria-current={i === id ? "page" : undefined}
              onClick={() => pick(i)}
            >
              {crop}
            </Button>
          ))}
        </Sidebar>
      }
    >
      <SplitPane
        storageKey="goozz.demo.garden.width"
        defaultSize={53}
        secondary={
          <Inspector aria-label="Plot settings">
            <strong>Plot settings</strong>
            <label className="grid gap-2">
              Name
              <Input
                maxLength={36}
                value={plot.name}
                onChange={(e) => edit({ name: e.target.value })}
              />
            </label>
            <PropertyGrid>
              <dt>Plot</dt>
              <dd>0{id + 1}</dd>
              <dt>Water</dt>
              <dd>
                <Switch
                  aria-label="Auto water"
                  checked={plot.water}
                  onCheckedChange={(water) => edit({ water })}
                />
              </dd>
            </PropertyGrid>
          </Inspector>
        }
      >
        <Workspace className="justify-items-center text-center">
          <Plate
            name={crops[id].toLowerCase()}
            style={{ width: "100%", height: 152 }}
          />
          <strong className="text-xl">{plot.name || crops[id]}</strong>
          <span>{plot.water ? "Automatic watering" : "Water by hand"}</span>
        </Workspace>
      </SplitPane>
    </AppShell>
  );
}
```

### Source (components/ui/app-shell.tsx)

```tsx
import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { useControllable } from "@/lib/controllable";

export type AppShellLabels = {
  /** Sidebar toggle button. Default "Navigation". */
  menu: string;
};
export const DEFAULT_APP_SHELL_LABELS: AppShellLabels = { menu: "Navigation" };
export type AppShellProps = React.ComponentProps<"section"> & {
  toolbar?: React.ReactNode;
  sidebar?: React.ReactNode;
  labels?: Partial<AppShellLabels>;
  /** Sidebar open state, controlled. */
  sidebarOpen?: boolean;
  defaultSidebarOpen?: boolean;
  onSidebarOpenChange?: (open: boolean) => void;
};

export function AppShell({
  toolbar,
  sidebar,
  labels,
  sidebarOpen,
  defaultSidebarOpen = false,
  onSidebarOpenChange,
  className,
  children,
  ...props
}: AppShellProps) {
  const L = { ...DEFAULT_APP_SHELL_LABELS, ...labels };
  const [open, setOpen] = useControllable<boolean>(sidebarOpen, defaultSidebarOpen, onSidebarOpenChange);
  const id = React.useId(),
    toggleId = React.useId();
  return (
    <section
      data-slot="app-shell"
      className={cn("gz-app-shell gz-card", className)}
      {...props}
    >
      {(toolbar || sidebar) && (
        <div className="gz-app-shell__bar">
          {sidebar && (
            <Button
              id={toggleId}
              type="button"
              variant="outline"
              size="sm"
              aria-controls={id}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="gz-app-shell__toggle"
            >
              {L.menu}
            </Button>
          )}
          {toolbar}
        </div>
      )}
      <div className="gz-app-shell__layout">
        {sidebar && (
          <div
            id={id}
            data-open={open}
            className="gz-app-shell__nav"
            onKeyDown={(e) => {
              if (open && e.key === "Escape" && !e.defaultPrevented) {
                setOpen(false);
                e.currentTarget.ownerDocument.getElementById(toggleId)?.focus();
              }
            }}
          >
            {sidebar}
          </div>
        )}
        <div className="gz-app-shell__body">{children}</div>
      </div>
    </section>
  );
}

export function Sidebar({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="sidebar"
      className={cn("gz-sidebar", className)}
      {...props}
    />
  );
}
export function Workspace({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="workspace"
      className={cn("gz-workspace", className)}
      {...props}
    />
  );
}
export function Inspector({
  className,
  ...props
}: React.ComponentProps<"aside">) {
  return (
    <aside
      data-slot="inspector"
      className={cn("gz-inspector", className)}
      {...props}
    />
  );
}
export function PropertyGrid({
  className,
  ...props
}: React.ComponentProps<"dl">) {
  return (
    <dl
      data-slot="property-grid"
      className={cn("gz-property-grid", className)}
      {...props}
    />
  );
}

export type SplitPaneLabels = {
  /** Accessible name of the drag handle. Default "Resize panels". */
  resize: string;
};
export const DEFAULT_SPLIT_PANE_LABELS: SplitPaneLabels = { resize: "Resize panels" };
export type SplitPaneProps = React.ComponentProps<"div"> & {
  secondary: React.ReactNode;
  /** Primary pane width in percent. */
  defaultSize?: number;
  /** Primary pane width in percent, controlled. Pair with onSizeChange. */
  size?: number;
  storageKey?: string;
  labels?: Partial<SplitPaneLabels>;
  onSizeChange?: (percent: number) => void;
};
const clamp = (value: number) => Math.max(25, Math.min(75, Math.round(value)));
export function SplitPane({
  secondary,
  defaultSize = 60,
  size: sizeProp,
  storageKey,
  labels,
  onSizeChange,
  children,
  className,
  ...props
}: SplitPaneProps) {
  const L = { ...DEFAULT_SPLIT_PANE_LABELS, ...labels };
  const initial = Number.isFinite(defaultSize) ? clamp(defaultSize) : 60;
  const controlled = sizeProp !== undefined;
  // No onChange here: onSizeChange must not fire for the mount-time storage restore.
  const [size, setSize] = useControllable<number>(sizeProp, initial);
  const primary = React.useId();
  const row = React.useRef<HTMLDivElement>(null);
  const drag = React.useRef<{
    id: number;
    start: number;
    size: number;
    width: number;
    direction: number;
  } | null>(null);
  React.useEffect(() => {
    if (controlled) return;
    let value = initial;
    if (storageKey)
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved?.trim() && Number.isFinite(Number(saved)))
          value = clamp(Number(saved));
      } catch {
        /* Storage is optional. */
      }
    setSize(value);
  }, [storageKey, initial, controlled]);
  function change(n: number, save: boolean) {
    const next = clamp(n);
    if (next !== size) {
      setSize(next);
      onSizeChange?.(next);
    }
    if (save && storageKey)
      try {
        localStorage.setItem(storageKey, String(next));
      } catch {
        /* Keep the session size. */
      }
  }
  return (
    <div
      data-slot="split-pane"
      className={cn("gz-split-pane", className)}
      {...props}
    >
      <div className="gz-split-pane__row" ref={row}>
        <div id={primary} style={{ flexGrow: size }}>
          {children}
        </div>
        <div
          role="separator"
          tabIndex={0}
          aria-label={L.resize}
          aria-controls={primary}
          aria-orientation="vertical"
          aria-valuemin={25}
          aria-valuemax={75}
          aria-valuenow={size}
          aria-valuetext={size + "%"}
          className="gz-split-pane__handle"
          onKeyDown={(e) => {
            const delta =
              (e.shiftKey ? 10 : 2) *
              (getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1);
            const target = (
              {
                Home: 25,
                End: 75,
                ArrowLeft: size - delta,
                ArrowRight: size + delta,
              } as Record<string, number>
            )[e.key];
            if (typeof target === "number") {
              e.preventDefault();
              change(target, true);
            }
          }}
          onPointerDown={(e) => {
            if (e.button !== 0 || drag.current || !row.current) return;
            const el = e.currentTarget;
            el.setPointerCapture(e.pointerId);
            drag.current = {
              id: e.pointerId,
              start: e.clientX,
              size,
              width: Math.max(1, row.current.clientWidth - el.offsetWidth),
              direction: getComputedStyle(el).direction === "rtl" ? -1 : 1,
            };
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (d && d.id === e.pointerId)
              change(
                d.size + (d.direction * 100 * (e.clientX - d.start)) / d.width,
                false,
              );
          }}
          onLostPointerCapture={(e) => {
            if (drag.current?.id === e.pointerId) {
              drag.current = null;
              change(size, true);
            }
          }}
          onDoubleClick={() => change(initial, true)}
        />
        <div style={{ flexGrow: 100 - size }}>{secondary}</div>
      </div>
    </div>
  );
}
```

npm: `import { DEFAULT_APP_SHELL_LABELS, AppShell, Sidebar, Workspace, Inspector, PropertyGrid, DEFAULT_SPLIT_PANE_LABELS, SplitPane } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
