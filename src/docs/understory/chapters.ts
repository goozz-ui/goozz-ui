/* The walk, as data: where each part starts, what there is to do, and the light it happens in. No three.js here, so the page may read it before anyone presses Play. */
export type Entry = { id: string; name: string; latin?: string; note: string };
/** reach: walk there. use: press the button there. watch: keep it in the long lens. still: do not move. dark: put the lamp out. vista: a crane shot. The first level brings its own rules (own). */
export type Goal = { text: string; kind: "own" | "reach" | "use" | "watch" | "still" | "dark" | "climb" | "vista"; at: [number, number]; r?: number; prompt?: string; note?: string; hint?: string; say?: string; secs?: number; see?: "herd" | "wolves" | "ravens"; view?: View };
/** a crane shot: which way the ranger looks (0 is south, a half turn is north), how far the camera swings, how high it goes, where it ends up looking */
export type View = { face: number; swing: number; high: number; back: number; far: number; look: number; mm: number; secs: number; ravens?: boolean };
type Two = [number, number]; type RGB = [number, number, number];
export type Light = { alt: Two; az: Two; sun: [RGB, RGB]; zen: [RGB, RGB]; hor: [RGB, RGB]; cloud: Two; dark: Two; stars: number; exposure: Two; warm: Two; mist: Two; haze: Two; top: number; wet: Two; rain: Two; sea?: number; clear?: { [k in "alt" | "az" | "cloud" | "dark" | "exposure" | "warm" | "mist" | "haze" | "wet"]: number } & { [k in "sun" | "zen" | "hor"]: RGB } };
export type Chapter = { id: string; level: string; name: string; time: string; start: [number, number, number]; clock: Two; weather: "sunny" | "cloudy" | "rain"; late?: "sunny" | "cloudy" | "rain"; path: Two[]; light?: Light; lamp?: boolean; deer?: { at: [number, number, boolean?, boolean?][]; flee: Two }; goals: Goal[]; end: { title: string; text: string } };

const own = (text: string, x: number, z: number): Goal => ({ text, kind: "own", at: [x, z] });
export const CHAPTERS: Chapter[] = [
  { id: "mist", level: "Level 1", name: "The Edge of Mist", time: "05:40", start: [505, 560, 4.74], clock: [340, 412], weather: "cloudy", path: [[505, 560], [462, 520], [424, 500]],
    deer: { at: [[447.4, 540.6, true], [450.2, 541.4, true], [444.6, 537.6, false, true], [453.4, 538.2], [449.2, 536.2]], flee: [398, 520] },
    goals: [own("Follow the trail down to the brook", 493, 547), own("Read the prints in the mud", 493, 547), own("Wade the brook", 489, 538), own("Climb over the fallen spruce", 469, 525), own("Hide in the ferns and watch the deer", 452, 516), own("Climb the rock to the lookout", 437, 500), own("Look over the valley", 423, 501)],
    end: { title: "The valley opens", text: "First light reaches the lake. The herd has gone up into the old forest, and it is on your map now." } },

  { id: "old", level: "Level 2", name: "The Old Forest", time: "09:30", start: [470, 440, 2.45], clock: [570, 640], weather: "sunny", path: [[470, 440], [493, 414], [514, 392], [521, 370], [520, 350], [508, 318]],
    light: { alt: [24, 28], az: [122, 136], sun: [[15, 11.6, 7.6], [16, 13, 9.4]], zen: [[0.34, 0.76, 1.75], [0.34, 0.78, 1.8]], hor: [[1.75, 1.95, 2.05], [1.6, 1.9, 2.15]], cloud: [0.34, 0.3], dark: [0.05, 0.05], stars: 0, exposure: [1.3, 1.16], warm: [0.45, 0.35], mist: [0.85, 0.65], haze: [0.95, 0.75], top: 5, wet: [0.45, 0.4], rain: [0, 0] },
    deer: { at: [[497, 347], [493.5, 343.5, false, true], [501.5, 343], [490, 349], [499.5, 338.5], [487.5, 342], [494.5, 352.5]], flee: [452, 338] },
    goals: [
      { text: "Follow the herd uphill into the old spruces", kind: "reach", at: [494, 413], r: 7 },
      { text: "Read the bitten saplings", kind: "use", at: [504.5, 402.5], r: 3, prompt: "Read the saplings", note: "bite", say: "Every young tree is cut at the same height. Look for the oldest one ahead." },
      { text: "Find the oldest tree", kind: "vista", at: [516.8, 370], r: 3.6, prompt: "Look up", note: "oldone", view: { face: 3.88, swing: -1.1, high: 1, back: 6.5, far: 6.2, look: 16, mm: 18, secs: 13 } },
      { text: "Go low through the ferns", kind: "reach", at: [514.5, 357.5], r: 4, hint: "Press C to crouch. Running empties the whole forest", say: "They are feeding on the shelf to the west" },
      { text: "Watch the herd feed", kind: "watch", at: [514.5, 357.5], r: 9, see: "herd", secs: 4, hint: "Hold F or the right mouse button to watch" },
      { text: "The stag has seen you. Do not move", kind: "still", at: [514.5, 357.5], r: 12, see: "herd", secs: 3, note: "stag", say: "He goes back to feeding. Follow their path up to the gap." },
      { text: "Climb to the gap above the forest", kind: "vista", at: [508, 318], r: 3.5, prompt: "Look back over the forest", view: { face: -0.35, swing: -1.5, high: 11, back: 8, far: 160, look: -26, mm: 24, secs: 13 } }],
    end: { title: "Too many deer", text: "The herd is eating the forest that hides it. They came up here because something below them went dry. The river comes down through the gorge to the west." } },

  { id: "gorge", level: "Level 3", name: "White Water Gorge", time: "11:00", start: [231, 341, 2.62], clock: [660, 725], weather: "sunny", path: [[231, 341], [244, 316], [254, 300], [265, 281], [276, 259], [281, 249], [273.5, 246], [268.5, 250.5], [264.5, 250], [262.5, 245.5], [264.5, 240], [270, 235], [276, 231], [282, 227.5], [286.5, 224], [290, 219.5]],
    light: { alt: [37, 41], az: [138, 164], sun: [[17, 14.6, 11.4], [17, 14.2, 10.6]], zen: [[0.30, 0.74, 1.9], [0.30, 0.74, 1.9]], hor: [[2.0, 2.35, 2.7], [2.0, 2.3, 2.6]], cloud: [0.42, 0.46], dark: [0.08, 0.12], stars: 0, exposure: [0.66, 0.62], warm: [0.25, 0.3], mist: [0.25, 0.25], haze: [0.6, 0.5], top: 4, wet: [0.35, 0.5], rain: [0, 0] },
    goals: [
      { text: "Walk up the gorge beside the white water", kind: "reach", at: [262, 285], r: 6 },
      { text: "Read the dark band on the rock", kind: "use", at: [269.5, 272], r: 3.4, prompt: "Read the rock", note: "mark", say: "The river stood two metres higher here, for a very long time" },
      { text: "Go on to the foot of the fall", kind: "reach", at: [280.6, 249.5], r: 3.6, note: "fall", say: "There is a way up the rock on the left" },
      { text: "Climb the wall beside the fall", kind: "climb", at: [277.6, 246], r: 2.6 },
      { text: "Follow the ledge up to the lip", kind: "reach", at: [288, 221], r: 3.4 },
      { text: "Look down through the gorge", kind: "vista", at: [289.4, 219.6], r: 3.4, prompt: "Look down the gorge", note: "view", view: { face: -0.42, swing: 2.1, high: 7, back: 9, far: 170, look: -62, mm: 24, secs: 14, ravens: true } }],
    end: { title: "Yellow where it should be green", text: "From the lip you can see the beaver meadow, far down to the west. It ought to be a pond. The water arrives there, and does not stay." } },

  { id: "meadow", level: "Level 4", name: "Beaver Meadow", time: "17:20", start: [193, 331, 4.55], clock: [1040, 1110], weather: "cloudy", late: "rain", path: [[193, 331], [170, 337], [147, 344], [124, 356], [126, 380], [140, 404], [156, 448], [166, 470]],
    light: { alt: [11, 8], az: [252, 262], sun: [[15, 8.6, 3.8], [12, 6.2, 2.4]], zen: [[0.34, 0.5, 0.78], [0.2, 0.25, 0.32]], hor: [[1.35, 1.18, 0.98], [0.62, 0.64, 0.66]], cloud: [0.62, 0.92], dark: [0.55, 0.86], stars: 0, exposure: [2, 2.6], warm: [0.6, 0.35], mist: [0.2, 0.5], haze: [0.8, 1.5], top: 3, wet: [0.25, 1], rain: [0, 1],
      clear: { alt: 9, az: 262, sun: [20, 10.5, 4], zen: [0.42, 0.6, 1], hor: [2.1, 1.5, 1], cloud: 0.42, dark: 0.25, exposure: 1.25, warm: 0.6, mist: 0.55, haze: 0.9, wet: 0.85 } },
    goals: [
      { text: "Walk out onto the meadow", kind: "reach", at: [152, 343], r: 6 },
      { text: "Read the gnawed stump", kind: "use", at: [140, 348.5], r: 3, prompt: "Read the stump", note: "gnaw", say: "The front is coming in from the west. Get behind the big stone." },
      { text: "Shelter behind the big stone", kind: "reach", at: [123.5, 357.5], r: 4, say: "Something is crossing the meadow" },
      { text: "Watch who crosses the meadow", kind: "watch", at: [123.5, 357.5], r: 16, see: "wolves", secs: 3.5, note: "wolf", hint: "Hold F or the right mouse button to watch" },
      { text: "Read the line on the dead trees", kind: "use", at: [136, 401], r: 3.4, prompt: "Read the tree", note: "line", say: "Follow the old channel down to the dam" },
      { text: "Go down to the broken dam", kind: "reach", at: [165, 469.5], r: 4, note: "dam" },
      { text: "Lay a trunk across the gap", kind: "use", at: [167, 470], r: 4, prompt: "Lay a trunk across" },
      { text: "Weave branches against it", kind: "use", at: [167, 470], r: 4, prompt: "Weave the branches" },
      { text: "Press mud into the gaps", kind: "use", at: [167, 470], r: 4, prompt: "Press in the mud", say: "The rain is doing the rest" },
      { text: "Watch the pond come back", kind: "vista", at: [166, 470], r: 6, prompt: "Look over the pond", view: { face: 4.3, swing: 1.6, high: 6.5, back: 8, far: 90, look: -5, mm: 24, secs: 18 } }],
    end: { title: "The water stays", text: "One gap in one dam emptied the meadow, starved the willow and moved the deer. Tonight the wolves will move them back." } },

  { id: "wolf", level: "Level 5, night", name: "Wolf Night", time: "22:40", start: [262, 400, 2.37], clock: [1360, 1425], weather: "sunny", lamp: true, path: [[262, 400], [284, 378], [303, 356], [318, 343], [340, 317], [365, 287], [384, 264], [396, 250]],
    light: { alt: [46, 27], az: [60, 72], sun: [[0.62, 0.76, 1.05], [0.66, 0.8, 1.08]], zen: [[0.006, 0.011, 0.024], [0.006, 0.011, 0.024]], hor: [[0.030, 0.042, 0.062], [0.032, 0.044, 0.064]], cloud: [0.3, 0.24], dark: [0.4, 0.4], stars: 1, exposure: [2.9, 4.2], warm: [0, 0], mist: [0.9, 0.8], haze: [5, 4], top: 6, wet: [0.95, 0.85], rain: [0, 0] },
    goals: [
      { text: "Walk up the slope in the dark", kind: "reach", at: [286, 376], r: 6, hint: "Press L to put the lamp out or light it again" },
      { text: "Stop and listen", kind: "still", at: [286, 376], r: 14, secs: 4, note: "howl", say: "They answer each other from ridge to ridge" },
      { text: "Go on to the clearing", kind: "reach", at: [317, 344], r: 4.5 },
      { text: "Put the lamp out", kind: "dark", at: [317, 344], r: 12, hint: "Press L to put the lamp out", say: "Let your eyes get used to it" },
      { text: "Stand still while the pack goes by", kind: "still", at: [317, 344], r: 9, see: "wolves", secs: 8, note: "pack", say: "They took no notice of you. They have work to do." },
      { text: "Follow them to the ridge", kind: "reach", at: [391, 256], r: 5 },
      { text: "Look up at the rock", kind: "watch", at: [391, 256], r: 9, see: "wolves", secs: 4, hint: "Hold F or the right mouse button to watch" }],
    end: { title: "Two shapes on the ridge", text: "They looked down, and then they went on. By morning the deer will be back at the edge of the lake." } },

  { id: "raven", level: "Level 5, dawn", name: "Raven Summit", time: "05:50", start: [362, 112, 3.95], clock: [350, 415], weather: "sunny", path: [[362, 112], [350, 97], [351, 82], [349, 66], [336, 59], [321, 62]],
    light: { alt: [2.6, 8], az: [96, 101], sun: [[9, 4.1, 1.5], [12, 6.6, 3.2]], zen: [[0.16, 0.27, 0.52], [0.24, 0.45, 0.9]], hor: [[1.5, 0.98, 0.72], [1.75, 1.4, 1.15]], cloud: [0.3, 0.26], dark: [0.12, 0.05], stars: 0, exposure: [4.2, 1.5], warm: [0.45, 0.7], mist: [0.5, 0.5], haze: [1.2, 1.2], top: 6, wet: [0.6, 0.5], rain: [0, 0], sea: 92 },
    goals: [
      { text: "Climb towards the bare summit", kind: "reach", at: [350, 80], r: 5 },
      { text: "Go on to the top", kind: "reach", at: [333, 59.5], r: 5, note: "raven", say: "The ravens were here first" },
      { text: "Look over everything you walked", kind: "vista", at: [321, 62], r: 3.6, prompt: "Look over the valley", note: "valley", view: { face: 0.12, swing: 5.2, high: 7, back: 9, far: 260, look: -96, mm: 21, secs: 21, ravens: true } }],
    end: { title: "Understory", text: "From up here you can hear the brook again. The whole valley is open to you now." } },
];

export const NOTES: Record<string, Entry> = Object.fromEntries(([
  ["print", "Hoof prints", "Cervus elaphus", "Two rounded halves, seven centimetres long. Five animals, one of them heavy. The edges are still wet: they passed within the hour, going down to drink."],
  ["water", "The old water line", "", "Silt on the trunks at hip height, and the brook barely covers a boot. Something upstream used to hold this water back, and has stopped."],
  ["deer", "Red deer", "Cervus elaphus", "They drink at the lake now. With the meadow dry the willow shoots are gone, so the herd has moved up into the old spruces."],
  ["bite", "Bitten saplings", "Picea abies", "Torn, not cut: deer have no upper front teeth, so they pull. Every tree under a metre and a half has lost its top this summer. In a hundred years there will be a gap here."],
  ["oldone", "The oldest spruce", "Picea abies", "About four hundred years old. Its lower branches died when its neighbours closed in, and lichen has had the bark to itself since then."],
  ["stag", "The stag", "Cervus elaphus", "In September he hardly eats. He looked for three breaths, decided you were a tree, and went back to his hinds."],
  ["mark", "The dark band", "Verrucaria", "A black lichen that only grows where rock is wetted every day. It ends two metres above the river. The water dropped, and the lichen has not died back yet, so it was this year."],
  ["fall", "White Water", "", "Twenty-six metres. The spray keeps ferns and moss green on both walls, even in a dry month."],
  ["view", "The yellow meadow", "", "Sedge turns yellow when its roots dry out. The meadow should be the wettest place in the valley."],
  ["gnaw", "Gnawed stump", "Castor fiber", "Chisel marks four millimetres wide, from two front teeth. The wood is grey: cut last winter. Nobody has been back for it."],
  ["wolf", "Grey wolf", "Canis lupus", "One wolf, at an easy trot, straight across the open ground. It looked back once. It goes where the deer have gone."],
  ["line", "The line on the dead trees", "", "Bark below, bare silver wood above it, as level as a table. These trees drowned standing in a pond. The line is the surface of it."],
  ["dam", "The broken dam", "Castor fiber", "Eighty metres of sticks and mud, built over years. The summer flood took five metres out of the middle, and the pond ran out in a night."],
  ["howl", "The howl", "Canis lupus", "A pack howls to find each other and to say that this valley is taken. Each voice takes its own note, so four sound like ten."],
  ["pack", "The pack", "Canis lupus", "Four, in single file, putting their feet in the same prints. They push the herd down off the slope, and the young trees get a year of rest."],
  ["raven", "Raven", "Corvus corax", "Ravens follow wolves for what they leave, and wolves watch where ravens circle. They have worked together longer than people have been here."],
  ["valley", "The valley", "", "The dam holds the pond, the pond feeds the willow, the willow keeps the deer low, the wolves keep them moving, and the old forest grows young trees. Nothing here lives alone."],
] as const).map(([id, name, latin, note]) => [id, { id, name, latin: latin || undefined, note }]));
/** the notes each level holds */
export const FOUND = CHAPTERS.map((c, i) => (i ? c.goals.flatMap((g) => g.note ?? []) : ["print", "water", "deer"]));
