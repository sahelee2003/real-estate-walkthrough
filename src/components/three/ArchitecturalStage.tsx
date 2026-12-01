"use client";

import React, { useRef, useState, useEffect, useCallback, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import { EffectComposer, N8AO, Bloom, ToneMapping } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import { STAGES, WAYPOINTS, Waypoint, StageInfo } from "@/types";
import { VillaModel } from "./VillaModel";
import { RoomNodeNav } from "@/components/ui/RoomNodeNav";
import { ColorPatchesBar } from "@/components/ui/ColorPatchesBar";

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
// Phase A: Auto-assembly camera perspectives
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
    let targetX = 14.0;
    let targetY = 7.5;
    let targetZ = 16.0;
    let lookX = 0.0;
    let lookY = 2.0;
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
      // Phase B: Continuous Scroll-Driven Walkthrough Path (7 Waypoints, 0 to 6)
      const p = Math.max(0, Math.min(6, walkthroughProgress));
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
// MAIN ARCHITECTURAL STAGE
// ============================================================================
export default function ArchitecturalStage() {
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const autoAssemblyTweenRef = useRef<gsap.core.Tween | null>(null);

  // Phase A: Auto-Assembly State
  const [assemblyProgress, setAssemblyProgress] = useState(0);
  const [isAssemblyComplete, setIsAssemblyComplete] = useState(false);
  const [assemblyStageId, setAssemblyStageId] = useState(0);

  // Phase B: Scroll-Driven Walkthrough State (7 Waypoints: 0 to 6)
  const [walkthroughProgress, setWalkthroughProgress] = useState(0);
  const [activeWaypointId, setActiveWaypointId] = useState(0);
  const [manualCutawayOverride, setManualCutawayOverride] = useState<boolean | null>(null);
  const [timeOfDay, setTimeOfDay] = useState<"dawn" | "day" | "golden" | "dusk">("golden");

  // Determine cutaway state:
  // Auto-opens when camera enters interior rooms (02 Living through 06 Study, index 1 to 5)
  // Auto-closes on exterior gardens (01 Exterior & 07 Rear Rock Garden, index 0 and 6)
  const isInteriorZone = activeWaypointId >= 1 && activeWaypointId <= 5;
  const cutawayActive = manualCutawayOverride !== null ? manualCutawayOverride : isInteriorZone;

  // --------------------------------------------------------------------------
  // 1. AUTOMATIC STRUCTURAL ASSEMBLY ON INITIAL PAGE LOAD (~4.5s)
  // --------------------------------------------------------------------------
  useEffect(() => {
    const assemblyObj = { val: 0 };

    const tween = gsap.to(assemblyObj, {
      val: 5.0,
      duration: 4.5,
      ease: "power1.inOut",
      onUpdate: () => {
        setAssemblyProgress(assemblyObj.val);
        const sId = Math.min(5, Math.floor(assemblyObj.val + 0.1));
        setAssemblyStageId(sId);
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

  // Skip assembly handler: instantly completes assembly and unlocks walkthrough
  const handleSkipAssembly = useCallback(() => {
    if (autoAssemblyTweenRef.current) {
      autoAssemblyTweenRef.current.kill();
    }
    setAssemblyProgress(5.0);
    setAssemblyStageId(5);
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
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    // Initially stop scroll until assembly completes
    lenis.stop();

    lenis.on("scroll", ScrollTrigger.update);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    let st: ScrollTrigger | null = null;

    if (scrollTrackRef.current) {
      st = ScrollTrigger.create({
        trigger: scrollTrackRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.0,
        onUpdate: (self) => {
          // Map vertical scroll progress (0.0 to 1.0) directly to 7 spaces (0.0 to 6.0)
          const rawP = self.progress * 6.0;
          setWalkthroughProgress(rawP);

          // Calculate active room index: moves 1-by-1 down the rail in exact sync
          const currentWpId = Math.min(6, Math.max(0, Math.round(rawP)));
          setActiveWaypointId((prev) => {
            if (prev !== currentWpId) {
              // Reset manual cutaway override on room change so cutaway matches space
              setManualCutawayOverride(null);
            }
            return currentWpId;
          });
        },
      });
    }

    return () => {
      if (st) st.kill();
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Refresh ScrollTrigger when assembly completes
  useEffect(() => {
    if (isAssemblyComplete) {
      if (lenisRef.current) {
        lenisRef.current.start();
      }
      setTimeout(() => {
        ScrollTrigger.refresh();
      }, 60);
    }
  }, [isAssemblyComplete]);

  // --------------------------------------------------------------------------
  // 3. TWO-WAY CLICK-TO-SCROLL SYNC: CIRCLE CLICK -> LENIS SCROLL
  // --------------------------------------------------------------------------
  const handleSelectWaypoint = useCallback((waypoint: Waypoint) => {
    setActiveWaypointId(waypoint.id);
    setManualCutawayOverride(null);

    if (!scrollTrackRef.current) return;

    // Scroll to exact progress point for this space: (index / 6) * maxScrollableHeight
    const maxScrollableHeight = scrollTrackRef.current.scrollHeight - window.innerHeight;
    const targetScroll = (waypoint.id / 6.0) * maxScrollableHeight;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetScroll, {
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    }
  }, []);

  // Toggle cutaway override manually
  const handleToggleCutaway = useCallback(() => {
    setManualCutawayOverride((prev) => (prev !== null ? !prev : !isInteriorZone));
  }, [isInteriorZone]);

  const activeWaypoint: Waypoint = WAYPOINTS[activeWaypointId] || WAYPOINTS[0];
  const assemblyStage: StageInfo = STAGES[assemblyStageId] || STAGES[0];

  // Dynamic environment reflection intensity synced with Solar Atmosphere switcher
  const environmentIntensity = useMemo(() => {
    switch (timeOfDay) {
      case "dawn":
        return 0.38;
      case "day":
        return 0.55;
      case "dusk":
        return 0.24;
      case "golden":
      default:
        return 0.45;
    }
  }, [timeOfDay]);

  return (
    <div className="relative w-full bg-[#F3EFEA] text-[#181818]">
      {/* 700vh Pinned Scroll Track for Lenis & GSAP ScrollTrigger walkthrough */}
      <div
        ref={scrollTrackRef}
        className="relative w-full h-[700vh]"
      >
        {/* Sticky Pinned 100vh Full-Screen 3D Stage */}
        <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
          {/* Three.js Canvas */}
          <div className="absolute inset-0 w-full h-full">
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
                antialias: true,
                powerPreference: "high-performance",
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.05,
              }}
            >
              <color attach="background" args={["#F3EFEA"]} />
              <fog attach="fog" args={["#F3EFEA", 30, 75]} />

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

          {/* ============================================================= */}
          {/* PHASE A OVERLAY: AUTOMATIC ASSEMBLY TYPOGRAPHY + SKIP BUTTON   */}
          {/* ============================================================= */}
          {!isAssemblyComplete && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 pointer-events-none select-none animate-in fade-in duration-300">
              <h1 className="text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.90] font-extrabold tracking-[-0.04em] uppercase text-[#181818] max-w-5xl">
                {assemblyStage.headline}
              </h1>

              {/* Progress Line */}
              <div className="w-56 h-[2px] bg-[#D8D1C7] mt-7 overflow-hidden">
                <div
                  className="h-full bg-[#181818] transition-all duration-75"
                  style={{ width: `${(assemblyProgress / 5.0) * 100}%` }}
                />
              </div>

              {/* Subtle Hairline SKIP Button */}
              <button
                onClick={handleSkipAssembly}
                className="cursor-pointer mt-7 inline-flex items-center gap-2 px-4 py-2 border border-[#181818] bg-[#F3EFEA] hover:bg-[#181818] text-[#181818] hover:text-[#F3EFEA] rounded-none text-[10px] tracking-[0.18em] uppercase font-semibold transition-colors pointer-events-auto"
              >
                <span>SKIP ASSEMBLY</span>
                <span>→</span>
              </button>
            </div>
          )}

          {/* ============================================================= */}
          {/* PHASE B TOP MINIMAL HEADER: CURRENT ROOM NAME & SPECS          */}
          {/* (DM Sans, non-blocking, visible during scroll walkthrough)    */}
          {/* ============================================================= */}
          {isAssemblyComplete && (
            <div className="fixed top-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center text-center pointer-events-none select-none animate-in fade-in duration-200">
              <div className="flex items-center gap-3 bg-[#F3EFEA]/90 backdrop-blur-xs border border-[#D8D1C7] px-4 py-2">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#888278] border-r border-[#D8D1C7] pr-3">
                  SPACE {activeWaypoint.index} / 07
                </span>
                <span className="text-[12px] font-medium tracking-[0.12em] uppercase text-[#181818]">
                  {activeWaypoint.title}
                </span>
                <span className="text-[10px] text-[#5C5852] hidden sm:inline border-l border-[#D8D1C7] pl-3">
                  {activeWaypoint.dimensions}
                </span>
              </div>
            </div>
          )}

          {/* ============================================================= */}
          {/* RIGHT-SIDE VERTICAL CIRCULAR ICON NAVIGATION RAIL              */}
          {/* Flat borders, 36px circular icons, two-way scroll sync        */}
          {/* ============================================================= */}
          {isAssemblyComplete && (
            <RoomNodeNav
              activeWaypointId={activeWaypointId}
              cutawayActive={cutawayActive}
              onSelectWaypoint={handleSelectWaypoint}
              onToggleCutaway={handleToggleCutaway}
            />
          )}

          {/* Bottom Horizontal Solar Color Patches Bar (Square Swatches) */}
          <ColorPatchesBar
            timeOfDay={timeOfDay}
            onSelectTimeOfDay={setTimeOfDay}
          />
        </div>
      </div>
    </div>
  );
}
