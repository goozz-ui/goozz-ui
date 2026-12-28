# Bến Gió

Step inside a lantern workshop on the Hội An waterfront. Fold the doors, choose a silk colour, move the tools and set the basket boat adrift. Choose Workshop, then Objects to explore all 81 pieces.

Open Code to copy the example or Inspect to adjust the stage and appearance.

## Source

```tsx
import { GameShell, GameShellStage } from "@/index";

/** The downloaded document runs the very same WebGL scene as the store. */
export default function BenGioDemo() {
  return (
    <GameShell layout="fill" data-material="glass" data-palette="lantern">
      <GameShellStage>
        <iframe
          title="Bến Gió · Hội An lantern workshop"
          src="/play/assets/ben-gio/Ben-Gio.html"
          allowFullScreen
          style={{ width: "100%", height: "100%", display: "block", border: 0 }}
        />
      </GameShellStage>
    </GameShell>
  );
}
```

Docs: https://www.goozz.io/demos/ben-gio/
