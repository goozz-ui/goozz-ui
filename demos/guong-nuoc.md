# Guồng Nước · The Bamboo Mill

Turn the bamboo wheel by hand or open the sluice and let the water take over. Watch koi weave through the pond, tap the water for ripples and light the tea house at dusk.

Open Code to copy the example or Inspect to adjust the stage and appearance.

## Source

```tsx
import { GameShell, GameShellStage } from "@/index";

/** The downloaded document runs the very same WebGL scene as the store. */
export default function GuongNuocDemo() {
  return (
    <GameShell layout="fill" data-material="glass" data-palette="lantern">
      <GameShellStage>
        <iframe
          title="Guồng Nước · The Bamboo Mill"
          src="/play/assets/guong-nuoc/Guong-Nuoc.html"
          allowFullScreen
          style={{ width: "100%", height: "100%", display: "block", border: 0 }}
        />
      </GameShellStage>
    </GameShell>
  );
}
```

Docs: https://www.goozz.io/demos/guong-nuoc/
