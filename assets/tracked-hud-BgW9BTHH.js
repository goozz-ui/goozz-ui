var e=`import * as React from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type SpatialHUDMount="world"|"head"|"left-wrist"|"right-wrist";
/** Mount at the scene root. Offsets are local to the tracked pose, in metres. */
export function SpatialTrackedHUD({mount,children,offset,scale=1}:{mount:SpatialHUDMount;children:React.ReactNode;offset?:[number,number,number];scale?:number}){
  const ref=React.useRef<THREE.Group>(null);
  const matrix=React.useMemo(()=>new THREE.Matrix4(),[]);
  useFrame(({gl,camera},_,frame)=>{
    const node=ref.current;
    if(!node)return;
    if(mount==="world"){
      node.visible=true;
      node.matrix.identity();
    }else{
      const xr=gl.xr;
      const session=xr.getSession();
      const space=xr.getReferenceSpace();
      node.visible=false;
      if(!space||!session||!frame)return;
      if(mount==="head"){
        const pose=frame.getViewerPose(space);
        if(!pose)return;
        matrix.fromArray(pose.transform.matrix);
      }else{
        const side=mount==="left-wrist"?"left":"right";
        const input=Array.from(session.inputSources).find(s=>s.handedness===side&&s.hand);
        const joint=input?.hand?.get("wrist");
        if(!joint)return;
        const pose=frame.getJointPose?.(joint,space);
        if(!pose)return;
        matrix.fromArray(pose.transform.matrix);
      }
      if(camera.parent)matrix.premultiply(camera.parent.matrixWorld);
      if(node.parent)matrix.premultiply(node.matrix.copy(node.parent.matrixWorld).invert());
      node.matrix.copy(matrix);
      node.visible=true;
    }
    node.matrixWorldNeedsUpdate=true;
  });
  return <group ref={ref} visible={mount==="world"} matrixAutoUpdate={false}>
    <group position={offset??(mount==="head"?[0,-.18,-1]:[0,0,0])} scale={scale}>{children}</group>
  </group>;
}
`;export{e as default};