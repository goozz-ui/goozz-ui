// Every documentation page, in sidebar order. Examples live in ./examples and are
// shown both rendered and as source (via Vite's ?raw), so code and preview never drift.
// Everything heavy is loaded on demand: each example is its own chunk, and source code
// is fetched only when a Code or Manual tab opens.
import { lazy, type ComponentType, type LazyExoticComponent } from "react";
import { ICON_COUNT } from "./pages/home/icon-count";
import { doc as currency_barDoc } from "./entries/currency-bar";
import { doc as purchase_dialogDoc } from "./entries/purchase-dialog";
import { doc as shopDoc } from "./entries/shop";
import { doc as perk_pickerDoc } from "./entries/perk-picker";
import { doc as buff_barDoc } from "./entries/buff-bar";
import { doc as tool_dockDoc } from "./entries/tool-dock";
import { doc as skill_treeDoc } from "./entries/skill-tree";
import { doc as craftingDoc } from "./entries/crafting";
import { doc as order_boardDoc } from "./entries/order-board";
import { doc as leaderboardDoc } from "./entries/leaderboard";
import { doc as dialogue_boxDoc } from "./entries/dialogue-box";
import { doc as reward_revealDoc } from "./entries/reward-reveal";
import { doc as game_menuDoc } from "./entries/game-menu";
import { doc as game_hudDoc } from "./entries/game-hud";
import { doc as game_inputDoc } from "./entries/game-input";
import { doc as key_hintDoc } from "./entries/key-hint";
import { doc as game_combatDoc } from "./entries/game-combat";
import { doc as game_flowDoc } from "./entries/game-flow";
import { doc as game_economyDoc } from "./entries/game-economy";
import { doc as game_shellDoc } from "./entries/game-shell";
import { doc as plot_gridDoc } from "./entries/plot-grid";
import { doc as growth_timerDoc } from "./entries/growth-timer";
import { doc as day_clockDoc } from "./entries/day-clock";
import { doc as speed_linesDoc } from "./entries/speed-lines";
import { doc as screen_flashDoc } from "./entries/screen-flash";
import { doc as character_portraitDoc } from "./entries/character-portrait";
import { doc as cut_inDoc } from "./entries/cut-in";
import { doc as combo_counterDoc } from "./entries/combo-counter";
import { doc as scoreboardDoc } from "./entries/scoreboard";
import { doc as skill_chargeDoc } from "./entries/skill-charge";
import { doc as victory_bannerDoc } from "./entries/victory-banner";
import { doc as game_momentsDoc } from "./entries/game-moments";
import { doc as sceneDoc } from "./entries/scene";
import { doc as sceneEffectsDoc } from "./entries/scene-effects";
import { doc as parallax_sceneDoc } from "./entries/parallax-scene";
import { doc as parallax_layerDoc } from "./entries/parallax-layer";
import { doc as paper_tearDoc } from "./entries/paper-tear";
import { doc as quest_logDoc } from "./entries/quest-log";
import { doc as achievementsDoc } from "./entries/achievements";
import { doc as daily_rewardDoc } from "./entries/daily-reward";
import { doc as knobDoc } from "./entries/knob";
import { doc as gaugeDoc } from "./entries/gauge";
import { doc as status_indicatorDoc } from "./entries/status-indicator";
import { doc as time_series_chartDoc } from "./entries/time-series-chart";
import { SPATIAL_COMPONENTS, SPATIAL_DOCS, SPATIAL_SECTIONS } from "./entries/spatial";

import { FONT_FAMILIES } from "./fonts";

const exampleLoaders = import.meta.glob<{ default: ComponentType }>("./examples/*.tsx");
const exampleSources = import.meta.glob<string>("./examples/*.tsx", { query: "?raw", import: "default" });
const uiSources = import.meta.glob<string>("../components/ui/*.tsx", { query: "?raw", import: "default" });
const libSources = import.meta.glob<string>("../lib/*.ts", { query: "?raw", import: "default" });
const spatialComponentSources = import.meta.glob<string>("../spatial/components/*.tsx", { query: "?raw", import: "default" });
const spatialCoreSources = import.meta.glob<string>("../spatial/*.{ts,tsx}", { query: "?raw", import: "default" });
/** Every foundation module, for the Manual tab of each Spatial page: the files the registry's spatial-core item installs. Read from the same list loadUiSource loads them by. */
const SPATIAL_FOUNDATION_FILES = Object.keys(spatialCoreSources).map((path) => path.replace("../", "")).filter((path) => path !== "spatial/index.ts").sort();

export type Example = {
  id: string;
  title?: string;
  description?: string;
  Component: LazyExoticComponent<ComponentType>;
  loadCode: () => Promise<string>;
};
export type Prop = { name: string; type: string; default?: string; description: string };
export type ComponentDoc = {
  slug: string;
  title: string;
  description: string;
  file: string; // components/ui/<file>.tsx
  extraFiles?: string[];
  dependencies: string[];
  radix?: string;
  examples: { id: string; title?: string; description?: string }[];
  usage: string;
  props?: Prop[];
  notes?: string[];
  // What a Goozz Spatial page states on top of that (every field, see SpatialDoc in ./entries/spatial): the
  // sidebar section it stands in, its place in that section, its line in the registry and its overview card.
  section?: string;
  order?: number;
  short?: string;
  card?: { what: string; props: string };
};

const lazyCache = new Map<string, LazyExoticComponent<ComponentType>>();

export function example(id: string, title?: string, description?: string): Example {
  const key = `./examples/${id}.tsx`;
  const load = exampleLoaders[key];
  if (!load) throw new Error(`missing example ${id}`);
  let Component = lazyCache.get(id);
  if (!Component) lazyCache.set(id, (Component = lazy(load)));
  return { id, title, description, Component, loadCode: async () => (await exampleSources[key]()).trim() };
}
/** Source file of an example, as the build manifest names it (used to preload a page's chunks). */
export const exampleFile = (id: string) => `src/docs/examples/${id}.tsx`;

/** Target path shown in Manual install instructions and Markdown twins. */
export function sourceFilePath(file: string): string {
  if (file.startsWith("spatial/")) return file;
  if (file.startsWith("lib/")) return `${file}.ts`;
  if (file.startsWith("spatial-")) return `spatial/components/${file}.tsx`;
  return `components/ui/${file}.tsx`;
}

export const loadUiSource = async (file: string) => {
  const loader = file.startsWith("spatial/")
    ? spatialCoreSources[`../${file}`]
    : file.startsWith("lib/")
      ? libSources[`../${file}.ts`]
      : file.startsWith("spatial-")
      ? spatialComponentSources[`../spatial/components/${file}.tsx`]
      : uiSources[`../components/ui/${file}.tsx`];
  return ((await loader?.()) ?? "").trim();
};

export const components: ComponentDoc[] = [
  {
    slug: "button", title: "Button", file: "button", dependencies: ["radix-ui", "class-variance-authority"],
    description: "A chunky pressable block. It lifts on hover and sinks when pressed.",
    examples: [
      { id: "button-demo" },
      { id: "button-states", title: "States", description: "Rest, hover, pressed, keyboard focus and disabled. Disabled keeps its shape and sinks toward the surface (muted text, no glow, no contrasting wall), so it is quieter than any enabled button on light and dark palettes." },
      { id: "button-sizes", title: "Sizes" },
      { id: "button-icon", title: "With an icon", description: "Any icon from `@goozz-ui/icons` sits beside the label at 1.15em and takes the text colour. Browse all of them in the [icons gallery](/docs/icons)." },
      { id: "button-loading", title: "Loading", description: "`pending` shows a spinner where the label was, sets aria-busy and blocks clicks. The button keeps its width, and a screen reader still hears the label." },
    ],
    usage: `import { Button } from "@/components/ui/button"\n\n<Button variant="reward">Claim reward</Button>`,
    props: [
      { name: "variant", type: '"default" | "primary" | "secondary" | "success" | "reward" | "outline" | "ghost" | "destructive"', default: '"default"', description: "Face and wall colours, from the active palette. `primary` is the same face as `default`." },
      { name: "size", type: '"default" | "md" | "sm" | "lg" | "icon" | "icon-sm"', default: '"default"', description: "Every size keeps a 44 px touch target or more. `md` is the same as `default`." },
      { name: "pending", type: "boolean", default: "false", description: "Spinner in place of the label, aria-busy, disabled while true. The width does not change." },
      { name: "error", type: "boolean | string", default: "false", description: "Danger ring; a string is the tooltip." },
      { name: "sound", type: "boolean", default: "true", description: "Press cue inside the sound provider." },
      { name: "asChild", type: "boolean", default: "false", description: "Render the child element (for example a link) with button styling." },
    ],
  },
  {
    slug: "copy-button", title: "Copy Button", file: "copy-button", extraFiles: ["button"], dependencies: ["@goozz-ui/icons"],
    description: "Copies a text and says so: the icon turns into a check for two seconds, and a screen reader hears it.",
    examples: [{ id: "copy-button-demo" }],
    usage: `import { CopyButton } from "@/components/ui/copy-button"\n\n<CopyButton value={inviteCode} />\n<CopyButton value={link}>Copy link</CopyButton>`,
    props: [
      { name: "value", type: "string", description: "The text that goes to the clipboard." },
      { name: "children", type: "ReactNode", description: "A label beside the icon. Without it the button is an icon named by labels.copy." },
      { name: "labels", type: "Partial<CopyButtonLabels>", description: "copy, copied and failed, for other languages." },
    ],
    notes: ["When the browser refuses, the button turns red and says so. Browsers allow copying on https and localhost only.", "variant and size work as on Button."],
  },
  {
    slug: "field", title: "Field", file: "field", extraFiles: ["label"], dependencies: ["radix-ui"],
    description: "One form row: a label, a control, a hint and a message. Field gives them ids and wires them together, so a click on the label, a screen reader and the invalid look all find the same control.",
    examples: [
      { id: "field-demo", description: "Send it empty to see the message arrive and the control follow." },
      { id: "field-controls", title: "Around other controls", description: "FieldControl takes Input, Textarea, SelectTrigger, NumberField or Combobox." },
    ],
    usage: `import { Field, FieldControl, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

<Field required>
  <FieldLabel>Village name</FieldLabel>
  <FieldControl><Input name="village" /></FieldControl>
  <FieldDescription>Up to 12 letters.</FieldDescription>
  <FieldError>{errors.village}</FieldError>
</Field>`,
    props: [
      { name: "invalid", type: "boolean", description: "Marks the control. A FieldError with a message does it by itself." },
      { name: "required", type: "boolean", description: "Adds the mark to the label and aria-required to the control. Checking stays in your form." },
      { name: "disabled", type: "boolean", description: "Disables the control in FieldControl. Radix Select takes disabled on its root." },
      { name: "id", type: "string", description: "Id of the control. A generated one is used when left out." },
    ],
    notes: ["FieldError without children draws nothing, so it can stay in the form.", "Works with any form library: pass its props to the control, and its message to FieldError."],
  },
  {
    slug: "input", title: "Input", file: "input", dependencies: [],
    props: [
      { name: "type", type: "string", description: "Choose a native input type such as email." },
      { name: "value / defaultValue", type: "string or number", description: "Control the current value or set an initial value." },
      { name: "onChange", type: "ChangeEventHandler<HTMLInputElement>", description: "Read the new text from currentTarget.value." },
      { name: "readOnly / disabled", type: "boolean", description: "Read-only fields remain focusable. Disabled fields are omitted from form submission." },
    ],
    description: "A text field carved into the surface: the opposite of a button, it sinks in.",
    examples: [
      { id: "input-demo" },
      { id: "input-label", title: "With label and hint" },
      { id: "input-states", title: "States", description: "Focus ring, invalid (shakes once, plus a written message), disabled." },
    ],
    usage: `import { Input } from "@/components/ui/input"\n\n<Input placeholder="Name your village…" />`,
    notes: ["Set aria-invalid=\"true\" for errors and always pair it with text; colour alone is never the only signal."],
  },
  {
    slug: "input-group", title: "Input Group", file: "input-group", extraFiles: ["input"], dependencies: [],
    description: "An icon, a unit, the text and a button in one well. A click on any quiet part lands in the text.",
    examples: [{ id: "input-group-demo" }],
    usage: `import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"\n\n<InputGroup>\n  <InputGroupInput aria-label="Price" inputMode="decimal" />\n  <InputGroupAddon>coins / kg</InputGroupAddon>\n</InputGroup>`,
    props: [
      { name: "InputGroupInput", type: "input props", description: "The text itself. Its focus, aria-invalid and disabled dress the whole well." },
      { name: "InputGroupAddon", type: "span props", description: "An icon or a unit. Add aria-hidden to an icon that only decorates." },
      { name: "Button", type: 'variant="ghost" size="icon-sm"', description: "Any Button of the kit fits in the well: clear, show, copy." },
    ],
    notes: ["Inside a Field, wrap InputGroupInput with FieldControl, not the group."],
  },
  {
    slug: "tag-input", title: "Tag Input", file: "tag-input", extraFiles: ["input-group", "badge", "lib/controllable", "lib/tags"], dependencies: ["@goozz-ui/icons"],
    description: "Several short words in one field. Enter, a comma, a pasted list or leaving the field makes a tag; Backspace takes the last one back.",
    examples: [{ id: "tag-input-demo" }],
    usage: `import { TagInput } from "@/components/ui/tag-input"\n\n<TagInput aria-label="Labels" defaultValue={["rice"]} onValueChange={setTags} />`,
    props: [
      { name: "value / defaultValue", type: "string[]", description: "The tags." },
      { name: "onValueChange", type: "(tags: string[]) => void", description: "Called when tags are added or one is removed." },
      { name: "maxTags", type: "number", description: "The most it takes. Then it only removes." },
      { name: "name", type: "string", description: "Sends one form value for each tag." },
      { name: "labels", type: "Partial<TagInputLabels>", description: "remove, added and removed: what a screen reader hears." },
    ],
    notes: ["A word that is already there is not added again. Capitals do not count as a difference; accents do.", "To choose from a known list, use Combobox."],
  },
  {
    slug: "carousel", title: "Carousel", file: "carousel", extraFiles: ["button", "glyphs", "lib/controllable"], dependencies: [],
    description: "Slides that snap into place. Swipe, drag with the mouse, use the arrow keys, the two buttons or the dots.",
    examples: [{ id: "carousel-demo" }],
    usage: `import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, CarouselDots } from "@/components/ui/carousel"\n\n<Carousel>\n  <CarouselContent>\n    <CarouselItem>One</CarouselItem>\n    <CarouselItem>Two</CarouselItem>\n  </CarouselContent>\n  <CarouselPrevious />\n  <CarouselDots />\n  <CarouselNext />\n</Carousel>`,
    props: [
      { name: "index / defaultIndex", type: "number", description: "The slide shown, from 0." },
      { name: "onIndexChange", type: "(index: number) => void", description: "Called when another slide is shown, however it got there." },
      { name: "--carousel-item", type: "CSS length", description: "Width of a slide. Default 100%; 80% lets the next one peek." },
      { name: "CarouselPrevious / CarouselNext", type: "Button props", description: "They stop at the ends; the carousel does not loop." },
      { name: "labels", type: "Partial<CarouselLabels>", description: "carousel, previous, next, slide and goTo." },
    ],
    notes: ["It never moves by itself.", "With one slide or none, the buttons and dots are not shown.", "Keep a slide at least half as wide as the view."],
  },
  {
    slug: "input-otp", title: "Input OTP", file: "input-otp", extraFiles: ["input"], dependencies: ["radix-ui"],
    description: "A one-time code in separate cells, with paste and SMS autofill.",
    examples: [{ id: "input-otp-demo" }],
    usage: `import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"\n\n<InputOTP aria-label="Code" name="code" autoSubmit onAutoSubmit={check}>\n  <InputOTPGroup>\n    <InputOTPSlot />\n    <InputOTPSlot />\n    <InputOTPSlot />\n    <InputOTPSlot />\n  </InputOTPGroup>\n</InputOTP>`,
    props: [
      { name: "value / defaultValue", type: "string", description: "The code so far." },
      { name: "onValueChange / onAutoSubmit", type: "(value: string) => void", description: "Each change, and the full code when autoSubmit is set." },
      { name: "validationType", type: '"numeric" | "alpha" | "alphanumeric" | "none"', description: "Which characters it takes. Default numeric." },
      { name: "type / name", type: '"text" | "password" / string', description: "Hide the characters; name the value the form sends." },
      { name: "aria-invalid", type: "InputOTPSlot prop", description: "Marks the cells of a wrong code. Say why in text too." },
    ],
    notes: ["Built on Radix OneTimePasswordField, which Radix still exports as unstable_.", "Give the whole field a name with aria-label. Each cell is read as Character 1 of 6.", "The cells read left to right also on a right to left page."],
  },
  {
    slug: "radial-menu", title: "Radial Menu", file: "radial-menu", extraFiles: ["portal-theme", "lib/controllable", "lib/radial"], dependencies: ["radix-ui"],
    description: "Actions on a ring around the button that opens them, for a tile, a unit or a tool.",
    examples: [{ id: "radial-menu-demo" }],
    usage: `import { RadialMenu, RadialMenuTrigger, RadialMenuContent, RadialMenuItem } from "@/components/ui/radial-menu"\n\n<RadialMenu>\n  <RadialMenuTrigger asChild><Button>Actions</Button></RadialMenuTrigger>\n  <RadialMenuContent>\n    <RadialMenuItem label="Water" icon={<Droplets />} onSelect={water} />\n    <RadialMenuItem label="Plant" icon={<Sprout />} onSelect={plant} />\n  </RadialMenuContent>\n</RadialMenu>`,
    props: [
      { name: "RadialMenuContent · radius", type: "number", description: "Distance in px from the centre to each item. Default 88; it grows when items would touch." },
      { name: "RadialMenuItem · label", type: "string", description: "Shown under the icon. Keep it to one short word." },
      { name: "RadialMenuItem · icon", type: "ReactNode", description: "Decoration above the label." },
      { name: "onSelect / disabled", type: "DropdownMenu item props", description: "As on a Dropdown Menu item." },
    ],
    notes: ["Right and Left go round the ring; Up, Down, typing and Escape work as in a menu.", "Up to 8 items. Only RadialMenuItem goes inside.", "Near the edge of the screen the ring moves just enough to stay on it."],
  },
  {
    slug: "file-upload", title: "File Upload", file: "file-upload", extraFiles: ["input", "button", "progress", "lib/file-accept", "lib/use-locale"], dependencies: ["@goozz-ui/icons"],
    description: "Drop files or press to choose them, with a row for each: its size, its progress, its check or what went wrong.",
    examples: [
      { id: "file-upload-demo", title: "Many files", description: "Nothing leaves your computer in this example." },
      { id: "file-upload-single", title: "One file", description: "Choosing again replaces it." },
    ],
    usage: `import { FileUpload, FileUploadList, FileUploadItem } from "@/components/ui/file-upload"\n\n<FileUpload multiple accept="image/*" maxSize={5_000_000} onFiles={send} onReject={explain}>\n  Pictures up to 5 MB\n</FileUpload>\n<FileUploadList>\n  <FileUploadItem name="terrace.jpg" size={1_240_000} progress={40} onRemove={cancel} />\n</FileUploadList>`,
    props: [
      { name: "onFiles", type: "(files: File[]) => void", description: "The files that pass accept, maxSize and multiple. You keep and send them." },
      { name: "onReject", type: '(rejected: { file, reason }[]) => void', description: 'The files turned away, for "type", "size" or "count".' },
      { name: "accept / multiple / maxSize", type: "string / boolean / number", description: "Which files, more than one, and the most bytes of one file. They hold for a drop too." },
      { name: "label / children", type: "ReactNode", description: "The invitation, and the small print under it." },
      { name: "FileUploadItem · progress", type: "number", description: "0 to 100. A bar until it is 100, then a check." },
      { name: "FileUploadItem · error", type: "ReactNode", description: "Why this file failed. Takes the place of the bar." },
      { name: "FileUploadItem · preview", type: "string", description: "A picture URL, shown small in place of the file icon. You revoke an object URL when the row goes." },
    ],
    notes: ["One file or many: without multiple it hands over one file, and you replace the one you had.", "The kit never sends files. You keep them and do the upload.", "For a grid of pictures with the same rules, use [Photo Gallery](/docs/components/photo-gallery).", "accept is read from the name and the type the browser reports. Check the content of a file again on your server."],
  },
  {
    slug: "photo-gallery", title: "Photo Gallery", file: "photo-gallery", extraFiles: ["button", "carousel", "dialog", "file-upload", "glyphs", "progress", "lib/controllable", "lib/file-accept"], dependencies: ["@goozz-ui/icons", "radix-ui"],
    description: "A grid of pictures that open in a big view, with an uploader when you want one.",
    examples: [
      { id: "photo-gallery-demo", title: "Gallery", description: "Press a picture. Arrow keys, the two buttons or a swipe go through them; Escape closes." },
      { id: "photo-gallery-upload", title: "With an uploader", description: "Progress is simulated and nothing leaves your computer. A file with \"fail\" in its name fails." },
    ],
    usage: `import { PhotoGallery } from "@/components/ui/photo-gallery"\n\n<PhotoGallery\n  photos={photos}            // { id?, src, alt, thumb?, caption?, progress?, error? }\n  onFiles={upload}           // leave out for a plain gallery\n  onReject={explain}\n  onRemove={(photo) => remove(photo.id)}\n  maxSize={5_000_000}\n/>`,
    props: [
      { name: "photos", type: "Photo[]", description: "{ id?, src, alt, thumb?, caption?, progress?, error? }. thumb is the grid picture; default src." },
      { name: "openIndex / defaultOpenIndex / onOpenIndexChange", type: "number | null", description: "The photo in the big view, as an index into photos." },
      { name: "size", type: "number", description: "Minimum thumbnail width in px. Default 132." },
      { name: "onFiles", type: "(files: File[]) => void", description: "Turns the uploader on: an add tile and dropping anywhere on the gallery." },
      { name: "accept / multiple / maxSize / disabled / onReject", type: "as File Upload", description: "Same meaning. accept is image/* and multiple is true by default." },
      { name: "progress / error", type: "number / ReactNode", description: "On a photo. Under 100 the tile shows a bar; an error is shown and read out. Neither opens." },
      { name: "onRemove", type: "(photo, index) => void", description: "Puts a remove button on each tile." },
      { name: "labels", type: "Partial<PhotoGalleryLabels>", description: "gallery, add, photo, count, remove, previous, next and close." },
    ],
    notes: ["The kit never sends files. You keep photos, do the upload and set progress and error. You revoke object URLs.", "This is the preview grid of an uploader. For the place that keeps every file of an app, use [Media Library](/docs/components/media-library).", "This is for pictures. For a collection book of found and locked entries, use [Gallery](/docs/components/gallery)."],
  },
  {
    slug: "media-library", title: "Media Library", file: "media-library", extraFiles: ["alert-dialog", "breadcrumb", "button", "checkbox", "copy-button", "file-upload", "glyphs", "input", "input-group", "label", "pagination", "progress", "select", "table", "textarea", "toggle-group", "lib/controllable", "lib/media", "lib/fold", "lib/file-accept", "lib/use-locale"], dependencies: ["@goozz-ui/icons"],
    description: "Every file an app has: search and filter them, read and describe them, delete, upload and choose.",
    examples: [
      { id: "media-library-demo", title: "Library", description: "Press a file to open its page; tick several to delete them (Shift ticks a range). Upload is simulated and nothing leaves your computer. A file with \"fail\" in its name fails." },
      { id: "media-library-choose", title: "Choose files", description: "With onSelect, in a Dialog: the library picks files for something else." },
    ],
    usage: `import { MediaLibrary } from "@/components/ui/media-library"\n\n<MediaLibrary\n  items={files}              // { id, name, type, src, thumb?, size?, width?, height?, uploadedAt?, alt?, title?, caption?, progress?, error? }\n  onFiles={upload}           // leave a callback out and its controls are not shown\n  onEdit={(id, edit) => save(id, edit)}\n  onDelete={(ids) => remove(ids)}\n  onSelect={(chosen) => insert(chosen)}\n  maxSize={5_000_000}\n/>`,
    props: [
      { name: "items", type: "MediaItem[]", description: "{ id, name, type, src, thumb?, size?, width?, height?, uploadedAt?, alt?, title?, caption?, progress?, error? }. type is the MIME type. Newest first." },
      { name: "onFiles / onReject / accept / maxSize / multiple", type: "as File Upload", description: "The Upload button and dropping. multiple is true by default." },
      { name: "onEdit", type: "(id, { alt?, title?, caption? }) => void", description: "Makes the text fields editable. Saved on leaving a field, and on Enter in a one-line field." },
      { name: "onDelete", type: "(ids: string[]) => void", description: "Shows Delete, for one file or the ticked ones. Called after a confirmation." },
      { name: "onSelect / chooseMultiple", type: "(items: MediaItem[]) => void / boolean", description: "Shows Choose: the ticked files, or the open one. One file unless chooseMultiple." },
      { name: "defaultView", type: '"grid" | "list"', description: "Default grid." },
      { name: "pageSize", type: "number", description: "Files on one page. Default 24." },
      { name: "openId / defaultOpenId / onOpenIdChange", type: "string | null", description: "The file open on its own page: give each file an address. An id that is not in items shows the files." },
      { name: "locale / labels", type: "string / Partial<MediaLibraryLabels>", description: "Dates and sizes, and every built-in string." },
    ],
    notes: [
      "This is where an app keeps every uploaded file. To show the pictures of one upload or one post in a grid, use [Photo Gallery](/docs/components/photo-gallery).",
      "The kit never sends, stores or deletes files. You keep items and do the network. You revoke object URLs.",
      "A link or a player is only made for http(s), blob, data: pictures, video and sound, and relative URLs. Check uploaded files again on your server.",
      "A file opens on its own page inside the library, with breadcrumbs back. Page, search, filters and ticked files are kept. The page has two columns when the library is 600 px wide or more.",
    ],
  },
  {
    slug: "number-field", title: "Number Field", file: "number-field", extraFiles: ["button", "input", "lib/controllable", "lib/number-step"], dependencies: ["@goozz-ui/icons"],
    description: "A number in a well between two keys. Press a key for one step or hold it to keep going, type the number, or use the arrows.",
    examples: [{ id: "number-field-demo" }, { id: "number-field-steps", title: "Decimals, negatives, disabled" }],
    usage: `import { NumberField } from "@/components/ui/number-field"\n\n<NumberField aria-label="Sacks" defaultValue={3} min={0} max={99} onValueChange={(n) => setSacks(n)} />`,
    props: [
      { name: "value / defaultValue", type: "number | null", description: "The number, or null while the field is empty." },
      { name: "onValueChange", type: "(value: number | null) => void", description: "Called by a step at once, and by typing on Enter or when the field is left." },
      { name: "min / max", type: "number", description: "The range. A typed number outside it moves to the nearest edge." },
      { name: "step", type: "number", description: "Size of one step. Default 1. Page Up and Page Down take ten." },
      { name: "labels", type: "Partial<NumberFieldLabels>", description: "Names of the two buttons, for other languages." },
    ],
    notes: ["A comma or a point both work as the decimal mark.", "Name it with Field, a Label, or aria-label."],
  },
  {
    slug: "textarea", title: "Textarea", file: "textarea", dependencies: [],
    props: [
      { name: "rows", type: "number", description: "Set the initial number of visible lines." },
      { name: "value / defaultValue", type: "string", description: "Use one state model for the lifetime of the field." },
      { name: "onChange", type: "ChangeEventHandler<HTMLTextAreaElement>", description: "Update controlled text on every edit." },
      { name: "aria-invalid", type: "boolean", description: "Link the error message with aria-describedby." },
    ],
    description: "Multi-line version of Input with the same sunken well.",
    examples: [{ id: "textarea-demo" }],
    usage: `import { Textarea } from "@/components/ui/textarea"\n\n<Textarea placeholder="Write a note…" />`,
  },
  {
    slug: "label", title: "Label", file: "label", dependencies: ["radix-ui"],
    props: [
      { name: "htmlFor", type: "string", description: "Match the id of the control to move focus when clicked." },
      { name: "children", type: "ReactNode", description: "Provide visible text that describes the field." },
    ],
    description: "Accessible label that also lays out an inline control and its text.",
    examples: [{ id: "label-demo" }],
    usage: `import { Label } from "@/components/ui/label"\n\n<Label htmlFor="name">Village name</Label>`,
  },
  {
    slug: "checkbox", title: "Checkbox", file: "checkbox", extraFiles: ["glyphs"], dependencies: ["radix-ui"],
    props: [
      { name: "checked / defaultChecked", type: "boolean or indeterminate", description: "Use indeterminate for partially selected groups." },
      { name: "onCheckedChange", type: "(state) => void", description: "Handle both boolean and mixed states." },
      { name: "disabled", type: "boolean", description: "Prevent keyboard and pointer changes." },
      { name: "pending", type: "boolean", description: "Block interaction during an update." },
      { name: "error", type: "boolean or string", description: "Mark a failed update." },
      { name: "sound", type: "boolean", description: "Enable feedback inside the sound provider." },
    ],
    description: "Ticks with a little jelly wobble and a stamped check mark.",
    examples: [{ id: "checkbox-demo" }],
    usage: `import { Checkbox } from "@/components/ui/checkbox"\n\n<Checkbox defaultChecked />`,
  },
  {
    slug: "switch", title: "Switch", file: "switch", dependencies: ["radix-ui"],
    props: [
      { name: "checked / defaultChecked", type: "boolean", description: "Set the current or initial switch state." },
      { name: "onCheckedChange", type: "(checked: boolean) => void", description: "Persist the next state." },
      { name: "pending", type: "boolean", description: "Block interaction during an update." },
      { name: "error", type: "boolean or string", description: "Mark a failed update." },
      { name: "sound", type: "boolean", description: "Enable feedback inside the sound provider." },
    ],
    description: "A marble that rolls along a sunken groove and squashes as it lands.",
    examples: [{ id: "switch-demo" }],
    usage: `import { Switch } from "@/components/ui/switch"\n\n<Switch defaultChecked />`,
  },
  {
    slug: "slider", title: "Slider", file: "slider", dependencies: ["radix-ui"],
    props: [
      { name: "value / defaultValue", type: "number[]", description: "Provide one number per thumb." },
      { name: "min / max / step", type: "number", description: "Bound and quantize values." },
      { name: "onValueChange", type: "(values: number[]) => void", description: "Preview values while dragging." },
      { name: "onValueCommit", type: "(values: number[]) => void", description: "Persist the final selection." },
      { name: "pending", type: "boolean", description: "Block dragging during an update." },
      { name: "error", type: "boolean or string", description: "Mark invalid values." },
      { name: "sound", type: "boolean", description: "Enable ticks inside the sound provider." },
    ],
    description: "Groove and marble thumbs. Supports one value or a range.",
    examples: [{ id: "slider-demo" }, { id: "slider-range", title: "Range and disabled" }],
    usage: `import { Slider } from "@/components/ui/slider"\n\n<Slider defaultValue={[60]} max={100} step={1} aria-label="Volume" />`,
  },
  {
    slug: "rating", title: "Rating", file: "rating", extraFiles: ["lib/controllable", "sound"], dependencies: ["radix-ui", "@goozz-ui/icons"],
    description: "A score in stars. Pick one with a click or the arrow keys, or show an average down to a part of a star.",
    examples: [{ id: "rating-demo" }, { id: "rating-average", title: "An average", description: "`readOnly` is one picture to a screen reader: “Pumpkin soup: 4.6 of 5”." }],
    usage: `import { Rating } from "@/components/ui/rating"\n\n<Rating aria-label="Rate the soup" onValueChange={(score) => save(score)} />\n<Rating readOnly aria-label="Soup" value={4.6} />`,
    props: [
      { name: "value / defaultValue", type: "number", default: "0", description: "The score. 0 is not rated." },
      { name: "onValueChange", type: "(value: number) => void", description: "Called when a star is picked." },
      { name: "max", type: "number", default: "5", description: "How many stars." },
      { name: "readOnly", type: "boolean", default: "false", description: "Shows a score nobody can change here." },
      { name: "labels", type: "Partial<RatingLabels>", description: "score: the name of a score, for other languages." },
    ],
    notes: ["Set --star for another size: style={{ \"--star\": \"20px\" }}."],
  },
  {
    slug: "layout", title: "Layout", file: "layout", dependencies: ["radix-ui"], extraFiles: ["sound", "lib/sound-engine", "lib/lotus-drops"],
    description: "Use Container for page gutters, Stack for vertical spacing, Inline for wrapping rows and Grid for columns that fit the available width.",
    examples: [{ id: "layout-demo", description: "Resize the preview to see the beds wrap. The grid fits its parent, including inside a sidebar." }],
    usage: `import { Container, Grid, Inline, Stack } from "@goozz-ui/ui"

<Container>
  <Stack gap={6}>
    <Inline><strong>Greenhouse</strong><span>3 beds</span></Inline>
    <Grid columns={{ base: 1, md: 2, lg: 3 }} gap={{ base: 2, md: 4 }}><div>Mint</div><div>Basil</div><div>Thyme</div></Grid>
  </Stack>
</Container>`,
    props: [
      { name: "columns", type: "1 | 2 | 3 | 4 | 5 | 6 | 8 | 12 or { base, md?, lg? }", description: "Grid uses auto-fit by default. Both columns and gap accept responsive values. Wrap them in Container or GoozzProvider. The nearest wrapper supplies md at 40rem and lg at 64rem." },
      { name: "asChild", type: "boolean", description: "Apply Container, Grid, Stack or Inline to a single child such as a nav or section." },
      { name: "GoozzProvider", type: "palette, material, density, motion, sound, haptics, gamepad", description: "Scope a palette and material. Choose compact or comfortable density, system or reduced CSS motion. Enable sound, vibration on supported devices or D-pad navigation and A activation after focusing a control." },
      { name: "gap", type: "0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12", description: "Spacing token number. Stack and Grid default to 4, Inline to 2. Zero removes the gap." },
      { name: "Container", type: "div", description: "Centered with safe-area padding. Override --gz-layout-max and --gz-layout-gutter to fit your page." },
      { name: "Grid", type: "div", description: "Auto-fit columns start at --gz-layout-column (16rem) and shrink to fit narrow parents. Set gridTemplateColumns in style for a fixed layout." },
    ],
  },
  {
    slug: "site-header", title: "Site Header", file: "site-header", extraFiles: ["button", "dropdown-menu", "sheet"], dependencies: ["@goozz-ui/icons"],
    description: "The top of a site: brand, links with optional drop-downs and actions. When it gets narrow, the links move into a sheet.",
    examples: [{ id: "site-header-demo" }],
    usage: `import { SiteHeader } from "@/components/ui/site-header"\n\n<SiteHeader\n  sticky\n  skipTo="main"\n  brand="Sample Bakery"\n  links={[{ label: "Home", href: "/", current: true }, { label: "Visit", href: "/visit" }]}\n  actions={<Button size="sm">Order</Button>}\n/>`,
    props: [
      { name: "brand / brandHref", type: "ReactNode / string", description: "The name or logo, and where it leads. brandHref is \"/\"." },
      { name: "links", type: "SiteLink[]", description: "label, href, current and, for a drop-down, links. The parent's own href is the first item." },
      { name: "actions", type: "ReactNode", description: "Buttons that stay visible at every width." },
      { name: "sticky", type: "boolean", description: "Keeps it at the top. Targets and controls inside main stop below it." },
      { name: "skipTo", type: "string", description: "Id of the page's main element: adds a skip link, seen on focus." },
      { name: "linkAs", type: "ElementType", description: "What renders a link. Default a; pass next/link." },
      { name: "labels", type: "Partial<SiteHeaderLabels>", description: "nav, menu and skip." },
    ],
    notes: ["It collapses by its own width (48rem), not the window's, with CSS alone.", "current adds aria-current and an underline; a parent of the current page is marked too.", "Set current from your router.", "The bar fills its parent. Set --gz-site-width on a parent (62rem, say) to line its content, and Site Footer's, up with your page column.", "This preview is narrow, so it shows the sheet. Open it in fullscreen on a wide screen to see the links."],
  },
  {
    slug: "site-footer", title: "Site Footer", file: "site-footer", extraFiles: [], dependencies: [],
    description: "The bottom of a site: the brand, columns of links and a last row.",
    examples: [{ id: "site-footer-demo" }],
    usage: `import { SiteFooter } from "@/components/ui/site-footer"\n\n<SiteFooter brand="Sample Bakery" columns={[{ title: "Visit", links: [{ label: "Find us", href: "/visit" }] }]}>\n  <span>Sample footer text</span>\n</SiteFooter>`,
    props: [
      { name: "brand", type: "ReactNode", description: "Shown beside the columns." },
      { name: "columns", type: "SiteFooterColumn[]", description: "A title and its links. Each column is a navigation named by its title." },
      { name: "children", type: "ReactNode", description: "The last row." },
      { name: "linkAs", type: "ElementType", description: "What renders a link. Default a; pass next/link." },
    ],
    notes: ["It has no built-in text, so there are no labels to translate."],
  },
  {
    slug: "hero", title: "Hero", file: "hero", extraFiles: [], dependencies: [],
    description: "The opening of a page: a title, a line about it, actions and a picture.",
    examples: [{ id: "hero-demo" }],
    usage: `import { Hero } from "@/components/ui/hero"\n\n<Hero title="Warm bread from our street" description="Sample text." actions={<Button>See the loaves</Button>} media={<img src="/loaf.jpg" alt="A round loaf" />} />`,
    props: [
      { name: "title", type: "ReactNode", description: "The heading." },
      { name: "description", type: "ReactNode", description: "A short line under the title." },
      { name: "actions", type: "ReactNode", description: "Buttons or links." },
      { name: "media", type: "ReactNode", description: "A picture. It sits beside the text when there is room, else below it." },
      { name: "align", type: '"start" | "center"', default: '"start"', description: "center keeps everything in one centred column." },
      { name: "heading", type: '"h1" | "h2"', default: '"h1"', description: "Use h2 when the page already has its h1." },
    ],
    notes: ["It makes two columns when it is 48rem wide or more, by its own width and not the window's.", "It has no built-in text, no background and no space around it."],
  },
  {
    slug: "pricing", title: "Pricing", file: "pricing", extraFiles: ["card", "badge"], dependencies: ["@goozz-ui/icons", "radix-ui", "class-variance-authority"],
    description: "Plans side by side on one sheet, with a suggested one.",
    examples: [{ id: "pricing-demo" }],
    usage: `import { Pricing } from "@/components/ui/pricing"\n\n<Pricing plans={[{ id: "one", name: "One visit", price: "€10", action: <Button>Choose</Button> }]} />`,
    props: [
      { name: "plans", type: "PricingPlan[]", description: "{ id, name, price, period?, description?, features?, action?, badge? }. price is ready text: format money with formatMoney. A plan with a badge is the suggested one." },
      { name: "heading", type: '"h2" | "h3" | "h4"', default: '"h3"', description: "The level of each plan name." },
    ],
    notes: ["Plans sit side by side when it is 44rem wide or more, and stack below that.", "It has no built-in text and no monthly and yearly switch: pass other plans to change them."],
  },
  {
    slug: "prose", title: "Prose", file: "prose", extraFiles: [], dependencies: [],
    description: "Typography for article or Markdown HTML: headings, lists, links, quotes, code, tables and pictures.",
    examples: [{ id: "prose-demo" }],
    usage: `import { Prose } from "@/components/ui/prose"\n\n<Prose dangerouslySetInnerHTML={{ __html: html }} />`,
    props: [
      { name: "...props", type: "div props", description: "A wrapper only. Sanitise HTML you did not write before you pass it in." },
    ],
    notes: ["It works with or without Tailwind's preflight.", "Links, lists, headings and tables that carry a class are left alone, so kit components inside keep their look.", "Add tabIndex={0} to a pre that scrolls, so the keyboard reaches it."],
  },
  {
    slug: "app-shell", title: "App Shell", file: "app-shell", extraFiles: ["lib/controllable"], dependencies: [],
    description: "A responsive app frame with Sidebar, Workspace, SplitPane, Inspector and PropertyGrid. Change plots or resize the editor without losing edits.",
    examples: [{ id: "app-shell-demo" }],
    usage: `import { AppShell, Sidebar, Workspace, SplitPane, Inspector, PropertyGrid } from "@goozz-ui/ui"

<AppShell toolbar="Garden studio" sidebar={<Sidebar aria-label="Plots"><a href="#plot">Plot one</a></Sidebar>}>
  <SplitPane defaultSize={55} secondary={<Inspector aria-label="Details">
    <PropertyGrid><dt>Water</dt><dd>Daily</dd></PropertyGrid>
  </Inspector>}>
    <Workspace id="plot">Pumpkin</Workspace>
  </SplitPane>
</AppShell>`,
    props: [
      { name: "AppShell · toolbar / sidebar", type: "ReactNode", description: "Header content and optional collapsible navigation." },
      { name: "AppShell · sidebarOpen / defaultSidebarOpen / onSidebarOpenChange", type: "boolean / boolean / (open: boolean) => void", description: "Sidebar visibility. Controlled when sidebarOpen is given." },
      { name: "AppShell · labels", type: "Partial<AppShellLabels>", default: '{ menu: "Navigation" }', description: "`menu` names the sidebar toggle button." },
      { name: "SplitPane · secondary", type: "ReactNode", description: "Second panel. Both panels stay mounted when they stack." },
      { name: "defaultSize / size", type: "number", default: "60", description: "Primary panel percentage, bounded to 25–75. `size` is controlled; pair it with onSizeChange." },
      { name: "storageKey", type: "string", description: "Optional local storage key for the committed width. Use one per workspace." },
      { name: "onSizeChange", type: "(percent: number) => void", description: "Reports width changes during resizing." },
      { name: "SplitPane · labels", type: "Partial<SplitPaneLabels>", default: '{ resize: "Resize panels" }', description: "`resize` is the accessible name of the drag handle." },
    ],
    notes: ["Use Left and Right for two percentage points, Shift for ten, Home and End for bounds. Double-click resets the width. Navigation folds at 40rem and split panels stack at 32rem of their own container."],
  },
  {
    slug: "dashboard", title: "Dashboard", file: "dashboard", extraFiles: ["lib/controllable"], dependencies: [],
    description: "Responsive metric cards, a horizontal bar chart, notifications, onboarding and empty states. The host owns data and actions.",
    examples: [{ id: "dashboard-demo" }, { id: "empty-state-demo", title: "Empty state", description: "Say what will be here, and give the first step." }],
    usage: `import { Dashboard, MetricCard, Chart, EmptyState, NotificationCenter, Onboarding } from "@goozz-ui/ui"

<Dashboard>
  <MetricCard label="Harvest" value="96 kg" />
  <Chart label="Crops" data={[{ label: "Rice", value: 32 }]} />
</Dashboard>`,
    props: [
      { name: "MetricCard", type: "label, value, art?, children?", description: "Display a value with optional decorative artwork and supporting details." },
      { name: "Chart · data", type: "{ label: string, value: number }[]", description: "Finite values share a zero baseline. Supply label, optional formatValue and emptyText." },
      { name: "NotificationCenter · items", type: "{ id: string, content: ReactNode, unread?: boolean, action?: ReactNode }[]", description: "Provide a section label. Translate with labels.unread and emptyText." },
      { name: "Onboarding · steps", type: "{ title: string, content: ReactNode }[]", description: "Provide onFinish. labels sets back, next and finish; step, defaultStep and onStepChange control the shown step. No steps renders nothing." },
    ],
    notes: ["EmptyState takes art, a title, and the words and buttons as children. Use Time Series Chart for live telemetry."],
  },
  {
    slug: "command-palette", title: "Command Palette", file: "command-palette", extraFiles: ["lib/controllable", "lib/fold"], dependencies: [],
    description: "Search local commands by label and keywords, including Vietnamese text without accents. Try don hang in the example.",
    examples: [{ id: "command-palette-demo" }],
    usage: `import { Button, CommandPalette } from "@goozz-ui/ui"

<CommandPalette trigger={<Button>Find</Button>} commands={[
  { id: "print", label: "Print", keywords: ["paper"], onSelect: () => window.print() }
]} />`,
    props: [
      { name: "commands", type: "PaletteCommand[]", description: "Each action has a unique id, label, optional keywords and icon, and an onSelect callback." },
      { name: "trigger", type: "ReactElement", description: "Optional focusable trigger that accepts a ref." },
      { name: "open / defaultOpen / onOpenChange", type: "boolean / boolean / (open: boolean) => void", description: "Controlled when open is given; defaultOpen starts it open. Use for host shortcuts." },
      { name: "title / placeholder / emptyText", type: "string / string / ReactNode", description: "Customize the dialog heading, input label and empty result." },
    ],
    notes: ["Use Up and Down to navigate, Enter to run and Escape to return. The host owns any global keyboard shortcut."],
  },
  {
    slug: "board", title: "Board", file: "board", extraFiles: ["button", "dropdown-menu", "glyphs", "lib/fold", "lib/board"], dependencies: ["@goozz-ui/icons", "radix-ui", "class-variance-authority"],
    description: "Columns of cards. Drag a card with the mouse, or open its Move menu with the keyboard or a finger.",
    examples: [{ id: "board-demo" }],
    usage: `import { Board } from "@/components/ui/board"\nimport { moveCard } from "@/lib/board"\n\n<Board columns={columns} cards={cards} onMove={(move) => setCards((now) => moveCard(now, move))} />`,
    props: [
      { name: "columns", type: "{ id, title }[]", description: "The columns, in order." },
      { name: "cards", type: "{ id, column, title, description?, meta? }[]", description: "The cards. Their order in a column is their order in the array." },
      { name: "onMove", type: "(move: { id, from, to, index }) => void", description: "A card was moved. index counts the target's cards without the moved one. Without it the board is read-only." },
      { name: "moveCard(cards, move)", type: "cards", description: "A new array with the move applied; the same array when nothing changes." },
      { name: "labels", type: "Partial<BoardLabels>", description: "board, move, up, down, moveTo, moved and empty." },
    ],
    notes: ["The board is controlled: apply onMove to your cards, or the card stays where it was.", "A card whose column matches no column is not shown.", "Native drag does not work with a finger; the Move menu does."],
  },
  {
    slug: "event-timeline", title: "Timeline", file: "event-timeline", extraFiles: ["lib/timeline-events"], dependencies: [],
    description: "Dated events in order on one line, each with a tone and an icon.",
    examples: [{ id: "event-timeline-demo" }],
    usage: `import { Timeline } from "@/components/ui/event-timeline"\n\n<Timeline events={[{ id: "1", date: "2026-03-12", title: "Seeds sown", tone: "success", toneLabel: "Done" }]} />`,
    props: [
      { name: "events", type: "{ id, date, title, description?, tone?, toneLabel?, icon? }[]", description: "date is ISO 8601: a day, or a time with Z or an offset. tone: default, primary, success, info, reward or danger." },
      { name: "order", type: '"asc" | "desc"', description: 'Oldest first by default ("asc").' },
      { name: "locale / timeZone", type: "string", description: 'Default "en-US" and "UTC", so server and browser agree. A day without a time is never shifted.' },
      { name: "dateFormat", type: "Intl.DateTimeFormatOptions", description: 'Default { dateStyle: "medium" }.' },
    ],
    notes: ["Colour alone says nothing to a screen reader or to many eyes: when a tone means something, set toneLabel, shown beside the date, or an icon.", "A date that cannot be read is shown as written, last."],
  },
  {
    slug: "card", title: "Card", file: "card", dependencies: [],
    props: [
      { name: "children", type: "ReactNode", description: "Compose CardHeader, CardContent and CardFooter inside Card." },
      { name: "className", type: "string", description: "Adjust spacing and width on the outer container." },
    ],
    description: "A thick paper board with a wall and a soft contact shadow.",
    examples: [
      { id: "card-demo" },
      { id: "card-interactive", title: "Interactive", description: "Add `gz-card--interactive` for cards that lift on hover and press down when chosen." },
    ],
    usage: `import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"`,
  },
  {
    slug: "tabs", title: "Tabs", file: "tabs", dependencies: ["radix-ui"],
    props: [
      { name: "value / defaultValue", type: "string", description: "Pair each TabsTrigger with TabsContent using the same value." },
      { name: "onValueChange", type: "(value: string) => void", description: "Respond when the active panel changes." },
      { name: "activationMode", type: "automatic or manual", description: "Choose manual activation for expensive panels." },
    ],
    description: "A sunken tray with one raised tile that slides, with a bounce, to the active tab.",
    examples: [{ id: "tabs-demo" }, { id: "tabs-icons", title: "With icons", description: "On phones the icon stacks above the label and tabs share the width." }],
    usage: `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"`,
  },
  {
    slug: "badge", title: "Badge", file: "badge", dependencies: ["radix-ui", "class-variance-authority"],
    description: "Small raised chips for status and counts.",
    examples: [{ id: "badge-demo" }, { id: "badge-bounce", title: "Bounce", description: "`bounce` makes a badge bob gently to draw the eye. Use one at a time." }],
    usage: `import { Badge } from "@/components/ui/badge"\n\n<Badge variant="success">Ripe</Badge>`,
    props: [
      { name: "variant", type: '"default" | "reward" | "primary" | "secondary" | "success" | "info" | "accent" | "destructive" | "outline"', default: '"default"', description: "Default is the reward colour; `reward` names it, as Progress's `tone` does." },
      { name: "bounce", type: "boolean", default: "false", description: "Idle bobbing motion." },
    ],
  },
  {
    slug: "display-text", title: "Display Text", file: "display-text", dependencies: ["radix-ui", "class-variance-authority"],
    description: "Big, chunky outlined lettering for titles, callouts and game moments: the kit's font at its heaviest, an outline in the palette's outline colour and a solid wall under it, like a toy block.",
    examples: [
      { id: "display-text-demo" },
      { id: "display-text-tones", title: "Tones and sizes", description: "`tone` picks the face colour and `size` the step. Any `fontSize` works too: the outline and the wall are in em, so they scale with it." },
    ],
    usage: `import { DisplayText } from "@/components/ui/display-text"\n\n<DisplayText size="xl" tone="reward">LEVEL UP!</DisplayText>`,
    props: [
      { name: "size", type: '"md" | "lg" | "xl" | "hero"', default: '"lg"', description: "36, 56 or 80 px, or a fluid hero size (64 to 160 px)." },
      { name: "tone", type: '"surface" | "reward" | "primary" | "success" | "info"', default: '"surface"', description: "Face colour. The outline is the palette outline, or the matching wall for primary and success." },
      { name: "asChild", type: "boolean", default: "false", description: "Render your own element (an h1, a link) with the display look." },
    ],
    notes: ["Display text is decorative lettering. For a page heading, render a heading element with `asChild` so it stays in the document outline."],
  },
  {
    slug: "goozz-frame", title: "Goozz Frame", file: "goozz-frame", dependencies: [],
    description: "Draws the kit one frame at a time, for video and capture (Remotion, a canvas recorder, a server render). It gives every piece inside one clock in seconds and switches off the kit's wall-clock transitions and animations, so the same frame always draws the same picture.",
    examples: [
      { id: "goozz-frame-demo", description: "A slider scrubs `time`; the scene is a pure function of it. Outside a GoozzFrame, `useGoozzTime()` is a live clock from mount." },
      { id: "creative-studio", title: "Matcha Morning · Artwork and video", description: "Choose one of six print sizes, play a ten-second composition or scrub to a frame. Export the artwork as PNG, WebP or portable SVG. The optional @goozz-ui/ui/creative entry contains the artboard and timeline." },
    ],
    usage: `import { GoozzFrame, useGoozzTime } from "@/components/ui/goozz-frame"\nimport { pop, progress, ease } from "@/lib/timeline"\n\n// In a Remotion composition\nconst time = useCurrentFrame() / fps\n\n<GoozzFrame time={time} palette="village">\n  <Scene />\n</GoozzFrame>\n\nfunction Scene() {\n  const t = useGoozzTime()\n  return <DisplayText style={{ scale: pop(t, 1.2) }}>LEVEL UP!</DisplayText>\n}`,
    props: [
      { name: "time", type: "number", default: "", description: "The moment to draw, in seconds." },
      { name: "palette", type: '"village" | "meadow" | "lotus" | "river" | "lantern" | "white" | "black"', default: "", description: "Sets data-palette on the frame." },
      { name: "useGoozzTime({ paused? })", type: "() => number", default: "", description: "The frame's time inside a GoozzFrame, else seconds since mount on a live clock." },
      { name: "useIsGoozzFrame()", type: "() => boolean", default: "", description: "Whether the caller is drawn one frame at a time." },
      { name: "@/lib/timeline", type: "progress, pop, pulse, keyframes, ease, lerp, within", default: "", description: "Pure helpers that turn a time into a number: eased progress between two times, a springy pop, a pulse, keyframed numbers and tuples." },
      { name: "@/lib/palette", type: "goozzColors(palette), goozzColor(role, palette)", default: "", description: "Palette colours as plain strings, from tokens.json, for canvas, three.js and SVG code." },
    ],
    notes: [
      "Inside a GoozzFrame, every transition and keyframe animation of the kit is off (`data-gz-motion=\"frame\"`). Hover, press and open states still apply; only their motion is gone.",
      "Wait for the fonts before the first frame (in Remotion: delayRender until `document.fonts.ready`), or the first frames draw in the fallback font.",
    ],
  },
  {
    slug: "progress", title: "Progress", file: "progress", dependencies: ["radix-ui"],
    description: "A rounded tube that fills with a springy ease and rolling stripes. It glints when full.",
    examples: [{ id: "progress-demo" }, { id: "progress-tones", title: "Tones and sizes" }],
    usage: `import { Progress } from "@/components/ui/progress"\n\n<Progress value={64} tone="success" />`,
    props: [
      { name: "value", type: "number", description: "Current value, 0 to max." },
      { name: "tone", type: '"reward" | "success" | "primary" | "danger"', default: '"reward"', description: "Fill colour. `danger` is what `error` sets." },
      { name: "size", type: '"default" | "md" | "sm"', default: '"default"', description: "Small is 14 px tall. `md` is the same as `default`." },
      { name: "pending", type: "boolean", default: "false", description: "Indeterminate pulse while awaiting telemetry or an async job." },
      { name: "error", type: "boolean | string", default: "false", description: "Danger tone and rim. A string is the tooltip." },
    ],
  },
  {
    slug: "stepper", title: "Stepper", file: "stepper", dependencies: ["@goozz-ui/icons"],
    description: "Where you are in a task of several steps. In a narrow place the steps stand under each other by themselves.",
    examples: [{ id: "stepper-demo" }, { id: "stepper-narrow", title: "In a narrow place" }],
    usage: `import { Stepper } from "@/components/ui/stepper"\n\n<Stepper step={1} steps={[{ title: "Basket" }, { title: "Delivery" }, { title: "Payment" }]} />`,
    props: [
      { name: "steps", type: "{ title: ReactNode, description?: ReactNode }[]", description: "The steps in order." },
      { name: "step", type: "number", description: "The current one, from 0. Give steps.length when all are done." },
      { name: "onStepChange", type: "(step: number) => void", description: "Makes the finished steps buttons that go back." },
      { name: "labels", type: "Partial<StepperLabels>", description: "done: said after a finished step." },
    ],
    notes: ["It shows the way; the content of a step and its Back and Next are yours. For a short tour with both, use Onboarding from the App kit."],
  },
  {
    slug: "avatar", title: "Avatar", file: "avatar", dependencies: ["radix-ui"],
    description: "Round token with a wall. Tilts on hover.",
    examples: [{ id: "avatar-demo" }],
    usage: `import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"`,
    props: [{ name: "size", type: '"sm" | "md" | "default" | "lg"', default: '"default"', description: "36, 48 or 72 px. `md` is the same as `default`." }],
  },
  {
    slug: "tooltip", title: "Tooltip", file: "tooltip", dependencies: ["radix-ui"],
    props: [
      { name: "delayDuration", type: "number", description: "Delay opening in milliseconds. TooltipProvider defaults to 120." },
      { name: "open / defaultOpen", type: "boolean", description: "Control or initialize Tooltip visibility." },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Respond to hover, focus or dismissal." },
    ],
    description: "A little hanging tag that swings into place.",
    examples: [{ id: "tooltip-demo" }],
    usage: `import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip"`,
  },
  {
    slug: "dialog", title: "Dialog", file: "dialog", extraFiles: ["glyphs"], dependencies: ["radix-ui"],
    props: [
      { name: "open / defaultOpen", type: "boolean", description: "Control or initialize Dialog visibility." },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Handle trigger activation and dismissal." },
      { name: "modal", type: "boolean", description: "Keep focus inside the dialog while open." },
      { name: "children", type: "ReactNode", description: "Pair DialogTrigger with DialogContent and give it a DialogTitle." },
    ],
    description: "A framed board that bounces in over a warm dimmed backdrop, and drops away on close.",
    examples: [{ id: "dialog-demo" }],
    notes: ["To ask before an act that cannot be undone, use Alert Dialog: it starts on the safe answer and stays open until there is one."],
    usage: `import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog"`,
  },
  {
    slug: "alert-dialog", title: "Alert Dialog", file: "alert-dialog", extraFiles: ["button"], dependencies: ["radix-ui"],
    description: "A question that needs an answer: before a delete, a purchase or anything that cannot be undone. Focus starts on the safe answer, and a click outside does not close it.",
    examples: [
      { id: "alert-dialog-demo" },
      { id: "alert-dialog-pending", title: "Work before it closes", description: "Keep it open and pending until the act is done." },
    ],
    usage: `import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from "@/components/ui/alert-dialog"`,
    props: [
      { name: "open / defaultOpen / onOpenChange", type: "boolean / boolean / (open: boolean) => void", description: "Control or initialize visibility." },
      { name: "AlertDialogAction", type: "ButtonProps", description: "The button that does it. Red unless you pass variant." },
      { name: "AlertDialogCancel", type: "ButtonProps", description: "The way out. It takes the focus when the dialog opens." },
    ],
    notes: ["Name the act on its button (Remove coop), never OK or Yes.", "Always give it an AlertDialogDescription that says what will happen."],
  },
  {
    slug: "toast", title: "Toast", file: "sonner", extraFiles: ["glyphs"], dependencies: ["sonner"],
    props: [
      { name: "position", type: "ToasterProps[position]", description: "Place the notification stack. Defaults to top-center." },
      { name: "duration", type: "number", description: "Set the default display time in milliseconds." },
      { name: "visibleToasts", type: "number", description: "Limit the number of visible notifications." },
    ],
    description: "Sonner, unstyled, wearing the kit's skin. Pops in; warnings use a rain cloud, never red.",
    examples: [{ id: "toast-demo" }, { id: "toast-static", title: "Static", description: "The same skin as plain markup, with icons from the [icons gallery](/docs/icons)." }],
    usage: `import { Toaster } from "@/components/ui/sonner"\nimport { toast } from "sonner"\n\n// once, near the root\n<Toaster />\n\ntoast.success("Rice harvested", { description: "+120 coins" })`,
  },
  {
    slug: "table", title: "Table", file: "table", extraFiles: ["glyphs"], dependencies: [],
    props: [
      { name: "children", type: "ReactNode", description: "Group TableRow elements under TableHeader and TableBody." },
      { name: "aria-label", type: "string", description: "Name the table when there is no TableCaption." },
      { name: "className", type: "string", description: "Style the table element." },
    ],
    description: "A plain, semantic table on a board: grey sentence-case headers, no header band, no zebra rows, numbers right-aligned.",
    examples: [{ id: "table-demo" }],
    usage: `import { Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, TableCaption } from "@/components/ui/table"`,
    notes: ["For sorting, filtering, selection and paging use Data Table. Add `is-num` to numeric cells and their head."],
  },
  {
    slug: "data-table", title: "Data Table", file: "data-table", extraFiles: ["data-table-core", "lib/controllable"], dependencies: ["@tanstack/react-table@^9.3.1"],
    description: "A full list screen on TanStack Table: frozen ID and action columns, sticky header, sort on every column, search and faceted filters, selection with bulk actions, paging, column choice, URL state and honest loading, empty and error states.",
    examples: [
      { id: "data-table-demo", description: "Click a row (or press Enter) to open it; the breadcrumb leads back. Sort, search, filters and page are written to the URL (`?plots.sort=yield.desc`), so a view can be shared." },
      { id: "data-table-states", title: "States", description: "Loading draws bars at the real cell sizes; empty and error keep the frame, say what happened and offer the next step." },
    ],
    usage: `import { DataTable, DataTableColumnHeader, IconAction, facetFilter, type DataTableColumnDef } from "@/components/ui/data-table"

const columns: DataTableColumnDef<Plot>[] = [
  { accessorKey: "id", size: 96, header: ({ column }) => <DataTableColumnHeader column={column} title="ID" /> },
  { accessorKey: "status", filterFn: facetFilter, header: ({ column }) => <DataTableColumnHeader column={column} title="Status" /> },
  { accessorKey: "yield", meta: { align: "end" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Yield" /> },
  { id: "actions", size: 104, cell: ({ row }) => <IconAction label="Open" onClick={() => open(row.original)}><OpenGlyph /></IconAction> },
]

<DataTable
  aria-label="Plots"
  columns={columns}
  data={plots}
  pin={{ left: ["id"], right: ["actions"] }}
  facets={[{ column: "status", title: "Status" }]}
  urlKey="plots"
  onRowClick={open}
  bulkActions={(rows, clear) => <IconAction label="Harvest selected" onClick={clear}><RiceGlyph /></IconAction>}
/>`,
    props: [
      { name: "aria-label", type: "string", description: "Accessible name of the table, e.g. \"Plots\"." },
      { name: "labels", type: "Partial<DataTableLabels>", default: '{ searchPlaceholder: "Search…", error: "Couldn’t load this list." }', description: "Every word the table says, visible or for screen readers: search, filters, sorting, selection, paging, empty and error. Pass the ones to change; those that hold a number or a name are functions." },
      { name: "columns / data", type: "DataTableColumnDef<T>[] / T[]", description: "TanStack Table v9 columns and rows. `meta: { title, align: \"end\", skeleton }` per column." },
      { name: "pin", type: "{ left?: string[]; right?: string[] }", description: "Columns frozen to the edges (ID/name left, actions right). The middle scrolls." },
      { name: "facets", type: "{ column; title; options? }[]", description: "One faceted filter per fixed-value column, with counts. Give the column `filterFn: facetFilter`." },
      { name: "bulkActions", type: "(rows, clear) => ReactNode", description: "Turns on selection; shown in a bar inside the board when rows are selected." },
      { name: "onRowClick", type: "(row: T) => void", description: "Opens the item. Clicks on controls inside the row are ignored; Enter works too." },
      { name: "urlKey", type: "string", description: "Mirror search, sort, filters, page and size in the query string under this prefix." },
      { name: "status", type: '"ready" | "loading" | "error"', default: '"ready"', description: "With `labels.error`, `lastGood` and `onRetry` for errors; `emptyText` replaces the empty message." },
      { name: "sorting / defaultSorting / onSortingChange", type: "SortingState / SortingState / (sorting) => void", default: "[]", description: "Sort state. Controlled when sorting is given; defaultSorting is the start, and the URL value wins over it." },
      { name: "rowSelection / defaultRowSelection / onRowSelectionChange", type: "RowSelectionState / RowSelectionState / (selection) => void", default: "{}", description: "Selected rows by getRowId. Controlled when rowSelection is given." },
      { name: "pagination / defaultPagination / onPaginationChange", type: "PaginationState / PaginationState / (pagination) => void", default: "first page", description: "Page and page size. Controlled when pagination is given; the URL value wins over defaultPagination." },
      { name: "pageSizes", type: "number[]", default: "[10, 20, 50]", description: "Choices in Rows per page; the first is the default." },
      { name: "resizable", type: "boolean", default: "false", description: "Show keyboard-accessible column width controls and a reset action. Set size and minSize on each column to fit its contents." },
      { name: "virtualRowHeight", type: "number", description: "Window a large page of fixed-height, read-only rows. Use 52px or more for default cells and numeric maxHeight. Avoid focusable content and wrapping. Selection and clickable rows disable windowing. Keep small page sizes available for assistive technology." },
      { name: "maxHeight", type: "number | string", default: "560", description: "Height of the scrolling body; the header sticks inside it." },
    ],
    notes: [
      "Table rules this component follows: full width; ID or name frozen left and actions frozen right, only the middle scrolls (on narrow screens only the first left column stays frozen); sticky header; 12 px grey sentence-case headers with no band and no zebra rows; every column sorts, with the arrow on the active column only; search plus one faceted filter per fixed-value column, Reset and the row count; numbers and dates right-aligned; a row opens its detail screen, which has a breadcrumb back; sort and filters live in the URL; every action is an icon button with a tooltip and an accessible name; loading, empty and error states keep the frame.",
    ],
  },
  {
    slug: "sheet", title: "Sheet", file: "sheet", extraFiles: ["glyphs"], dependencies: ["radix-ui"],
    description: "A framed board that slides in from an edge with a springy settle. Use it for create and edit forms; the bottom sheet suits phones.",
    examples: [{ id: "sheet-demo" }, { id: "sheet-drawer", title: "Drawer", description: "The bottom sheet follows the finger: pull its bar down, or flick it, to close." }, { id: "sheet-sides", title: "Sides" }],
    usage: `import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter, SheetClose } from "@/components/ui/sheet"\n\n<SheetContent side="bottom">…</SheetContent>`,
    props: [{ name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"right"', description: "Edge it slides from. The bottom one has a bar to pull it closed." },
      { name: "closeLabel", type: "string", default: '"Close"', description: "Name of the close button, for other languages." },
    ],
  },
  {
    slug: "calendar", title: "Calendar", file: "calendar", extraFiles: ["glyphs", "lib/use-locale"], dependencies: [],
    description: "A board of date tiles. Pick one day or a range; marked days get a dot. Full keyboard support and no date library.",
    examples: [
      { id: "calendar-demo" },
      { id: "calendar-range", title: "Range", description: "`mode=\"range\"`: the first tap sets the start, the second the end, and the band previews as you hover. Sundays are disabled here." },
    ],
    usage: `import { Calendar } from "@/components/ui/calendar"\n\nconst [day, setDay] = useState<Date>()\n<Calendar mode="single" selected={day} onSelect={setDay} />`,
    props: [
      { name: "mode", type: '"single" | "range"', default: '"single"', description: "One day, or a from–to range." },
      { name: "selected / defaultSelected", type: "Date | { from?: Date; to?: Date }", default: "", description: "The picked day or range. Controlled when selected is given." },
      { name: "onSelect", type: "(value) => void", default: "", description: "Called with the new day (or undefined when unpicked), or the new range." },
      { name: "disabled", type: "(day: Date) => boolean", default: "", description: "Return true to disable a day, e.g. past days or Sundays." },
      { name: "marked", type: "Date[]", default: "", description: "Days that get a small dot: events, market days, harvests." },
      { name: "month / defaultMonth / onMonthChange", type: "Date", default: "selected or today", description: "The month shown." },
      { name: "weekStartsOn", type: "0 | 1", default: "1", description: "Sunday or Monday." },
      { name: "locale", type: "string", default: "browser", description: "BCP 47 locale for month and weekday names, e.g. \"vi-VN\"." },
    ],
    notes: ["Keyboard: arrows move a day or a week, Home and End go to the week's start and end, PageUp and PageDown change the month (with Shift, the year), Enter or Space picks.", "Uses the native Date in local time; bring your own date library only for formatting if you like."],
  },
  {
    slug: "date-picker", title: "Date Picker", file: "date-picker", extraFiles: ["select", "calendar", "portal-theme", "lib/use-locale"], dependencies: ["radix-ui", "@goozz-ui/icons"],
    description: "A Calendar behind a button that shows the picked day, or the range. It opens on that day and closes when the choice is complete.",
    examples: [{ id: "date-picker-demo" }, { id: "date-picker-range", title: "Range" }],
    usage: `import { DatePicker } from "@/components/ui/date-picker"\n\nconst [day, setDay] = useState<Date>()\n<DatePicker aria-label="Sowing day" selected={day} onSelect={setDay} />`,
    props: [
      { name: "mode", type: '"single" | "range"', default: '"single"', description: "One day, or a from–to range." },
      { name: "selected / defaultSelected / onSelect", type: "as on Calendar", description: "The picked day or range. Press the picked day again to clear it." },
      { name: "disabledDays", type: "(day: Date) => boolean", description: "Return true to turn a day off. disabled turns off the whole picker." },
      { name: "placeholder", type: "string", default: '"Pick a date"', description: "Shown while no day is picked." },
      { name: "name", type: "string", description: "Sends 2026-12-22 with a form, or 2026-12-22/2026-12-25 for a range." },
      { name: "locale / weekStartsOn / marked / labels", type: "as on Calendar", description: "Passed on to the Calendar." },
    ],
  },
  {
    slug: "select", title: "Select", file: "select", extraFiles: ["glyphs"], dependencies: ["radix-ui"],
    props: [
      { name: "value / defaultValue", type: "string", description: "Match the value of a SelectItem." },
      { name: "onValueChange", type: "(value: string) => void", description: "Receive the selected item value." },
      { name: "open / defaultOpen", type: "boolean", description: "Control or initialize the list." },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Handle opening and dismissal." },
      { name: "disabled", type: "boolean", description: "Disable selection." },
    ],
    description: "A raised trigger that presses in while open, and a floating board of options. The highlighted option lifts.",
    examples: [{ id: "select-demo" }],
    usage: `import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"`,
  },
  {
    slug: "combobox", title: "Combobox", file: "combobox", extraFiles: ["input", "lib/controllable", "lib/fold"], dependencies: ["radix-ui", "@goozz-ui/icons"],
    description: "A select you can type in, for lists too long to scan. Accents do not matter: jalapeno finds Jalapeño.",
    examples: [{ id: "combobox-demo" }],
    usage: `import { Combobox } from "@/components/ui/combobox"

<Combobox
  aria-label="Crop"
  placeholder="Type a crop"
  options={[{ value: "rice", label: "Rice", keywords: ["paddy"] }, { value: "corn", label: "Corn" }]}
  onValueChange={(value) => setCrop(value)}
/>`,
    props: [
      { name: "options", type: "ComboboxOption[]", description: "Each has a unique value and a label, with optional keywords, group and disabled." },
      { name: "value / defaultValue", type: "string | null", description: "The value of the chosen option." },
      { name: "onValueChange", type: "(value: string | null) => void", description: "Receives the chosen value, or null when the text is cleared." },
      { name: "name", type: "string", description: "Sends the chosen value, not the text, with a form." },
      { name: "labels", type: "Partial<ComboboxLabels>", description: "The name of the chevron button and the text shown when nothing matches." },
    ],
    notes: ["Text that matches no option is not kept: leaving the field brings the last choice back.", "For up to about ten options, Select is quicker."],
  },
  {
    slug: "dropdown-menu", title: "Dropdown Menu", file: "dropdown-menu", extraFiles: ["glyphs", "lib/fold"], dependencies: ["radix-ui"],
    description: "Actions and options on a floating board: items, labels, separators, shortcuts, checkbox and radio items, and an optional full-text search.",
    examples: [
      { id: "dropdown-menu-demo" },
      { id: "dropdown-menu-search", title: "Full-text search", description: "Put `DropdownMenuSearch` first. Every typed word must appear in the item text or its `keywords`; case and accents are ignored, so “da lat” finds Đà Lạt. Arrow Down or Enter goes to the first match." },
    ],
    props: [
      { name: "DropdownMenuSearch placeholder", type: "string", default: '"Search…"', description: "Also used as the input's accessible name." },
      { name: "DropdownMenuSearch emptyText", type: "ReactNode", default: '"Nothing found"', description: "Shown when no item matches." },
      { name: "Item keywords", type: "string[]", default: "", description: "Extra words an item matches, on DropdownMenuItem, CheckboxItem and RadioItem." },
    ],
    usage: `import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu"`,
  },
  {
    slug: "context-menu", title: "Context Menu", file: "context-menu", extraFiles: ["glyphs", "portal-theme"], dependencies: ["radix-ui"],
    description: "The actions of a thing, at the pointer. Opens with a right click, a long press, or the menu key.",
    examples: [{ id: "context-menu-demo" }],
    usage: `import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem } from "@/components/ui/context-menu"\n\n<ContextMenu>\n  <ContextMenuTrigger>Plot 7</ContextMenuTrigger>\n  <ContextMenuContent>\n    <ContextMenuItem onSelect={water}>Water</ContextMenuItem>\n  </ContextMenuContent>\n</ContextMenu>`,
    props: [
      { name: "ContextMenuItem · variant", type: '"default" | "destructive"', default: '"default"', description: "Red ink for an act that removes something." },
      { name: "ContextMenuItem · onSelect", type: "(event: Event) => void", description: "Called on a click or Enter. Prevent it to keep the menu open." },
      { name: "ContextMenuCheckboxItem", type: "checked, onCheckedChange", description: "An item that is on or off." },
      { name: "ContextMenuLabel / Separator / Shortcut", type: "", description: "A heading, a rule, and the keys at the right end." },
    ],
    notes: ["Nobody sees that it is there. Offer the same actions in a visible place, such as a Dropdown Menu.", "Give the trigger tabIndex={0} if it takes no focus by itself, so the menu key reaches it."],
  },
  {
    slug: "popover", title: "Popover", file: "popover", dependencies: ["radix-ui"],
    props: [
      { name: "open / defaultOpen", type: "boolean", description: "Control or initialize the panel." },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Synchronize visibility on dismissal." },
      { name: "modal", type: "boolean", description: "Choose whether interaction stays inside the panel." },
    ],
    description: "A small board that pops out of its trigger.",
    examples: [{ id: "popover-demo" }],
    usage: `import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"`,
  },
  {
    slug: "hover-card", title: "Hover Card", file: "hover-card", extraFiles: ["portal-theme"], dependencies: ["radix-ui"],
    description: "A preview of what a link leads to, on hover or keyboard focus.",
    examples: [{ id: "hover-card-demo" }],
    usage: `import { HoverCard, HoverCardTrigger, HoverCardContent } from "@/components/ui/hover-card"`,
    props: [
      { name: "HoverCardTrigger · href", type: "string", description: "The trigger is a link. Use asChild for your router's." },
      { name: "openDelay / closeDelay", type: "number", default: "300 / 150", description: "Milliseconds before it opens and closes." },
      { name: "HoverCardContent · side / align", type: '"top" | "right" | "bottom" | "left" / "start" | "center" | "end"', description: "Where it stands." },
    ],
    notes: ["A phone has no hover, so the card holds nothing that is not on the page behind the link. For content people need, use Popover; for the name of an icon, Tooltip."],
  },
  {
    slug: "accordion", title: "Accordion", file: "accordion", extraFiles: ["glyphs"], dependencies: ["radix-ui"],
    props: [
      { name: "type", type: "single or multiple", description: "Choose how many items can expand." },
      { name: "value / defaultValue", type: "string or string[]", description: "Match AccordionItem values. Multiple mode uses an array." },
      { name: "collapsible", type: "boolean", description: "Allow the final open item to close in single mode." },
      { name: "onValueChange", type: "(value) => void", description: "Store the expanded item keys." },
    ],
    description: "Stacked boards; the open one unfolds and its chevron flips with a bounce.",
    examples: [{ id: "accordion-demo" }],
    usage: `import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"`,
  },
  {
    slug: "message", title: "Message", file: "message", extraFiles: ["button"], dependencies: ["@goozz-ui/icons"],
    description: "Chat messages from you, from them and from an assistant, in a list that stays at the newest one.",
    examples: [{ id: "message-demo", description: "Send a message: the assistant takes a few steps, then answers. Stop ends it." }, { id: "message-states", title: "Grouped, writing and empty" }],
    usage: `import { Message, MessageList } from "@/components/ui/message"\n\n<MessageList className="h-96">\n  <Message from="them" name="Mi" time="09:12">The rice is ready.</Message>\n  <Message from="me">On my way.</Message>\n  <Message from="assistant" streaming />\n</MessageList>`,
    props: [
      { name: "MessageList", type: "div props", description: "Give it a height. It follows new messages while the reader is at the end; scrolled up, it offers Jump to latest." },
      { name: "from", type: '"me" | "them" | "assistant"', description: "Side and colour. Default them." },
      { name: "name / avatar / time", type: "ReactNode", description: "Who and when. The name is read aloud even where it is not shown." },
      { name: "grouped", type: "boolean", description: "Same sender as the one above. Pass the same avatar: it is hidden and keeps its place." },
      { name: "streaming", type: "boolean", description: "Still being written: aria-busy, and three dots while there is no text." },
      { name: "labels", type: "Partial<MessageLabels> / Partial<MessageListLabels>", description: "me, them, assistant, typing; list, latest." },
    ],
  },
  {
    slug: "composer", title: "Composer", file: "composer", extraFiles: ["button", "input-group", "input", "lib/controllable"], dependencies: ["@goozz-ui/icons"],
    description: "The field you write a message in: it grows with the text, takes attachments, sends and stops.",
    examples: [{ id: "composer-demo" }],
    usage: `import { Composer } from "@/components/ui/composer"\n\n<Composer placeholder="Write to Mi" onSend={send} busy={answering} onStop={stop} />`,
    props: [
      { name: "onSend", type: "(text: string) => void", description: "Enter or the send key. The text is trimmed; an uncontrolled field then clears." },
      { name: "value / defaultValue / onValueChange", type: "string", description: "Hold the text yourself, or let the field." },
      { name: "busy / onStop", type: "boolean / () => void", description: "While busy the send key is Stop and Enter does nothing." },
      { name: "onAttach / accept", type: "(files: File[]) => void / string", description: "The attach key shows only when onAttach is given." },
      { name: "attachments / canSend", type: "ReactNode / boolean", description: "Rows above the text, such as a FileUploadList; canSend lets them go without text." },
      { name: "maxRows / maxLength", type: "number", description: "Rows before the text scrolls (6), and the most characters." },
      { name: "labels", type: "Partial<ComposerLabels>", description: "message, send, stop and attach." },
    ],
    notes: ["Shift+Enter starts a new line. Inside a Field, wrap the Composer in FieldControl: the id and the aria attributes go to the text."],
  },
  {
    slug: "trace", title: "Trace", file: "trace", extraFiles: ["accordion", "glyphs", "lib/controllable", "lib/trace-summary"], dependencies: ["@goozz-ui/icons", "radix-ui"],
    description: "The steps an assistant or a job is taking: running, done or failed, folded to one line.",
    examples: [{ id: "trace-demo" }],
    usage: `import { Trace } from "@/components/ui/trace"\n\n<Trace title="Checking the field" steps={[{ id: "water", label: "Read the water level", status: "running" }]} />`,
    props: [
      { name: "steps", type: "TraceStep[]", description: "id, label, status (pending, running, done, failed), and detail and time if you have them." },
      { name: "title", type: "ReactNode", description: "The name of the job. Under it: the running step, else the failed one, else how many are done." },
      { name: "open / defaultOpen / onOpenChange", type: "boolean", description: "Whether the steps show. Closed at first." },
      { name: "labels", type: "Partial<TraceLabels>", description: "title, the four status words and progress(done, total)." },
    ],
  },
  {
    slug: "radio-group", title: "Radio Group", file: "radio-group", dependencies: ["radix-ui"],
    props: [
      { name: "value / defaultValue", type: "string", description: "Choose a RadioGroupItem by value." },
      { name: "onValueChange", type: "(value: string) => void", description: "Handle selection by mouse or keyboard." },
      { name: "orientation", type: "horizontal or vertical", description: "Match arrow navigation to the visual layout." },
      { name: "RadioGroupItem · pending", type: "boolean", description: "Block interaction during an update." },
      { name: "RadioGroupItem · error", type: "boolean or string", description: "Mark a failed update." },
      { name: "RadioGroupItem · sound", type: "boolean", description: "Enable feedback inside the sound provider." },
    ],
    description: "Marbles dropped into sunken cups. Works as plain rows or as choice cards.",
    examples: [{ id: "radio-group-demo" }, { id: "radio-group-cards", title: "Choice cards", description: "Wrap each item in a `label.gz-radio-card`." }],
    usage: `import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"`,
  },
  {
    slug: "toggle-group", title: "Toggle Group", file: "toggle-group", dependencies: ["radix-ui"],
    props: [
      { name: "type", type: "single or multiple", description: "Choose exclusive or independent selection." },
      { name: "value / defaultValue", type: "string or string[]", description: "Use an array in multiple mode." },
      { name: "onValueChange", type: "(value) => void", description: "Handle an empty selection when toggled off." },
      { name: "Toggle · pending", type: "boolean", description: "Block interaction during an update." },
      { name: "Toggle · error", type: "boolean or string", description: "Mark a failed update." },
      { name: "Toggle · sound", type: "boolean", description: "Enable feedback inside the sound provider." },
    ],
    description: "A tray of keys: pressed keys stay pressed. Single or multiple choice, plus a standalone Toggle.",
    examples: [{ id: "toggle-group-demo" }],
    usage: `import { Toggle, ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"`,
  },
  {
    slug: "cart", title: "Cart", file: "cart", extraFiles: ["button", "number-field", "input", "separator", "lib/controllable", "lib/number-step", "lib/cart"], dependencies: ["@goozz-ui/icons"],
    description: "A basket: lines with a quantity and a remove button, subtotal, extras, total and a checkout button. It takes no payment.",
    examples: [{ id: "cart-demo" }],
    usage: `import { Cart } from "@/components/ui/cart"\n\n<Cart\n  currency="EUR"\n  items={[{ id: "beans", name: "Coffee beans", price: 1250, quantity: 1 }]}\n  onQuantityChange={setQuantity}\n  onRemove={remove}\n  onCheckout={checkout}\n/>`,
    props: [
      { name: "items", type: "CartItem[]", description: "id, name, price in minor units (cents), quantity, and optionally max, description and image." },
      { name: "currency / locale", type: "string", description: 'ISO currency code and the locale that writes it. Locale defaults to "en-US".' },
      { name: "extras", type: "CartExtra[]", description: "Delivery, tax or discount rows: id, label and an amount in minor units. Negative takes off." },
      { name: "onQuantityChange", type: "(id: string, quantity: number) => void", description: "A quantity was changed. Without it the quantity is plain text." },
      { name: "onRemove", type: "(id: string) => void", description: "A line was removed. Without it there is no remove button." },
      { name: "onCheckout", type: "() => void", description: "The checkout button was pressed. Without it there is no button." },
      { name: "labels", type: "Partial<CartLabels>", description: "title, empty, quantity, decrease, increase, remove, subtotal, total and checkout." },
    ],
    notes: ["Keep prices as whole minor units, so sums stay exact. cartTotals and formatMoney do the same sums outside the component.", "The total never goes below zero.", "Charge from your server's own prices: what the browser shows can be changed."],
  },
  {
    slug: "time-slots", title: "Time Slots", file: "time-slots", extraFiles: ["button", "lib/controllable", "lib/time-slots"], dependencies: ["radix-ui", "@goozz-ui/icons"],
    description: "Pick a time for a day: free and taken slots, in morning, afternoon and evening groups, as one radio group.",
    examples: [{ id: "time-slots-demo" }],
    usage: `import { TimeSlots } from "@/components/ui/time-slots"\n\n<TimeSlots\n  slots={[{ start: "2027-03-12T09:00:00Z" }, { start: "2027-03-12T09:45:00Z", taken: true }]}\n  timeZone="Europe/Paris"\n  onValueChange={setTime}\n/>`,
    props: [
      { name: "slots", type: "TimeSlot[]", description: "start (ISO with Z or an offset), and optionally taken and group." },
      { name: "value / defaultValue", type: "string | null", description: "The start of the chosen slot, or null." },
      { name: "onValueChange", type: "(start: string) => void", description: "A free slot was chosen." },
      { name: "locale / timeZone / hour12", type: "string / string / boolean", description: 'How the times are written and grouped. Default "en-US" and "UTC", so a server render matches the browser.' },
      { name: "labels", type: "Partial<TimeSlotsLabels>", description: "label, taken, empty, morning, afternoon and evening." },
    ],
    notes: ["It shows the slots of one day. Pair it with Calendar to pick the day.", "Arrow keys move through the free times and choose as they go, as radio buttons do.", "Check again on your server that the time is still free."],
  },
  {
    slug: "swatch-picker", title: "Swatch Picker", file: "swatch-picker", extraFiles: ["toggle-group", "lib/controllable"], dependencies: ["radix-ui"],
    description: "Pick one colour from a small set, such as a wall colour in a game or a colour of a product.",
    examples: [{ id: "swatch-picker-demo" }],
    usage: `import { SwatchPicker } from "@/components/ui/swatch-picker"\n\n<SwatchPicker aria-label="Wall colour" colors={[{ color: "#dcae5c", label: "Ochre" }]} onValueChange={setWall} />`,
    props: [
      { name: "colors", type: "Swatch[]", description: "color (any CSS colour, also the value), label, and optionally disabled." },
      { name: "value / defaultValue", type: "string | null", description: "The chosen colour, or null." },
      { name: "onValueChange", type: "(color: string) => void", description: "Another colour was chosen." },
    ],
    notes: ["Name it with aria-label or aria-labelledby. Each colour is read by its label.", "Arrow keys move between the colours. Pressing the chosen colour keeps it."],
  },
  {
    slug: "alert", title: "Alert", file: "alert", dependencies: ["class-variance-authority"],
    description: "An inline notice board with a glyph, a title and a line of detail.",
    examples: [{ id: "alert-demo", description: "The icons come from `@goozz-ui/icons`; the alert colours them by variant. See the [icons gallery](/docs/icons)." }],
    usage: `import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"`,
    props: [{ name: "variant", type: '"default" | "success" | "info" | "warning" | "destructive"', default: '"default"', description: "Tint and glyph colour." }],
  },
  {
    slug: "skeleton", title: "Skeleton", file: "skeleton", dependencies: [],
    props: [
      { name: "className", type: "string", description: "Match the dimensions of the loaded content." },
      { name: "style", type: "CSSProperties", description: "Specify a dynamic width or height. Announce loading on the parent." },
    ],
    description: "Sunken clay placeholders with a slow sheen. Size them like the real content so nothing jumps.",
    examples: [{ id: "skeleton-demo" }],
    usage: `import { Skeleton } from "@/components/ui/skeleton"\n\n<Skeleton className="h-5 w-40" />`,
  },
  {
    slug: "pagination", title: "Pagination", file: "pagination", extraFiles: ["glyphs"], dependencies: [],
    props: [
      { name: "aria-label", type: "string", description: "Distinguish multiple navigation regions." },
      { name: "PaginationLink.href", type: "string", description: "Link to a page that works without client navigation." },
      { name: "PaginationLink.isActive", type: "boolean", description: "Identify the current page." },
      { name: "PaginationLink.asChild", type: "boolean", description: "Use your router's link in place of the anchor. Previous and Next take it too, and their children replace the word." },
    ],
    description: "Page links as small blocks; the current page is the raised primary one.",
    examples: [{ id: "pagination-demo" }],
    usage: `import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext, PaginationEllipsis } from "@/components/ui/pagination"`,
  },
  {
    slug: "breadcrumb", title: "Breadcrumb", file: "breadcrumb", extraFiles: ["glyphs"], dependencies: ["radix-ui"],
    props: [
      { name: "aria-label", type: "string", description: "Name the breadcrumb navigation." },
      { name: "BreadcrumbLink.href", type: "string", description: "Set the destination of an ancestor." },
      { name: "BreadcrumbLink.asChild", type: "boolean", description: "Delegate navigation to a router link." },
      { name: "BreadcrumbPage.children", type: "ReactNode", description: "Label the current location." },
    ],
    description: "Where you are, and the way back. Used on detail screens opened from a table.",
    examples: [{ id: "breadcrumb-demo" }, { id: "data-table-demo", title: "In context", description: "Open any row to see the breadcrumb." }],
    usage: `import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"`,
  },
  {
    slug: "separator", title: "Separator", file: "separator", dependencies: ["radix-ui"],
    props: [
      { name: "orientation", type: "horizontal or vertical", description: "Choose the divider axis." },
      { name: "decorative", type: "boolean", description: "Defaults to true. Set false for a meaningful semantic boundary." },
    ],
    description: "A carved groove between groups, horizontal or vertical.",
    examples: [{ id: "separator-demo" }],
    usage: `import { Separator } from "@/components/ui/separator"`,
  },
  {
    slug: "inventory", title: "Inventory", file: "inventory", extraFiles: ["game-core", "item-info", "tooltip", "button", "lib/controllable"], dependencies: ["radix-ui"],
    description: "A bag of item slots with drag and drop (mouse, pen and touch), keyboard moving, stack merging, locked slots, category tabs, search, sort and item tooltips. Controlled or uncontrolled.",
    examples: [
      { id: "inventory-demo", description: "Controlled bag with 24 slots (the last 6 locked), tabs, search and sort. The selected slot drives an `ItemInfo` next to it. Drag a stack of rice seeds onto the other stack to merge them." },
      { id: "inventory-hotbar", title: "Hotbar", description: "Eight slots, no header. `corner` shows the hotkey, `meter` draws durability or cooldown. Enter or double-click calls `onActivate`." },
    ],
    usage: `import { Inventory, type InventorySlots } from "@/components/ui/inventory"\n\nconst [items, setItems] = useState<InventorySlots>(bag)\n<Inventory items={items} onItemsChange={(next) => setItems(next)} slots={24} />`,
    props: [
      { name: "items / defaultItems", type: "(GameItem | null)[]", default: "", description: "Slot contents in order; null is empty. Use items + onItemsChange for controlled, defaultItems for uncontrolled." },
      { name: "onItemsChange", type: "(items, change) => void", default: "", description: "New slots after a move, merge or sort. change is { type: \"move\" | \"merge\" | \"sort\", from?, to?, moved?, sortId? }." },
      { name: "slots", type: "number", default: "items.length", description: "Total slots; pads with empty ones." },
      { name: "lockedFrom", type: "number", default: "", description: "Slots from this index on are locked (bag upgrades)." },
      { name: "columns / slotSize", type: "number", default: "fill / 64", description: "Fixed column count and tile size in px." },
      { name: "selectedIndex / defaultSelectedIndex / onSelect", type: "number | null / number | null / (item, index) => void", default: "", description: "Slot index. Controlled when selectedIndex is given." },
      { name: "onActivate", type: "(item, index) => void", default: "", description: "Double-click or Enter: use, equip or eat." },
      { name: "canMove", type: "(from, to, items) => boolean", default: "", description: "Return false to refuse a move, e.g. quest items or a full slot type." },
      { name: "movable / stacking", type: "boolean", default: "true", description: "Turn off moving, or merging of stacks with the same stackKey (or name) up to maxStack." },
      { name: "categories", type: "{ id, label, icon?, match? }[]", default: "", description: "Filter tabs. Items match on item.category unless you pass match. Moving pauses while filtered." },
      { name: "labels", type: "Partial<InventoryLabels>", default: '{ all: "All" }', description: "`all` names the first category tab." },
      { name: "search / sorts", type: "boolean | string / { id, label, compare }[]", default: "", description: "A search box, and sort buttons that reorder the bag." },
      { name: "tooltip / formatValue / rarities", type: "boolean / fn / Record", default: "true", description: "Item tooltips, how values print, and custom rarity labels and colours." },
      { name: "title / showCapacity / headerEnd / placeholder / emptyText", type: "ReactNode", default: "", description: "Header, used/total count, extra controls, empty-slot content and the no-match text." },
    ],
    notes: [
      "Keyboard: arrows move between slots, Space picks an item up and drops it, Escape cancels, Enter calls onActivate. Moves are announced to screen readers.",
      "GameItem: { id, name, icon, quantity, maxStack, stackKey, rarity, category, type, description, stats, value, level, meter, corner, locked, disabled, tags, data }. Put anything your game needs in data.",
      "applyMove(items, from, to, stacking) is exported, so a server or game loop can apply the same rules.",
    ],
  },
  {
    slug: "item-info", title: "Item Info", file: "item-info", extraFiles: ["game-core", "tooltip", "button"], dependencies: ["radix-ui"],
    description: "The details of an item: rarity, type, description, stats with +/- against the equipped one, value and action buttons. As a card, a compact tooltip or a panel.",
    examples: [
      { id: "item-info-demo", description: "`compareTo` shows green and red deltas per stat. Actions carry their own handler and keyboard hint." },
      { id: "item-info-tooltip", title: "Tooltip", description: "Wrap any trigger, usually an `ItemSlot`, in `ItemTooltip`. It opens on hover and on keyboard focus." },
    ],
    usage: `import { ItemInfo, ItemTooltip } from "@/components/ui/item-info"\n\n<ItemInfo item={item} actions={[{ id: "use", label: "Use", onSelect: use }]} />`,
    props: [
      { name: "item", type: "GameItem", default: "", description: "The item to show." },
      { name: "compareTo", type: "GameItem | null", default: "", description: "Shows a delta for each stat with a numeric amount; better: \"lower\" flips the colour." },
      { name: "actions", type: "{ id, label, onSelect?, variant?, disabled?, shortcut? }[]", default: "", description: "Buttons in the footer." },
      { name: "variant", type: '"card" | "compact" | "panel"', default: '"card"', description: "Card is 340px wide, compact suits tooltips, panel fills its container." },
      { name: "formatValue", type: "(value, item) => ReactNode", default: "\"{value} coins\"", description: "How the value prints; return null to hide it." },
      { name: "renderStats / children", type: "fn / ReactNode", default: "", description: "Replace the stats list, or add lore, set bonuses or requirements under it." },
      { name: "ItemTooltip · side / disabled", type: "top | right | bottom | left / boolean", default: '"right" / false', description: "Tooltip side. disabled turns the tooltip off and renders the children as they are." },
    ],
  },
  {
    slug: "character-info", title: "Character Info", file: "character-info", extraFiles: ["game-core", "item-info", "tooltip", "button"], dependencies: ["radix-ui"],
    description: "A character sheet: portrait with level, name and title, XP, bars for health, energy or mood, status chips, attributes with gear bonuses and equipment slots. A compact variant fits a HUD or party list.",
    examples: [
      { id: "character-info-demo", description: "Equipment slots show item tooltips and call `onEquipmentSelect`. Locked slots are dashed." },
      { id: "character-info-party", title: "Compact party", description: "`variant=\"compact\"` keeps portrait, name, level and bars." },
    ],
    usage: `import { CharacterInfo } from "@/components/ui/character-info"\n\n<CharacterInfo character={{ name: "Mai", level: 12, bars: [{ id: "hp", label: "Health", value: 82, max: 100 }] }} />`,
    props: [
      { name: "character", type: "Character", default: "", description: "{ name, title?, portrait?, level?, xp?, rarity?, bars?, attributes?, status?, equipment?, description? }." },
      { name: "variant", type: '"full" | "compact"', default: '"full"', description: "Compact shows portrait, name, title, XP and bars only." },
      { name: "onEquipmentSelect / selectedEquipment", type: "(slot) => void / string", default: "", description: "Click on an equipment slot, and highlight one (e.g. where a selected item would go)." },
      { name: "bars[].tone", type: '"success" | "info" | "reward" | "primary" | "danger" | CSS colour', default: '"success"', description: "Bar colour." },
      { name: "status[].tone", type: '"default" | "primary" | "secondary" | "success" | "info" | "accent" | "destructive" | "danger"', default: '"default"', description: "Chip colour." },
      { name: "attributes[].bonus", type: "number", default: "", description: "Shown as +n in green or -n in red next to the value." },
      { name: "actions / children / renderPortrait", type: "ReactNode / fn", default: "", description: "Buttons under the card, extra sections, or your own portrait (a sprite, a 3D canvas)." },
      { name: "slotSize / tooltip / rarities", type: "number / boolean / Record", default: "56 / true", description: "Equipment tile size, item tooltips and custom rarities." },
    ],
  },
  {
    slug: "gallery", title: "Gallery", file: "gallery", extraFiles: ["game-core", "dialog", "button", "lib/controllable"], dependencies: ["radix-ui"],
    description: "A collection book for anything: items, characters, fish, recipes. Locked entries are silhouettes, a progress bar counts what is found, and opening an entry shows a big view with previous and next.",
    notes: ["This is a game collection book. For a grid of pictures, with an uploader, use [Photo Gallery](/docs/components/photo-gallery)."],
    examples: [
      { id: "gallery-demo", description: "Group tabs, search over found entries and a found/total bar. Arrow keys move between cards; in the big view, Prev and Next skip locked entries." },
      { id: "gallery-characters", title: "Characters", description: "Generic over your data: `renderDetail` shows a `CharacterInfo` for each villager." },
    ],
    usage: `import { Gallery } from "@/components/ui/gallery"\n\n<Gallery entries={[{ id: "carp", name: "River carp", image: <Fish />, rarity: "rare" }]} />`,
    props: [
      { name: "entries", type: "GalleryEntry<T>[]", default: "", description: "{ id, name, label?, image?, rarity?, group?, unlocked?, caption?, description?, badge?, data? }." },
      { name: "groups / search", type: "{ id, label }[] / boolean | string", default: "", description: "Filter tabs and a search box (matches found entries)." },
      { name: "showProgress", type: "boolean", default: "true", description: "The found/total bar." },
      { name: "cardSize", type: "number", default: "132", description: "Minimum card width in px; cards grow to fill the row." },
      { name: "cardHeight / artScale", type: "number", default: "row height / 0.74", description: "Fixed card height in px (by default every card in a row matches the tallest), and art size as a share of the card width." },
      { name: "openLocked", type: "boolean", default: "false", description: "Whether locked entries open." },
      { name: "labels", type: "Partial<GalleryLabels>", default: '{ all: "All", progress: "Found", locked: "???" }', description: "`all` names the first group tab, `progress` the found/total bar, `locked` the name of locked entries." },
      { name: "openId / defaultOpenId / onOpenIdChange", type: "string | null / string | null / (id, entry) => void", default: "", description: "The open entry. Controlled when openId is given." },
      { name: "renderCard / renderDetail / detailActions", type: "(entry) => ReactNode", default: "", description: "Your own card inside, big-view body and buttons." },
    ],
  },
  {
    slug: "item-card", title: "Item Card", file: "item-card", extraFiles: ["game-core", "lib/controllable"], dependencies: [],
    description: "Ready-made collectible cards for games: an original frame with a rarity edge, an element tint, big art, abilities, flavour text and a set footer. Cards tilt toward the pointer with a foil shine, flip to a custom back, and scale every part from one width. CardHand fans them like a hand; CardGrid lays out a binder.",
    examples: [
      { id: "item-card-demo", description: "Pass a `CardData` object and you are done. Rare cards get a shimmer, epic and legendary get holo foil. Move the pointer over a card to tilt it." },
      { id: "item-card-sizes", title: "Sizes, flip and not collected", description: "`size` is \"sm\", \"md\", \"lg\" or a number of px; text and frame scale with it. `flipOnClick` turns the card over; `owned={false}` shows a silhouette." },
      { id: "item-card-hand", title: "Hand", description: "`CardHand` fans the cards and shrinks them to fit narrow screens. Click a card to lift it; the selected one stays up." },
      { id: "item-card-grid", title: "Binder", description: "`CardGrid` with `ownedIds` shows the set you have and silhouettes for the rest." },
    ],
    usage: `import { ItemCard, type CardData } from "@/components/ui/item-card"\n\nconst carp: CardData = {\n  id: "carp", name: "River Carp", art: "/cards/carp.png", rarity: "rare", element: "water",\n  stat: { label: "HP", value: 60 }, type: "Fish · River",\n  abilities: [{ name: "Splash", cost: 1, value: 20, text: "Water two plots." }],\n  footer: { number: "012/120", set: "Village Set" },\n}\n\n<ItemCard card={carp} size="md" onSelect={(c) => play(c)} />`,
    props: [
      { name: "card", type: "CardData<T>", default: "", description: "{ id, name, label?, art?, rarity?, element?, stat?, type?, abilities?, flavor?, footer?, foil?, badge?, data? }. `art` is a React node or an image URL." },
      { name: "size", type: '"sm" | "md" | "lg" | number', default: '"md"', description: "160, 240 or 320 px wide, or any width. Height follows the 5:7 card shape and everything inside scales with it. Never wider than its container." },
      { name: "onSelect / selected / disabled", type: "(card) => void / boolean", default: "", description: "With onSelect the card is a button (click, Enter, Space)." },
      { name: "flipped / defaultFlipped / onFlippedChange", type: "boolean / boolean / (flipped: boolean) => void", default: "false", description: "Whether the card shows its back. Controlled when flipped is given." },
      { name: "flipped / defaultFlipped / onFlippedChange / flipOnClick", type: "boolean / fn", default: "false", description: "Show the back. flipOnClick turns the card on click instead of selecting it." },
      { name: "back", type: "ReactNode", default: "pattern", description: "Your own card back (logo, set art)." },
      { name: "tilt", type: "boolean", default: "true", description: "3D tilt and glare toward the pointer. Off under reduced motion." },
      { name: "owned", type: "boolean", default: "true", description: "false shows a dark silhouette with ??? for cards not collected yet." },
      { name: "card.foil", type: '"holo" | "shimmer" | "none"', default: "by rarity", description: "Holo for epic and legendary, shimmer for rare, none otherwise." },
      { name: "elements / rarities", type: "Record<string, { label, color, icon? }>", default: "DEFAULT_ELEMENTS / DEFAULT_RARITIES", description: "Your own element and rarity sets; colours are any CSS colour." },
      { name: "renderArt / renderAbility / renderFooter", type: "fn", default: "", description: "Replace parts of the front, e.g. a 3D canvas or animated sprite as the art." },
      { name: "CardHand", type: "{ cards, size?, selectedId?, defaultSelectedId?, onSelect?, spread?, overlap?, disabledIds?, cardProps? }", default: "spread 24, overlap 0.45", description: "A fanned hand. `spread` is the total angle in degrees, `overlap` the share each card hides of the previous one." },
      { name: "CardGrid", type: "{ cards, size?, selectedId?, defaultSelectedId?, onSelect?, ownedIds?, cardProps? }", default: "", description: "A responsive binder grid; cards not in ownedIds show as silhouettes." },
    ],
  },
  {
    slug: "game-map", title: "Game Map", file: "game-map", extraFiles: ["game-core"], dependencies: [],
    description: "A world map and a HUD minimap that share one set of data, drawn like the map of an open-world game: a survey sheet with inked pins, red routes and region names in wide capitals. An Index lists every kind of place to step through or hide, a place sheet opens at the side (from the bottom on phones), and a reticle aims with keys or a gamepad. Regions stay blank until discovered. The sheet keeps its colours in every palette; the panels follow your material. Everything is in your game's own units, so markers come straight from game state.",
    examples: [
      { id: "game-map-demo", description: "Click a pin to open its place sheet with your own buttons (Travel moves the player), and step to the next place of its kind. Index lists the places by kind. Right-click or long-press sets a waypoint with a red line to it; do it again on the flag to clear it. With keys: arrows aim, Enter opens the place in the reticle or sets a waypoint, I opens the Index. Explore fills in a blank region." },
      { id: "minimap-demo", title: "MiniMap", description: "The minimap follows the player. Tracked places out of range show as arrows on the rim. `rotate` turns the map so the player faces up; click a minimap to open the full map." },
    ],
    usage: `import { GameMap, MiniMap } from "@/components/ui/game-map"\n\nconst world = {\n  mapWidth: 1200, mapHeight: 800, background: "/maps/village.png",\n  markers: [{ id: "market", x: 746, y: 466, label: "Market", kind: "shop", tracked: true }],\n  regions: [{ id: "hill", name: "Temple hill", points: [[880, 0], [1200, 0], [1200, 280]], discovered: false }],\n  kinds: { shop: { label: "Shops", icon: <CoinIcon />, color: "#7FC4E0" } },\n  player: { x: 520, y: 300, heading: 90 },\n}\n\n<MiniMap {...world} onActivate={() => setOpen(true)} />\n<GameMap {...world} search height={480} onSelect={(m) => console.log(m)} />`,
    props: [
      { name: "mapWidth / mapHeight", type: "number", default: "", description: "Map size in your units. x runs 0..mapWidth to the right, y 0..mapHeight down." },
      { name: "background", type: "ReactNode | string", default: "", description: "An image URL, or an SVG, canvas or tile grid drawn at mapWidth × mapHeight. It covers the plain paper." },
      { name: "markers", type: "MapMarker<T>[]", default: "", description: "{ id, x, y, label, kind?, icon?, color?, subtitle?, description?, image?, priority?, tracked?, alert?, hidden?, data? }. Higher priority wins label space. Markers inside undiscovered regions are hidden." },
      { name: "regions", type: "MapRegion[]", default: "", description: "{ id, name, points, color?, discovered?, labelAt?, radius? }. `discovered: false` leaves the region blank. `radius` rounds the corners in map units (default 64, 0 for sharp; never more than half a side)." },
      { name: "paths / player / waypoint / kinds", type: "MapPath[] / MapPlayer / [x, y] / Record<string, MapKind>", default: "", description: "Routes { points, color?, dashed?, width? }, the player { x, y, heading?, icon?, label? }, a waypoint flag, and marker kinds { label, icon?, color? } for the Index. With a player and a waypoint, a red line joins them." },
      { name: "GameMap: height", type: "number | string", default: "460", description: "Box height; width fills the container." },
      { name: "GameMap: view / defaultView / onViewChange", type: "{ x, y, zoom }", default: "player, fill", description: "Control the centre and zoom. Zoom 1 = one map unit per px." },
      { name: "GameMap: minZoom / maxZoom / labelZoom / focusZoom", type: "number", default: "fill / 4 / always / 1.8×fill", description: "Zoom limits (by default the map just fills the box), when labels appear, and the zoom used when flying to a place." },
      { name: "GameMap: selectedId / defaultSelectedId / onSelect", type: "string | null / string | null / (marker | null) => void", default: "", description: "The open place. Controlled when selectedId is given. The map moves so it is never under the panel; Escape, the close button, a click on the map or pulling the sheet down closes it." },
      { name: "GameMap: renderMarker / renderDetails / markerActions", type: "fn", default: "", description: "Your own pin, place panel body, or buttons in the default panel." },
      { name: "GameMap: cluster", type: "number", default: "34", description: "Pins closer than this many px merge into a numbered bubble; clicking it zooms in. 0 turns it off." },
      { name: "GameMap: onWaypointChange", type: "(point | null) => void", default: "", description: "Right-click, long-press or Enter on the map gives you a point to store as `waypoint`. On the waypoint itself it gives null, to clear it." },
      { name: "GameMap: scale", type: "{ perUnit, unit }", default: "", description: "One map unit is perUnit of unit, e.g. { perUnit: 0.5, unit: \"m\" }. Shows a scale bar and how far a chosen place is from the player." },
      { name: "GameMap: search / legend / controls / followPlayer", type: "boolean", default: "false / true / true / false", description: "Search in the Index, the kinds in the Index, zoom and find-me buttons, and keeping the player centred." },
      { name: "GameMap: hiddenKinds / onHiddenKindsChange", type: "string[]", default: "[]", description: "The kinds hidden in the Index. Controlled when given." },
      { name: "MiniMap: size / shape", type: 'number / "circle" | "square"', default: '168 / "circle"', description: "Box size in px and shape." },
      { name: "MiniMap: zoom / defaultZoom / onZoomChange", type: "number", default: "1", description: "Zoom level, with + and − buttons (zoomControls)." },
      { name: "MiniMap: rotate / compass / showRegion", type: "boolean", default: "false / true / true", description: "Heading-up map, the north marker, and the name of the region you are in." },
      { name: "MiniMap: center / onActivate / children", type: "[x, y] / () => void / ReactNode", default: "player", description: "Centre (defaults to the player), click to open the full map, and overlays like a clock." },
      { name: "labels", type: "Partial<GameMapLabels>", default: '{ locked: "???" }', description: "`locked` is the name shown for undiscovered regions." },
      { name: "regionAt / useRegionChange", type: "function / hook", default: "", description: "The region that contains a point, and a hook that calls you when the player moves into another region (e.g. to show \"Entering the Rice paddies\")." },
    ],
  },
  currency_barDoc, purchase_dialogDoc, shopDoc, perk_pickerDoc, buff_barDoc, tool_dockDoc, skill_treeDoc,
  craftingDoc, order_boardDoc, leaderboardDoc,
  dialogue_boxDoc, reward_revealDoc, game_menuDoc, game_shellDoc, game_economyDoc, game_flowDoc, game_combatDoc, game_inputDoc, game_hudDoc, key_hintDoc,
  plot_gridDoc, growth_timerDoc, day_clockDoc,
  game_momentsDoc, speed_linesDoc, screen_flashDoc, character_portraitDoc, cut_inDoc, combo_counterDoc, scoreboardDoc, skill_chargeDoc, victory_bannerDoc,
  quest_logDoc, achievementsDoc, daily_rewardDoc,
  knobDoc, gaugeDoc, status_indicatorDoc, time_series_chartDoc,
  sceneDoc, sceneEffectsDoc, parallax_sceneDoc, parallax_layerDoc, paper_tearDoc,
  ...SPATIAL_DOCS.map((doc) => ({ ...doc, extraFiles: SPATIAL_FOUNDATION_FILES })),
];

export const demos = [
  { slug: "understory", title: "Understory (forest exploration)", example: "demo-understory", description: "An open world to walk in: a photoreal forest valley with a misty lakeshore, an old spruce forest, a white water gorge, a beaver meadow, a slope where wolves pass at night and a summit above the clouds. Go anywhere from the first step. The forest is WebGL 2; the quest card, map, field notes and every button are Goozz Plastic." },
  { slug: "parallax", title: "Parallax (camera, depth and paper tear)", example: "demo-parallax", description: "An original layered village under one camera: drag to pan, scroll to zoom, sliders for depth, tilt and shake, a keyframed camera path with a cut and an impact shake, and a Next scene button that tears the paper." },
  { slug: "spatial-parallax", title: "Spatial Parallax (3D / VR / AR)", example: "demo-spatial-parallax", description: "The same village as layers at real depths in 3D, VR and AR: a camera path with a cut and an impact shake, hand-held drift and tilt, and a sheet of paper that rips away to reveal it. Orbit the diorama while it plays." },
  { slug: "santa-claus-is-coming-to-town", title: "Santa Claus Is Coming to Town", example: "demo-santa-claus-is-coming-to-town", description: "Follow Santa’s sleigh into a snowy village and watch six children race to the square for their presents. Explore the miniature in 3D, turn on the music or replay the night to see who gets the first gift." },
  { slug: "orbital-dock", title: "Orbital Dock · Final Descent", example: "demo-orbital-dock", description: "Press Play to watch Nightjar dock, refuel and launch. See the stages separate above Earth, then follow the booster back to the pad. Open Menu to control the arms and valves or try a manual landing with Kestrel." },
  { slug: "savanna", title: "Savanna · The Fallen Acacia", example: "demo-savanna", description: "Follow a lion and lioness from the waterhole to the shade of an acacia. Guide them up a branch or onto a rocky ledge, watch fish weave between submerged stones, then bring in the rain and see where the pair take shelter." },
  { slug: "guong-nuoc", title: "Guồng Nước · The Bamboo Mill", example: "demo-guong-nuoc", description: "Turn the bamboo wheel by hand or open the sluice and let the water take over. Watch koi weave through the pond, tap the water for ripples and light the tea house at dusk." },
  { slug: "ben-gio", title: "Bến Gió", example: "demo-ben-gio", description: "Step inside a lantern workshop on the Hội An waterfront. Fold the doors, choose a silk colour, move the tools and set the basket boat adrift. Choose Workshop, then Objects to explore all 81 pieces." },
  { slug: "pump-station", title: "Pump Station (3D / VR / AR)", example: "demo-pump-station", description: "Interactive 3D pump station combining GameShell, synced 2D/3D valve selection, 3D SpatialButton & SpatialGauge mounted on the pump body, live TimeSeriesChart, GoozzSound feedback, geometric occlusion and Desktop 3D / VR / AR modes." },
  { slug: "mochi-moon", title: "Mochi Moon", example: "demo-mochi-moon", description: "Pop a constellation of chewy sweets around a sleepy moon rabbit. Sweep, stretch and follow musical patterns to unlock six flavours." },
  { slug: "honeyhill", title: "Goozz Grand Prix", example: "demo-honeyhill", description: "Race through Honeyhill Village in a toy kart. Chain drifts, jump ramps and collect power-ups against seven rivals or chase your best solo time." },
  { slug: "bloomguard", title: "Bloomguard", example: "demo-bloomguard", description: "Pick a hero and lead the blue team across three lanes in Lantern Vale. Push with your minions, defeat enemy heroes and break the red core in a 5v5 battle against bots." },
  { slug: "last-vesper", title: "The Last Vesper", example: "demo-last-vesper", description: "Six witnesses, five duels and a bell that steals memories. Choose a fighter in this Gothic paper theatre and reclaim a lost name." },
  { slug: "duck-siege", title: "Duck Siege", example: "demo-duck-siege", description: "Defend Lotus Gate along a winding road. Place seven machines on twelve bends, collect rewards and choose a blessing after each wave." },
  { slug: "tiny-farm", title: "Tiny Farm", example: "demo-farm", description: "A small idle farming game built only from Goozz UI: plant, wait, harvest, buy upgrades in a sheet and pick a reward card when you level up." },
  { slug: "memory-match", title: "Memory Match", example: "demo-memory", description: "Flip cards to find the pairs. Cards flip in 3D, matches wobble, and a dialog scores you with stars." },
  { slug: "bop-the-mole", title: "Bop the Mole", example: "demo-mole", description: "Tap the moles before they hide: 30 seconds a round, three difficulties, a timer bar and a score dialog." },
];

/** The playground demos that are 3D / VR / AR scenes: they take the flush stage and the Spatial group. */
export const SPATIAL_DEMOS = new Set(["pump-station", "spatial-parallax"]);

export const blocks = [{ slug: "village-shop", title: "Village Shop", example: "block-village-shop", description: "An in-game store from Goozz UI parts: a wallet with animated amounts, shelves with tabs, deals, stock and gem packs, and a purchase dialog with quantity, balances and \"get more\" when the player is short." }, { slug: "character-screen", title: "Character Screen", example: "block-character-screen", description: "A full game character screen from Goozz UI parts: character sheet with equipment, a drag-and-drop backpack, item details with equip and sell, and a collection tab." }, { slug: "village-hud", title: "Village HUD", example: "block-village-hud", description: "A game HUD over a little village scene built only from Goozz UI parts: resource chips, a minimap that opens the village map, a floating harvest button and a pick-one-of-three level-up sheet. Tap Harvest, then pick a card." }];

/** The published package's version, read from its package.json at build time: the site always names the release it documents. */
export { version as VERSION } from "../../packages/goozz-ui/package.json";
export const NPM_URL = "https://www.npmjs.com/package/@goozz-ui/ui";

export const SITE = {
  name: "Goozz UI",
  url: "https://www.goozz.io",
  repo: "https://github.com/goozz-ui/goozz-ui",
  tagline: "Cozy 2D, 3D, VR & AR components for React and shadcn/ui",
  /** The meta description of the home page: short enough for a search snippet. `description` below is the long form (JSON-LD, the package page). */
  summary: `${components.length} tactile React components with the shadcn/ui API for 2D apps, games, simulations and 3D / VR / AR. Open source (MIT): install with npm, the shadcn GitHub Registry or plain CSS.`,
  description:
    `Goozz UI is an open-source (MIT) UI kit of ${components.length} tactile React components across 2D apps, games, simulations, and 3D / VR / AR (Goozz Spatial on React Three Fiber and WebXR): buttons you can press, a built-in Game Kit (GameShell, inventory, character sheet, collectible cards, world map, shop, perks, skill tree, quests, farming, crafting, dialogue), simulation controls (Knob, Gauge, StatusIndicator, TimeSeriesChart), spatial controls (SpatialButton, SpatialLabel, SpatialPanel, SpatialGauge), procedural Web Audio UI sound, seven palettes, five materials (Plastic, Liquid Glass, Paper, Pencil, Business), springy motion and a full data table. Built on Radix UI and Tailwind CSS v4, installed with npm or the shadcn GitHub Registry.`,
};

/** "Made with Goozz" is the store (src/play), not a docs page: no entry of `pages` has it; the search offers it as one result. */
export type Group = "Getting started" | "Fonts" | "Components" | "Made with Goozz" | "Playground" | "Demos" | "Blocks";
export type Page = { slug: string; path: string; title: string; group: Group; description: string };

const gs = (slug: string, title: string, description: string): Page => ({
  slug, title, description, group: "Getting started", path: slug === "introduction" ? "/docs" : `/docs/${slug}`,
});

export const products = [
  { icon: "Grid3x3", slug: "core-ui", path: "/core-ui", title: "Core UI", focus: "React components & themes",
    description: "Build an app from a single button to a complete workspace. Give forms, tables and menus a shared palette, material and rhythm.",
    cover: "/media/goozz-ui-paper.jpg", alt: "Goozz controls in the Pencil material", demo: "Try a settings panel and a sortable table.",
    docs: "/docs/installation", next: "/docs/palettes", action: "Explore palettes" },
  { icon: "Gamepad2", slug: "game-kit", path: "/game-kit", title: "Game Kit", focus: "HUDs, quests & inventory",
    description: "Give players a backpack, a map and a reason to come back. Connect quests, rewards and shops to your own game state.",
    cover: "/play/art/tiny-farm-hero@2x.webp", alt: "Tiny Farm game artwork", demo: "Explore the village HUD.",
    docs: "/docs/game-ui", next: "/play/", action: "Play all games" },
  { icon: "Globe", slug: "3d-kit", path: "/3d-kit", title: "3D Kit", focus: "Spatial UI · AR & VR",
    description: "Build an interactive panel in Spatial Studio. Try it with a mouse, VR controller or AR tabletop, then export React code for desktop or WebXR.",
    cover: "/play/art/pump-station-hero@2x.webp", alt: "Pump Station controls in a 3D scene", demo: "Operate the Pump Station.",
    docs: "/docs/spatial", next: "/docs/installation#spatial", action: "Install Spatial" },
  { icon: "LayoutDashboard", slug: "business", path: "/business", title: "Goozz For Business", focus: "Goozz Sans + Business",
    description: "Build the screens a team works in all day: accounts, access, orders and reports. Compact controls, aligned numbers, and an undo for every change.",
    cover: "", alt: "", demo: "Manage customer accounts.",
    docs: "/docs/materials", next: "/docs/installation", action: "Install Goozz UI" },
];

export const pages: Page[] = [
  gs("introduction", "Introduction", "What Goozz UI is and how it is built: tactile 2D components, Game Kit, simulation controls, procedural Web Audio sound, and 3D / VR / AR Goozz Spatial."),
  gs("installation", "Installation", "One installation guide for every Goozz UI surface: npm package, shadcn GitHub Registry, Goozz Spatial (3D / VR / AR), GameShell & simulation controls, UI sound, plain CSS, MCP server, Unity and design tokens."),
  gs("starters", "Starters", "Four Goozz UI starters for Next.js App Router: cozy site, cozy app, cozy shop and cozy booking. One shadcn command creates a project that already looks like Goozz."),
  gs("migration", "Migration guide", "What to change when you upgrade Goozz UI: every renamed or removed prop, type and peer per release, with the new name, from 0.31 to 0.32 and from 0.32 to 0.33."),
  gs("changelog", "Changelog", "What is new, changed and fixed in each release of Goozz UI, with dates and links to the migration guide."),
  gs("fundamentals", "Fundamentals", "Colour, typography, spacing, radius, elevation, motion and responsive 2D layout."),
  gs("benchmarks", "Benchmarks", "Measure rendering, layout and motion on your device and compare published Goozz UI results."),
  gs("palettes", "Palettes", "Seven colour palettes (Village, Meadow, Lotus, River, Lantern dark, pure White and pure Black) on one set of colour roles. Switch with one attribute."),
  gs("materials", "Materials", "Five materials for every block: soft Plastic (the default), Liquid Glass, torn-sheet Paper, coloured-pencil Pencil and Business for 2D applications. Set data-material on the page or a section; all five work in every palette."),
  gs("motion", "Motion", "Springy, physical motion for every component and gz-motion utilities, with reduced-motion support."),
  gs("tokens", "Tokens", "Design tokens for radius, borders, depth, shadows, spacing, type and motion, generated from one JSON file."),
  gs("icons", "Icons", `Goozz Icons (@goozz-ui/icons): ${ICON_COUNT} original line icons on Lucide's grid with lucide-react names and props, a soft tint layer under the line in your palette's colours, and a searchable gallery.`),
  gs("sound", "UI Sound & Theme Packs", "Optional procedural Web Audio tactile cues (press, panel, drag/drop, tick, success, error) with mute, volume, per-cue overrides and theme pack hooks."),
  gs("spatial", "Goozz Spatial (3D / VR / AR)", "3D UI components on React Three Fiber + WebXR (@goozz-ui/ui/spatial): the kit's controls and panels as real meshes in tactile plastic or Liquid Glass, with one input model for Desktop, VR and AR and accessible DOM mirrors."),
  gs("game-ui", "Game Kit", "Dedicated Game Kit showcase for 2D, 3D, VR and AR games: GameShell, inventory, item info, character sheet, collection book, collectible cards, world map and minimap, shop, perks, skill tree, buffs, quest log and tracker, achievements, daily rewards, farm plots, day clock, dialogue, pause menu, crafting, orders and leaderboard."),
  gs("mcp", "MCP server", "Give AI assistants the Goozz UI docs: an MCP server for Claude, Cursor, VS Code and mcpfs, with 2D, Game Kit, simulation, sound and 3D / VR / AR Spatial docs, install commands and tokens."),
  gs("unity", "Unity UI Toolkit", "How Goozz UI tokens and class names map to Unity UI Toolkit (USS)."),
  { slug: "fonts", path: "/docs/fonts", title: "Fonts", group: "Fonts", description: `The Goozz font kit: ${FONT_FAMILIES.map((f) => f.name).join(", ")}. Typefaces drawn for Goozz UI under the SIL Open Font License, with a type tester, every weight, character set, CSS snippets and TTF and WOFF2 downloads.` },
  ...FONT_FAMILIES.map((f) => ({ slug: f.slug, path: `/docs/fonts/${f.slug}`, title: f.name, group: "Fonts" as const, description: f.description })),
  ...products.map(p => ({ ...p, group: "Playground" as const })),
  { slug: "showcase", path: "/showcase", title: "Library showcase", group: "Playground", description: "The parts of Goozz UI that games and apps are made from: Game Kit, Spatial, materials, palettes, fonts, icons, sound, Unity and the AI agent tools, each with its docs page and source. Finished games, apps and films are in the Made with Goozz store." },
  ...components.map((c) => ({ slug: c.slug, title: c.title, group: "Components" as const, description: c.description, path: `/docs/components/${c.slug}` })),
  ...demos.map((d) => ({ slug: d.slug, title: d.title, group: "Demos" as const, description: d.description, path: `/demos/${d.slug}` })),
  ...blocks.map((b) => ({ slug: b.slug, title: b.title, group: "Blocks" as const, description: b.description, path: `/blocks/${b.slug}` })),
];

/** Sidebar and index sections for components, in reading order. */
export const COMPONENT_SECTIONS: [string, string[]][] = [
  ["Forms", ["button", "copy-button", "field", "input", "input-group", "input-otp", "number-field", "tag-input", "textarea", "file-upload", "label", "checkbox", "radio-group", "switch", "slider", "rating", "select", "combobox", "toggle-group", "calendar", "date-picker", "cart", "time-slots", "swatch-picker"]],
  ["Simulation & controls", ["knob", "gauge", "status-indicator", "time-series-chart"]],
  ["App kit", ["app-shell", "dashboard", "command-palette"]],
  ["Layout", ["layout", "card", "tabs", "accordion", "separator", "site-header", "site-footer", "prose", "hero", "pricing"]],
  ["Overlays", ["dialog", "alert-dialog", "sheet", "popover", "hover-card", "dropdown-menu", "context-menu", "tooltip"]],
  ["Feedback", ["alert", "toast", "progress", "stepper", "skeleton"]],
  ["Data display", ["table", "data-table", "badge", "avatar", "key-hint", "carousel", "photo-gallery", "media-library", "board", "event-timeline"]],
  ["Navigation", ["breadcrumb", "pagination"]],
  ["Motion & video", ["display-text", "goozz-frame", "scene", "scene-effects", "parallax-scene", "parallax-layer", "paper-tear"]],
  ["Chat", ["message", "composer", "trace"]],
];

/** The game kit, grouped the way a game is built. Slugs are component pages. */
export const GAME_SECTIONS: [string, string[]][] = [
  ["Game systems", ["game-input", "game-hud", "game-combat", "game-flow", "game-economy", "radial-menu"]],
  ["Items", ["inventory", "item-info", "item-card", "gallery"]],
  ["Characters and progression", ["character-info", "perk-picker", "skill-tree", "buff-bar"]],
  ["Quests and goals", ["quest-log", "achievements", "daily-reward"]],
  ["World", ["game-map", "tool-dock"]],
  ["Farm and time", ["plot-grid", "growth-timer", "day-clock"]],
  ["Story and screens", ["game-shell", "dialogue-box", "reward-reveal", "game-menu"]],
  ["Moments", ["game-moments", "cut-in", "skill-charge", "victory-banner", "combo-counter", "scoreboard", "character-portrait", "speed-lines", "screen-flash"]],
  ["Economy", ["currency-bar", "shop", "purchase-dialog", "crafting", "order-board"]],
  ["Social", ["leaderboard"]],
];
export const GAME_COMPONENTS = GAME_SECTIONS.flatMap(([, slugs]) => slugs);

/** Goozz Spatial (3D / VR / AR) components and their sidebar sections, collected from src/docs/entries/spatial-*.ts. */
export { SPATIAL_COMPONENTS, SPATIAL_SECTIONS };

/** The docs sidebar: top-level groups, each with optional sub-sections of page paths. */
export type NavGroup = { title: string; sections: { title?: string; paths: string[] }[] };
const cpath = (slug: string) => `/docs/components/${slug}`;
export const NAV: NavGroup[] = [
  { title: "Getting started", sections: [{ paths: ["/docs", "/docs/installation", "/docs/starters", "/docs/migration", "/docs/changelog", "/docs/fundamentals", "/docs/benchmarks", "/docs/mcp"] }] },
  { title: "Fonts", sections: [{ paths: ["/docs/fonts", ...FONT_FAMILIES.map((f) => `/docs/fonts/${f.slug}`)] }] },
  { title: "Core components", sections: COMPONENT_SECTIONS.map(([title, slugs]) => ({ title, paths: slugs.map(cpath) })) },
  {
    title: "Game kit",
    sections: [
      { paths: ["/docs/game-ui"] },
      ...GAME_SECTIONS.map(([title, slugs]) => ({ title, paths: slugs.map(cpath) })),
      { title: "Screens", paths: blocks.map((b) => `/blocks/${b.slug}`) },
      { title: "Engines", paths: ["/docs/unity"] },
    ],
  },
  {
    title: "Spatial (3D / VR / AR)",
    sections: [
      { paths: ["/docs/spatial"] },
      ...SPATIAL_SECTIONS.map(([title, slugs]) => ({ title, paths: slugs.map(cpath) })),
      { title: "Playground", paths: ["/demos/pump-station", "/demos/spatial-parallax"] },
    ],
  },
  { title: "Theming", sections: [{ paths: ["/docs/palettes", "/docs/materials", "/docs/motion", "/docs/tokens", "/docs/icons", "/docs/sound"] }] },
  {
    title: "Playground",
    sections: [
      { paths: ["/showcase"] },
      { title: "3D / VR / AR & Simulation", paths: demos.filter((d) => SPATIAL_DEMOS.has(d.slug)).map((d) => `/demos/${d.slug}`) },
      { title: "Camera and parallax", paths: demos.filter((d) => d.slug === "parallax").map((d) => `/demos/${d.slug}`) },
      { title: "Playable games", paths: demos.filter((d) => !SPATIAL_DEMOS.has(d.slug) && d.slug !== "parallax").map((d) => `/demos/${d.slug}`) },
      { title: "Game screens", paths: blocks.map((b) => `/blocks/${b.slug}`) },
    ],
  },
];
/** Marked New in the sidebar: what came in the last two releases (0.35, 0.36) and the Spatial kit. */
export const NEW_COMPONENTS = [...SPATIAL_COMPONENTS, "field", "number-field", "combobox", "alert-dialog", "copy-button", "input-group", "tag-input", "file-upload", "rating", "date-picker", "stepper", "hover-card", "context-menu", "site-header", "site-footer", "prose", "board", "event-timeline", "cart", "time-slots", "swatch-picker", "tool-dock", "message", "composer", "trace", "carousel", "input-otp", "radial-menu", "photo-gallery", "media-library", "key-hint", "game-hud", "hero", "pricing"];

export const pageByPath = (path: string) => pages.find((p) => p.path === path);

/** GitHub Registry address for the shadcn CLI (zero components.json setup required). */
export const REGISTRY_NAMESPACE = "goozz-ui/goozz-ui";
export const REGISTRY_LEGACY_NAMESPACE = "@goozz";
export const REGISTRY_URL = `${SITE.url}/r`;
