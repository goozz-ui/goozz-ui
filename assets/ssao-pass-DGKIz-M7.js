var e=`// Ambient occlusion for the desktop canvas. Derived from three.js r187 SSAOPass and SSAOShader (MIT License,
// Copyright © 2010-2026 three.js authors), which three 0.188 removed. Only the default output is kept.
import {
  AddEquation,
  Color,
  CustomBlending,
  DataTexture,
  DepthStencilFormat,
  DepthTexture,
  DstAlphaFactor,
  DstColorFactor,
  FloatType,
  HalfFloatType,
  MathUtils,
  MeshNormalMaterial,
  NearestFilter,
  NoBlending,
  RedFormat,
  RepeatWrapping,
  ShaderMaterial,
  UnsignedInt248Type,
  Vector2,
  Vector3,
  WebGLRenderTarget,
  ZeroFactor,
  type Camera,
  type Object3D,
  type PerspectiveCamera,
  type Scene,
  type WebGLRenderer,
} from "three";
import { FullScreenQuad, Pass } from "three/examples/jsm/postprocessing/Pass.js";

const VERTEX = /* glsl */ \`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}\`;

const OCCLUSION = /* glsl */ \`
uniform highp sampler2D tNormal;
uniform highp sampler2D tDepth;
uniform sampler2D tNoise;
uniform vec3 kernel[KERNEL_SIZE];
uniform vec2 resolution;
uniform float cameraNear;
uniform float cameraFar;
uniform mat4 cameraProjectionMatrix;
uniform mat4 cameraInverseProjectionMatrix;
uniform float kernelRadius;
uniform float minDistance;
uniform float maxDistance;
varying vec2 vUv;
#include <packing>
#ifdef USE_REVERSED_DEPTH_BUFFER
  const float depthThreshold = 0.0;
#else
  const float depthThreshold = 1.0;
#endif
void main() {
  float depth = texture2D(tDepth, vUv).x;
  if (depth == depthThreshold) {
    gl_FragColor = vec4(1.0); // the background is never darkened
    return;
  }
  float viewZ = perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
  float clipW = cameraProjectionMatrix[2][3] * viewZ + cameraProjectionMatrix[3][3];
  vec4 clip = vec4((vec3(vUv, depth) - 0.5) * 2.0, 1.0) * clipW;
  vec3 viewPosition = (cameraInverseProjectionMatrix * clip).xyz;
  vec3 viewNormal = unpackRGBToNormal(texture2D(tNormal, vUv).xyz);
  vec3 random = vec3(texture2D(tNoise, vUv * resolution / 4.0).r);
  vec3 tangent = normalize(random - viewNormal * dot(random, viewNormal));
  mat3 basis = mat3(tangent, cross(viewNormal, tangent), viewNormal);
  float occlusion = 0.0;
  for (int i = 0; i < KERNEL_SIZE; i++) {
    vec3 point = viewPosition + basis * kernel[i] * kernelRadius;
    vec4 ndc = cameraProjectionMatrix * vec4(point, 1.0);
    vec2 uv = ndc.xy / ndc.w * 0.5 + 0.5;
    float realZ = perspectiveDepthToViewZ(texture2D(tDepth, uv).x, cameraNear, cameraFar);
    float delta = viewZToOrthographicDepth(point.z, cameraNear, cameraFar) - viewZToOrthographicDepth(realZ, cameraNear, cameraFar);
    if (delta > minDistance && delta < maxDistance) occlusion += 1.0;
  }
  gl_FragColor = vec4(vec3(1.0 - occlusion / float(KERNEL_SIZE)), 1.0);
}\`;

/** Averages 5 × 5 texels, then the material's blending multiplies the result into the picture. */
const BLUR = /* glsl */ \`
uniform sampler2D tDiffuse;
uniform vec2 resolution;
varying vec2 vUv;
void main() {
  float result = 0.0;
  for (int i = -2; i <= 2; i++)
    for (int j = -2; j <= 2; j++)
      result += texture2D(tDiffuse, vUv + vec2(float(i), float(j)) / resolution).r;
  gl_FragColor = vec4(vec3(result / 25.0), 1.0);
}\`;

export class SsaoPass extends Pass {
  kernelRadius = 8;
  minDistance = 0.005;
  maxDistance = 0.1;
  private scene: Scene;
  private camera: Camera;
  private normals: WebGLRenderTarget;
  private occlusion: WebGLRenderTarget;
  private noise: DataTexture;
  private normalMaterial = new MeshNormalMaterial({ blending: NoBlending });
  private occlusionMaterial: ShaderMaterial;
  private blurMaterial: ShaderMaterial;
  private quad = new FullScreenQuad();
  private clearColor = new Color();
  private hidden: Object3D[] = [];

  constructor(scene: Scene, camera: Camera, width: number, height: number, kernelSize = 32) {
    super();
    this.needsSwap = false;
    this.scene = scene;
    this.camera = camera;
    this.normals = new WebGLRenderTarget(width, height, {
      minFilter: NearestFilter,
      magFilter: NearestFilter,
      type: HalfFloatType,
      depthTexture: new DepthTexture(width, height, UnsignedInt248Type, undefined, undefined, undefined, undefined, undefined, undefined, DepthStencilFormat),
    });
    this.occlusion = new WebGLRenderTarget(width, height, { type: HalfFloatType, depthBuffer: false });
    this.noise = new DataTexture(Float32Array.from({ length: 16 }, () => Math.random() * 2 - 1), 4, 4, RedFormat, FloatType);
    this.noise.wrapS = this.noise.wrapT = RepeatWrapping;
    this.noise.needsUpdate = true;
    const { near, far } = camera as PerspectiveCamera;
    this.occlusionMaterial = new ShaderMaterial({
      defines: { KERNEL_SIZE: kernelSize },
      uniforms: {
        tNormal: { value: this.normals.texture },
        tDepth: { value: this.normals.depthTexture },
        tNoise: { value: this.noise },
        kernel: {
          value: Array.from({ length: kernelSize }, (_, i) =>
            new Vector3(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random())
              .normalize()
              .multiplyScalar(MathUtils.lerp(0.1, 1, (i / kernelSize) ** 2)),
          ),
        },
        cameraNear: { value: near },
        cameraFar: { value: far },
        resolution: { value: new Vector2(width, height) },
        cameraProjectionMatrix: { value: camera.projectionMatrix },
        cameraInverseProjectionMatrix: { value: camera.projectionMatrixInverse },
        kernelRadius: { value: 0 },
        minDistance: { value: 0 },
        maxDistance: { value: 0 },
      },
      vertexShader: VERTEX,
      fragmentShader: OCCLUSION,
      blending: NoBlending,
    });
    this.blurMaterial = new ShaderMaterial({
      uniforms: { tDiffuse: { value: this.occlusion.texture }, resolution: { value: new Vector2(width, height) } },
      vertexShader: VERTEX,
      fragmentShader: BLUR,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: CustomBlending,
      blendSrc: DstColorFactor,
      blendDst: ZeroFactor,
      blendEquation: AddEquation,
      blendSrcAlpha: DstAlphaFactor,
      blendDstAlpha: ZeroFactor,
      blendEquationAlpha: AddEquation,
    });
  }

  render(renderer: WebGLRenderer, _writeBuffer: WebGLRenderTarget, readBuffer: WebGLRenderTarget) {
    renderer.getClearColor(this.clearColor);
    const alpha = renderer.getClearAlpha();
    const autoClear = renderer.autoClear;
    renderer.autoClear = false;
    // Points and lines have no surface to darken.
    this.scene.traverse((object) => {
      if (object.visible && ("isPoints" in object || "isLine" in object || "isLine2" in object)) {
        object.visible = false;
        this.hidden.push(object);
      }
    });
    renderer.setRenderTarget(this.normals);
    renderer.setClearColor(0x7777ff, 1);
    renderer.clear();
    this.scene.overrideMaterial = this.normalMaterial;
    renderer.render(this.scene, this.camera);
    this.scene.overrideMaterial = null;
    for (const object of this.hidden) object.visible = true;
    this.hidden.length = 0;

    const u = this.occlusionMaterial.uniforms;
    u.kernelRadius!.value = this.kernelRadius;
    u.minDistance!.value = this.minDistance;
    u.maxDistance!.value = this.maxDistance;
    this.draw(renderer, this.occlusionMaterial, this.occlusion);
    this.draw(renderer, this.blurMaterial, this.renderToScreen ? null : readBuffer);

    renderer.autoClear = autoClear;
    renderer.setClearColor(this.clearColor, alpha);
  }

  setSize(width: number, height: number) {
    this.normals.setSize(width, height);
    this.occlusion.setSize(width, height);
    this.occlusionMaterial.uniforms.resolution!.value.set(width, height);
    this.blurMaterial.uniforms.resolution!.value.set(width, height);
  }

  dispose() {
    this.normals.depthTexture?.dispose();
    this.normals.dispose();
    this.occlusion.dispose();
    this.noise.dispose();
    this.normalMaterial.dispose();
    this.occlusionMaterial.dispose();
    this.blurMaterial.dispose();
    this.quad.dispose();
  }

  private draw(renderer: WebGLRenderer, material: ShaderMaterial, target: WebGLRenderTarget | null) {
    renderer.setRenderTarget(target);
    this.quad.material = material;
    this.quad.render(renderer);
  }
}
`;export{e as default};