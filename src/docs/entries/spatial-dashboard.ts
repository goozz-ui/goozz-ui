import type {ComponentDoc} from "../content";
export const doc:ComponentDoc={
  slug: "spatial-dashboard",
  title:"Spatial Dashboard",file:"spatial-dashboard",section:"Game kit",order:920,
  short:"Arrange metric panels in a grid with a timeline.",
  card:{what:"Compare metrics in world space and step through observations.",props:"items, columns"},
  description:"Pass a title and metrics per panel. Use SpatialTimeline to select the observation and SpatialProgressOrb to visualize a percentage. SpatialWindowManager controls resizing and closing panels through onChange. SpatialRemoteCursor takes world coordinates from your collaboration layer.",
  dependencies:["three","@react-three/fiber"],
  examples:[{
    id: "spatial-dashboard-demo",description:"Move the timeline to compare the two stations."}],
  usage:`import { SpatialDashboard } from "@goozz-ui/ui/spatial"

<SpatialDashboard items={[{id:"pump",title:"Pump",metrics:[{label:"Pressure",value:"20 psi"}]}]} />`,
  props:[{name:"items",type:"SpatialDashboardItem[]",description:"Stable ids, titles and labeled metrics."},{name:"columns",type:"number",description:"Panels per row."},{name:"ref",type:"React.Ref<THREE.Group>",description:"SpatialRemoteCursor's root group. A SpatialLayer anchors to it."}]
};
