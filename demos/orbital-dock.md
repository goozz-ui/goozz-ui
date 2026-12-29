# Orbital Dock · Final Descent

Land Kestrel on a wet launch pad, connect the service arms and refuel for liftoff. Switch to Starship V3, SLS or Long March-12B to explore different service towers and control the supply valves. The SLS Short Stack is for tanking practice only.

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
