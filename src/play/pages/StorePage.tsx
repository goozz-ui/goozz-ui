import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { QuestScroll, Trophy, Sparkles } from "@goozz-ui/icons";
import { QUEST_STEPS } from "../data/howto";
import { REPO } from "../config";
import { PlayLink } from "../router";
import { useProgress } from "../progress";
import { useStore } from "../store";
import { Hero } from "../components/Hero";
import { Shelf } from "../components/Shelf";

/** The featured slots, in order: the launch film first, then a game, a film and a 3D scene. */
const FEATURED = ["launch-film", "tiny-farm", "aegon-film", "pump-station"];

export function StorePage() {
  const { items, results, shelf, q } = useStore();
  const progress = useProgress();
  const slides = FEATURED.map((id) => items.find((i) => i.id === id)).filter((i) => !!i);
  const questDone = QUEST_STEPS.filter((s) => progress.state.steps.includes(s.id)).length;
  const next = items.find((i) => !progress.state.collected.includes(i.id));

  const SPOTLIGHT = (
      <section className="pl-spotlight" aria-labelledby="spot-h">
        <h2 id="spot-h" className="pl-h2"><Sparkles size={26} aria-hidden /> Spotlight</h2>
        <div className="pl-spotlight__grid">
          <Card className="pl-spot pl-spot--quest">
            <h3 className="pl-spot__title"><QuestScroll size={26} aria-hidden /> Getting started quest</h3>
            <p>Seven steps from an empty project to a themed screen, with the code to copy at each one.</p>
            <Progress value={questDone} max={QUEST_STEPS.length} tone="success" size="sm" aria-label={`Quest steps done: ${questDone} of ${QUEST_STEPS.length}`} />
            <Button asChild variant="secondary" size="sm"><PlayLink to="/how-to#quest">{questDone ? "Continue the quest" : "Start the quest"}</PlayLink></Button>
          </Card>
          <Card className="pl-spot pl-spot--collection">
            <h3 className="pl-spot__title"><Trophy size={26} aria-hidden /> Your collection</h3>
            <p>{progress.state.collected.length} of {progress.total} items opened. Open an item to collect it; collect every item and a chest opens.</p>
            <Progress value={progress.state.collected.length} max={progress.total} tone="reward" size="sm" aria-label="Items collected" />
            <Button asChild variant="secondary" size="sm"><PlayLink to="/collection">See achievements</PlayLink></Button>
          </Card>
          <Card className="pl-spot pl-spot--submit">
            <h3 className="pl-spot__title"><Sparkles size={26} aria-hidden /> Made something with Goozz?</h3>
            <p>This store lists only what lives in this repository. If you built something with the kit, tell us and we may add it.</p>
            <Button asChild variant="secondary" size="sm"><a href={`${REPO}/issues/new/choose`} rel="noopener">Submit it on GitHub</a></Button>
          </Card>
        </div>
        {next && <p className="pl-muted pl-next">Next to open: <PlayLink to={`/${next.id}`}>{next.title}</PlayLink></p>}
      </section>
  );

  const all = shelf === "all" && !results;
  const visible = results ?? items.filter((item) => shelf === "all" || item.category === shelf);
  return (
    <div className="pl-page pl-edition" id="catalogue">
      {results ? <>
        <h1 className="pl-h1">Search results</h1>
        <p className="pl-muted" role="status" aria-live="polite">{results.length === 0 ? `Nothing matches "${q}". Try a word like game, farm, 3D or film.` : `${results.length} ${results.length === 1 ? "item matches" : "items match"} "${q}".`}</p>
      </> : <h1 className="gz-sr-only">Goozz Play: games, apps and films made with Goozz</h1>}
      {!results && <p className="pl-order">Newest releases</p>}
      <Shelf items={visible} />
      {all && <div className="pl-extras"><Hero slides={slides} />{SPOTLIGHT}</div>}
    </div>
  );
}
