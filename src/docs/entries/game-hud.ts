import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  slug: "game-hud",
  title: "Game HUD",
  file: "game-hud",
  extraFiles: ["button", "game-input", "key-hint", "lib/game-controls", "lib/keys"],
  dependencies: [],
  description: "What stands over the picture of a game: the prompt to interact, film captions with Skip, the name of a place, and the frame rate.",
  examples: [{ id: "game-hud-demo", description: "Play the film, skip it, and arrive. The mushroom count leaves after five seconds and comes back when it changes." }],
  usage: `import { ChapterTitle, Cinematic, FrameRate, InteractPrompt } from "@/components/ui/game-hud"

<GameShell>
  <GameShellStage><YourWorld /></GameShellStage>
  <GameShellHud onPicture><FrameRate /></GameShellHud>
  <GameShellHud position="top-right" onPicture autoHide={5000} watch={step}>{goal}</GameShellHud>
  <GameShellHud position="bottom" onPicture><InteractPrompt code={bindings.use} onClick={climb}>Climb</InteractPrompt></GameShellHud>
  <ChapterTitle key={chapter.id} kicker="Dawn, 06:10" title={chapter.name} />
  {film && <Cinematic caption={film.line} onSkip={endFilm} />}
</GameShell>`,
  props: [
    { name: "InteractPrompt · code", type: "string | string[]", description: 'The key, and the gamepad button if there is one: ["KeyE", "Pad2"]. Pass the binding itself. On a touch screen no key is shown.' },
    { name: "InteractPrompt · device", type: '"keyboard" | "touch" | "pad"', description: "Default: the device the player used last." },
    { name: "Cinematic · caption", type: "ReactNode", description: "The line on screen now, or null. Each new line plays its entrance and is read out by a screen reader." },
    { name: "Cinematic · size", type: '"line" | "title"', default: '"line"', description: '"title" sets the caption large, in the middle.' },
    { name: "Cinematic · bars", type: "boolean", default: "true", description: "The black bars of a wide picture." },
    { name: "Cinematic · onSkip", type: "() => void", description: "Shows the Skip button. Its word is `labels.skip`." },
    { name: "ChapterTitle · title / kicker", type: "ReactNode", description: "The name of the place, and the small line above it." },
    { name: "ChapterTitle · hold", type: "number", default: "4600", description: "Milliseconds before it leaves by itself. 0 stays." },
    { name: "FrameRate · fps", type: "number", description: "Your engine's own reading. Without it the component counts the browser's frames." },
    { name: "FrameRate · unit", type: "string", default: '"FPS"', description: "The word after the number." },
    { name: "useFrameRate(enabled?)", type: "number | null", description: "The same count as a number. Null until the first half second has passed." },
  ],
  notes: [
    "`onPicture` on GameShellHud, or `data-on-picture` on any element, sets loose words in white with a soft dark edge, and makes ghost buttons and the joystick see-through. Cards and raised buttons keep their own face.",
    "Cinematic and ChapterTitle fill the nearest positioned parent. Clicks pass through them.",
    "Give ChapterTitle a `key` per chapter, so that each one plays.",
  ],
};
