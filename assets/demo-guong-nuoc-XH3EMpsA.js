var e=`import { GameShell, GameShellStage } from "@/index";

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
`;export{e as default};