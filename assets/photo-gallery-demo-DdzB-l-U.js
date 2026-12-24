var e=`import { PhotoGallery } from "@/components/ui/photo-gallery";

/** A drawn scene, so the demo needs no picture files. Use your own URLs. */
const scene = (sky: string, hill: string, sunX: number) =>
  \`data:image/svg+xml,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><path fill="\${sky}" d="M0 0h800v600H0z"/><circle fill="#ffd95e" cx="\${sunX}" cy="170" r="70"/><path fill="\${hill}" d="M0 390q200-150 420-10t380-40v260H0z"/></svg>\`)}\`;

const PHOTOS = [
  { src: scene("#9fd4f5", "#6fb357", 610), alt: "Rice terraces at noon", caption: "The north terraces, a week before harvest." },
  { src: scene("#f7b58a", "#7a5c8e", 200), alt: "Dusk over the hills" },
  { src: scene("#cfe8d8", "#3f8f7a", 420), alt: "Morning at the pond", caption: "The ducks are just out of the picture." },
  { src: scene("#2f3b66", "#1d2440", 660), alt: "Night by the barn" },
  { src: scene("#bfe3ff", "#d9a441", 140), alt: "The wheat field" },
];

export default function PhotoGalleryDemo() {
  return <PhotoGallery className="w-full max-w-lg" size={110} photos={PHOTOS} />;
}
`;export{e as default};