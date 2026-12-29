var e=`import { GameShell, GameShellStage } from "@/index";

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
`;export{e as default};