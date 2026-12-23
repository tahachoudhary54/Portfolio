"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { PROJECTS } from "@/data/projects";
import {
  CARD_FRAGMENT_SHADER,
  CARD_VERTEX_SHADER,
  createRibbonCurve,
  isWebGLAvailable,
} from "@/lib/three-utils";

const projectImagesKey = PROJECTS.filter((p) => p.imageSrc)
  .map((p) => p.imageSrc)
  .join("|");

export function VideoRibbon({ progressRef, isStageVisible }) {
  const containerRef = useRef(null);
  const tooltipRef = useRef(null);
  const isStageVisibleRef = useRef(isStageVisible);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    isStageVisibleRef.current = isStageVisible;
  }, [isStageVisible]);

  useEffect(() => {
    if (!isWebGLAvailable()) {
      setWebglSupported(false);
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    let animationFrameId = 0;
    let isDisposed = false;

    const getViewportSize = () => ({
      width: container.clientWidth || window.innerWidth,
      height: container.clientHeight || window.innerHeight,
    });

    const { width: initW, height: initH } = getViewportSize();
    const isMobileInit = initW < 768;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#0a0a0b");

    const camera = new THREE.PerspectiveCamera(
      isMobileInit ? 58 : 46,
      initW / Math.max(initH, 1),
      0.1,
      100
    );
    camera.position.set(0, 0.2, isMobileInit ? 9.4 : 8.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobileInit,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(initW, initH);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    let curve = createRibbonCurve(isMobileInit);
    const railPoints = curve.getPoints(160);
    const railGeometry = new THREE.BufferGeometry().setFromPoints(railPoints);
    const railMaterial = new THREE.LineBasicMaterial({
      color: 0xf4f1ea,
      transparent: true,
      opacity: 0.08,
    });
    const railLine = new THREE.Line(railGeometry, railMaterial);
    scene.add(railLine);

    const projectItems = PROJECTS.filter((p) => p.imageSrc);
    const projectImages = projectItems.map((p) => p.imageSrc);
    const ribbonItems = Array.from(
      { length: 12 },
      (_, idx) => projectItems[idx % projectItems.length]
    );
    const ribbonSources = ribbonItems.map((p) => p.imageSrc);

    const cardWidth = isMobileInit ? 2.15 : 3.1;
    const cardHeight = isMobileInit ? 1.32 : 1.9;
    const cardGeometry = new THREE.PlaneGeometry(cardWidth, cardHeight, 12, 4);

    const textureLoader = new THREE.TextureLoader();
    const texturePool = new Map();

    for (const src of projectImages) {
      const state = { texture: null, aspect: 16 / 9, loaded: false, listeners: [] };
      const texture = textureLoader.load(src, (loadedTex) => {
        if (isDisposed) {
          loadedTex.dispose();
          return;
        }
        state.loaded = true;
        if (loadedTex.image && loadedTex.image.width && loadedTex.image.height) {
          state.aspect = loadedTex.image.width / loadedTex.image.height;
        }
        state.listeners.forEach((cb) => cb(state.aspect));
        state.listeners = [];
      });
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.generateMipmaps = false;
      state.texture = texture;
      texturePool.set(src, state);
    }

    const cards = ribbonSources.map((src, idx) => {
      const pooled = texturePool.get(src);
      const material = new THREE.ShaderMaterial({
        vertexShader: CARD_VERTEX_SHADER,
        fragmentShader: CARD_FRAGMENT_SHADER,
        side: THREE.DoubleSide,
        transparent: true,
        uniforms: {
          uTexture: { value: pooled.texture },
          uOpacity: { value: 0.0 },
          uHasTexture: { value: pooled.loaded ? 1.0 : 0.0 },
          uCardAspect: { value: cardWidth / cardHeight },
          uTexAspect: { value: pooled.aspect },
          uBend: { value: isMobileInit ? 0.14 : 0.22 },
          uFallbackColor: { value: new THREE.Color("#141416") },
        },
      });

      if (!pooled.loaded) {
        pooled.listeners.push((aspect) => {
          if (isDisposed) return;
          material.uniforms.uHasTexture.value = 1.0;
          material.uniforms.uTexAspect.value = aspect;
        });
      }

      const mesh = new THREE.Mesh(cardGeometry, material);
      mesh.userData = { project: ribbonItems[idx] };
      scene.add(mesh);

      return {
        mesh,
        baseOffset: idx / ribbonSources.length,
      };
    });

    const upVec = new THREE.Vector3(0, 1, 0);
    const tangentVec = new THREE.Vector3();
    const posVec = new THREE.Vector3();
    const lookTarget = new THREE.Vector3();
    const clock = new THREE.Clock();

    let smoothP = progressRef.current;

    const handleResize = () => {
      if (isDisposed || !container) return;
      const { width, height } = getViewportSize();
      const mobile = width < 768;

      camera.fov = mobile ? 58 : 46;
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();

      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, 1.5)
      );
      renderer.setSize(width, height);

      const newCurve = createRibbonCurve(mobile);
      railGeometry.setFromPoints(newCurve.getPoints(160));
      curve = newCurve;
    };

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const meshes = cards.map((c) => c.mesh);

    const getHitProject = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return null;
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(meshes, false);
      const hit = hits.find(
        (h) =>
          h.object.visible &&
          h.object.material?.uniforms?.uOpacity?.value > 0.08
      );
      return hit?.object?.userData?.project ?? null;
    };

    const hideTooltip = () => {
      renderer.domElement.style.cursor = "default";
      if (tooltipRef.current) {
        tooltipRef.current.style.opacity = "0";
      }
    };

    const handlePointerMove = (e) => {
      if (!isStageVisibleRef.current) {
        hideTooltip();
        return;
      }
      const project = getHitProject(e.clientX, e.clientY);
      if (project) {
        renderer.domElement.style.cursor = "pointer";
        if (tooltipRef.current) {
          tooltipRef.current.textContent = `${project.title} ↓`;
          tooltipRef.current.style.transform = `translate3d(${
            e.clientX + 14
          }px, ${e.clientY + 14}px, 0)`;
          tooltipRef.current.style.opacity = "1";
        }
      } else {
        hideTooltip();
      }
    };

    const handleClick = (e) => {
      if (!isStageVisibleRef.current) return;
      const project = getHitProject(e.clientX, e.clientY);
      if (!project) return;

      hideTooltip();
      const el =
        document.getElementById(project.id) ||
        document.getElementById("projects");
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    };

    renderer.domElement.addEventListener("pointermove", handlePointerMove);
    renderer.domElement.addEventListener("pointerleave", hideTooltip);
    renderer.domElement.addEventListener("click", handleClick);
    window.addEventListener("resize", handleResize);

    const animate = () => {
      if (isDisposed) return;
      animationFrameId = window.requestAnimationFrame(animate);
      if (!isStageVisibleRef.current) return;

      const elapsed = clock.getElapsedTime();
      const targetP = progressRef.current;

      // Smooth scroll interpolation that never stops
      smoothP += (targetP - smoothP) * 0.09;

      // Continuous ambient flow so the ribbon keeps gliding even when idle
      const ambientFlow = (elapsed * 0.018) % 1.0;

      const ribbonStart = 0.0;
      const ribbonEnd = 0.65;
      const ribbonNorm = THREE.MathUtils.clamp(
        (smoothP - ribbonStart) / (ribbonEnd - ribbonStart),
        0,
        1
      );

      // Visible from start and fades cleanly as the 3x2 grid takes focus
      const fadeOut = 1.0 - THREE.MathUtils.smoothstep(smoothP, 0.56, 0.68);
      const globalRibbonOpacity = Math.max(0.15, fadeOut);

      railMaterial.opacity = 0.08 * fadeOut;

      const mobile = (container.clientWidth || window.innerWidth) < 768;
      camera.position.x =
        Math.sin(smoothP * Math.PI * 1.4 + elapsed * 0.25) *
        (mobile ? 0.35 : 0.7);
      camera.position.y =
        0.2 - smoothP * 0.55 + Math.cos(elapsed * 0.35) * 0.08;
      camera.position.z = (mobile ? 9.4 : 8.2) - ribbonNorm * 1.1;
      camera.lookAt(0, -0.1, -2.5);

      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        // Combine scroll progress + continuous ambient flow (wrapping smoothly 0..1)
        const rawT =
          (ribbonNorm * 0.92 + card.baseOffset + ambientFlow) % 1.0;
        const t = THREE.MathUtils.clamp(rawT, 0.005, 0.995);

        const edgeFade =
          THREE.MathUtils.smoothstep(t, 0.01, 0.12) *
          (1.0 - THREE.MathUtils.smoothstep(t, 0.88, 0.99));

        const cardOpacity = fadeOut * edgeFade;
        card.mesh.visible = cardOpacity > 0.01;
        card.mesh.material.uniforms.uOpacity.value = cardOpacity;

        if (card.mesh.visible) {
          curve.getPointAt(t, posVec);
          curve.getTangentAt(t, tangentVec);

          card.mesh.position.copy(posVec);

          lookTarget.copy(posVec).add(tangentVec);
          card.mesh.lookAt(lookTarget);
          card.mesh.rotateY(Math.PI * 0.5);
          card.mesh.rotateZ(
            Math.sin(t * Math.PI * 2.0 + elapsed * 0.5) * 0.08
          );
          card.mesh.up.copy(upVec);

          const scale = 0.72 + t * 0.42;
          card.mesh.scale.setScalar(scale);
        }
      }

      renderer.render(scene, camera);
    };

    animationFrameId = window.requestAnimationFrame(animate);

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(animationFrameId);
      renderer.domElement.removeEventListener("pointermove", handlePointerMove);
      renderer.domElement.removeEventListener("pointerleave", hideTooltip);
      renderer.domElement.removeEventListener("click", handleClick);
      window.removeEventListener("resize", handleResize);

      cards.forEach((card) => {
        scene.remove(card.mesh);
        card.mesh.material.dispose();
      });

      cardGeometry.dispose();
      railGeometry.dispose();
      railMaterial.dispose();

      texturePool.forEach(({ texture }) => {
        texture?.dispose();
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [progressRef]);

  if (!webglSupported) {
    return (
      <div
        className="absolute inset-0 bg-[#0a0a0b] flex items-center justify-center pointer-events-none"
        aria-hidden="true"
      >
        <div className="w-[70vw] h-[1px] bg-[rgba(244,241,234,0.14)]" />
      </div>
    );
  }

  return (
    <>
      <div
        ref={containerRef}
        className="absolute inset-0 w-full h-full"
        aria-label="Interactive 3D project showcase"
      />
      <div
        ref={tooltipRef}
        className="pointer-events-none fixed top-0 left-0 z-30 rounded-md border border-[rgba(239,233,222,0.18)] bg-[#121110]/95 px-2.5 py-1 font-mono text-[11px] text-[#efe9de] shadow-lg transition-opacity duration-150 will-change-transform"
        style={{ opacity: 0 }}
        aria-hidden="true"
      />
    </>
  );
}
