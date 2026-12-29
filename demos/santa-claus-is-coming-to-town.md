# Santa Claus Is Coming to Town

Follow Santa’s sleigh into a snowy village and watch six children race to the square for their presents. Explore the miniature in 3D, turn on the music or replay the night to see who gets the first gift.

Open Code to copy the example or Inspect to adjust the stage and appearance.

## Source

```tsx
import { GameShell, GameShellStage } from "@/index";

/** The downloaded document runs the very same WebGL scene as the store. */
export default function SantaTownDemo() {
  return (
    <GameShell layout="fill" data-material="glass" data-palette="lantern">
      <GameShellStage>
        <iframe
          title="Santa Claus Is Coming to Town"
          src="/play/assets/santa-claus-is-coming-to-town/Santa-Claus-Is-Coming-to-Town.html"
          allowFullScreen
          style={{ width: "100%", height: "100%", display: "block", border: 0 }}
        />
      </GameShellStage>
    </GameShell>
  );
}
```

Docs: https://www.goozz.io/demos/santa-claus-is-coming-to-town/
