var e=`import { GameShell, GameShellStage } from "@/index";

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
`;export{e as default};