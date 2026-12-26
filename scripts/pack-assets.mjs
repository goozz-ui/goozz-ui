// Copies the non-JS assets into packages/goozz-ui/dist and checks the package layout.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync, existsSync, rmSync, readdirSync } from "node:fs";
import { join, dirname, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pkg = join(root, "packages/goozz-ui");
const dist = join(pkg, "dist");
for (const f of readdirSync(dist)) if (f.startsWith("__styles")) rmSync(join(dist, f));
mkdirSync(join(dist, "fonts"), { recursive: true });
copyFileSync(join(root, "public/r/goozz.css"), join(dist, "goozz.css"));
copyFileSync(join(root, "src/tokens/tokens.json"), join(dist, "tokens.json"));
// Paper and Pencil: their own stylesheets, opt-in so styles.css stays small
for (const f of ["paper.css", "pencil.css"]) copyFileSync(join(root, "src/styles", f), join(dist, f));
rmSync(join(dist, "paper-tex"), { recursive: true, force: true });
const fontWeights = [["Thin", 100], ["ExtraLight", 200], ["Light", 300], ["Regular", 400], ["Medium", 500], ["SemiBold", 600], ["Bold", 700], ["ExtraBold", 800], ["Black", 900]];
// Fonts: Goozz Sans Text and Display (the default face) and Goozz Paper (the Paper material), each with its licence.
const fontFamilies = [["Goozz Sans Text", "GoozzSansText"], ["Goozz Sans Display", "GoozzSansDisplay"], ["Goozz Paper", "GoozzPaper"]];
// every weight upright and italic (Regular's italic is "Italic", the others "<Weight>Italic")
const fontStyles = fontWeights.flatMap(([n, w]) => [[n, w, false], [n === "Regular" ? "Italic" : `${n}Italic`, w, true]]);
const fontFiles = fontFamilies.flatMap(([, file]) => fontStyles.map(([n]) => `${file}-${n}.woff2`));
for (const f of [...fontFiles, "OFL.txt", "OFL-GoozzSans.txt"]) copyFileSync(join(root, "src/fonts", f), join(dist, "fonts", f));
writeFileSync(join(dist, "fonts.css"), `/* Goozz Sans (SIL OFL 1.1, fonts/OFL-GoozzSans.txt; made by Goozz from Inter) and Goozz Paper (SIL OFL 1.1, fonts/OFL.txt),
   WOFF2, weights 100 to 900, upright and italic, for Goozz UI. Goozz Sans Text is the default face, Goozz Sans Display is for large headings,
   Goozz Paper is the face of the Paper material. A browser downloads only the faces a page uses. */
${fontFamilies.flatMap(([family, file]) => fontStyles.map(([n, w, it]) => `@font-face { font-family: "${family}"; src: url("./fonts/${file}-${n}.woff2") format("woff2"); font-weight: ${w}; font-style: ${it ? "italic" : "normal"}; font-display: swap; }`)).join("\n")}
`);
copyFileSync(join(root, "LICENSE"), join(pkg, "LICENSE"));
copyFileSync(join(root, "node_modules/three/LICENSE"), join(dist, "atelier/THREE-LICENSE.txt"));
copyFileSync(join(root, "LICENSE"), join(dist, "atelier/LICENSE"));
copyFileSync(join(root, "examples/atelier/textures/README.md"), join(dist, "atelier/ASSETS.md"));
copyFileSync(join(root, "src/fonts/OFL-GoozzSans.txt"), join(dist, "atelier/OFL-GoozzSans.txt"));
for (const f of ["atelier/index.html", "index.js", "spatial/index.js", "components/ui/button.js", "components/ui/data-table.js", "lib/utils.js", "styles.css", "goozz.css", "fonts.css", "fonts/GoozzSansText-Regular.woff2", "fonts/GoozzSansDisplay-Regular.woff2", "fonts/GoozzPaper-Regular.woff2", "fonts/GoozzSansText-Italic.woff2", "fonts/GoozzSansDisplay-BoldItalic.woff2", "fonts/GoozzPaper-Italic.woff2", "fonts/OFL.txt", "fonts/OFL-GoozzSans.txt", "tokens.json", "types/index.d.ts", "types/spatial/index.d.ts", "types/components/ui/button.d.ts", "pencil/index.js", "paper.css", "pencil.css", "types/pencil/index.d.ts"]) {
  if (!existsSync(join(dist, f))) throw new Error(`missing dist/${f}`);
}
const rootEntry = readFileSync(join(dist, "index.js"), "utf8");
if (/\bfrom\s+["'](?:three|@react-three\/)/.test(rootEntry) || rootEntry.includes("./spatial/")) {
  throw new Error("dist/index.js must not import Three.js, @react-three/* or spatial/* (keep 2D apps lightweight)");
}
// the 2D pencil painter must stay free of Three.js: only spatial-pencil.js may import it
for (const f of readdirSync(join(dist, "pencil")).filter((f) => f.endsWith(".js") && f !== "spatial-pencil.js")) {
  if (/\bfrom\s+["'](?:three|@react-three\/)/.test(readFileSync(join(dist, "pencil", f), "utf8"))) throw new Error(`dist/pencil/${f} must not import Three.js or @react-three/*`);
}
if (rootEntry.includes("./pencil/")) throw new Error("dist/index.js must not import ./pencil/ (it is its own entry: @goozz-ui/ui/pencil)");
console.log("package assets ready in packages/goozz-ui/dist");

// tsc preserves source aliases. Consumers resolve from the published declaration tree.
const declarations = join(dist, "types");
for (const file of readdirSync(declarations, { recursive: true })) {
  if (!file.endsWith(".d.ts")) continue;
  const path = join(declarations, file);
  const prefix = relative(dirname(path), declarations).split(sep).join("/") || ".";
  const source = readFileSync(path, "utf8");
  const output = source.replace(/((?:from\s+|import\s*\(?\s*)["'])@\//g, "$1" + prefix + "/")
    .replaceAll('"../tokens/tokens.json"', '"' + prefix + '/../tokens.json"');
  if (output !== source) writeFileSync(path, output);
}

// Resolve side-effect style imports in strict consumers without ambient Vite types.
for (const file of ["styles.css", "goozz.css", "fonts.css", "paper.css", "pencil.css"]) {
  writeFileSync(join(dist, file + ".d.ts"), "export {};\n");
}
