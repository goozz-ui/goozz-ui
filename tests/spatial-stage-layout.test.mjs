import test from "node:test";
import assert from "node:assert/strict";
import {spatialLength,spatialCells,spatialFrameStats} from "../src/spatial/stage-layout.ts";
test("world layout uses physical measurements and centers the final row",()=>{
  assert.equal(spatialLength(48,"px"),.18);
  assert.ok(Math.abs(spatialLength(90,"deg",2)-4)<1e-8);
  assert.throws(()=>spatialLength(180,"deg"));
  assert.throws(()=>spatialCells(3,0,1,1));
  const [a,b,c]=spatialCells(3,2,1,1,90);
  assert.equal(c.position[0],0);
  assert.equal(a.yaw,-b.yaw);
  assert.equal(b.position[0]-a.position[0],1);
  assert.ok(a.position[2]>0);
});
test("frame percentiles ignore invalid samples and keep long frames",()=>{
  assert.equal(spatialFrameStats([]),null);
  assert.deepEqual(spatialFrameStats([99,2,1,NaN,0]),{frames:3,p50:2,p95:99,p99:99});
});
import {createSpatialControlState,reduceSpatialControl} from "../src/spatial/control-state.ts";
test("a second ray cannot cancel, steal or release another controller's press",()=>{
  const held=reduceSpatialControl(createSpatialControlState(),{type:"pointerDown",pointerId:1}).state;
  for(const type of ["pointerDown","pointerUp","pointerLeave","pointerCancel"]){
    assert.deepEqual(reduceSpatialControl(held,{type,pointerId:2}),{state:held,action:"none"});
  }
  assert.equal(reduceSpatialControl(held,{type:"pointerUp",pointerId:1}).action,"activate");
});
import {boardHit} from "../src/spatial/stage-layout.ts";
test("dense board rejects gutters, out-of-bounds and incomplete rows",()=>{
  assert.equal(boardHit(.25,.75,2,3),0);
  assert.equal(boardHit(.25,.25,2,3),2);
  for(const u of [0,.5,.75,1,Infinity,NaN])assert.equal(boardHit(u,.25,2,3),-1);
});
