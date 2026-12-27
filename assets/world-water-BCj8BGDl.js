var e=`// The water of a miniature scene as one lit material: colour by the distance to the nearest shore, a web of light on the
// bed, foam and small ripples. Everything is worked out in the shader, so it needs no picture and no second pass.
import * as THREE from "three";
import { WATER_SHORES } from "./water-state";
import { worldNoiseGLSL } from "./world-render";

export function createWaterMaterial() {
  const uniforms = {
    wTime: { value: 0 },
    wRadius: { value: 1 },
    wReach: { value: 1 },
    wShores: { value: Array.from({ length: WATER_SHORES }, () => new THREE.Vector3()) },
    wCount: { value: 0 },
    wShallow: { value: new THREE.Color() },
    wDeep: { value: new THREE.Color() },
    wFoam: { value: new THREE.Color() },
  };
  const material = new THREE.MeshStandardMaterial({ transparent: true, depthWrite: false, roughness: 0.42 });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\\nvarying vec2 vWater;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\\nvWater = vec2(position.x, -position.y);");
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        \`#include <common>
        varying vec2 vWater;
        uniform mat3 normalMatrix;
        uniform float wTime, wRadius, wReach;
        uniform int wCount;
        uniform vec3 wShores[\${WATER_SHORES}], wShallow, wDeep, wFoam;
        \${worldNoiseGLSL}\`,
      )
      .replace(
        "#include <map_fragment>",
        \`float shore = 1e3;
        for (int i = 0; i < \${WATER_SHORES}; i++) if (i < wCount) shore = min(shore, distance(vWater, wShores[i].xy) - wShores[i].z);
        float sway = gzNoise(vec3(vWater * 2.6, wTime * 0.16)) - 0.5;
        float depth = smoothstep(0.0, wReach, shore + sway * 0.34);
        vec3 water = mix(wShallow, wDeep, depth);
        // light on the bed: the thin lines where two slow fields meet
        vec2 bend = vec2(gzNoise(vec3(vWater * 2.4, wTime * 0.1)), gzNoise(vec3(vWater * 2.4 + 9.0, wTime * 0.1))) * 0.8;
        float web = 1.0 - abs(gzNoise(vec3((vWater + bend) * 3.6, wTime * 0.2)) - gzNoise(vec3((vWater - bend) * 4.1 + 5.0, -wTime * 0.17)));
        water = mix(water, wFoam, smoothstep(0.9, 1.0, web) * smoothstep(0.3, 0.7, gzNoise(vec3(vWater * 1.3, wTime * 0.08))) * mix(0.55, 0.08, depth));
        // foam: a band on the shore, and one broken line that drifts away from it
        float line = shore + sway * 0.12;
        float gone = fract(wTime * 0.09);
        float drift = (1.0 - smoothstep(0.0, 0.02, abs(line - 0.07 - gone * 0.42))) * smoothstep(0.42, 0.6, gzNoise(vec3(vWater * 3.4, 3.0))) * (1.0 - gone) * smoothstep(0.0, 0.15, gone);
        water = mix(water, wFoam, max(1.0 - smoothstep(0.035, 0.06, line), drift * 0.8) * 0.9);
        diffuseColor.rgb = water;
        diffuseColor.a = 1.0 - smoothstep(0.4, 1.0, length(vWater) / wRadius);\`,
      )
      .replace(
        "#include <normal_fragment_maps>",
        \`vec3 ripple = vec3(vWater * 5.0, wTime * 0.4);
        vec2 tilt = vec2(gzNoise(ripple) - gzNoise(ripple + vec3(0.4, 0.0, 0.0)), gzNoise(ripple) - gzNoise(ripple + vec3(0.0, 0.4, 0.0)));
        normal = normalize(normalMatrix * vec3(tilt.x * 0.35, -tilt.y * 0.35, 1.0));\`,
      );
  };
  return { uniforms, material };
}
`;export{e as default};