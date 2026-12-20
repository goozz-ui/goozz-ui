# Motion

Core, game, spatial and business profiles tune feedback, entry, exit, layout and stagger. Respect `prefers-reduced-motion`.

## Motion Studio

press · 80 mshover · 140 msenter · 220 msexit · 140 mslayout · 220 msstagger · 40 ms

Reduce motion

- **Orders · 64**: Overview Reports Activity

**Order #128**

Ten warm-up frames estimate your display interval. The next 60 sample entry and reorder. Missed frames are estimates from browser callbacks. This measures a DOM preview, including for the spatial profile.

[SharedMotion.tsx](data:text/plain;charset=utf-8,%22use%20client%22%3B%0Aimport%20%7B%20useId%2C%20useRef%2C%20useState%2C%20useEffect%20%7D%20from%20%22react%22%3B%0Aimport%20%7B%20flushSync%20%7D%20from%20%22react-dom%22%3B%0Aimport%20%7B%20Button%20%7D%20from%20%22%40goozz-ui%2Fui%2Fbutton%22%3B%0Aimport%20%7B%20useReducedMotion%20%7D%20from%20%22%40goozz-ui%2Fui%2Fmotion%22%3B%0A%0Aexport%20function%20SharedMotion()%20%7B%0A%20%20const%20%5Bexpanded%2C%20setExpanded%5D%20%3D%20useState(false)%3B%0A%20%20const%20reduced%20%3D%20useReducedMotion()%3B%0A%20%20const%20name%20%3D%20%22order-%22%20%2B%20useId().replace(%2F%5B%5Ea-zA-Z0-9_-%5D%2Fg%2C%20%22%22)%3B%0A%20%20const%20active%20%3D%20useRef%3CViewTransition%20%7C%20null%3E(null)%3B%0A%20%20useEffect(()%20%3D%3E%20%7B%0A%20%20%20%20if%20(reduced)%20active.current%3F.skipTransition()%3B%0A%20%20%20%20return%20()%20%3D%3E%20active.current%3F.skipTransition()%3B%0A%20%20%7D%2C%20%5Breduced%5D)%3B%0A%20%20function%20change()%20%7B%0A%20%20%20%20const%20commit%20%3D%20()%20%3D%3E%20setExpanded(value%20%3D%3E%20!value)%3B%0A%20%20%20%20active.current%3F.skipTransition()%3B%0A%20%20%20%20if%20(reduced%20%7C%7C%20!document.startViewTransition)%20return%20commit()%3B%0A%20%20%20%20const%20transition%20%3D%20document.startViewTransition(()%20%3D%3E%20flushSync(commit))%3B%0A%20%20%20%20active.current%20%3D%20transition%3B%0A%20%20%20%20void%20transition.finished.finally(()%20%3D%3E%20%7B%0A%20%20%20%20%20%20if%20(active.current%20%3D%3D%3D%20transition)%20active.current%20%3D%20null%3B%0A%20%20%20%20%7D)%3B%0A%20%20%7D%0A%20%20return%20%3Csection%3E%0A%20%20%20%20%3CButton%20onClick%3D%7Bchange%7D%20aria-expanded%3D%7Bexpanded%7D%20aria-controls%3D%7Bname%7D%3EOrder%20details%3C%2FButton%3E%0A%20%20%20%20%3Cdiv%20id%3D%7Bname%7D%20style%3D%7B%7BmarginBlock%3A16%7D%7D%3E%0A%20%20%20%20%20%20%3Cstrong%20className%3D%22gz-badge%22%20style%3D%7B%7BviewTransitionName%3Aname%2C%20display%3A%22inline-flex%22%2C%0A%20%20%20%20%20%20%20%20fontSize%3Aexpanded%3F%221.5em%22%3A%221em%22%7D%7D%3EOrder%20%23128%3C%2Fstrong%3E%0A%20%20%20%20%20%20%7Bexpanded%20%26%26%20%3Cp%3E3%20items%20%C2%B7%20Ready%20for%20pickup%3C%2Fp%3E%7D%0A%20%20%20%20%3C%2Fdiv%3E%0A%20%20%3C%2Fsection%3E%3B%0A%7D%0A)[motion.css](data:text/plain;charset=utf-8,%5Bdata-motion-profile%3D%22core%22%5D%20%7B%0A%20%20--gz-motion-press%3A%2080ms%3B%0A%20%20--gz-motion-hover%3A%20140ms%3B%0A%20%20--gz-motion-enter%3A%20220ms%3B%0A%20%20--gz-motion-exit%3A%20140ms%3B%0A%20%20--gz-motion-layout%3A%20220ms%3B%0A%20%20--gz-motion-stagger%3A%2040ms%3B%0A%7D)[motion.json](data:text/plain;charset=utf-8,%7B%0A%20%20%22profile%22%3A%20%22core%22%2C%0A%20%20%22values%22%3A%20%7B%0A%20%20%20%20%22press%22%3A%2080%2C%0A%20%20%20%20%22hover%22%3A%20140%2C%0A%20%20%20%20%22enter%22%3A%20220%2C%0A%20%20%20%20%22exit%22%3A%20140%2C%0A%20%20%20%20%22layout%22%3A%20220%2C%0A%20%20%20%20%22stagger%22%3A%2040%0A%20%20%7D%0A%7D)

motion.css:

```css
[data-motion-profile="core"] {
  --gz-motion-press: 80ms;
  --gz-motion-hover: 140ms;
  --gz-motion-enter: 220ms;
  --gz-motion-exit: 140ms;
  --gz-motion-layout: 220ms;
  --gz-motion-stagger: 40ms;
}
```

## Apply a preset

Load the exported stylesheet after the kit. Choose the same profile on GoozzProvider. For Spatial scenes set data-motion-profile on the document root before mounting the canvas. GameShell and Business select their defaults automatically.

```tsx
import { GoozzProvider, MotionPresence, MotionNumber } from "@goozz-ui/ui";
import "@goozz-ui/ui/styles.css";
import "./motion.css";

<GoozzProvider motionProfile="business">
  <MotionPresence show={open}>
    <MotionNumber value={orders} formatValue={n => String(Math.round(n))} />
  </MotionPresence>
</GoozzProvider>
```

Attach the ref from `useMotionLayout(orderKey)` to the parent of keyed rows. Change orderKey when their order changes. Use `gz-motion-stagger` with a zero-based `--gz-index` on each child. Delays cap at eight steps. Use `motion="reduced"` for a local override.

## Utilities

Add a class to any element. Click a tile to replay it.

- `gz-motion-pop`: Rewards and toasts appearing

- `gz-motion-bounce-in`: Cards dealt onto the table

- `gz-motion-rise`: Content fading up into place

- `gz-motion-jelly`: Something just got filled or ticked

- `gz-motion-wiggle`: Nudge: “tap me”

- `gz-motion-shake`: Not allowed / wrong input

- `gz-motion-swing`: Hanging tags and signs

- `gz-motion-float`: Idle bubbles over the world (loops)

## Built into components

| Component | Motion |
|---|---|
| Button | Hover lifts 2 px and grows the wall; press sinks it with a 2% squash (80 ms), release springs back with overshoot. |
| Checkbox | Box does a jelly wobble; the tick is stamped in, rotating from −12°. |
| Switch | Thumb rolls with a bounce and squashes as it lands. |
| Slider | Thumb swells on hover and flattens while dragged. |
| Tabs | One raised tile slides to the active tab with overshoot; the panel rises in. |
| Progress | Fill springs to its value; stripes roll; at 100% it glints. |
| Tooltip | Swings in like a hanging tag. |
| Dialog | Overlay fades; the board bounces in and drops away on close. |
| Input | Shakes once when it becomes invalid. |

## Tokens

| Token | Value | Use |
|---|---|---|
| `--gz-motion-enter` | `220ms` |  |
| `--gz-motion-exit` | `140ms` |  |
| `--gz-motion-layout` | `220ms` |  |
| `--gz-motion-stagger` | `40ms` |  |
| `--gz-motion-press` | `80ms` |  |
| `--gz-motion-hover` | `140ms` |  |
| `--gz-motion-stripes` | `900ms` |  |
| `--gz-motion-sweep` | `1400ms` |  |
| `--gz-motion-pending` | `700ms` |  |
| `--gz-motion-pulse` | `1100ms` |  |
| `--gz-motion-accent` | `520ms` |  |
| `--gz-motion-idle` | `2400ms` |  |
| `--gz-motion-spin` | `800ms` |  |
| `--gz-motion-instant` | `80ms` |  |
| `--gz-motion-fast` | `140ms` | hover, press |
| `--gz-motion-base` | `220ms` | toggles, tabs, tooltips |
| `--gz-motion-slow` | `360ms` | dialogs, toasts, progress |
| `--gz-motion-ease-out` | `cubic-bezier(0.2, 0.8, 0.2, 1)` |  |
| `--gz-motion-ease-bounce` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | toy-like overshoot; USS: ease-out-back |
| `--gz-motion-ease-spring` | `cubic-bezier(0.5, 1.8, 0.4, 0.8)` | stronger overshoot for pops |

Keyframes animate the individual `translate`, `scale` and `rotate` properties, so they never fight the `transform` that Radix and sonner use for positioning.

```css
.my-coin-burst {
  animation: gz-pop var(--gz-motion-slow) var(--gz-motion-ease-out) both;
}
```

Docs: https://www.goozz.io/docs/motion/
