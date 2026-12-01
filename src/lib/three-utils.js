import * as THREE from "three";

export function createRibbonCurve(isMobile) {
  const xScale = isMobile ? 0.58 : 1.0;
  const zScale = isMobile ? 0.85 : 1.0;

  const points = [
    new THREE.Vector3(0.0 * xScale, -6.2, -26.0 * zScale),
    new THREE.Vector3(2.8 * xScale, -4.6, -20.5 * zScale),
    new THREE.Vector3(4.6 * xScale, -2.4, -14.5 * zScale),
    new THREE.Vector3(2.2 * xScale, -0.4, -9.2 * zScale),
    new THREE.Vector3(-3.8 * xScale, 0.9, -5.2 * zScale),
    new THREE.Vector3(-4.9 * xScale, 0.2, -0.8 * zScale),
    new THREE.Vector3(-1.4 * xScale, -1.1, 3.2 * zScale),
    new THREE.Vector3(4.4 * xScale, -0.3, 5.4 * zScale),
    new THREE.Vector3(5.6 * xScale, 1.8, 2.2 * zScale),
    new THREE.Vector3(1.2 * xScale, 3.1, -1.5 * zScale),
    new THREE.Vector3(-4.2 * xScale, 2.4, 3.8 * zScale),
    new THREE.Vector3(-2.6 * xScale, 0.8, 8.8 * zScale),
    new THREE.Vector3(2.4 * xScale, -0.5, 13.0 * zScale),
  ];

  return new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.55);
}

export const CARD_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying float vDepth;
  uniform float uBend;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Subtle physical ribbon curvature across X
    float curve = sin(uv.x * 3.14159265) * uBend;
    pos.z += curve;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vDepth = -mvPosition.z;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const CARD_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uOpacity;
  uniform float uHasTexture;
  uniform float uCardAspect;
  uniform float uTexAspect;
  uniform vec3 uFallbackColor;

  varying vec2 vUv;
  varying float vDepth;

  void main() {
    vec2 uv = vUv;
    if (!gl_FrontFacing) {
      uv.x = 1.0 - uv.x;
    }

    vec2 coverUv = uv;
    if (uTexAspect > 0.0 && uCardAspect > 0.0) {
      if (uTexAspect > uCardAspect) {
        float scale = uCardAspect / uTexAspect;
        coverUv.x = (uv.x - 0.5) * scale + 0.5;
      } else {
        float scale = uTexAspect / uCardAspect;
        coverUv.y = (uv.y - 0.5) * scale + 0.5;
      }
    }

    vec4 rawTex = uHasTexture > 0.5
      ? texture2D(uTexture, clamp(coverUv, 0.002, 0.998))
      : vec4(uFallbackColor, 1.0);
    vec4 texColor = vec4(mix(uFallbackColor, rawTex.rgb, rawTex.a), 1.0);

    vec2 edgeDist = min(uv, 1.0 - uv);
    float borderMask = smoothstep(0.0, 0.012, min(edgeDist.x, edgeDist.y));
    vec3 borderColor = vec3(0.957, 0.945, 0.918) * 0.16;

    float fog = clamp((vDepth - 12.0) / 22.0, 0.0, 0.65);
    vec3 bg = vec3(0.039, 0.039, 0.043);

    vec3 color = mix(borderColor, texColor.rgb, borderMask);
    color = mix(color, bg, fog);

    if (!gl_FrontFacing) {
      color *= 0.84;
    }

    gl_FragColor = vec4(color, uOpacity);
  }
`;

export function createVideoElement(src) {
  const video = document.createElement("video");
  video.src = src;
  video.crossOrigin = "anonymous";
  video.loop = true;
  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "");
  return video;
}

export function isWebGLAvailable() {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}
