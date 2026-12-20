import{t as e}from"./CodeBlock-GkXjdaMu.js";import{t}from"./Preview-AoWO7cSH.js";import{$t as n,nt as r}from"./index-ClS3UrX4.js";var i=n(),a=[[`press`,`A light, round thock, the pitch dipping a little as it squashes`,`A drop: a rising bubble and a faint glass ting`,`A fingertip tap on paper over the desk`],[`release`,`A light tock, springing back up`,`A smaller, higher drop`,`A paper flick`],[`hover`,`A tiny soft tick`,`A tiny crystal glint`,`A pencil grazing the paper`],[`tick`,`A plastic detent click`,`A crystal tick`,`A pencil tick`],[`panelOpen`,`Air, then a springy pop as the board lifts`,`A breath of air and two glass notes`,`A page turning`],[`panelClose`,`Air, then the board landing on its wall`,`Air falling and a lower glass note`,`A sheet laid down`],[`drag`,`A small pop up`,`A small drop`,`A short rustle`],[`drop`,`A thud and a little bounce`,`Glass set down: a muted knock and a ting`,`A soft paper thump`],[`success`,`Four toy marimba bars going up, C E G C`,`Four glass bells going up, G C E G`,`A pencil tick mark, then two happy taps of the pencil`],[`error`,`A soft two-note "oops" on the toy marimba`,`A soft two-note "oops" in glass`,`A light eraser rubbing back and forth`]];function o(){return i.jsxs(`article`,{children:[i.jsx(`h1`,{className:`doc-h1`,children:`UI Sound & Theme Packs`}),i.jsx(`p`,{className:`doc-lead`,children:`Lotus Drops gives buttons a soft pop, drops a wooden bounce and upgrades a rising bell chord. Enable sound with GoozzSoundProvider. Adjust volume, mute the mix or override individual cues.`}),i.jsx(`h2`,{className:`doc-h2`,id:`playground`,children:`Try every cue`}),i.jsx(t,{ex:r(`sound-demo`)}),i.jsx(`h2`,{className:`doc-h2`,id:`language`,children:`Sound design language`}),i.jsx(`p`,{className:`doc-p`,children:`The default pack uses Web Audio to layer short, pitched voices. A press falls in pitch and the release springs back up. Repeated taps vary slightly. Duck Siege uses the same voices for combos, victory music and item reveals. The optional material packs below use cached samples synthesised on demand.`}),i.jsx(`div`,{className:`doc-table-wrap`,children:i.jsxs(`table`,{className:`doc-table`,children:[i.jsx(`thead`,{children:i.jsxs(`tr`,{children:[i.jsx(`th`,{children:`Cue`}),i.jsx(`th`,{children:`Plastic: toys you can press`}),i.jsx(`th`,{children:`Glass: drops and glass`}),i.jsx(`th`,{children:`Paper: pencil on paper`})]})}),i.jsx(`tbody`,{children:a.map(([e,t,n,r])=>i.jsxs(`tr`,{children:[i.jsx(`td`,{children:i.jsx(`code`,{className:`doc-inline whitespace-nowrap [overflow-wrap:normal]`,children:e})}),i.jsx(`td`,{children:t}),i.jsx(`td`,{children:n}),i.jsx(`td`,{children:r})]},e))})]})}),i.jsxs(`ul`,{className:`doc-p list-disc pl-5`,children:[i.jsxs(`li`,{children:[i.jsx(`strong`,{children:`Plastic`}),` is light and round: a toy shell that thocks as its face sinks into the wall, pops when a board springs up and bounces once when something lands. Nothing is sharp.`]}),i.jsxs(`li`,{children:[i.jsx(`strong`,{children:`Glass`}),` is high and clear: the press is a drop (a bubble's pitch rises as it closes, like the swell on screen) and its edges are light, thin, slightly detuned glass partials with a breath of air.`]}),i.jsxs(`li`,{children:[i.jsx(`strong`,{children:`Paper`}),` is matte: taps, pencil grazes, page turns and an eraser, without any ringing tone except the pencil's own small wooden knock.`]})]}),i.jsxs(`p`,{className:`doc-p`,children:[`Both `,i.jsx(`code`,{className:`doc-inline`,children:`goozz`}),` and `,i.jsx(`code`,{className:`doc-inline`,children:`lotus-drops`}),` select Lotus Drops. The previous default, `,i.jsx(`code`,{className:`doc-inline`,children:`preset="material"`}),`, follows the material of the piece that made the sound (the nearest`,` `,i.jsx(`code`,{className:`doc-inline`,children:`data-material`}),`), so one page can mix all three. To fix one, pass`,` `,i.jsx(`code`,{className:`doc-inline`,children:`preset="plastic"`}),`, `,i.jsx(`code`,{className:`doc-inline`,children:`"glass"`}),` or `,i.jsx(`code`,{className:`doc-inline`,children:`"paper"`}),`. When you play a cue yourself, pass the element: `,i.jsx(`code`,{className:`doc-inline`,children:`play("success", buttonRef.current)`}),`.`]}),i.jsx(`h2`,{className:`doc-h2`,id:`setup`,children:`Add sound to your app`}),i.jsxs(`p`,{className:`doc-p`,children:[`Wrap your app (or just a game/simulation screen) in `,i.jsx(`code`,{className:`doc-inline`,children:`GoozzSoundProvider`}),`. Controls like `,i.jsx(`code`,{className:`doc-inline`,children:`Button`}),`, `,i.jsx(`code`,{className:`doc-inline`,children:`Switch`}),`,`,` `,i.jsx(`code`,{className:`doc-inline`,children:`Slider`}),`, `,i.jsx(`code`,{className:`doc-inline`,children:`Knob`}),`,`,` `,i.jsx(`code`,{className:`doc-inline`,children:`GameShell`}),` and `,i.jsx(`code`,{className:`doc-inline`,children:`Inventory`}),` play their tactile cues automatically when inside the provider, and stay silent outside it. Pass`,` `,i.jsx(`code`,{className:`doc-inline`,children:`sound={false}`}),` to silence an individual control.`]}),i.jsx(e,{title:`App.tsx`,code:`import { GoozzSoundProvider, useGoozzSound, Button } from "@goozz-ui/ui"

function RunTestButton({ onRun }: { onRun: () => Promise<void> }) {
  const { play } = useGoozzSound()
  const [pending, setPending] = useState(false)
  return (
    <Button
      variant="reward"
      pending={pending}
      onClick={async () => {
        setPending(true)
        try {
          await onRun()
          play("success") // app triggers outcome cues only after real results
        } catch {
          play("error")
        } finally {
          setPending(false)
        }
      }}
    >
      Test
    </Button>
  )
}

export function App() {
  return (
    <GoozzSoundProvider defaultVolume={0.7}>
      <RunTestButton onRun={runPumpTest} />
    </GoozzSoundProvider>
  )
}`}),i.jsx(`h2`,{className:`doc-h2`,id:`overrides`,children:`Replace cues or register a sound pack`}),i.jsxs(`p`,{className:`doc-p`,children:[`Override any cue with a custom Web Audio synth function or a URL to your own audio file, or register a reusable preset with `,i.jsx(`code`,{className:`doc-inline`,children:`registerSoundPreset`}),`.`]}),i.jsx(e,{title:`Custom cues`,code:`import { GoozzSoundProvider, registerSoundPreset } from "@goozz-ui/ui"

// Per-cue override (audio URL or Web Audio synth function)
<GoozzSoundProvider overrides={{ press: "/sfx/click.wav", success: "/sfx/chime.ogg" }}>
  {children}
</GoozzSoundProvider>

// Reusable pack for a custom theme pack (target: the element that made the sound, when known)
registerSoundPreset("custom", {
  press: (ctx, vol, target) => { /* Web Audio nodes */ },
})

// Or fix one material for the whole app
<GoozzSoundProvider preset="paper">{children}</GoozzSoundProvider>`}),i.jsx(`h2`,{className:`doc-h2`,id:`theme-packs`,children:`Theme pack extension hook`}),i.jsxs(`p`,{className:`doc-p`,children:[`Goozz is the default theme pack (`,i.jsx(`code`,{className:`doc-inline`,children:`data-theme="goozz"`}),`). The token and bridge selectors (`,i.jsx(`code`,{className:`doc-inline`,children:`:root, [data-palette], [data-theme]`}),`) keep named theme packs isolated from the system dark fallback so future packs (such as an industrial Forge skin in Phase 2) can swap geometry, surface material, motion curves and sound presets without changing a single component API.`]})]})}export{o as Sound};