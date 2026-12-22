var e=`import * as React from "react";
import { SpatialAchievements, type SpatialAchievement } from "@/spatial";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";
import { fitStage } from "@/docs/spatial/stage-fit";
import { MEASURED_STAND, MeasuredBoard } from "@/docs/spatial/stage-measure";
import { Fish, Pumpkin, Sprout } from "@/docs/art";
import { Gem, Lantern, WateringCan } from "@/docs/art/game";

/** The camera: 1.5 m in front of the board's centre; the board is fitted by the stage rule for what it draws (MeasuredBoard). */
const FRAME = fitStage(1, 1, { centre: MEASURED_STAND, distance: 1.5 });

const ACHIEVEMENTS: SpatialAchievement[] = [
  { id: "harvest", name: "First harvest", description: "Pick your first crop.", icon: <Sprout />, unlockedAt: 1, unlockedDate: "3 May 2026", points: 10 },
  { id: "rain", name: "Rain on the roof", description: "Water the fields in the rain.", icon: <WateringCan />, progress: { current: 7, target: 10 }, points: 20 },
  { id: "fest", name: "Lantern night", description: "Hang a lantern by the door.", icon: <Lantern />, unlockedAt: 2, unlockedDate: "9 May 2026", points: 15 },
  { id: "secret", name: "Hidden", description: "Found by playing.", icon: <Gem />, hidden: true, points: 50 },
  { id: "fish", name: "Quiet pond", description: "Catch ten fish.", icon: <Fish />, progress: { current: 2, target: 10 }, points: 25 },
  { id: "fair", name: "Harvest fair", description: "Win a ribbon at the fair.", icon: <Pumpkin />, progress: { current: 0, target: 1 }, points: 40 },
];

export default function SpatialAchievementsDemo() {
  const [filter, setFilter] = React.useState<"all" | "unlocked" | "locked">("all");
  const [status, setStatus] = React.useState("Press a badge for its details");
  return (
    <SpatialDemoFrame status={status} camera={FRAME.camera} target={FRAME.target} orbit={{ minDistance: 0.6, maxDistance: 4.8 }}>
      <GoozzConsole />
      <MeasuredBoard distance={1.5}>
      <SpatialAchievements
        id="demo-achievements"
        achievements={ACHIEVEMENTS}
        filter={filter}
        onFilterChange={(f) => { setFilter(f); setStatus(\`Showing \${f === "all" ? "all badges" : f}\`); }}
        onSelect={(a) => setStatus(a ? \`\${a.name}: \${a.description}\` : "Badge closed")}
      />
      </MeasuredBoard>
    </SpatialDemoFrame>
  );
}
`;export{e as default};