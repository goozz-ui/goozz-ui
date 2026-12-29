# Orbital Dock · Final Descent

Land Kestrel on a wet launch pad, connect the service arms and refuel for liftoff. Switch to Starship V3, SLS or Long March-12B to explore different service towers and control the supply valves. The SLS Short Stack is for tanking practice only.

- Store page: https://www.goozz.io/play/orbital-dock/
- Preview: https://www.goozz.io/play/og/orbital-dock.jpg
- Download offline HTML: https://www.goozz.io/play/assets/orbital-dock/Orbital-Dock.html
- Download Kestrel hull (GLB): https://www.goozz.io/play/assets/orbital-dock/Orbital-Dock.glb
- Launch: https://www.goozz.io/play/orbital-dock/play/
- Source: https://github.com/goozz-ui/goozz-ui/blob/main/src/docs/examples/demo-orbital-dock.tsx
- Shelf: Apps
- Tags: 3D, diorama, rockets, simulation, offline
- Terms: Free to download. The 3D artwork is separate from the Goozz UI code licence.

## What is inside

- Guided or manual landing with Kestrel
- Five vehicle configurations
- Independent service arms and supply valves
- A moving tractor, lift and night lighting

## Get it

Install:

```bash
npm install @goozz-ui/ui
```

Parts this one is built from:

```tsx
import { GameShell, GameShellStage } from "@goozz-ui/ui";
```

Open the HTML in a WebGL 2 browser. Choose Land for guided descent or Flight for manual thrust. Use Dock, Refuel and Undock in order. Change vehicle in the top left. The models use simplified physics and a shared pad scale.
