# Spatial File Upload

3D twin of File Upload: a dashed well to press or drop files on, and SpatialFileUploadItem rows with their size, progress, check or error.

Docs: https://www.goozz.io/docs/components/spatial-file-upload/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/spatial-file-upload`

### Usage

```tsx
import { SpatialFileUpload, SpatialFileUploadItem } from "@goozz-ui/ui/spatial"

<SpatialFileUpload multiple accept="image/*" maxSize={5_000_000} onFiles={send}>
  Pictures up to 5 MB
</SpatialFileUpload>
<SpatialFileUploadItem name="terrace.jpg" size={1_240_000} progress={40} onRemove={cancel} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| onFiles | `(files: File[]) => void` | `required` | The files that pass accept, maxSize and multiple. |
| onReject | `(rejected: { file, reason }[]) => void` | – | The files turned away, for "type", "size" or "count". |
| accept / multiple / maxSize | `string / boolean / number` | – | Which files, more than one, and the most bytes of one file. They hold for a drop too. |
| invitation / children | `string` | `Drop files here, or choose them` | The words on the zone, and the small print under them. |
| label | `string` | `the invitation` | The accessible name of the zone. |
| SpatialFileUploadItem · name / size / progress / error | `string / number / number / string` | – | A bar until progress is 100, then a check. An error takes the place of the bar. |
| SpatialFileUploadItem · onRemove / locale / labels | `` | – | The remove button, the locale of the size, and { remove, done }. |
| width | `number` | `1.44` | Width in metres when `box` does not place it. The height follows the words. |
| box / lift / position / rotation / scale | `` | – | As on every Spatial control. |
| material | `"plastic" \| "glass"` | `inherits data-material` | Tactile plastic or Liquid Glass. |

An immersive VR or AR session has no file chooser and nothing to drag from: choose files on a screen.

accept is read from the name and the type the browser reports. Check the content of a file again on your server.

A drop is taken where the ray through the pointer meets the zone, also if something stands in front of it.

### Example

```tsx
import * as React from "react";
import { SpatialFileUpload, SpatialFileUploadItem } from "@/spatial";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";

type Row = { name: string; size: number; progress?: number; error?: string };

export default function SpatialFileUploadDemo() {
  const [disabled, setDisabled] = React.useState(false);
  const [rows, setRows] = React.useState<Row[]>([
    { name: "terrace.jpg", size: 1_240_000, progress: 40 },
    { name: "harvest-report-from-the-upper-terraces-2026.pdf", size: 320_000, progress: 100 },
    { name: "drone.mp4", size: 82_000_000, error: "Larger than 5 MB" },
  ]);
  const add = (files: Row[]) => setRows((now) => [...now.filter((row) => !files.some((file) => file.name === row.name)), ...files].slice(-3));
  return (
    <SpatialDemoFrame
      toggles={[{ id: "disabled", label: "Disabled", checked: disabled, onChange: setDisabled }]}
      status={`${rows.length} files`}
      camera={{ position: [0.16, 0.24, 2.1], fov: 38 }}
      target={[0, 0.22, 0]}
      orbit={{ minDistance: 0.7, maxDistance: 4.8 }}
    >
      <GoozzConsole />
      <SpatialFileUpload
        id="demo-upload"
        multiple
        accept="image/*,.pdf"
        maxSize={5_000_000}
        disabled={disabled}
        onFiles={(files) => add(files.map((file) => ({ name: file.name, size: file.size, progress: 100 })))}
        onReject={(rejected) => add(rejected.map(({ file, reason }) => ({ name: file.name, size: file.size, error: reason === "size" ? "Larger than 5 MB" : "Not a picture or a PDF" })))}
        position={[0, 0.5, 0.03]}
        scale={0.72}
      >
        Pictures and PDFs up to 5 MB
      </SpatialFileUpload>
      {rows.map((row, at) => (
        <SpatialFileUploadItem key={row.name} {...row} onRemove={() => setRows((now) => now.filter((other) => other.name !== row.name))} position={[0, 0.22 - at * 0.155, 0.04]} scale={0.72} />
      ))}
    </SpatialDemoFrame>
  );
}
```

### Source (spatial/components/spatial-file-upload.tsx)

```tsx
// The kit's file upload (.gz-dropzone and .gz-files, drawn in 2D by src/components/ui/file-upload.tsx). The zone is a
// dashed well that opens the browser's file chooser through a real <input type="file"> kept in the page, and takes
// files dropped on the canvas over it. A row of the list has no face, as the 2D one has none.
import * as React from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { Check, File as FileGlyph, Upload, X } from "@goozz-ui/icons";
import { formatBytes, sortFiles, type FileRejection } from "@/lib/file-accept";
import { useSpatialFieldGrow } from "../field";
import { paintDropzoneBorder } from "../file-upload-paint";
import { DROPZONE, dropzoneRows, FILE_ITEM, fileItemColumns } from "../file-upload-state";
import { centredFrame } from "../frame";
import { SpatialIcon } from "../icon";
import { useSpatialControl, useSpatialNote } from "../input";
import { ellipsize } from "../layout";
import type { SpatialFeedback, SpatialSurfaceState } from "../material";
import { SpatialPoseGroup } from "../pose-group";
import { SpatialSurface, SpatialSurfaceFrameContext, useSpatialPlacement, type SpatialBox } from "../surface";
import { SpatialText, useSpatialMeasure } from "../text";
import { useGoozzSpatialTheme, type GoozzSpatialMaterial } from "../theme";
import { useKitAnimation, useSpatialPose, useSpatialTween } from "../use-motion";
import { SpatialProgress } from "./spatial-progress";

type Placed = {
  id?: string;
  material?: GoozzSpatialMaterial;
  box?: SpatialBox;
  lift?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  /** Width in metres when `box` does not place it. Default: 384px (max-w-sm). */
  width?: number;
};

export type SpatialFileUploadProps = Placed & {
  /** The files that pass `accept`, `maxSize` and `multiple`. */
  onFiles: (files: File[]) => void;
  /** The files turned away, each with its reason: "type", "size" or "count". */
  onReject?: (rejected: FileRejection[]) => void;
  accept?: string;
  multiple?: boolean;
  /** Largest size of one file, in bytes. */
  maxSize?: number;
  disabled?: boolean;
  invalid?: boolean;
  /** Accepted for SpatialFormField; a button has no aria-required. */
  required?: boolean;
  /** The words on the zone. */
  invitation?: string;
  /** The accessible name of the zone. Default: the invitation. */
  label?: string;
  /** The small print: which files, how large. */
  children?: string;
};

const STILL: SpatialFeedback = { brightness: 1, saturate: 1, scaleX: 1, scaleY: 1, lift: null };

/** A real file input kept out of sight in the page: the browser's chooser is opened by clicking it. */
function useFileInput(accept: string | undefined, multiple: boolean, disabled: boolean, onChosen: (files: FileList) => void) {
  const input = React.useRef<HTMLInputElement | null>(null);
  const chosen = React.useRef(onChosen);
  chosen.current = onChosen;
  React.useEffect(() => {
    const node = document.createElement("input");
    node.type = "file";
    node.tabIndex = -1;
    node.setAttribute("aria-hidden", "true");
    node.style.display = "none";
    node.onchange = () => {
      if (node.files) chosen.current(node.files);
      node.value = ""; // the same file can be chosen again after it was removed
    };
    document.body.appendChild(node);
    input.current = node;
    return () => node.remove();
  }, []);
  React.useEffect(() => {
    const node = input.current;
    if (!node) return;
    node.accept = accept ?? "";
    node.multiple = multiple;
    node.disabled = disabled;
  }, [accept, multiple, disabled]);
  return () => input.current?.click();
}

/** Files dragged over the canvas where the ray through the pointer meets `zone` are the zone's. */
function useFileDrop(zone: React.RefObject<THREE.Group | null>, disabled: boolean, onDrop: (files: FileList) => void) {
  const gl = useThree((state) => state.gl);
  const get = useThree((state) => state.get);
  const [over, setOver] = React.useState(false);
  const now = React.useRef({ disabled, onDrop });
  now.current = { disabled, onDrop };
  React.useEffect(() => {
    const canvas = gl.domElement;
    const ray = new THREE.Raycaster();
    const hits = (event: DragEvent) => {
      const group = zone.current;
      if (!group || !event.dataTransfer?.types.includes("Files")) return false;
      const rect = canvas.getBoundingClientRect();
      ray.setFromCamera(new THREE.Vector2(((event.clientX - rect.left) / rect.width) * 2 - 1, 1 - ((event.clientY - rect.top) / rect.height) * 2), get().camera);
      return ray.intersectObject(group, true).length > 0;
    };
    const dragover = (event: DragEvent) => {
      const hit = hits(event);
      setOver(hit && !now.current.disabled);
      if (!hit) return;
      event.preventDefault(); // also when disabled: the browser would open the file in place of the page
      event.dataTransfer!.dropEffect = now.current.disabled ? "none" : "copy";
    };
    const drop = (event: DragEvent) => {
      setOver(false);
      if (!hits(event)) return;
      event.preventDefault();
      if (!now.current.disabled) now.current.onDrop(event.dataTransfer!.files);
    };
    const leave = () => setOver(false);
    canvas.addEventListener("dragover", dragover);
    canvas.addEventListener("drop", drop);
    canvas.addEventListener("dragleave", leave);
    return () => {
      canvas.removeEventListener("dragover", dragover);
      canvas.removeEventListener("drop", drop);
      canvas.removeEventListener("dragleave", leave);
    };
  }, [gl, get, zone]);
  return over;
}

/**
 * A place to drop files, or to press and choose them. An immersive VR or AR session has no file chooser and no
 * files to drag: it works on a screen.
 */
function SpatialFileUpload({ id, label, invitation = "Drop files here, or choose them", children, onFiles, onReject, accept, multiple = false, maxSize, disabled = false, invalid, material, box, lift = 0, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, width }: SpatialFileUploadProps) {
  const auto = React.useId();
  const controlId = id ?? `spatial-file-upload-${auto}`;
  const { tokens, px, colors } = useGoozzSpatialTheme(material);
  const measure = useSpatialMeasure();
  const placed = useSpatialPlacement(box, lift, position, px(1));
  const zone = React.useRef<THREE.Group>(null);

  const take = (files: FileList) => {
    const { kept, rejected } = sortFiles([...files], { accept, maxSize, multiple });
    if (kept.length) onFiles(kept);
    if (rejected.length) onReject?.(rejected);
  };
  const choose = useFileInput(accept, multiple, disabled, take);
  const over = useFileDrop(zone, disabled, take);
  const { state, pointerHandlers } = useSpatialControl({ id: controlId, label: label ?? invitation, disabled, onPress: choose });

  const wide = placed.size ? placed.size[0] / px(1) : (width ?? px(DROPZONE.width)) / px(1);
  const border = tokens.border.thick;
  const room = wide - 2 * (border + DROPZONE.padX);
  const words = measure(invitation, "body", room);
  const hint = children ? measure(children, "small", room) : null;
  const rows = dropzoneRows(words.height, hint?.height ?? 0, border);
  useSpatialFieldGrow(rows.height);
  const drop = box ? ((box.height - rows.height) / 2) * px(1) : 0;

  // .gz-dropzone > svg: translate, on --gz-motion-base ease-bounce.
  const pressed = state.phase === "pressed";
  const moved = disabled ? 0 : over ? DROPZONE.over : pressed ? DROPZONE.active : state.phase === "hovered" ? DROPZONE.hover : 0;
  const shift = useSpatialTween(moved, tokens.motion.base, tokens.motion.easeBounce);
  const icon = React.useRef<THREE.Group>(null);
  useFrame(() => {
    if (icon.current) icon.current.position.y = -shift.current * px(1);
  });
  const art = React.useMemo(() => <Upload tint={false} aria-hidden />, []);

  const lit = !disabled && (over || state.focused);
  const color = invalid ? colors.danger : lit ? colors.text : colors.textMuted;
  const dashed = !over || disabled;
  const paint = React.useCallback(
    (ctx: CanvasRenderingContext2D, k: number) => paintDropzoneBorder(ctx, k, { width: wide, height: rows.height, radius: tokens.radius.md, border, color, dashed }),
    [wide, rows.height, tokens.radius.md, border, color, dashed],
  );
  const surface: SpatialSurfaceState = disabled ? "disabled" : lit || state.phase === "hovered" ? "hover" : "rest";

  return (
    <group position={[placed.at[0], placed.at[1] + drop, placed.at[2]]} rotation={rotation} scale={scale}>
      {children && <Note id={`${controlId}-hint`} role="text" text={children} />}
      <group ref={zone}>
        <SpatialSurface
          size={[px(wide), px(rows.height)]}
          tone="sunken"
          state={surface}
          material={material}
          finish="field"
          relief={colors.isGlass ? "flat" : "sunken"}
          radius={tokens.radius.md}
          feedback={STILL}
          animate={false}
          border={0}
          band={0}
          opacity={disabled ? DROPZONE.disabledOpacity : undefined}
          paint={paint}
          handlers={pointerHandlers}
          hitPadding={0}
          name={controlId}
        >
          <group ref={icon}>
            <SpatialIcon icon={art} size={DROPZONE.icon} color={over ? colors.text : colors.textMuted} at={{ x: wide / 2, y: rows.icon }} lift={2} material={material} />
          </group>
          <SpatialText variant="body" align="center" material={material} maxWidth={room} box={{ x: border + DROPZONE.padX, y: rows.label - words.height / 2, width: room, height: words.height }}>
            {invitation}
          </SpatialText>
          {hint && (
            <SpatialText variant="small" tone="muted" align="center" material={material} maxWidth={room} box={{ x: border + DROPZONE.padX, y: rows.hint - hint.height / 2, width: room, height: hint.height }}>
              {children!}
            </SpatialText>
          )}
        </SpatialSurface>
      </group>
    </group>
  );
}

export type SpatialFileUploadItemLabels = { remove: (name: string) => string; done: string };
const ITEM_LABELS: SpatialFileUploadItemLabels = { remove: (name) => `Remove ${name}`, done: "Uploaded" };

export type SpatialFileUploadItemProps = Placed & {
  name: string;
  /** In bytes. */
  size?: number;
  /** 0 to 100. Shows a bar until it is 100, then a check. */
  progress?: number;
  /** Why this file failed. Takes the place of the bar. */
  error?: string;
  onRemove?: () => void;
  /** Locale of the size. Default: the browser's. */
  locale?: string;
  /** Built-in strings (localisation). */
  labels?: Partial<SpatialFileUploadItemLabels>;
};

/** The row's remove button: a ghost icon button. */
function Remove({ id, label, size, onPress, material }: { id: string; label: string; size: number; onPress: () => void; material?: GoozzSpatialMaterial }) {
  const { tokens, px } = useGoozzSpatialTheme(material);
  const { state, pointerHandlers } = useSpatialControl({ id, label, onPress });
  return (
    <SpatialSurface size={[px(size), px(size)]} tone="sunken" finish="plain" relief="flat" depth={0} border={0} band={0} radius={tokens.radius.full} animate={false} material={material} opacity={state.focused || state.phase !== "idle" ? 1 : 0} focus={state.focused} handlers={pointerHandlers} hitPadding={0} name={id} />
  );
}

/** A line of the mirror: a row's name and size, why it failed, its "Uploaded", the zone's small print. */
function Note({ id, role, text }: { id: string; role: "text" | "alert" | "img"; text: string }) {
  useSpatialNote(id, role, text);
  return null;
}

/** One file of the list: its name, its size or how far it has got or why it failed, a check when done, a remove button. */
function SpatialFileUploadItem({ id, name, size, progress, error, onRemove, locale, labels, material, box, lift = 0, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, width }: SpatialFileUploadItemProps) {
  const auto = React.useId();
  const itemId = id ?? `spatial-file-${auto}`;
  const L = { ...ITEM_LABELS, ...labels };
  const { px, colors } = useGoozzSpatialTheme(material);
  const measure = useSpatialMeasure();
  const placed = useSpatialPlacement(box, lift, position, px(1));
  const done = !error && progress !== undefined && progress >= 100;
  const bar = !error && progress !== undefined && !done;

  const wide = placed.size ? placed.size[0] / px(1) : (width ?? px(DROPZONE.width)) / px(1);
  const columns = fileItemColumns(wide, done, Boolean(onRemove));
  const title = measure(name, "small");
  const note = error ?? (!bar && size !== undefined ? formatBytes(size, locale) : undefined);
  const noted = note ? measure(note, "small", columns.textWidth).height : bar ? FILE_ITEM.barMargin + FILE_ITEM.barHeight : 0;
  const stack = title.height + (noted ? FILE_ITEM.rowGap + noted : 0);
  const tall = Math.max(FILE_ITEM.minHeight, stack);
  const top = (tall - stack) / 2;
  const frame = React.useMemo(() => centredFrame(wide, tall, px(1)), [wide, tall, px]);

  const rise = useSpatialPose(useKitAnimation("gz-rise var(--gz-motion-enter) var(--gz-motion-ease-out)"), name, true);
  const file = React.useMemo(() => <FileGlyph tint={false} aria-hidden />, []);
  const check = React.useMemo(() => <Check tint={false} strokeWidth={3.2} aria-hidden />, []);
  const cross = React.useMemo(() => <X tint={false} strokeWidth={3.2} aria-hidden />, []);
  const removeBox = { x: columns.button, y: (tall - FILE_ITEM.button) / 2, width: FILE_ITEM.button, height: FILE_ITEM.button };

  return (
    <group position={placed.at} rotation={rotation} scale={scale}>
      <Note id={`${itemId}-name`} role="text" text={size === undefined ? name : `${name}, ${formatBytes(size, locale)}`} />
      {error && <Note id={`${itemId}-error`} role="alert" text={error} />}
      {done && <Note id={`${itemId}-done`} role="img" text={L.done} />}
      <SpatialPoseGroup pose={rise}>
        <SpatialSurfaceFrameContext.Provider value={frame}>
          <SpatialIcon icon={file} size={FILE_ITEM.icon} color={colors.textMuted} at={{ x: FILE_ITEM.icon / 2, y: tall / 2 }} material={material} />
          <SpatialText variant="small" material={material} box={{ x: columns.text, y: top + title.height / 2 }}>
            {ellipsize(name, columns.textWidth, (word) => measure(word, "small").width)}
          </SpatialText>
          {note && (
            <SpatialText variant="small" tone={error ? "danger" : "muted"} material={material} maxWidth={columns.textWidth} box={{ x: columns.text, y: top + title.height + FILE_ITEM.rowGap + noted / 2 }}>
              {note}
            </SpatialText>
          )}
          {bar && (
            <SpatialProgress id={`${itemId}-progress`} label={name} value={progress} size="sm" material={material} box={{ x: columns.text, y: top + title.height + FILE_ITEM.rowGap + FILE_ITEM.barMargin, width: columns.textWidth, height: FILE_ITEM.barHeight }} />
          )}
          {done && <SpatialIcon icon={check} size={FILE_ITEM.done} color={colors.success} at={{ x: columns.done + FILE_ITEM.done / 2, y: tall / 2 }} material={material} />}
          {onRemove && (
            <>
              <group position={frame.place(removeBox, 1)}>
                <Remove id={`${itemId}-remove`} label={L.remove(name)} size={FILE_ITEM.button} onPress={onRemove} material={material} />
              </group>
              <SpatialIcon icon={cross} size={FILE_ITEM.glyph} color={colors.text} at={{ x: columns.button + FILE_ITEM.button / 2, y: tall / 2 }} lift={3} material={material} />
            </>
          )}
        </SpatialSurfaceFrameContext.Provider>
      </SpatialPoseGroup>
    </group>
  );
}

export { SpatialFileUpload, SpatialFileUploadItem };
```

npm: `import { SpatialFileUpload, SpatialFileUploadItem } from "@goozz-ui/ui/spatial"` (after `npm install @goozz-ui/ui three @react-three/fiber @react-three/xr`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
