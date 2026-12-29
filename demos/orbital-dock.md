# Orbital Dock · Final Descent

Press Play to watch Starship V3 dock, refuel and launch. See the stages separate above Earth, then follow the booster back to the pad. Open Menu to control the arms and valves or try a manual landing with Kestrel.

Open Code to copy the example or Inspect to adjust the stage and appearance.

## Source

```tsx
import { GameShell, GameShellStage } from "@/index";

/** The downloaded document runs the very same WebGL scene as the store. */
export default function OrbitalDockDemo() {
  return (
    <GameShell layout="fill" data-material="glass" data-palette="lantern">
      <GameShellStage>
        <iframe
          title="Orbital Dock · Final Descent"
          src="/play/assets/orbital-dock/Orbital-Dock.html"
          allowFullScreen
          style={{ width: "100%", height: "100%", display: "block", border: 0 }}
        />
      </GameShellStage>
    </GameShell>
  );
}
```

Docs: https://www.goozz.io/demos/orbital-dock/
