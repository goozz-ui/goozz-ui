# Savanna · The Fallen Acacia

Follow a lion and lioness from the waterhole to the shade of an acacia. Guide them up a branch or onto a rocky ledge, watch fish weave between submerged stones, then bring in the rain and see where the pair take shelter.

Open Code to copy the example or Inspect to adjust the stage and appearance.

## Source

```tsx
import { GameShell, GameShellStage } from "@/index";

/** The downloaded document runs the very same WebGL scene as the store. */
export default function SavannaDemo() {
  return (
    <GameShell layout="fill" data-material="glass" data-palette="lantern">
      <GameShellStage>
        <iframe
          title="Savanna · The Fallen Acacia"
          src="/play/assets/savanna/Savanna.html"
          allowFullScreen
          style={{ width: "100%", height: "100%", display: "block", border: 0 }}
        />
      </GameShellStage>
    </GameShell>
  );
}
```

Docs: https://www.goozz.io/demos/savanna/
