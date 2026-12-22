var e=`import { SpatialCharacterPortrait } from "@/spatial";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";
import { lookAtWall } from "@/docs/spatial/stage-fit";
import { MeasuredRow } from "@/docs/spatial/stage-measure";

/** The camera: 1.7 m in front of the wall, where the stage shows the wall and the desk, and no page beyond the wall. */
const STAGE = lookAtWall(1.7);
/** The faces stand in the middle of the wall the camera shows. */
const ROW: [number, number, number] = [0, (STAGE.floor + STAGE.top) / 2, 0.02];

export default function SpatialCharacterPortraitDemo() {
  const status = "Four faces: their moods and toppers";
  return (
    <SpatialDemoFrame status={status} camera={STAGE.camera} target={STAGE.target} orbit={{ minDistance: 0.6, maxDistance: 4.8 }}>
      <GoozzConsole />
      <MeasuredRow centre={ROW} gap={8}>
      <SpatialCharacterPortrait id="demo-portrait-neutral" mood="neutral" />
      <SpatialCharacterPortrait id="demo-portrait-happy" mood="happy" topper="sprout" />
      <SpatialCharacterPortrait id="demo-portrait-cap" mood="focus" topper="cap" topperColor="#6FB1E0" framed />
      <SpatialCharacterPortrait id="demo-portrait-ears" mood="surprised" topper="ears" framed label="Ada, surprised" size={120} />
      </MeasuredRow>
    </SpatialDemoFrame>
  );
}
`;export{e as default};