import type { ComponentDoc } from "../content";
export const doc:ComponentDoc={
  slug:"spatial-floating-toolbar",file:"spatial-floating-toolbar",title:"Spatial Floating Toolbar",section:"Game kit",order:910,
  short:"Wrap actions on a 3D board or arrange them in a radial menu.",
  card:{what:"Toolbar, radial menu, keyboard, party and combat controls.",props:"actions, onAction, width"},
  dependencies:["three","@react-three/fiber"],
  description:"Use the same actions in SpatialFloatingToolbar, SpatialRadialMenu or SpatialCombatHUD. SpatialVirtualKeyboard accepts text and number layouts. SpatialPartyPanel displays presence supplied by your app. SpatialCommandPalette pages through three matches at a time. SpatialWristMenu requires tracked hand joints. Provide a toolbar fallback when hands are unavailable.",
  examples:[{
    id: "spatial-floating-toolbar-demo",description:"Switch between toolbar, combat HUD and radial layouts. Try the numpad with keyboard navigation. In Scroll, tab through the three curved lists to bring clipped actions into view."}],
  usage:`import { SpatialFloatingToolbar } from "@goozz-ui/ui/spatial"

<SpatialFloatingToolbar actions={[{id:"map",label:"Map"}]} onAction={id=>console.log(id)}/>`,
  props:[
    {name:"actions",type:"SpatialAction[]",description:"Unique id, label and optional disabled flag for each button."},
    {name:"onAction",type:"(id:string)=>void",description:"Receives the selected action id."},
    {name:"width",type:"number",description:"Width in metres before the next action wraps."}
  ]
};
