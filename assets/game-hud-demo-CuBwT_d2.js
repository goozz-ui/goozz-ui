var e=`import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChapterTitle, Cinematic, FrameRate, InteractPrompt } from "@/components/ui/game-hud";
import { GameShell, GameShellHud, GameShellStage } from "@/components/ui/game-shell";

const FILM = ["The first light comes up the valley.", "Nobody has walked this path since autumn.", "Into the mist."];

export default function Demo() {
  const [line, setLine] = useState(-1);
  const [visit, setVisit] = useState(1);
  const [found, setFound] = useState(0);
  const film = line >= 0;

  useEffect(() => {
    if (!film) return;
    const t = setTimeout(() => { if (line + 1 < FILM.length) setLine(line + 1); else { setLine(-1); setVisit((n) => n + 1); } }, 2600);
    return () => clearTimeout(t);
  }, [line, film]);

  return (
    <div className="grid w-full gap-4">
      <GameShell layout="container">
        <GameShellStage label="A forest path">
          <img src={\`\${import.meta.env.BASE_URL}art/game/forest-path.webp\`} alt="" className="absolute inset-0 size-full object-cover" />
        </GameShellStage>
        {film ? (
          <Cinematic caption={FILM[line]} size={line === FILM.length - 1 ? "title" : "line"} onSkip={() => { setLine(-1); setVisit((n) => n + 1); }} />
        ) : (
          <>
            <ChapterTitle key={visit} kicker="Dawn, 06:10" title="The old path" />
            <GameShellHud position="top" onPicture>
              <FrameRate />
            </GameShellHud>
            <GameShellHud position="top-right" onPicture autoHide={5000} watch={found}>
              <strong>Mushrooms {found} of 5</strong>
            </GameShellHud>
            <GameShellHud position="bottom" onPicture className="!justify-center">
              <InteractPrompt code={["KeyE", "Pad2"]} onClick={() => setFound((n) => (n + 1) % 6)}>Pick the mushroom</InteractPrompt>
            </GameShellHud>
          </>
        )}
      </GameShell>
      <div className="flex flex-wrap justify-center gap-3">
        <Button variant="secondary" onClick={() => setLine(0)}>Play the film</Button>
        <Button variant="secondary" disabled={film} onClick={() => setVisit((n) => n + 1)}>Arrive again</Button>
      </div>
    </div>
  );
}
`;export{e as default};