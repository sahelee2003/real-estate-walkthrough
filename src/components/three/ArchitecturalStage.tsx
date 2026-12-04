"use client";

import React, { useRef, useState, useEffect, useCallback, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import { EffectComposer, N8AO, Bloom, ToneMapping } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";

import { STAGES, WAYPOINTS, Waypoint } from "@/types";
import { VillaModel } from "./VillaModel";
import { ArchitectureModal } from "@/components/ui/ArchitectureModal";
import { InteriorsModal } from "@/components/ui/InteriorsModal";
import { SpecificationsModal } from "@/components/ui/SpecificationsModal";
import { WebsiteSections } from "@/components/ui/WebsiteSections";

gsap.registerPlugin(ScrollTrigger);

// ============================================================================
// 3D LIGHTING RIG COMPONENT
// ============================================================================
interface LightingRigProps {
  assemblyProgress: number;
  timeOfDay: "dawn" | "day" | "golden" | "dusk";
}

function LightingRig({ assemblyProgress, timeOfDay }: LightingRigProps) {
  const dirLightRef = useRef<THREE.DirectionalLight>(null);

  const solarParams = useMemo(() => {
    switch (timeOfDay) {
      case "dawn":
        return {
          color: "#FFE5C4",
          intensity: 2.2,
          pos: [-14, 8, 16] as [number, number, number],
          hemiSky: "#FFEAD4",
          hemiGround: "#D8D1C7",
          interiorIntensity: 1.4,
        };
      case "day":
        return {
          color: "#FFF8EE",
          intensity: 2.8,
          pos: [-10, 16, 12] as [number, number, number],
          hemiSky: "#FFFFFF",
          hemiGround: "#DCD6CE",
          interiorIntensity: 1.0,
        };
      case "dusk":
        return {
          color: "#E8C2A0",
          intensity: 1.45,
          pos: [-16, 6, 18] as [number, number, number],
          hemiSky: "#EFE2D4",
          hemiGround: "#C9C2B8",
          interiorIntensity: 2.1,
        };
      case "golden":
      default:
        return {
          color: "#FFF1DC",
          intensity: 2.6,
          pos: [-12, 10, 14] as [number, number, number],
          hemiSky: "#FFF6ED",
          hemiGround: "#D5CEC4",
          interiorIntensity: 1.35,
        };
    }
  }, [timeOfDay]);

  // Diurnal solar sweep during Stage 05
  useFrame(() => {
    if (!dirLightRef.current) return;
    if (assemblyProgress >= 3.6 && assemblyProgress <= 4.8) {
      const sweepT = (assemblyProgress - 3.6) / 1.2;
      const angle = THREE.MathUtils.lerp(2.2, 0.6, sweepT);
      const radius = 20.0;
      dirLightRef.current.position.x = -Math.cos(angle) * radius;
      dirLightRef.current.position.z = Math.sin(angle) * radius;
      dirLightRef.current.position.y = 10.0 + Math.sin(sweepT * Math.PI) * 4.0;
    } else {
      dirLightRef.current.position.set(...solarParams.pos);
    }
  });

  return (
    <>
      <hemisphereLight
        color={solarParams.hemiSky}
        groundColor={solarParams.hemiGround}
        intensity={0.52}
      />

      <directionalLight
        ref={dirLightRef}
        color={solarParams.color}
        intensity={solarParams.intensity}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={65}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />

      <directionalLight
        color="#F3EFEA"
        intensity={0.35}
        position={[14, 12, -12]}
      />

      {/* Interior warm fill point lights synced with solar atmosphere */}
      <pointLight
        color="#FFE0B5"
        intensity={1.5 * solarParams.interiorIntensity}
        distance={12}
        decay={2}
        position={[-4.5, 2.2, 0.5]}
      />
      <pointLight
        color="#FFE0B5"
        intensity={1.4 * solarParams.interiorIntensity}
        distance={10}
        decay={2}
        position={[4.6, 2.3, 0.2]}
      />
      <pointLight
        color="#FFE0B5"
        intensity={1.2 * solarParams.interiorIntensity}
        distance={10}
        decay={2}
        position={[-4.8, 5.5, -0.5]}
      />
      <pointLight
        color="#FFE0B5"
        intensity={1.2 * solarParams.interiorIntensity}
        distance={10}
        decay={2}
        position={[4.6, 5.5, -0.8]}
      />
    </>
  );
}

// ============================================================================
// CAMERA CONTROLLER: DUAL PHASE
// Phase A: Auto-assembly camera perspectives (plays once on initial load)
// Phase B: Scroll-driven continuous room walkthrough path (7 Waypoints)
// ============================================================================
interface CameraControllerProps {
  isAssemblyComplete: boolean;
  assemblyProgress: number;
  walkthroughProgress: number;
}

function CameraController({
  isAssemblyComplete,
  assemblyProgress,
  walkthroughProgress,
}: CameraControllerProps) {
  const targetLookAt = useRef(new THREE.Vector3(0, 2, 0));

  useFrame((state, delta) => {
    const camera = state.camera;
    let targetX = 17.4;
    let targetY = 9.2;
    let targetZ = 20.0;
    let lookX = 0.0;
    let lookY = 3.05;
    let lookZ = 0.0;
    let targetFov = 38;

    if (!isAssemblyComplete) {
      // Phase A: Auto-Assembly Camera Perspectives (STAGES 0 to 5)
      const p = Math.max(0, Math.min(5, assemblyProgress));
      const sIdx = Math.min(4, Math.floor(p));
      const sFrac = p - sIdx;
      const sEase = 0.5 - 0.5 * Math.cos(sFrac * Math.PI);

      const currStage = STAGES[sIdx];
      const nextStage = STAGES[Math.min(5, sIdx + 1)];

      targetX = THREE.MathUtils.lerp(currStage.cameraPos[0], nextStage.cameraPos[0], sEase);
      targetY = THREE.MathUtils.lerp(currStage.cameraPos[1], nextStage.cameraPos[1], sEase);
      targetZ = THREE.MathUtils.lerp(currStage.cameraPos[2], nextStage.cameraPos[2], sEase);

      lookX = THREE.MathUtils.lerp(currStage.cameraTarget[0], nextStage.cameraTarget[0], sEase);
      lookY = THREE.MathUtils.lerp(currStage.cameraTarget[1], nextStage.cameraTarget[1], sEase);
      lookZ = THREE.MathUtils.lerp(currStage.cameraTarget[2], nextStage.cameraTarget[2], sEase);

      targetFov = THREE.MathUtils.lerp(currStage.fov, nextStage.fov, sEase);
    } else {
      // Phase B: Continuous Scroll-Driven Walkthrough Path (0 -> 6 through rooms, 6 -> 7 exterior arc back to front)
      const p = Math.max(0, Math.min(7, walkthroughProgress));

      if (p <= 6) {
        const wIdx = Math.min(5, Math.floor(p));
        const wFrac = p - wIdx;
        // Smooth cosine easing between consecutive spaces
        const wEase = 0.5 - 0.5 * Math.cos(wFrac * Math.PI);

        const currWp = WAYPOINTS[wIdx];
        const nextWp = WAYPOINTS[Math.min(6, wIdx + 1)];

        targetX = THREE.MathUtils.lerp(currWp.cameraPos[0], nextWp.cameraPos[0], wEase);
        targetY = THREE.MathUtils.lerp(currWp.cameraPos[1], nextWp.cameraPos[1], wEase);
        targetZ = THREE.MathUtils.lerp(currWp.cameraPos[2], nextWp.cameraPos[2], wEase);

        lookX = THREE.MathUtils.lerp(currWp.cameraTarget[0], nextWp.cameraTarget[0], wEase);
        lookY = THREE.MathUtils.lerp(currWp.cameraTarget[1], nextWp.cameraTarget[1], wEase);
        lookZ = THREE.MathUtils.lerp(currWp.cameraTarget[2], nextWp.cameraTarget[2], wEase);

        targetFov = THREE.MathUtils.lerp(currWp.fov, nextWp.fov, wEase);
      } else {
        // Final return sweep (p: 6 -> 7): wide exterior arc around East garden from Rear Garden back to Front Hero
        const t = 0.5 - 0.5 * Math.cos((p - 6) * Math.PI);
        const inv = 1 - t;
        const rearWp = WAYPOINTS[6];
        const frontWp = WAYPOINTS[0];
        const arcMid: [number, number, number] = [22.0, 8.2, 0.0];

        targetX = inv * inv * rearWp.cameraPos[0] + 2 * inv * t * arcMid[0] + t * t * frontWp.cameraPos[0];
        targetY = inv * inv * rearWp.cameraPos[1] + 2 * inv * t * arcMid[1] + t * t * frontWp.cameraPos[1];
        targetZ = inv * inv * rearWp.cameraPos[2] + 2 * inv * t * arcMid[2] + t * t * frontWp.cameraPos[2];

        lookX = THREE.MathUtils.lerp(rearWp.cameraTarget[0], frontWp.cameraTarget[0], t);
        lookY = THREE.MathUtils.lerp(rearWp.cameraTarget[1], frontWp.cameraTarget[1], t);
        lookZ = THREE.MathUtils.lerp(rearWp.cameraTarget[2], frontWp.cameraTarget[2], t);

        targetFov = THREE.MathUtils.lerp(rearWp.fov, frontWp.fov, t);
      }
    }

    const lerpSpeed = Math.min(delta * 6.0, 0.32);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, lerpSpeed);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, lerpSpeed);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, lerpSpeed);

    targetLookAt.current.x = THREE.MathUtils.lerp(targetLookAt.current.x, lookX, lerpSpeed);
    targetLookAt.current.y = THREE.MathUtils.lerp(targetLookAt.current.y, lookY, lerpSpeed);
    targetLookAt.current.z = THREE.MathUtils.lerp(targetLookAt.current.z, lookZ, lerpSpeed);

    camera.lookAt(targetLookAt.current);

    const persCamera = camera as THREE.PerspectiveCamera;
    if (Math.abs(persCamera.fov - targetFov) > 0.05) {
      persCamera.fov = THREE.MathUtils.lerp(persCamera.fov, targetFov, lerpSpeed);
      persCamera.updateProjectionMatrix();
    }
  });

  return null;
}

// ============================================================================
// MAIN ARCHITECTURAL WEBSITE & 3D WALKTHROUGH STAGE
// ============================================================================
export default function ArchitecturalStage() {
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const modelLayerRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  const autoAssemblyTweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

  // Phase A: Initial Single-Run Home Building Reveal
  const [assemblyProgress, setAssemblyProgress] = useState(0);
  const [isAssemblyComplete, setIsAssemblyComplete] = useState(false);

  // Phase B: Scroll-Driven Walkthrough State (7 Waypoints: 0 to 6)
  const [walkthroughProgress, setWalkthroughProgress] = useState(0);
  const timeOfDay = "dusk" as const;
  const cutawayActive = false;

  // Website Dossier Modals
  const [isArchitectureOpen, setIsArchitectureOpen] = useState(false);
  const [isInteriorsOpen, setIsInteriorsOpen] = useState(false);
  const [isSpecsOpen, setIsSpecsOpen] = useState(false);

  // Close open modals on ESC key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsArchitectureOpen(false);
        setIsInteriorsOpen(false);
        setIsSpecsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // --------------------------------------------------------------------------
  // 1. AUTOMATIC HOME BUILDING REVEAL ON INITIAL PAGE LOAD (PLAYS ONCE, ~4.2s)
  // --------------------------------------------------------------------------
  useEffect(() => {
    const assemblyObj = { val: 0 };

    const tween = gsap.to(assemblyObj, {
      val: 5.0,
      duration: 4.2,
      ease: "power1.inOut",
      onUpdate: () => {
        setAssemblyProgress(assemblyObj.val);
      },
      onComplete: () => {
        setAssemblyProgress(5.0);
        setIsAssemblyComplete(true);
        if (lenisRef.current) {
          lenisRef.current.start();
        }
        setTimeout(() => {
          ScrollTrigger.refresh();
        }, 60);
      },
    });

    autoAssemblyTweenRef.current = tween;

    return () => {
      tween.kill();
    };
  }, []);

  // Skip intro animation immediately if user clicks Skip
  const completeAssemblyImmediately = useCallback(() => {
    if (autoAssemblyTweenRef.current) {
      autoAssemblyTweenRef.current.kill();
      autoAssemblyTweenRef.current = null;
    }
    setAssemblyProgress(5.0);
    setIsAssemblyComplete(true);
    if (lenisRef.current) {
      lenisRef.current.start();
    }
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 60);
  }, []);

  // --------------------------------------------------------------------------
  // 2. SCROLL-DRIVEN ROOM-BY-ROOM WALKTHROUGH (LENIS + GSAP SCROLLTRIGGER)
  // --------------------------------------------------------------------------
  useEffect(() => {
    window.scrollTo(0, 0);

    let st: ScrollTrigger | null = null;
    let exitSt: ScrollTrigger | null = null;

    if (scrollTrackRef.current) {
      st = ScrollTrigger.create({
        trigger: scrollTrackRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.0,
        onUpdate: (self) => {
          // 0..6 tours all 7 spaces; 6..7 orbits smoothly back to Front Exterior before unpinning to pages below
          const rawP = self.progress * 7.0;
          setWalkthroughProgress(rawP);
        },
      });

      // Exit parallax into #about: MONOLITH HOUSE & #about slide up at 1x scroll speed,
      // while the 3D model glides up slower (~0.58x) for layered architectural depth.
      exitSt = ScrollTrigger.create({
        trigger: scrollTrackRef.current,
        start: "bottom bottom",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          if (!modelLayerRef.current) return;
          const offsetPx = self.progress * window.innerHeight * 0.42;
          modelLayerRef.current.style.transform =
            offsetPx > 0.5 ? `translate3d(0, ${offsetPx.toFixed(2)}px, 0)` : "";
        },
      });
    }

    return () => {
      if (st) st.kill();
      if (exitSt) exitSt.kill();
    };
  }, []);

  // Control root Lenis state during initial assembly & open dossier modals
  useEffect(() => {
    if (!lenis) return;

    if (!isAssemblyComplete || isArchitectureOpen || isInteriorsOpen || isSpecsOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [lenis, isAssemblyComplete, isArchitectureOpen, isInteriorsOpen, isSpecsOpen]);

  // If user intentionally wheels/touches during initial assembly, hand off smoothly to Lenis scroll
  useEffect(() => {
    if (isAssemblyComplete) return;

    const unlockOnUserScroll = () => {
      completeAssemblyImmediately();
    };

    window.addEventListener("wheel", unlockOnUserScroll, { passive: true, once: true });
    window.addEventListener("touchmove", unlockOnUserScroll, { passive: true, once: true });

    return () => {
      window.removeEventListener("wheel", unlockOnUserScroll);
      window.removeEventListener("touchmove", unlockOnUserScroll);
    };
  }, [isAssemblyComplete, completeAssemblyImmediately]);

  // --------------------------------------------------------------------------
  // 3. TWO-WAY CLICK-TO-SCROLL NAVIGATION HELPERS
  // --------------------------------------------------------------------------
  const handleSelectWaypoint = useCallback(
    (waypoint: Waypoint) => {
      if (!isAssemblyComplete) {
        completeAssemblyImmediately();
      }

      if (!scrollTrackRef.current) return;

      const trackTop = scrollTrackRef.current.getBoundingClientRect().top + window.scrollY;
      const maxWalkDistance = scrollTrackRef.current.scrollHeight - window.innerHeight;
      const targetScroll = trackTop + (waypoint.id / 7.0) * maxWalkDistance;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetScroll, {
          duration: 1.35,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      } else {
        window.scrollTo({ top: targetScroll, behavior: "smooth" });
      }
    },
    [isAssemblyComplete, completeAssemblyImmediately]
  );

  // Fixed Dusk lighting reflection intensity
  const environmentIntensity = 0.24;

  // Hero text visible at start & when orbiting back to Front Exterior, fades out inside rooms
  const heroTextOpacity = !isAssemblyComplete
    ? 1
    : walkthroughProgress <= 0.6
    ? Math.max(0, 1 - walkthroughProgress / 0.45)
    : walkthroughProgress >= 6.35
    ? Math.min(1, (walkthroughProgress - 6.35) / 0.55)
    : 0;

  return (
    <div className="relative w-full bg-[#F3EFEA] text-[#181818]">
      {/* =================================================================== */}
      {/* 800VH PINNED 3D BUILDING REVEAL + 7-SPACE TOUR + RETURN TO FRONT    */}
      {/* =================================================================== */}
      <div ref={scrollTrackRef} className="relative w-full h-[800vh]">
        {/* Sticky Pinned 100vh Full-Screen 3D Stage */}
        <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-[#F3EFEA]">
          {/* =============================================================== */}
          {/* LAYER 0: SINGLE-LINE HERO TEXT BEHIND THE 3D RESIDENCE          */}
          {/* Constrained to Tailwind container; roofline tucks lower edge    */}
          {/* =============================================================== */}
          <div
            className="absolute top-[10vh] md:top-[12.5vh] left-0 right-0 z-0 pointer-events-none select-none transition-opacity duration-300"
            style={{ opacity: heroTextOpacity }}
          >
            <div className="container mx-auto px-6 flex justify-center text-center">
              <h1 className="font-serif text-[clamp(3.8rem,13vw,12rem)] leading-[0.82] font-normal tracking-[-0.02em] uppercase text-[#181818] whitespace-nowrap">
                MONOLITH HOUSE
              </h1>
            </div>
          </div>

          {/* LAYER 10: Transparent Three.js Canvas (lags gently at ~0.58x speed on exit into #about) */}
          <div ref={modelLayerRef} className="absolute inset-0 z-10 w-full h-full will-change-transform">
            <Canvas
              shadows
              dpr={[1, 2]}
              camera={{
                position: [0.1, 20, 0.1],
                fov: 38,
                near: 0.1,
                far: 100,
              }}
              gl={{
                alpha: true,
                antialias: true,
                powerPreference: "high-performance",
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.05,
              }}
              onCreated={({ gl }) => {
                gl.setClearColor(0x000000, 0);
              }}
            >
              <fog attach="fog" args={["#F3EFEA", 35, 85]} />

              <Environment preset="apartment" environmentIntensity={environmentIntensity} />
              <ContactShadows position={[0, 0.01, 0]} opacity={0.45} scale={30} blur={2.2} />

              <LightingRig
                assemblyProgress={assemblyProgress}
                timeOfDay={timeOfDay}
              />

              <CameraController
                isAssemblyComplete={isAssemblyComplete}
                assemblyProgress={assemblyProgress}
                walkthroughProgress={walkthroughProgress}
              />

              <VillaModel
                stageProgress={assemblyProgress}
                cutawayActive={cutawayActive}
                timeOfDay={timeOfDay}
              />

              <EffectComposer multisampling={4}>
                <N8AO aoRadius={0.8} intensity={1.6} distanceFalloff={0.6} quality="medium" />
                <Bloom mipmapBlur luminanceThreshold={1.1} intensity={0.3} />
                <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
              </EffectComposer>
            </Canvas>
          </div>

          {/* Minimal Skip Intro Button during initial home-building animation */}
          {!isAssemblyComplete && (
            <button
              onClick={completeAssemblyImmediately}
              className="cursor-pointer absolute bottom-6 right-6 md:right-10 z-30 px-3 py-1.5 border border-[#181818] bg-[#F3EFEA]/90 hover:bg-[#181818] text-[#181818] hover:text-[#F3EFEA] rounded-none text-[10px] tracking-[0.16em] uppercase font-medium transition-colors"
            >
              SKIP →
            </button>
          )}
        </div>
      </div>

      {/* =================================================================== */}
      {/* EDITORIAL ARCHITECTURAL WEBSITE SECTIONS BELOW 3D WALKTHROUGH       */}
      {/* =================================================================== */}
      <WebsiteSections
        onSelectWaypoint={handleSelectWaypoint}
        onOpenArchitecture={() => setIsArchitectureOpen(true)}
        onOpenInteriors={() => setIsInteriorsOpen(true)}
        onOpenSpecs={() => setIsSpecsOpen(true)}
      />

      {/* =================================================================== */}
      {/* DOSSIER MODALS (ARCHITECTURE / INTERIORS / SPECIFICATIONS)          */}
      {/* =================================================================== */}
      <ArchitectureModal
        isOpen={isArchitectureOpen}
        onClose={() => setIsArchitectureOpen(false)}
      />
      <InteriorsModal
        isOpen={isInteriorsOpen}
        onClose={() => setIsInteriorsOpen(false)}
      />
      <SpecificationsModal
        isOpen={isSpecsOpen}
        onClose={() => setIsSpecsOpen(false)}
      />
    </div>
  );
}
