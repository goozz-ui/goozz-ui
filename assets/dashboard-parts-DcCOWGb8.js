var e=`import {VideoTexture,SRGBColorSpace,BackSide} from "three";
import {useEffect,useMemo} from "react";
import {useGoozzSpatialColors} from "./theme";
export function OrbSurface({share}:{share:number}){
  const colors=useGoozzSpatialColors();
  return <>
    <mesh><sphereGeometry args={[.14,24,16]}/><meshStandardMaterial transparent opacity={.15} depthWrite={false}/></mesh>
    {share>0&&<mesh><sphereGeometry args={[.14*Math.cbrt(share),24,16]}/><meshStandardMaterial color={colors.reward}/></mesh>}
  </>;
}
export function CursorSurface({color}:{color:string}){
  return (
    <mesh rotation-z={.5}><coneGeometry args={[.03,.1,8]}/><meshBasicMaterial color={color}/></mesh>
  );
}
/** The app owns playback, permissions and the media element. Only the GPU texture belongs to the panel. */
export function SpatialVideoPanel({video,panorama=false,width=1.6,aspect=16/9}:{video:HTMLVideoElement;panorama?:boolean;width?:number;aspect?:number}){
  const texture=useMemo(()=>{
    const map=new VideoTexture(video);
    map.colorSpace=SRGBColorSpace;
    return map;
  },[video]);
  useEffect(()=>()=>texture.dispose(),[texture]);
  return panorama?<mesh scale={[-1,1,1]}>
    <sphereGeometry args={[10,48,24]}/><meshBasicMaterial map={texture} side={BackSide} toneMapped={false}/>
  </mesh>:<mesh>
    <planeGeometry args={[width,width/aspect]}/><meshBasicMaterial map={texture} toneMapped={false}/>
  </mesh>
}

export function RingSurface({value}:{value:number}){
  const colors=useGoozzSpatialColors();
  return <group>
    <mesh><ringGeometry args={[.105,.14,48]}/><meshBasicMaterial color={colors.outlineSoft}/></mesh>
    {value>0&&<mesh position-z={.001}><ringGeometry args={[.105,.14,48,1,Math.PI/2,Math.PI*2*value]}/><meshBasicMaterial color={colors.reward}/></mesh>}
  </group>
}
`;export{e as default};