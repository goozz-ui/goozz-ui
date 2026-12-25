var e=`import * as React from "react";
import * as THREE from "three";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { XROrigin, useXRHitTest, useXRInputSourceEvent } from "@react-three/xr";
import { useOptionalSpatialContext } from "./input";
import {
  landingPoint,
  worldPlacement,
  type PlacementPhase,
  snapWorld,
  type WorldPoint,
} from "./world-state";
import { useGoozzSpatialColors } from "./theme";

export function SpatialGrab({
  position,
  children,
  onMove,
  snap = 0.1, planeAxis="xz",
  limit = 1,
}: {
  position: WorldPoint;
  children: React.ReactNode;
  onMove: (p: WorldPoint) => void;
  snap?: number;
  planeAxis?:"xy"|"xz";
  limit?: number;
}) {
  const input = useOptionalSpatialContext();
  const gl = useThree((s) => s.gl);
  const group = React.useRef<THREE.Group>(null);
  const [hover, setHover] = React.useState(false);
  const drag = React.useRef<{
    id: number;
    plane: THREE.Plane;
    offset: THREE.Vector3;
  } | null>(null);
  const release = input?.releaseNavigation;
  const end = React.useCallback(() => {
    if (drag.current) release?.(drag.current.id);
    drag.current = null;
  }, [release]);
  React.useEffect(() => end, [end]);
  const up = (e: ThreeEvent<PointerEvent>) => {
    if (drag.current?.id !== e.pointerId) return;
    end();
    (e.target as Element)?.releasePointerCapture?.(e.pointerId);
  };
  return (
    <group
      ref={group}
      position={position}
      scale={hover ? 1.06 : 1}
      onPointerOver={() => setHover(true)}
      onPointerOut={() => setHover(false)}
      onPointerDown={(e) => {
        const parent = group.current?.parent;
        if (!parent || drag.current) return;
        e.stopPropagation();
        const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(
          (planeAxis==="xy"?new THREE.Vector3(0,0,1):new THREE.Vector3(0,1,0)).transformDirection(parent.matrixWorld),
          e.point,
        );
        drag.current = {
          id: e.pointerId,
          plane,
          offset: new THREE.Vector3(...position).sub(
            parent.worldToLocal(e.point.clone()),
          ),
        };
        input?.holdNavigation(e.pointerId);
        (e.target as Element)?.setPointerCapture?.(e.pointerId);
        const source = (
          e.nativeEvent as unknown as { inputSource?: XRInputSource }
        ).inputSource;
        if (gl.xr.isPresenting)
          void source?.gamepad?.hapticActuators?.[0]
            ?.pulse?.(0.25, 35)
            .catch(() => {});
      }}
      onPointerMove={(e) => {
        const state = drag.current,
          parent = group.current?.parent;
        if (!state || state.id !== e.pointerId || !parent) return;
        e.stopPropagation();
        const hit = e.ray.intersectPlane(state.plane, new THREE.Vector3());
        if (!hit) return;
        const point = parent.worldToLocal(hit).add(state.offset);
        const clamp = (v: number) =>
          THREE.MathUtils.clamp(snapWorld(v, snap), -limit, limit);
        onMove(planeAxis==="xy"?[clamp(point.x),clamp(point.y),position[2]]:[clamp(point.x),position[1],clamp(point.z)]);
      }}
      onPointerUp={up}
      onPointerCancel={up}
      onLostPointerCapture={end}
    >
      {children}
    </group>
  );
}

export function SpatialBillboard({
  position,
  children,
}: {
  position?: WorldPoint;
  children: React.ReactNode;
}) {
  const ref = React.useRef<THREE.Group>(null);
  const q = React.useMemo(() => new THREE.Quaternion(), []);
  useFrame(({ camera }) => {
    const o = ref.current;
    if (o?.parent)
      o.quaternion
        .copy(o.parent.getWorldQuaternion(q).invert())
        .multiply(camera.getWorldQuaternion(q));
  });
  return (
    <group ref={ref} position={position}>
      {children}
    </group>
  );
}

/** The floor a viewer may land on when \`teleport\` is on: metres round the middle of the scene. */
const LANDING_RADIUS = 6;
export function WorldOrigin({
  reset,
  teleport,
  yaw = 0,
}: {
  yaw?: number;
  reset: number;
  teleport: boolean | number;
}) {
  const [feet, setFeet] = React.useState<WorldPoint>([0, 0, 3]);
  const c = useGoozzSpatialColors();
  const camera = useThree((s) => s.camera);
  const ring = React.useRef<THREE.Mesh>(null);
  React.useEffect(() => setFeet([0, 0, 3]), [reset]);
  const radius = teleport === true ? LANDING_RADIUS : teleport || 0;
  return (
    <>
      <XROrigin position={feet} rotation={[0,Math.round(yaw/30)*Math.PI/6,0]} />
      {radius > 0 && (
        <>
          {/* Seen by the controller's ray and not by the eye: the ring shows where the feet would land. */}
          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            onPointerMove={(e) => {
              if (!ring.current) return;
              ring.current.position.set(e.point.x, 0.015, e.point.z);
              ring.current.visible = true;
            }}
            onPointerOut={() => {
              if (ring.current) ring.current.visible = false;
            }}
            onClick={(e) => {
              const head = camera.getWorldPosition(new THREE.Vector3());
              setFeet(landingPoint([e.point.x, 0, e.point.z], radius, [head.x - feet[0], head.z - feet[2]]));
            }}
          >
            <circleGeometry args={[radius, 48]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
          <mesh ref={ring} visible={false} rotation={[-Math.PI / 2, 0, 0]} raycast={() => null}>
            <ringGeometry args={[0.18, 0.25, 32]} />
            <meshBasicMaterial color={c.reward} />
          </mesh>
        </>
      )}
    </>
  );
}
type LightSample={primaryLightDirection:DOMPointReadOnly;primaryLightIntensity:DOMPointReadOnly};
export function WorldLight(){
  const gl=useThree(s=>s.gl);
  const ref=React.useRef<THREE.DirectionalLight>(null);
  const probe=React.useRef<object|null>(null);
  React.useEffect(()=>{
    let live=true;
    const session=gl.xr.getSession() as (XRSession&{requestLightProbe?:()=>Promise<object>})|null;
    session?.requestLightProbe?.().then(p=>{if(live)probe.current=p}).catch(()=>{});
    return ()=>{live=false;probe.current=null};
  },[gl]);
  useFrame((_,__,frame)=>{
    if(!ref.current||!probe.current||!frame)return;
    const sample=(frame as XRFrame&{getLightEstimate?:(p:object)=>LightSample|null}).getLightEstimate?.(probe.current);
    if(!sample){ref.current.intensity=0;return}
    const {primaryLightDirection:d,primaryLightIntensity:c}=sample;
    const max=Math.max(c.x,c.y,c.z,.001);
    ref.current.position.set(d.x,d.y,d.z);
    ref.current.color.setRGB(c.x/max,c.y/max,c.z/max);
    ref.current.intensity=Math.min(max,4);
  });
  return <directionalLight ref={ref} intensity={0}/>;
}

export function WorldHit({
  root,
  reset, anchorEnabled=false,
}: {
  root: React.RefObject<THREE.Group | null>;
  anchorEnabled?:boolean;
  reset: number;
}) {
  const matrix = React.useMemo(() => new THREE.Matrix4(), []);
  const anchor=React.useRef<XRAnchor|null>(null);
  const generation=React.useRef(0);
  const requested=React.useRef(false);
  React.useEffect(()=>()=>{
    generation.current++;
    requested.current=false;
    anchor.current?.delete();
    anchor.current=null;
  },[reset,anchorEnabled]);
  useFrame(({gl},_,frame)=>{
    const node=root.current,space=gl.xr.getReferenceSpace();
    if(!node||!space||!frame||!anchorEnabled||phase.current!=="placed")return;
    if(anchor.current){
      const pose=frame.getPose(anchor.current.anchorSpace,space);
      if(pose)node.position.copy(pose.transform.position);
    }else if(!requested.current&&frame.createAnchor){
      requested.current=true;
      const epoch=generation.current;
      const {x,y,z}=node.position;
      frame.createAnchor(new XRRigidTransform({x,y,z}),space).then(next=>{
        if(epoch===generation.current)anchor.current=next;
        else next.delete();
      }).catch(()=>{/* Fixed placement remains usable when anchors are denied. */});
    }
  });
  const phase = React.useRef<PlacementPhase>("searching");
  React.useEffect(() => {
    phase.current = worldPlacement(phase.current, "reset");
    if (root.current) root.current.visible = false;
  }, [reset, root]);
  useXRHitTest((hits, resolve) => {
    if (!root.current || phase.current === "placed") return;
    const valid = hits.some(
      (hit) => resolve(matrix, hit) && matrix.elements[5] > 0.85,
    );
    phase.current = worldPlacement(phase.current, valid ? "hit" : "miss");
    root.current.visible = phase.current === "preview";
    if (valid) root.current.position.setFromMatrixPosition(matrix);
  }, "viewer");
  useXRInputSourceEvent(
    "all",
    "select",
    () => {
      phase.current = worldPlacement(phase.current, "select");
      if (root.current) root.current.visible = phase.current !== "searching";
    },
    [root],
  );
  return null;
}
`;export{e as default};