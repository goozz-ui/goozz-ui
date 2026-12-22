import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  slug: "spatial-file-upload",
  title: "Spatial File Upload",
  file: "spatial-file-upload",
  section: "Forms",
  order: 96,
  short: "3D file upload: a drop zone that opens the file chooser, with a row for each file.",
  card: {
    what: "Press or drop files; each row shows size, progress, a check or the error.",
    props: "onFiles, accept, multiple, maxSize",
  },
  dependencies: ["three", "@react-three/fiber"],
  description:
    "3D twin of File Upload: a dashed well to press or drop files on, and SpatialFileUploadItem rows with their size, progress, check or error.",
  examples: [{ id: "spatial-file-upload-demo", description: "Nothing leaves your computer in this example." }],
  usage: `import { SpatialFileUpload, SpatialFileUploadItem } from "@goozz-ui/ui/spatial"

<SpatialFileUpload multiple accept="image/*" maxSize={5_000_000} onFiles={send}>
  Pictures up to 5 MB
</SpatialFileUpload>
<SpatialFileUploadItem name="terrace.jpg" size={1_240_000} progress={40} onRemove={cancel} />`,
  props: [
    { name: "onFiles", type: "(files: File[]) => void", default: "required", description: "The files that pass accept, maxSize and multiple." },
    { name: "onReject", type: "(rejected: { file, reason }[]) => void", default: "", description: "The files turned away, for \"type\", \"size\" or \"count\"." },
    { name: "accept / multiple / maxSize", type: "string / boolean / number", default: "", description: "Which files, more than one, and the most bytes of one file. They hold for a drop too." },
    { name: "invitation / children", type: "string", default: "Drop files here, or choose them", description: "The words on the zone, and the small print under them." },
    { name: "label", type: "string", default: "the invitation", description: "The accessible name of the zone." },
    { name: "SpatialFileUploadItem · name / size / progress / error", type: "string / number / number / string", default: "", description: "A bar until progress is 100, then a check. An error takes the place of the bar." },
    { name: "SpatialFileUploadItem · onRemove / locale / labels", type: "", default: "", description: "The remove button, the locale of the size, and { remove, done }." },
    { name: "width", type: "number", default: "1.44", description: "Width in metres when `box` does not place it. The height follows the words." },
    { name: "box / lift / position / rotation / scale", type: "", default: "", description: "As on every Spatial control." },
    { name: "material", type: "\"plastic\" | \"glass\"", default: "inherits data-material", description: "Tactile plastic or Liquid Glass." },
  ],
  notes: [
    "An immersive VR or AR session has no file chooser and nothing to drag from: choose files on a screen.",
    "accept is read from the name and the type the browser reports. Check the content of a file again on your server.",
    "A drop is taken where the ray through the pointer meets the zone, also if something stands in front of it.",
  ],
};
