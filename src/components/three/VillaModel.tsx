"use client";

import React, { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { RectAreaLightUniformsLib } from "three/examples/jsm/lights/RectAreaLightUniformsLib.js";
import {
  createConcreteTextures,
  createPlasterTextures,
  createWoodTextures,
  createLinenTextures,
  createBrushedMetalTextures,
  createGrassTextures,
  createSoilMulchTextures,
  createStoneTextures,
  createTravertineTextures,
} from "@/utils/proceduralTextures";
import { WorldUVBox, ArchitecturalWallPanel } from "./WorldUVBox";
import {
  createPlumpPillowGeometry,
  createDrapedDuvetGeometry,
  createFoldedThrowBlanketGeometry,
  createSculptedCushionGeometry,
  createBolsterPillowGeometry,
  createCurvedDiningSeatGeometry,
  createCurvedDiningBackrestGeometry,
  createContouredStoolSeatGeometry,
  createLatheVaseGeometry,
} from "@/utils/organicGeometry";
import {
  SculptedTree,
  LeafyShrub,
  JaggedBoulder,
  LawnGrassBed,
} from "./OrganicNature";
import {
  VaseWithBranches,
  CeramicBowl,
  BookStack,
  ShelfBookRow,
  FramedCanvasArt,
} from "./SculptedDecor";

interface VillaModelProps {
  stageProgress: number; // 0.0 to 5.0
  cutawayActive?: boolean;
  timeOfDay?: "dawn" | "day" | "golden" | "dusk";
}

export function VillaModel({
  stageProgress,
  cutawayActive = false,
  timeOfDay = "golden",
}: VillaModelProps) {
  // Animated group refs
  const floorplanGroupRef = useRef<THREE.Group>(null);
  const structuralGroupRef = useRef<THREE.Group>(null);
  const facadeGroupRef = useRef<THREE.Group>(null);
  const cutawayWallGroupRef = useRef<THREE.Group>(null);
  const interiorGroupRef = useRef<THREE.Group>(null);
  const exteriorGroupRef = useRef<THREE.Group>(null);
  const waterMeshRef = useRef<THREE.Mesh>(null);

  // Initialize RectAreaLight LTC lookup textures once on client
  useEffect(() => {
    RectAreaLightUniformsLib.init();
  }, []);

  // Procedural PBR Textures generated via Canvas (world-UV ready [1,1] repeat where WorldUVBox scales meters)
  const concreteTextures = useMemo(() => createConcreteTextures([1, 1]), []);
  const plasterTextures = useMemo(() => createPlasterTextures([1, 1]), []);
  const cedarTextures = useMemo(() => createWoodTextures("cedar", [1, 1]), []);
  const oakTextures = useMemo(() => createWoodTextures("oak", [1, 1]), []);
  const walnutTextures = useMemo(() => createWoodTextures("walnut", [1, 1]), []);
  const linenTextures = useMemo(() => createLinenTextures([6, 6]), []);
  const brushedMetalTextures = useMemo(() => createBrushedMetalTextures([2, 2]), []);
  const grassTextures = useMemo(() => createGrassTextures([4, 4]), []);
  const soilMulchTextures = useMemo(() => createSoilMulchTextures([5, 5]), []);
  const stoneTextures = useMemo(() => createStoneTextures([2, 2]), []);
  const plinthStoneTextures = useMemo(() => createStoneTextures([6, 6]), []);
  const travertineTextures = useMemo(() => createTravertineTextures(), []);

  // Precomputed sculpted BufferGeometries for soft furniture & organic seating
  const organicGeos = useMemo(() => {
    return {
      sofaSeatCushion: createSculptedCushionGeometry(1.06, 0.20, 0.96, 0.036, 0.012),
      sofaChaiseCushion: createSculptedCushionGeometry(0.92, 0.20, 1.48, 0.036, 0.012),
      sofaBackCushion: createSculptedCushionGeometry(0.96, 0.44, 0.18, 0.032, 0.012),
      sofaArmCushion: createSculptedCushionGeometry(0.22, 0.36, 0.98, 0.024, 0.01),
      sofaThrowPillow: createPlumpPillowGeometry(0.48, 0.15, 0.42),
      sofaBolster: createBolsterPillowGeometry(0.085, 0.56),
      bedPillowBack: createPlumpPillowGeometry(0.76, 0.18, 0.46),
      bedPillowFront: createPlumpPillowGeometry(0.62, 0.15, 0.38),
      bedDuvet: createDrapedDuvetGeometry(2.44, 0.05, 1.76, 0.24),
      bedThrowBlanket: createFoldedThrowBlanketGeometry(2.46, 0.036, 0.64, 0.22),
      studyChairSeat: createSculptedCushionGeometry(0.76, 0.16, 0.74, 0.036, 0.012),
      studyChairBack: createSculptedCushionGeometry(0.74, 0.48, 0.15, 0.032, 0.012),
      studyChairBolster: createBolsterPillowGeometry(0.075, 0.54),
      diningSeat: createCurvedDiningSeatGeometry(0.48, 0.046, 0.44),
      diningBackrest: createCurvedDiningBackrestGeometry(0.50, 0.30, 0.036),
      barStoolSeat: createContouredStoolSeatGeometry(0.22),
      lampBase: createLatheVaseGeometry("amphora", 0.38),
    };
  }, []);

  const duskGlowBoost = timeOfDay === "dusk" ? 1.45 : timeOfDay === "dawn" ? 1.15 : 1.0;

  // Photorealistic Architectural Materials
  const materials = useMemo(() => {
    return {
      limestonePlinth: new THREE.MeshStandardMaterial({
        color: "#E4DDD3",
        map: plinthStoneTextures.map,
        bumpMap: plinthStoneTextures.bumpMap,
        bumpScale: 0.012,
        roughnessMap: plinthStoneTextures.roughnessMap,
        roughness: 0.96,
        metalness: 0.02,
      }),
      concrete: new THREE.MeshStandardMaterial({
        color: "#D3CDC3",
        map: concreteTextures.map,
        bumpMap: concreteTextures.bumpMap,
        bumpScale: 0.008,
        roughnessMap: concreteTextures.roughnessMap,
        roughness: 1.0, // Driven by concrete roughnessMap (0.78 - 0.94)
        metalness: 0.02,
      }),
      interiorPlaster: new THREE.MeshStandardMaterial({
        color: "#F0EAE0",
        map: plasterTextures.map,
        bumpMap: plasterTextures.bumpMap,
        bumpScale: 0.008,
        roughnessMap: plasterTextures.roughnessMap,
        roughness: 1.0, // Driven by plaster roughnessMap (0.78 - 0.92)
        metalness: 0.01,
      }),
      shadowReveal: new THREE.MeshStandardMaterial({
        color: "#1B1917",
        roughness: 0.92,
        metalness: 0.15,
      }),
      concreteDark: new THREE.MeshStandardMaterial({
        color: "#5D5852",
        map: concreteTextures.map,
        bumpMap: concreteTextures.bumpMap,
        bumpScale: 0.008,
        roughnessMap: concreteTextures.roughnessMap,
        roughness: 1.0,
        metalness: 0.04,
      }),
      darkSlate: new THREE.MeshStandardMaterial({
        color: "#2A3134",
        map: stoneTextures.map,
        bumpMap: stoneTextures.bumpMap,
        bumpScale: 0.015,
        roughness: 0.65,
        metalness: 0.08,
      }),
      timberLouver: new THREE.MeshStandardMaterial({
        color: "#FFFFFF",
        map: cedarTextures.map,
        bumpMap: cedarTextures.bumpMap,
        bumpScale: 0.014,
        roughnessMap: cedarTextures.roughnessMap,
        roughness: 1.0, // Satin ~0.42
        metalness: 0.03,
      }),
      oakInterior: new THREE.MeshStandardMaterial({
        color: "#FFFFFF",
        map: oakTextures.map,
        bumpMap: oakTextures.bumpMap,
        bumpScale: 0.012,
        roughnessMap: oakTextures.roughnessMap,
        roughness: 1.0, // Satin ~0.42
        metalness: 0.03,
      }),
      walnutWood: new THREE.MeshStandardMaterial({
        color: "#FFFFFF",
        map: walnutTextures.map,
        bumpMap: walnutTextures.bumpMap,
        bumpScale: 0.012,
        roughnessMap: walnutTextures.roughnessMap,
        roughness: 1.0, // Satin ~0.42
        metalness: 0.04,
      }),
      steelStringer: new THREE.MeshStandardMaterial({
        color: "#323234",
        map: brushedMetalTextures.map,
        bumpMap: brushedMetalTextures.bumpMap,
        bumpScale: 0.012,
        roughnessMap: brushedMetalTextures.roughnessMap,
        roughness: 1.0, // Centered at ~0.25 brushed anodized finish
        metalness: 0.85,
      }),
      darkSteel: new THREE.MeshStandardMaterial({
        color: "#2C2B2A",
        map: brushedMetalTextures.map,
        bumpMap: brushedMetalTextures.bumpMap,
        bumpScale: 0.01,
        roughnessMap: brushedMetalTextures.roughnessMap,
        roughness: 1.0,
        metalness: 0.85,
      }),
      bronzeFrame: new THREE.MeshStandardMaterial({
        color: "#3B3733",
        map: brushedMetalTextures.map,
        bumpMap: brushedMetalTextures.bumpMap,
        bumpScale: 0.012,
        roughnessMap: brushedMetalTextures.roughnessMap,
        roughness: 1.0, // ~0.25 brushed anodized bronze/aluminum
        metalness: 0.85,
      }),
      glass: new THREE.MeshPhysicalMaterial({
        color: "#E4ECEE",
        transparent: false,
        roughness: 0.05,
        metalness: 0.04,
        transmission: 0.90,
        ior: 1.5,
        thickness: 0.06,
        reflectivity: 0.9,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        envMapIntensity: 1.25,
      }),
      poolWater: new THREE.MeshPhysicalMaterial({
        color: "#1B262B",
        roughness: 0.05,
        metalness: 0.08,
        reflectivity: 0.95,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        transmission: 0.22,
        ior: 1.333,
        transparent: true,
        opacity: 0.92,
        envMapIntensity: 1.35,
      }),
      travertine: new THREE.MeshStandardMaterial({
        color: "#F2ECE3",
        map: travertineTextures.map,
        bumpMap: travertineTextures.bumpMap,
        bumpScale: 0.04,
        roughnessMap: travertineTextures.roughnessMap,
        roughness: 0.95,
        metalness: 0.02,
      }),
      linenFabric: new THREE.MeshStandardMaterial({
        color: "#E0D9CE",
        map: linenTextures.map,
        bumpMap: linenTextures.bumpMap,
        bumpScale: 0.025,
        roughnessMap: linenTextures.roughnessMap,
        roughness: 1.0, // High matte textile weave (0.88 - 0.98)
        metalness: 0.0,
      }),
      linenCharcoal: new THREE.MeshStandardMaterial({
        color: "#3B3835",
        map: linenTextures.map,
        bumpMap: linenTextures.bumpMap,
        bumpScale: 0.025,
        roughnessMap: linenTextures.roughnessMap,
        roughness: 1.0,
        metalness: 0.0,
      }),
      quartzIsland: new THREE.MeshStandardMaterial({
        color: "#ECE6DD",
        map: stoneTextures.map,
        bumpMap: stoneTextures.bumpMap,
        bumpScale: 0.012,
        roughness: 0.24,
        metalness: 0.04,
        envMapIntensity: 0.85,
      }),
      blueprintLines: new THREE.MeshBasicMaterial({
        color: "#282624",
        transparent: true,
        opacity: 0.85,
      }),
      foliageDark: new THREE.MeshStandardMaterial({
        color: "#4A5B3E",
        bumpMap: grassTextures.bumpMap,
        bumpScale: 0.02,
        roughness: 0.86,
      }),
      foliageLight: new THREE.MeshStandardMaterial({
        color: "#5E7050",
        bumpMap: grassTextures.bumpMap,
        bumpScale: 0.02,
        roughness: 0.86,
      }),
      treeTrunk: new THREE.MeshStandardMaterial({
        color: "#463B30",
        map: walnutTextures.map,
        bumpMap: walnutTextures.bumpMap,
        bumpScale: 0.05,
        roughness: 0.92,
      }),
      artworkCanvas: new THREE.MeshStandardMaterial({
        color: "#EAE4DC",
        map: linenTextures.map,
        bumpMap: linenTextures.bumpMap,
        bumpScale: 0.015,
        roughness: 0.92,
      }),
      artworkInk: new THREE.MeshStandardMaterial({
        color: "#201F1E",
        roughness: 0.85,
      }),
      basaltGravel: new THREE.MeshStandardMaterial({
        color: "#D5D2CE",
        map: soilMulchTextures.map,
        bumpMap: soilMulchTextures.bumpMap,
        bumpScale: 0.09,
        roughnessMap: soilMulchTextures.roughnessMap,
        roughness: 1.0,
        metalness: 0.03,
      }),
      lawnTurf: new THREE.MeshStandardMaterial({
        color: "#FFFFFF",
        map: grassTextures.map,
        bumpMap: grassTextures.bumpMap,
        bumpScale: 0.05,
        roughnessMap: grassTextures.roughnessMap,
        roughness: 1.0,
        metalness: 0.01,
      }),
      limestoneEdging: new THREE.MeshStandardMaterial({
        color: "#E4DDD3",
        map: stoneTextures.map,
        bumpMap: stoneTextures.bumpMap,
        bumpScale: 0.02,
        roughnessMap: stoneTextures.roughnessMap,
        roughness: 0.92,
        metalness: 0.02,
      }),
      boulderStone1: new THREE.MeshStandardMaterial({
        color: "#9A958E",
        map: stoneTextures.map,
        bumpMap: stoneTextures.bumpMap,
        bumpScale: 0.065,
        roughnessMap: stoneTextures.roughnessMap,
        roughness: 0.96,
      }),
      boulderStone2: new THREE.MeshStandardMaterial({
        color: "#B0ABA2",
        map: stoneTextures.map,
        bumpMap: stoneTextures.bumpMap,
        bumpScale: 0.055,
        roughnessMap: stoneTextures.roughnessMap,
        roughness: 0.94,
      }),
      agaveBladeDark: new THREE.MeshStandardMaterial({
        color: "#4B6858",
        roughness: 0.72,
      }),
      agaveBladeLight: new THREE.MeshStandardMaterial({
        color: "#607D6C",
        roughness: 0.75,
      }),
      bushMoss: new THREE.MeshStandardMaterial({
        color: "#586D45",
        bumpMap: grassTextures.bumpMap,
        bumpScale: 0.025,
        roughness: 0.88,
      }),
      bushOlive: new THREE.MeshStandardMaterial({
        color: "#6C8054",
        bumpMap: grassTextures.bumpMap,
        bumpScale: 0.025,
        roughness: 0.88,
      }),
      cypressFoliage: new THREE.MeshStandardMaterial({
        color: "#364A2F",
        bumpMap: grassTextures.bumpMap,
        bumpScale: 0.03,
        roughness: 0.88,
      }),
    };
  }, [
    concreteTextures,
    plasterTextures,
    cedarTextures,
    oakTextures,
    walnutTextures,
    linenTextures,
    brushedMetalTextures,
    grassTextures,
    soilMulchTextures,
    stoneTextures,
    plinthStoneTextures,
    travertineTextures,
  ]);

  // Frame animation loop lerping each architectural stage
  useFrame((state, delta) => {
    const p = stageProgress;
    const lerpSpeed = Math.min(delta * 5.0, 0.25);

    // 1. Floorplan Blueprint Lines: full opacity at stage 0, subtle later
    if (floorplanGroupRef.current) {
      const targetOpacity = p < 0.8 ? 0.95 : p < 1.8 ? 0.4 : 0.12;
      floorplanGroupRef.current.traverse((child) => {
        if (child instanceof THREE.Mesh && child.userData.isBlueprintLine) {
          const mat = child.material as THREE.MeshBasicMaterial;
          mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity, lerpSpeed);
        }
      });
    }

    // 2. Structural Concrete: scale.y grows up during stage 0 -> 1
    if (structuralGroupRef.current) {
      const targetScaleY = p < 0.2 ? 0.001 : p < 1.2 ? Math.min(1.0, (p - 0.2) / 0.8) : 1.0;
      structuralGroupRef.current.scale.y = THREE.MathUtils.lerp(
        structuralGroupRef.current.scale.y,
        targetScaleY,
        lerpSpeed
      );
    }

    // 3. Facade Louvers & Glass: slides into place during stage 1 -> 2
    if (facadeGroupRef.current) {
      const targetScaleY = p < 1.2 ? 0.001 : p < 2.0 ? (p - 1.2) / 0.8 : 1.0;
      const targetPosY = p < 1.2 ? 4.0 : p < 2.0 ? (1.0 - (p - 1.2) / 0.8) * 4.0 : 0.0;
      facadeGroupRef.current.scale.y = THREE.MathUtils.lerp(
        facadeGroupRef.current.scale.y,
        Math.max(0.001, targetScaleY),
        lerpSpeed
      );
      facadeGroupRef.current.position.y = THREE.MathUtils.lerp(
        facadeGroupRef.current.position.y,
        targetPosY,
        lerpSpeed
      );
    }

    // 4. Cutaway Wall: CLEAN HIDE when retracted (NO FLOATING ARTIFACTS UNDER PLINTH)
    if (cutawayWallGroupRef.current) {
      const isRetracted = cutawayActive || (p >= 2.7 && p <= 4.4);
      if (isRetracted) {
        cutawayWallGroupRef.current.visible = false;
        cutawayWallGroupRef.current.position.y = 0;
      } else {
        cutawayWallGroupRef.current.visible = true;
        cutawayWallGroupRef.current.position.y = 0;
      }
    }

    // 5. Furnished Interior: appears at stage 2+ and stays fully visible
    if (interiorGroupRef.current) {
      const targetInteriorScale = p < 1.8 ? 0.001 : p < 2.5 ? (p - 1.8) / 0.7 : 1.0;
      interiorGroupRef.current.scale.y = THREE.MathUtils.lerp(
        interiorGroupRef.current.scale.y,
        Math.max(0.001, targetInteriorScale),
        lerpSpeed
      );
    }

    // 6. Exterior Landscape (terrace, pool, trees): rises during stage 4 -> 5
    if (exteriorGroupRef.current) {
      const targetExtScale = p < 3.8 ? 0.001 : p < 5.0 ? (p - 3.8) / 1.2 : 1.0;
      exteriorGroupRef.current.scale.y = THREE.MathUtils.lerp(
        exteriorGroupRef.current.scale.y,
        Math.max(0.001, targetExtScale),
        lerpSpeed
      );
    }

    // Water gentle surface shimmer
    if (waterMeshRef.current) {
      const t = state.clock.getElapsedTime();
      waterMeshRef.current.position.y = 0.06 + Math.sin(t * 1.5) * 0.006;
    }
  });

  // Helper renderer for crisp agave rosettes
  const renderAgave = (key: string, pos: [number, number, number], scale = 1.0, dark = false) => (
    <group key={key} position={pos} scale={scale}>
      {Array.from({ length: 14 }).map((_, bIdx) => {
        const yaw = (bIdx / 14) * Math.PI * 2 + (bIdx % 2 ? 0.16 : 0);
        const pitch = bIdx % 3 === 0 ? 0.74 : bIdx % 3 === 1 ? 0.52 : 0.32;
        const bladeLen = bIdx % 3 === 0 ? 0.44 : bIdx % 3 === 1 ? 0.36 : 0.26;
        return (
          <group key={`ag-blade-${bIdx}`} rotation={[0, yaw, 0]}>
            <group rotation={[pitch, 0, 0]}>
              <mesh position={[0, bladeLen / 2, 0]} castShadow material={dark ? materials.agaveBladeDark : materials.agaveBladeLight}>
                <coneGeometry args={[0.032, bladeLen, 5]} />
              </mesh>
            </group>
          </group>
        );
      })}
    </group>
  );

  return (
    <group position={[0, 0, 0]}>
      {/* ================================================================= */}
      {/* 0. SOLID ARCHITECTURAL PLINTH & PERIMETER CURBS (GROUNDING BASE)  */}
      {/* ================================================================= */}
      <group position={[0, 0, 0]}>
        {/* Monolithic 0.6m thick Chamfered Limestone Plinth */}
        <RoundedBox
          args={[22.4, 0.6, 21.0]}
          radius={0.025}
          smoothness={3}
          position={[0, -0.3, 0]}
          receiveShadow
          material={materials.limestonePlinth}
        />

        {/* Crisp Perimeter Curb Walls Framing the Site (World-Scale UVs) */}
        <WorldUVBox args={[22.4, 0.16, 0.25]} tileSize={2.4} position={[0, 0.08, 10.4]} receiveShadow material={materials.concrete} />
        <WorldUVBox args={[22.4, 0.16, 0.25]} tileSize={2.4} position={[0, 0.08, -10.4]} receiveShadow material={materials.concrete} />
        <WorldUVBox args={[0.25, 0.16, 21.0]} tileSize={2.4} position={[-11.1, 0.08, 0]} receiveShadow material={materials.concrete} />
        <WorldUVBox args={[0.25, 0.16, 21.0]} tileSize={2.4} position={[11.1, 0.08, 0]} receiveShadow material={materials.concrete} />
      </group>

      {/* ================================================================= */}
      {/* 1. 2D ARCHITECTURAL FLOORPLAN BLUEPRINT LINES (STAGE 01)        */}
      {/* ================================================================= */}
      <group ref={floorplanGroupRef} position={[0, 0.015, 0]}>
        <mesh position={[0, 0, -0.8]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[18.4, 9.4]} />
          <meshBasicMaterial color="#EAE4DC" transparent opacity={0.6} />
        </mesh>

        {[
          { pos: [0, 0, 3.9], size: [18.4, 0.04] },
          { pos: [0, 0, -5.5], size: [18.4, 0.04] },
          { pos: [-9.2, 0, -0.8], size: [0.04, 9.4] },
          { pos: [9.2, 0, -0.8], size: [0.04, 9.4] },
          { pos: [-0.5, 0, -0.8], size: [0.03, 9.4] },
          { pos: [1.5, 0, -0.8], size: [0.03, 9.4] },
          { pos: [5.2, 0, -1.0], size: [0.03, 7.0] },
          { pos: [-8.0, 0, -0.8], size: [0.02, 10.0] },
          { pos: [-4.0, 0, -0.8], size: [0.02, 10.0] },
          { pos: [4.0, 0, -0.8], size: [0.02, 10.0] },
          { pos: [8.0, 0, -0.8], size: [0.02, 10.0] },
        ].map((line, idx) => (
          <mesh
            key={`fp-line-${idx}`}
            position={line.pos as [number, number, number]}
            rotation={[-Math.PI / 2, 0, 0]}
            userData={{ isBlueprintLine: true }}
            material={materials.blueprintLines}
          >
            <planeGeometry args={line.size as [number, number]} />
          </mesh>
        ))}
      </group>

      {/* ================================================================= */}
      {/* 2. CONCRETE COLUMNS, SLABS & STRUCTURAL WALLS (STAGE 02)         */}
      {/* REAL OPEN STAIRWELL VOID IN SECOND-FLOOR SLAB & CONTINUOUS ROOF  */}
      {/* ================================================================= */}
      <group ref={structuralGroupRef}>
        {/* Main Ground Floor Concrete Slab (Top surface at Y = 0.30, World-UV) */}
        <WorldUVBox args={[18.4, 0.3, 9.4]} tileSize={2.4} position={[0, 0.15, -0.8]} receiveShadow castShadow material={materials.concrete} />

        {/* Upper Floor West Slab: ends at X = -0.5 (leaving open void between -0.5 and +1.5) */}
        <WorldUVBox args={[8.7, 0.3, 9.4]} tileSize={2.4} uvOffset={[0.1, 0]} position={[-4.85, 3.65, -0.8]} receiveShadow castShadow material={materials.concrete} />
        {/* Upper Floor East Slab: starts at X = +1.5 */}
        <WorldUVBox args={[7.5, 0.3, 9.4]} tileSize={2.4} uvOffset={[0.35, 0]} position={[5.25, 3.65, -0.8]} receiveShadow castShadow material={materials.concrete} />
        {/* Upper Floor Landing Bridge Slab: connects rear at Z = -3.8 (top at Y = 3.80) */}
        <WorldUVBox args={[2.0, 0.3, 2.6]} tileSize={2.4} position={[0.5, 3.65, -3.8]} receiveShadow castShadow material={materials.concrete} />

        {/* Frameless Glass Guardrail around the 2nd Floor Stairwell Opening */}
        {/* West void edge guardrail */}
        <mesh position={[-0.5, 4.3, 0.5]} material={materials.glass}>
          <boxGeometry args={[0.03, 1.0, 6.0]} />
        </mesh>
        <mesh position={[-0.5, 4.8, 0.5]} material={materials.bronzeFrame}>
          <boxGeometry args={[0.05, 0.04, 6.0]} />
        </mesh>
        {/* East void edge guardrail */}
        <mesh position={[1.5, 4.3, 0.5]} material={materials.glass}>
          <boxGeometry args={[0.03, 1.0, 6.0]} />
        </mesh>
        <mesh position={[1.5, 4.8, 0.5]} material={materials.bronzeFrame}>
          <boxGeometry args={[0.05, 0.04, 6.0]} />
        </mesh>
        {/* Guardrail returns around the upper landing opening */}
        <mesh position={[-0.3, 4.3, -2.5]} material={materials.glass}>
          <boxGeometry args={[0.4, 1.0, 0.03]} />
        </mesh>
        <mesh position={[-0.3, 4.8, -2.5]} material={materials.bronzeFrame}>
          <boxGeometry args={[0.4, 0.04, 0.05]} />
        </mesh>
        <mesh position={[1.3, 4.3, -2.5]} material={materials.glass}>
          <boxGeometry args={[0.4, 1.0, 0.03]} />
        </mesh>
        <mesh position={[1.3, 4.8, -2.5]} material={materials.bronzeFrame}>
          <boxGeometry args={[0.4, 0.04, 0.05]} />
        </mesh>

        {/* Continuous Solid Roof Slab Overhang with central skylight aperture */}
        <WorldUVBox args={[9.4, 0.3, 10.4]} tileSize={2.4} position={[-4.8, 7.15, -0.4]} receiveShadow castShadow material={materials.concrete} />
        <WorldUVBox args={[9.0, 0.3, 10.4]} tileSize={2.4} uvOffset={[0.4, 0]} position={[5.0, 7.15, -0.4]} receiveShadow castShadow material={materials.concrete} />
        <WorldUVBox args={[2.2, 0.3, 2.2]} tileSize={2.4} position={[0.5, 7.15, -4.5]} receiveShadow castShadow material={materials.concrete} />
        <WorldUVBox args={[2.2, 0.3, 2.2]} tileSize={2.4} position={[0.5, 7.15, 3.7]} receiveShadow castShadow material={materials.concrete} />

        {/* Structural Pilotis / Columns (Grid of 10 architectural columns with 1:1 world-UV density) */}
        {[
          [-8.6, -4.8],
          [-4.6, -4.8],
          [0.8, -4.8],
          [4.8, -4.8],
          [8.6, -4.8],
          [-8.6, 3.3],
          [-4.6, 3.3],
          [0.8, 3.3],
          [4.8, 3.3],
          [8.6, 3.3],
        ].map(([x, z], idx) => (
          <WorldUVBox
            key={`col-${idx}`}
            args={[0.38, 6.7, 0.38]}
            tileSize={2.4}
            uvOffset={[idx * 0.27, (idx % 3) * 0.19]}
            position={[x, 3.65, z]}
            receiveShadow
            castShadow
            material={materials.concrete}
          />
        ))}

        {/* Structural Rear Concrete Shear Walls (World-UV) */}
        <WorldUVBox args={[8.8, 6.7, 0.3]} tileSize={2.4} position={[-4.8, 3.65, -5.3]} receiveShadow castShadow material={materials.concrete} />
        <WorldUVBox args={[8.4, 6.7, 0.3]} tileSize={2.4} uvOffset={[0.33, 0]} position={[5.0, 3.65, -5.3]} receiveShadow castShadow material={materials.concrete} />
        <WorldUVBox args={[2.0, 6.7, 0.3]} tileSize={2.4} uvOffset={[0.66, 0]} position={[0.5, 3.65, -5.3]} receiveShadow castShadow material={materials.concrete} />

        {/* West Side Shear Wall (Solid brutalist concrete flank, World-UV) */}
        <WorldUVBox args={[0.3, 6.7, 9.4]} tileSize={2.4} position={[-9.0, 3.65, -0.8]} receiveShadow castShadow material={materials.concrete} />

        {/* East Side Wall with Vertical Slot Openings (World-UV) */}
        <WorldUVBox args={[0.3, 6.7, 5.6]} tileSize={2.4} position={[9.0, 3.65, -2.5]} receiveShadow castShadow material={materials.concrete} />
        <WorldUVBox args={[0.3, 6.7, 2.2]} tileSize={2.4} uvOffset={[0.4, 0]} position={[9.0, 3.65, 2.4]} receiveShadow castShadow material={materials.concrete} />
      </group>

      {/* ================================================================= */}
      {/* 3. TIMBER LOUVERS & ARCHITECTURAL GLASS FACADE (STAGE 03)        */}
      {/* OPEN LIVING ROOM GLASS & REDUCED BRISE-SOLEIL TIMBER LOUVERS     */}
      {/* ================================================================= */}
      <group ref={facadeGroupRef}>
        {/* Left Upper Bay: Master Suite Cedar Brise-Soleil (8 vertical fins, World-UV grain) */}
        {Array.from({ length: 8 }).map((_, i) => (
          <WorldUVBox
            key={`louver-left-${i}`}
            args={[0.06, 3.1, 0.18]}
            tileSize={1.4}
            uvOffset={[i * 0.19, 0.1]}
            position={[-8.6 + i * 0.42, 5.4, 3.75]}
            receiveShadow
            castShadow
            material={materials.timberLouver}
          />
        ))}

        {/* Far-Right Bay: Study Corner Cedar Brise-Soleil (6 vertical fins, World-UV grain) */}
        {Array.from({ length: 6 }).map((_, i) => (
          <WorldUVBox
            key={`louver-right-${i}`}
            args={[0.06, 3.1, 0.18]}
            tileSize={1.4}
            uvOffset={[i * 0.23, 0.25]}
            position={[6.4 + i * 0.42, 5.4, 3.75]}
            receiveShadow
            castShadow
            material={materials.timberLouver}
          />
        ))}

        {/* OPEN BOTTOM-LEFT LIVING ROOM: Floor-to-Ceiling Clear Glass Curtain with Bronze Mullions */}
        <mesh position={[-4.6, 1.9, 3.4]} material={materials.glass}>
          <boxGeometry args={[7.8, 3.2, 0.05]} />
        </mesh>
        {[-8.4, -6.0, -3.2, -0.8].map((x, i) => (
          <mesh key={`mullion-liv-${i}`} position={[x, 1.9, 3.42]} material={materials.bronzeFrame}>
            <boxGeometry args={[0.05, 3.2, 0.05]} />
          </mesh>
        ))}

        {/* OPEN UPPER-RIGHT STUDY: Floor-to-Ceiling Clear Glass Curtain with Bronze Mullions */}
        <mesh position={[3.6, 5.4, 3.4]} material={materials.glass}>
          <boxGeometry args={[5.4, 3.0, 0.05]} />
        </mesh>
        {[1.2, 3.8, 6.2].map((x, i) => (
          <mesh key={`bronze-frame-${i}`} position={[x, 5.4, 3.42]} material={materials.bronzeFrame}>
            <boxGeometry args={[0.05, 3.0, 0.05]} />
          </mesh>
        ))}

        {/* Ground Floor East Dining Window Wall */}
        <mesh position={[5.0, 1.9, 3.4]} material={materials.glass}>
          <boxGeometry args={[7.0, 3.2, 0.05]} />
        </mesh>
        {[1.4, 4.8, 8.4].map((x, i) => (
          <mesh key={`mullion-din-${i}`} position={[x, 1.9, 3.42]} material={materials.bronzeFrame}>
            <boxGeometry args={[0.05, 3.2, 0.05]} />
          </mesh>
        ))}

        {/* Central Lightwell Skylight Glass Plane */}
        <mesh position={[0.5, 7.3, -0.4]} material={materials.glass}>
          <boxGeometry args={[2.0, 0.05, 6.0]} />
        </mesh>

        {/* Roof Bronze Coping Fascia Edge */}
        <mesh position={[0, 7.28, 4.85]} receiveShadow material={materials.bronzeFrame}>
          <boxGeometry args={[19.2, 0.12, 0.1]} />
        </mesh>
        <mesh position={[0, 7.28, -5.65]} receiveShadow material={materials.bronzeFrame}>
          <boxGeometry args={[19.2, 0.12, 0.1]} />
        </mesh>
      </group>

      {/* ================================================================= */}
      {/* 4. FRONT CUTAWAY WALL (HIDES CLEANLY WITH NO NEGATIVE Y DRIFT)   */}
      {/* ================================================================= */}
      <group ref={cutawayWallGroupRef}>
        <WorldUVBox
          args={[8.4, 0.8, 0.2]}
          tileSize={2.4}
          position={[-4.6, 4.2, 3.5]}
          receiveShadow
          castShadow
          material={materials.concrete}
        />
      </group>

      {/* ================================================================= */}
      {/* 5. FURNISHED INTERIOR ROOMS (ZERO FLOATING FURNITURE)             */}
      {/* ================================================================= */}
      <group ref={interiorGroupRef}>
        {/* --- INTERIOR ARCHITECTURAL PLASTER LININGS & SHADOW-GAP REVEALS --- */}
        {/* Living Pavilion (West & Rear Ground Floor Walls, Y = 0.30 to 3.50) */}
        <ArchitecturalWallPanel
          floorCenter={[-8.85, 0.30, -0.8]}
          height={3.20}
          length={8.6}
          axis="z"
          inwardDir={1}
          plasterMaterial={materials.interiorPlaster}
          revealMaterial={materials.shadowReveal}
          trimMaterial={materials.bronzeFrame}
          uvOffset={[0.1, 0]}
        />
        <ArchitecturalWallPanel
          floorCenter={[-4.6, 0.30, -5.15]}
          height={3.20}
          length={8.1}
          axis="x"
          inwardDir={1}
          plasterMaterial={materials.interiorPlaster}
          revealMaterial={materials.shadowReveal}
          trimMaterial={materials.bronzeFrame}
          uvOffset={[0.35, 0.1]}
        />

        {/* Kitchen & Dining (Rear & East Ground Floor Walls, Y = 0.30 to 3.50) */}
        <ArchitecturalWallPanel
          floorCenter={[5.1, 0.30, -5.15]}
          height={3.20}
          length={7.3}
          axis="x"
          inwardDir={1}
          plasterMaterial={materials.interiorPlaster}
          revealMaterial={materials.shadowReveal}
          trimMaterial={materials.bronzeFrame}
          uvOffset={[0.6, 0.2]}
        />
        <ArchitecturalWallPanel
          floorCenter={[8.85, 0.30, -2.5]}
          height={3.20}
          length={5.0}
          axis="z"
          inwardDir={-1}
          plasterMaterial={materials.interiorPlaster}
          revealMaterial={materials.shadowReveal}
          trimMaterial={materials.bronzeFrame}
          uvOffset={[0.2, 0.15]}
        />
        <ArchitecturalWallPanel
          floorCenter={[8.85, 0.30, 2.35]}
          height={3.20}
          length={1.8}
          axis="z"
          inwardDir={-1}
          plasterMaterial={materials.interiorPlaster}
          revealMaterial={materials.shadowReveal}
          trimMaterial={materials.bronzeFrame}
          uvOffset={[0.5, 0.05]}
        />

        {/* Master Suite (West & Rear Upper Floor Walls, Y = 3.80 to 7.00) */}
        <ArchitecturalWallPanel
          floorCenter={[-8.85, 3.80, -0.8]}
          height={3.20}
          length={8.6}
          axis="z"
          inwardDir={1}
          plasterMaterial={materials.interiorPlaster}
          revealMaterial={materials.shadowReveal}
          trimMaterial={materials.bronzeFrame}
          uvOffset={[0.15, 0.3]}
        />
        <ArchitecturalWallPanel
          floorCenter={[-4.6, 3.80, -5.15]}
          height={3.20}
          length={8.1}
          axis="x"
          inwardDir={1}
          plasterMaterial={materials.interiorPlaster}
          revealMaterial={materials.shadowReveal}
          trimMaterial={materials.bronzeFrame}
          uvOffset={[0.45, 0.2]}
        />

        {/* Upper Study (Rear & East Upper Floor Walls, Y = 3.80 to 7.00) */}
        <ArchitecturalWallPanel
          floorCenter={[5.1, 3.80, -5.15]}
          height={3.20}
          length={7.3}
          axis="x"
          inwardDir={1}
          plasterMaterial={materials.interiorPlaster}
          revealMaterial={materials.shadowReveal}
          trimMaterial={materials.bronzeFrame}
          uvOffset={[0.7, 0.1]}
        />
        <ArchitecturalWallPanel
          floorCenter={[8.85, 3.80, -2.5]}
          height={3.20}
          length={5.0}
          axis="z"
          inwardDir={-1}
          plasterMaterial={materials.interiorPlaster}
          revealMaterial={materials.shadowReveal}
          trimMaterial={materials.bronzeFrame}
          uvOffset={[0.25, 0.4]}
        />
        <ArchitecturalWallPanel
          floorCenter={[8.85, 3.80, 2.35]}
          height={3.20}
          length={1.8}
          axis="z"
          inwardDir={-1}
          plasterMaterial={materials.interiorPlaster}
          revealMaterial={materials.shadowReveal}
          trimMaterial={materials.bronzeFrame}
          uvOffset={[0.55, 0.15]}
        />
        {/* --- ROOM A: DOUBLE-HEIGHT LIVING ROOM (WEST GROUND, FLOOR Y = 0.30) --- */}
        <group position={[-4.8, 0.30, 0.2]}>
          {/* Textured Wool Area Rug resting flush on floor Y = 0.30 */}
          <RoundedBox
            args={[4.6, 0.02, 3.4]}
            radius={0.008}
            smoothness={2}
            position={[0, 0.01, 0.4]}
            receiveShadow
            material={materials.linenFabric}
          />

          {/* Sculpted Modular L-Sectional Sofa resting flush on rug (Y = 0.02) */}
          <group position={[-0.2, 0.02, 0.0]}>
            {/* Recessed anodized legs */}
            {[
              [-1.58, -0.44],
              [1.58, -0.44],
              [1.58, 0.44],
              [-1.58, 1.52],
              [-0.88, 1.52],
            ].map(([lx, lz], idx) => (
              <mesh
                key={`sofa-leg-${idx}`}
                position={[lx, 0.05, lz]}
                castShadow
                material={materials.bronzeFrame}
              >
                <cylinderGeometry args={[0.02, 0.014, 0.1, 10]} />
              </mesh>
            ))}

            {/* Tailored upholstered base plinth */}
            <RoundedBox
              args={[3.4, 0.14, 1.04]}
              radius={0.015}
              smoothness={3}
              position={[0, 0.17, 0]}
              receiveShadow
              castShadow
              material={materials.linenFabric}
            />
            <RoundedBox
              args={[0.96, 0.14, 1.5]}
              radius={0.015}
              smoothness={3}
              position={[-1.22, 0.17, 0.92]}
              receiveShadow
              castShadow
              material={materials.linenFabric}
            />

            {/* Tailored Back Frame & Right Arm Frame */}
            <RoundedBox
              args={[3.4, 0.48, 0.18]}
              radius={0.018}
              smoothness={3}
              position={[0, 0.46, -0.45]}
              receiveShadow
              castShadow
              material={materials.linenFabric}
            />
            <mesh
              geometry={organicGeos.sofaArmCushion}
              position={[1.64, 0.41, 0.02]}
              receiveShadow
              castShadow
              material={materials.linenFabric}
            />

            {/* Individual Plump Sculpted Seat Cushions & Chaise */}
            {[0.0, 1.08].map((sx, idx) => (
              <mesh
                key={`sofa-seat-${idx}`}
                geometry={organicGeos.sofaSeatCushion}
                position={[sx, 0.34, 0.03]}
                receiveShadow
                castShadow
                material={materials.linenFabric}
              />
            ))}
            <mesh
              geometry={organicGeos.sofaChaiseCushion}
              position={[-1.21, 0.34, 0.91]}
              receiveShadow
              castShadow
              material={materials.linenFabric}
            />

            {/* 3 Tilted Sculpted Backrest Cushions */}
            {[-1.12, 0.0, 1.08].map((bx, idx) => (
              <mesh
                key={`sofa-back-${idx}`}
                geometry={organicGeos.sofaBackCushion}
                position={[bx, 0.58, -0.30]}
                rotation={[-0.20, 0, 0]}
                receiveShadow
                castShadow
                material={materials.linenFabric}
              />
            ))}

            {/* Plump Pinched Throw Pillows & Cylindrical Bolster */}
            <mesh
              geometry={organicGeos.sofaThrowPillow}
              position={[-1.36, 0.56, -0.16]}
              rotation={[-0.45, 0.35, 0.12]}
              castShadow
              material={materials.linenCharcoal}
            />
            <mesh
              geometry={organicGeos.sofaThrowPillow}
              position={[1.34, 0.55, -0.14]}
              rotation={[-0.42, -0.45, -0.1]}
              castShadow
              material={materials.linenCharcoal}
            />
            <mesh
              geometry={organicGeos.sofaBolster}
              position={[0.18, 0.49, -0.15]}
              rotation={[0, 0.12, 0]}
              castShadow
              material={materials.linenCharcoal}
            />
          </group>

          {/* Sculpted Pedestal Coffee Table resting flush at Y = 0.02 */}
          <group position={[0, 0.02, 1.25]}>
            <mesh position={[-0.55, 0.1, 0]} receiveShadow castShadow material={materials.concreteDark}>
              <cylinderGeometry args={[0.26, 0.28, 0.2, 24]} />
            </mesh>
            <mesh position={[0.55, 0.1, 0]} receiveShadow castShadow material={materials.concreteDark}>
              <cylinderGeometry args={[0.26, 0.28, 0.2, 24]} />
            </mesh>
            <RoundedBox
              args={[2.04, 0.075, 0.92]}
              radius={0.018}
              smoothness={4}
              position={[0, 0.235, 0]}
              receiveShadow
              castShadow
              material={materials.concreteDark}
            />
            <BookStack
              position={[0.38, 0.273, 0.06]}
              rotationY={-0.18}
              coverMatA={materials.linenCharcoal}
              coverMatB={materials.walnutWood}
              pagesMat={materials.artworkCanvas}
            />
            <CeramicBowl
              position={[-0.12, 0.273, -0.08]}
              radius={0.18}
              height={0.095}
              material={materials.limestonePlinth}
            />
            <VaseWithBranches
              position={[-0.56, 0.273, 0.08]}
              variant="bulbous"
              scale={0.76}
              vaseMaterial={materials.quartzIsland}
              branchMaterial={materials.treeTrunk}
              leafMaterial={materials.foliageDark}
            />
          </group>

          {/* Basalt Fireplace Hearth flush with floor + Framed Architectural Art above */}
          <RoundedBox
            args={[0.4, 2.0, 3.2]}
            radius={0.015}
            smoothness={3}
            position={[-3.8, 1.0, -0.2]}
            receiveShadow
            castShadow
            material={materials.concreteDark}
          />
          <mesh position={[-3.55, 0.6, -0.2]}>
            <boxGeometry args={[0.06, 0.14, 1.8]} />
            <meshStandardMaterial
              color="#FFF4DC"
              emissive="#FFD699"
              emissiveIntensity={1.65 * duskGlowBoost}
              toneMapped={false}
              roughness={0.2}
            />
          </mesh>
          <pointLight
            color="#FFC885"
            intensity={0.9 * duskGlowBoost}
            distance={6}
            decay={2}
            position={[-3.25, 0.68, -0.2]}
          />
          <FramedCanvasArt
            position={[-3.58, 2.65, -0.2]}
            rotation={[0, Math.PI / 2, 0]}
            size={[1.65, 1.2]}
            variant="terracotta"
            frameMaterial={materials.bronzeFrame}
          />

          {/* Recessed Wall Book Shelving with varied book rows & Lathe ceramic vessels */}
          <group position={[-3.8, 2.6, -2.8]}>
            {[0, 0.8, 1.6].map((y, i) => (
              <RoundedBox
                key={`liv-shelf-${i}`}
                args={[0.28, 0.04, 2.4]}
                radius={0.008}
                smoothness={2}
                position={[0.1, y, 0]}
                material={materials.oakInterior}
              />
            ))}
            <VaseWithBranches
              position={[0.1, 0.82, -0.65]}
              variant="amphora"
              scale={0.78}
              withBranches={false}
              vaseMaterial={materials.limestonePlinth}
            />
            <CeramicBowl
              position={[0.1, 1.62, 0.45]}
              radius={0.14}
              height={0.08}
              material={materials.concreteDark}
            />
            <ShelfBookRow
              position={[0.1, 0.02, 0.2]}
              rotationY={Math.PI / 2}
              matDark={materials.linenCharcoal}
              matLight={materials.artworkCanvas}
              matWood={materials.walnutWood}
            />
          </group>
        </group>

        {/* --- ROOM B: KITCHEN & DINING PAVILION (EAST GROUND, FLOOR Y = 0.30) --- */}
        <group position={[4.6, 0.30, 0.2]}>
          <group position={[0, 0, 0]}>
            <RoundedBox
              args={[3.8, 0.92, 1.2]}
              radius={0.015}
              smoothness={4}
              position={[0, 0.46, 0]}
              receiveShadow
              castShadow
              material={materials.quartzIsland}
            />
            <mesh position={[0, 0.05, 0]} material={materials.darkSteel}>
              <boxGeometry args={[3.6, 0.1, 1.0]} />
            </mesh>
            <RoundedBox
              args={[0.45, 0.03, 0.3]}
              radius={0.008}
              smoothness={2}
              position={[-0.8, 0.935, 0]}
              castShadow
              material={materials.walnutWood}
            />
            <CeramicBowl
              position={[0.58, 0.92, 0.12]}
              radius={0.18}
              height={0.095}
              material={materials.concrete}
            />
            <VaseWithBranches
              position={[-1.25, 0.92, -0.15]}
              variant="fluted"
              scale={0.84}
              vaseMaterial={materials.limestonePlinth}
              branchMaterial={materials.treeTrunk}
              leafMaterial={materials.foliageLight}
            />

            {/* 3 Ergonomic Counter Bar Stools with Contoured Saddle Oak Seats */}
            {[-1.1, 0, 1.1].map((x, i) => (
              <group key={`stool-${i}`} position={[x, 0, 0.85]}>
                {[
                  [-0.14, -0.14, 0.08, -0.08],
                  [0.14, -0.14, 0.08, 0.08],
                  [-0.14, 0.14, -0.08, -0.08],
                  [0.14, 0.14, -0.08, 0.08],
                ].map(([lx, lz, rx, rz], lIdx) => (
                  <mesh
                    key={`stool-leg-${lIdx}`}
                    position={[lx, 0.32, lz]}
                    rotation={[rx, 0, rz]}
                    castShadow
                    material={materials.darkSteel}
                  >
                    <cylinderGeometry args={[0.012, 0.009, 0.65, 8]} />
                  </mesh>
                ))}
                {/* Circular steel footrest ring */}
                <mesh
                  position={[0, 0.24, 0]}
                  rotation={[Math.PI / 2, 0, 0]}
                  material={materials.darkSteel}
                >
                  <torusGeometry args={[0.16, 0.009, 8, 24]} />
                </mesh>
                {/* Contoured LatheGeometry oak saddle seat */}
                <mesh
                  geometry={organicGeos.barStoolSeat}
                  position={[0, 0.635, 0]}
                  castShadow
                  receiveShadow
                  material={materials.oakInterior}
                />
              </group>
            ))}
          </group>

          {/* Dining Table & 6 Ergonomic Curved Dining Chairs */}
          <group position={[0, 0, -3.0]}>
            <RoundedBox
              args={[3.2, 0.06, 1.1]}
              radius={0.015}
              smoothness={4}
              position={[0, 0.72, 0]}
              receiveShadow
              castShadow
              material={materials.oakInterior}
            />
            <RoundedBox
              args={[0.08, 0.7, 0.8]}
              radius={0.01}
              smoothness={2}
              position={[-1.3, 0.35, 0]}
              castShadow
              material={materials.darkSteel}
            />
            <RoundedBox
              args={[0.08, 0.7, 0.8]}
              radius={0.01}
              smoothness={2}
              position={[1.3, 0.35, 0]}
              castShadow
              material={materials.darkSteel}
            />
            {/* Dining Table Centerpiece */}
            <CeramicBowl
              position={[-0.25, 0.75, 0.02]}
              radius={0.19}
              height={0.09}
              material={materials.concreteDark}
            />
            <VaseWithBranches
              position={[0.25, 0.75, -0.04]}
              variant="amphora"
              scale={0.75}
              vaseMaterial={materials.limestonePlinth}
              branchMaterial={materials.treeTrunk}
              leafMaterial={materials.foliageDark}
            />

            {[-1.0, 0, 1.0].map((x, i) => (
              <React.Fragment key={`chair-set-${i}`}>
                {/* Front Row Chair (facing -Z toward table) */}
                <group position={[x, 0, 0.72]}>
                  {[
                    [-0.19, -0.18, 0.05, 0],
                    [0.19, -0.18, 0.05, 0],
                    [-0.19, 0.18, -0.06, 0],
                    [0.19, 0.18, -0.06, 0],
                  ].map(([lx, lz, rx, rz], lIdx) => (
                    <mesh
                      key={`dc-f-leg-${lIdx}`}
                      position={[lx, 0.22, lz]}
                      rotation={[rx, 0, rz]}
                      castShadow
                      material={materials.darkSteel}
                    >
                      <cylinderGeometry args={[0.012, 0.009, 0.45, 8]} />
                    </mesh>
                  ))}
                  {/* Rear spine uprights */}
                  <mesh position={[-0.18, 0.56, 0.19]} rotation={[-0.08, 0, 0]} castShadow material={materials.darkSteel}>
                    <cylinderGeometry args={[0.011, 0.011, 0.28, 8]} />
                  </mesh>
                  <mesh position={[0.18, 0.56, 0.19]} rotation={[-0.08, 0, 0]} castShadow material={materials.darkSteel}>
                    <cylinderGeometry args={[0.011, 0.011, 0.28, 8]} />
                  </mesh>
                  <mesh
                    geometry={organicGeos.diningSeat}
                    position={[0, 0.44, 0]}
                    castShadow
                    receiveShadow
                    material={materials.linenCharcoal}
                  />
                  <mesh
                    geometry={organicGeos.diningBackrest}
                    position={[0, 0.67, 0.20]}
                    rotation={[-0.12, 0, 0]}
                    castShadow
                    receiveShadow
                    material={materials.walnutWood}
                  />
                </group>

                {/* Back Row Chair (facing +Z toward table) */}
                <group position={[x, 0, -0.72]} rotation={[0, Math.PI, 0]}>
                  {[
                    [-0.19, -0.18, 0.05, 0],
                    [0.19, -0.18, 0.05, 0],
                    [-0.19, 0.18, -0.06, 0],
                    [0.19, 0.18, -0.06, 0],
                  ].map(([lx, lz, rx, rz], lIdx) => (
                    <mesh
                      key={`dc-b-leg-${lIdx}`}
                      position={[lx, 0.22, lz]}
                      rotation={[rx, 0, rz]}
                      castShadow
                      material={materials.darkSteel}
                    >
                      <cylinderGeometry args={[0.012, 0.009, 0.45, 8]} />
                    </mesh>
                  ))}
                  <mesh position={[-0.18, 0.56, 0.19]} rotation={[-0.08, 0, 0]} castShadow material={materials.darkSteel}>
                    <cylinderGeometry args={[0.011, 0.011, 0.28, 8]} />
                  </mesh>
                  <mesh position={[0.18, 0.56, 0.19]} rotation={[-0.08, 0, 0]} castShadow material={materials.darkSteel}>
                    <cylinderGeometry args={[0.011, 0.011, 0.28, 8]} />
                  </mesh>
                  <mesh
                    geometry={organicGeos.diningSeat}
                    position={[0, 0.44, 0]}
                    castShadow
                    receiveShadow
                    material={materials.linenCharcoal}
                  />
                  <mesh
                    geometry={organicGeos.diningBackrest}
                    position={[0, 0.67, 0.20]}
                    rotation={[-0.12, 0, 0]}
                    castShadow
                    receiveShadow
                    material={materials.walnutWood}
                  />
                </group>
              </React.Fragment>
            ))}
            {/* Suspended Linear Pendant Light + Warm RectArea & Point Light */}
            <mesh position={[0, 2.2, 0]} material={materials.bronzeFrame}>
              <boxGeometry args={[2.8, 0.04, 0.04]} />
            </mesh>
            <mesh position={[0, 2.18, 0]}>
              <boxGeometry args={[2.6, 0.02, 0.02]} />
              <meshStandardMaterial
                color="#FFF4DC"
                emissive="#FFD699"
                emissiveIntensity={1.65 * duskGlowBoost}
                toneMapped={false}
                roughness={0.2}
              />
            </mesh>
            <rectAreaLight
              color="#FFE3B8"
              intensity={4.5 * duskGlowBoost}
              width={2.6}
              height={0.18}
              position={[0, 2.14, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
            />
            <pointLight
              color="#FFD9A3"
              intensity={1.1 * duskGlowBoost}
              distance={7}
              decay={2}
              position={[0, 2.0, 1.2]}
            />
          </group>
        </group>

        {/* --- ROOM C: PROPER ARCHITECTURAL FLOATING STAIRCASE (CENTRAL OPEN VOID) --- */}
        {/* 14 OAK TREADS RISING TO SECOND-FLOOR Y = 3.80 THROUGH OPEN VOID WITH DUAL STRINGERS */}
        {(() => {
          // Exact stair geometry coordinates
          // 14 treads: index i = 0 (bottom step) to 13 (top landing)
          const numTreads = 14;
          const treadWidth = 1.2;
          const treadDepth = 0.32;
          const treadThickness = 0.05;
          const startZ = 1.6;
          const endZ = -2.3;
          const totalRunZ = startZ - endZ; // 3.90m
          const groundSlabTopY = 0.30;
          const secondFloorTopY = 3.80;
          const totalRiseY = secondFloorTopY - groundSlabTopY; // 3.50m
          const risePerTread = totalRiseY / numTreads; // 0.25m per tread

          // Tread 0 (start) and Tread 13 (end) center coordinates:
          const y0 = groundSlabTopY + 1 * risePerTread - treadThickness / 2; // 0.525m
          const z0 = startZ; // 1.60m
          const y1 = groundSlabTopY + numTreads * risePerTread - treadThickness / 2; // 3.775m
          const z1 = endZ; // -2.30m

          const dy = y1 - y0; // +3.25m
          const dz = z1 - z0; // -3.90m
          // Exact pitch angle: slopes upwards towards -Z (positive X-axis rotation tilts +Z down, -Z up)
          const pitchAngle = Math.atan2(dy, -dz); // +0.694738 rad (~39.8 deg)

          const midTreadsY = (y0 + y1) / 2; // 2.15m
          const midZ = (z0 + z1) / 2; // -0.35m

          // Stringer beam midpoint: offset y - 0.12 below tread center line so top touches tread undersides
          const stringerMidY = midTreadsY - 0.12; // 2.03m
          const stringerLength = 5.4; // Extends flush from ground slab (Y = 0.30) to landing (Y = 3.80)

          // Baluster and handrail geometry:
          // Uniform 0.92m height baluster extending straight up from tread top surface (y = treadY + 0.46)
          const balusterHeight = 0.92;
          // Handrail center sits exactly balusterHeight above the tread slope line
          const handrailMidY = (y0 + treadThickness / 2 + (y1 + treadThickness / 2)) / 2 + balusterHeight; // 3.095m
          const handrailLength = 5.36;

          return (
            <group position={[0.5, 0, 0]}>
              {/* 14 Evenly Spaced Micro-Beveled Solid Oak Treads */}
              {Array.from({ length: numTreads }).map((_, i) => {
                const stepTopY = groundSlabTopY + (i + 1) * risePerTread;
                const stepCenterY = stepTopY - treadThickness / 2;
                const stepZ = startZ - i * (totalRunZ / (numTreads - 1));
                return (
                  <RoundedBox
                    key={`tread-step-${i}`}
                    args={[treadWidth, treadThickness, treadDepth]}
                    radius={0.01}
                    smoothness={3}
                    position={[0, stepCenterY, stepZ]}
                    receiveShadow
                    castShadow
                    material={materials.oakInterior}
                  />
                );
              })}

              {/* Dual Matte-Black Steel Stringer Beams (#1E1E1E) running directly under left & right tread edges */}
              {/* Left Angled Stringer Beam */}
              <group position={[-0.56, stringerMidY, midZ]} rotation={[pitchAngle, 0, 0]}>
                <mesh receiveShadow castShadow material={materials.steelStringer}>
                  <boxGeometry args={[0.06, 0.22, stringerLength]} />
                </mesh>
              </group>
              {/* Right Angled Stringer Beam */}
              <group position={[0.56, stringerMidY, midZ]} rotation={[pitchAngle, 0, 0]}>
                <mesh receiveShadow castShadow material={materials.steelStringer}>
                  <boxGeometry args={[0.06, 0.22, stringerLength]} />
                </mesh>
              </group>

              {/* Vertical Steel Balusters along the open stair flight (uniform 0.92m height, y = treadY + 0.46) */}
              {Array.from({ length: numTreads }).map((_, i) => {
                const stepTopY = groundSlabTopY + (i + 1) * risePerTread;
                const bY = stepTopY + balusterHeight / 2; // Center at treadTopY + 0.46m
                const bZ = startZ - i * (totalRunZ / (numTreads - 1));
                return (
                  <mesh
                    key={`baluster-${i}`}
                    position={[0.58, bY, bZ]}
                    castShadow
                    material={materials.steelStringer}
                  >
                    <cylinderGeometry args={[0.012, 0.012, balusterHeight, 12]} />
                  </mesh>
                );
              })}

              {/* Continuous Diagonal Top Handrail (exact pitch angle matching baluster tops with zero poke) */}
              <group position={[0.58, handrailMidY, midZ]} rotation={[pitchAngle, 0, 0]}>
                <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.bronzeFrame}>
                  <cylinderGeometry args={[0.022, 0.022, handrailLength, 16]} />
                </mesh>
              </group>
            </group>
          );
        })()}

        {/* --- ROOM D: UPPER MASTER SUITE (WEST UPPER, FLOOR Y = 3.80) --- */}
        <group position={[-4.8, 3.80, -0.5]}>
          {/* Platform Frame & Mattress */}
          <RoundedBox
            args={[2.8, 0.36, 2.4]}
            radius={0.018}
            smoothness={4}
            position={[0, 0.18, 0]}
            receiveShadow
            castShadow
            material={materials.walnutWood}
          />
          <RoundedBox
            args={[2.22, 0.28, 2.12]}
            radius={0.02}
            smoothness={4}
            position={[0, 0.42, 0.1]}
            receiveShadow
            castShadow
            material={materials.linenFabric}
          />

          {/* Sculpted Draped Duvet overhanging mattress edges */}
          <mesh
            geometry={organicGeos.bedDuvet}
            position={[0, 0.56, 0.28]}
            receiveShadow
            castShadow
            material={materials.linenFabric}
          />

          {/* Folded Charcoal Throw Blanket draped across the foot of the bed */}
          <mesh
            geometry={organicGeos.bedThrowBlanket}
            position={[0, 0.585, 0.80]}
            receiveShadow
            castShadow
            material={materials.linenCharcoal}
          />

          {/* 4 Plump Pinched Pillows (2 back linen + 2 front charcoal accent) */}
          <mesh
            geometry={organicGeos.bedPillowBack}
            position={[-0.55, 0.63, -0.76]}
            rotation={[0.32, 0.04, 0]}
            castShadow
            receiveShadow
            material={materials.linenFabric}
          />
          <mesh
            geometry={organicGeos.bedPillowBack}
            position={[0.55, 0.63, -0.76]}
            rotation={[0.32, -0.04, 0]}
            castShadow
            receiveShadow
            material={materials.linenFabric}
          />
          <mesh
            geometry={organicGeos.bedPillowFront}
            position={[-0.52, 0.62, -0.54]}
            rotation={[0.48, 0.08, 0]}
            castShadow
            receiveShadow
            material={materials.linenCharcoal}
          />
          <mesh
            geometry={organicGeos.bedPillowFront}
            position={[0.52, 0.62, -0.54]}
            rotation={[0.48, -0.08, 0]}
            castShadow
            receiveShadow
            material={materials.linenCharcoal}
          />

          {/* Architectural Vertical Fluted Walnut Feature Wall + Shadow-Gap Reveals & Cove Light */}
          <group position={[0, 0, -1.20]}>
            {/* Recessed Dark Shadow-Gap Skirting & Ceiling Reveal */}
            <mesh position={[0, 0.02, 0.01]} material={materials.shadowReveal}>
              <boxGeometry args={[4.4, 0.04, 0.04]} />
            </mesh>
            <mesh position={[0, 3.18, 0.01]} material={materials.shadowReveal}>
              <boxGeometry args={[4.4, 0.04, 0.04]} />
            </mesh>
            {/* Dark Shadow Backing Board */}
            <mesh position={[0, 1.60, 0]} receiveShadow material={materials.shadowReveal}>
              <boxGeometry args={[4.4, 3.12, 0.028]} />
            </mesh>
            {/* 52 Vertical Fluted Walnut Veneer Slats with Tight Straight Wood Grain & Micro-Grooves */}
            {Array.from({ length: 52 }).map((_, sIdx) => {
              const sx = -2.14 + sIdx * 0.084;
              return (
                <WorldUVBox
                  key={`headboard-slat-${sIdx}`}
                  args={[0.056, 3.10, 0.032]}
                  tileSize={1.4}
                  uvOffset={[(sIdx % 7) * 0.14, (sIdx % 3) * 0.18]}
                  position={[sx, 1.60, 0.024]}
                  receiveShadow
                  castShadow
                  material={materials.walnutWood}
                />
              );
            })}
            {/* Top Anodized Bronze Trim & Recessed Linear Warm Wash Cove */}
            <mesh position={[0, 3.155, 0.032]} material={materials.bronzeFrame}>
              <boxGeometry args={[4.4, 0.014, 0.055]} />
            </mesh>
            <mesh position={[0, 3.115, 0.052]}>
              <boxGeometry args={[4.2, 0.024, 0.024]} />
              <meshStandardMaterial
                color="#FFF4DC"
                emissive="#FFD699"
                emissiveIntensity={1.65 * duskGlowBoost}
                toneMapped={false}
                roughness={0.2}
              />
            </mesh>
            <rectAreaLight
              color="#FFDFB0"
              intensity={3.0 * duskGlowBoost}
              width={4.0}
              height={0.14}
              position={[0, 3.06, 0.12]}
              rotation={[Math.PI / 3, 0, 0]}
            />
          </group>

          {/* Nightstands with Lathe Ceramic Lamp Bases + Glowing Shades */}
          {[-1.6, 1.6].map((x, i) => (
            <group key={`nightstand-${i}`} position={[x, 0.32, -0.5]}>
              <RoundedBox
                args={[0.6, 0.06, 0.42]}
                radius={0.01}
                smoothness={3}
                receiveShadow
                castShadow
                material={materials.walnutWood}
              />
              <mesh
                geometry={organicGeos.lampBase}
                position={[0, 0.03, 0]}
                castShadow
                material={materials.concreteDark}
              />
              <mesh position={[0, 0.25, 0]}>
                <cylinderGeometry args={[0.09, 0.13, 0.22, 16]} />
                <meshStandardMaterial
                  color="#FFF4DC"
                  emissive="#FFD699"
                  emissiveIntensity={1.65 * duskGlowBoost}
                  toneMapped={false}
                  roughness={0.2}
                />
              </mesh>
              <pointLight
                color="#FFD9A0"
                intensity={0.85 * duskGlowBoost}
                distance={4.5}
                decay={2}
                position={[0, 0.36, 0.05]}
              />
            </group>
          ))}

          {/* Framed Sculptural Canvas Art on West Plaster Wall */}
          <FramedCanvasArt
            position={[-4.01, 1.85, 0.2]}
            rotation={[0, Math.PI / 2, 0]}
            size={[1.45, 1.05]}
            variant="relief"
            frameMaterial={materials.walnutWood}
          />

          {/* Upper Balcony Planks (World-UV grain) */}
          <WorldUVBox args={[7.8, 0.06, 1.8]} tileSize={1.4} position={[0, -0.02, 3.4]} receiveShadow material={materials.timberLouver} />
          <mesh position={[0, 0.55, 4.2]} material={materials.glass}>
            <boxGeometry args={[7.8, 1.0, 0.04]} />
          </mesh>
        </group>

        {/* --- ROOM E: UPPER-RIGHT ARCHITECTURAL STUDY / LOUNGE (EAST UPPER, FLOOR Y = 3.80) --- */}
        <group position={[4.6, 3.80, -0.8]}>
          <WorldUVBox args={[7.6, 0.02, 8.0]} tileSize={1.4} position={[0, 0.01, 0]} receiveShadow material={materials.oakInterior} />
          <mesh position={[0, 0.02, 0.2]} receiveShadow material={materials.linenFabric}>
            <cylinderGeometry args={[1.8, 1.8, 0.015, 32]} />
          </mesh>

          {/* Wall-Mounted Modular Oak Book Shelving with varied book stacks & ceramics */}
          <group position={[0, 1.6, -3.6]}>
            {[0, 0.8, 1.6].map((y, i) => (
              <RoundedBox
                key={`study-shelf-${i}`}
                args={[3.6, 0.04, 0.32]}
                radius={0.008}
                smoothness={2}
                position={[0, y, 0]}
                material={materials.oakInterior}
              />
            ))}
            <ShelfBookRow
              position={[-0.75, 0.02, 0]}
              matDark={materials.darkSteel}
              matLight={materials.artworkCanvas}
              matWood={materials.walnutWood}
            />
            <ShelfBookRow
              position={[0.85, 0.02, 0]}
              matDark={materials.linenCharcoal}
              matLight={materials.limestonePlinth}
              matWood={materials.oakInterior}
            />
            <VaseWithBranches
              position={[-0.22, 0.82, 0]}
              variant="amphora"
              scale={0.78}
              withBranches={false}
              vaseMaterial={materials.limestonePlinth}
            />
            <VaseWithBranches
              position={[0.72, 0.82, 0]}
              variant="bulbous"
              scale={0.68}
              vaseMaterial={materials.concreteDark}
              branchMaterial={materials.treeTrunk}
              leafMaterial={materials.foliageDark}
            />
            <CeramicBowl
              position={[-0.9, 1.62, 0]}
              radius={0.14}
              height={0.08}
              material={materials.quartzIsland}
            />
            <ShelfBookRow
              position={[0.45, 1.62, 0]}
              matDark={materials.linenCharcoal}
              matLight={materials.artworkCanvas}
              matWood={materials.walnutWood}
            />
          </group>

          {/* Sculpted Modernist Lounge Chair: LEGS REST FLUSH ON RUG (Y = 0.02) */}
          <group position={[-0.8, 0.02, 0.4]} rotation={[0, 0.35, 0]}>
            {[-0.35, 0.35].map((x, ix) =>
              [-0.35, 0.35].map((z, iz) => (
                <mesh key={`chair-leg-${ix}-${iz}`} position={[x, 0.14, z]} castShadow material={materials.bronzeFrame}>
                  <cylinderGeometry args={[0.018, 0.012, 0.28, 10]} />
                </mesh>
              ))
            )}
            <RoundedBox
              args={[0.8, 0.036, 0.78]}
              radius={0.01}
              smoothness={3}
              position={[0, 0.28, 0]}
              castShadow
              material={materials.bronzeFrame}
            />
            {/* Sculpted Crowned Seat Cushion */}
            <mesh
              geometry={organicGeos.studyChairSeat}
              position={[0, 0.37, 0.01]}
              receiveShadow
              castShadow
              material={materials.linenFabric}
            />
            {/* Tilted Sculpted Backrest Cushion */}
            <mesh
              geometry={organicGeos.studyChairBack}
              position={[0, 0.69, -0.30]}
              rotation={[-0.22, 0, 0]}
              receiveShadow
              castShadow
              material={materials.linenFabric}
            />
            {/* Cylindrical Lumbar Bolster */}
            <mesh
              geometry={organicGeos.studyChairBolster}
              position={[0, 0.49, -0.18]}
              castShadow
              material={materials.linenCharcoal}
            />
          </group>

          {/* Sculpted Side Table resting flush on rug with Lathe vessel & books */}
          <group position={[-0.02, 0.02, 0.42]}>
            <mesh position={[0, 0.18, 0]} receiveShadow castShadow material={materials.concreteDark}>
              <cylinderGeometry args={[0.18, 0.24, 0.36, 24]} />
            </mesh>
            <mesh position={[0, 0.375, 0]} receiveShadow castShadow material={materials.walnutWood}>
              <cylinderGeometry args={[0.26, 0.26, 0.03, 24]} />
            </mesh>
            <BookStack
              position={[-0.04, 0.39, 0.02]}
              rotationY={0.28}
              coverMatA={materials.linenCharcoal}
              coverMatB={materials.walnutWood}
              pagesMat={materials.artworkCanvas}
            />
            <VaseWithBranches
              position={[0.12, 0.47, -0.06]}
              variant="fluted"
              scale={0.34}
              withBranches={false}
              vaseMaterial={materials.limestonePlinth}
            />
          </group>

          {/* Warm Minimalist Slender Floor Lamp resting flush on floor + Fixture Light */}
          <group position={[1.4, 0.01, 1.2]}>
            <mesh position={[0, 0.015, 0]} material={materials.bronzeFrame}>
              <cylinderGeometry args={[0.18, 0.18, 0.03, 20]} />
            </mesh>
            <mesh position={[0, 0.95, 0]} material={materials.bronzeFrame}>
              <cylinderGeometry args={[0.015, 0.015, 1.9, 10]} />
            </mesh>
            <mesh position={[-0.15, 1.85, 0]} rotation={[0, 0, 0.3]}>
              <coneGeometry args={[0.16, 0.22, 20]} />
              <meshStandardMaterial
                color="#FFF4DC"
                emissive="#FFD699"
                emissiveIntensity={1.65 * duskGlowBoost}
                toneMapped={false}
                roughness={0.2}
              />
            </mesh>
            <pointLight
              color="#FFE0B0"
              intensity={1.15 * duskGlowBoost}
              distance={6.5}
              decay={2}
              position={[-0.2, 1.72, 0]}
            />
          </group>

          {/* Framed Architectural Artwork Mounted Flush on East Plaster Wall (World X = 8.81) */}
          <FramedCanvasArt
            position={[4.205, 1.8, -0.5]}
            rotation={[0, -Math.PI / 2, 0]}
            size={[1.85, 1.35]}
            variant="arch"
            frameMaterial={materials.bronzeFrame}
          />
        </group>
      </group>

      {/* ================================================================= */}
      {/* 6. EXTERIOR AREA: TERRACE, WATER POOL & LANDSCAPING (STAGE 06)   */}
      {/* ALL TREES STRICTLY OUTSIDE HOUSE FOOTPRINT WITH AT LEAST 1.2M CLR */}
      {/* ================================================================= */}
      <group ref={exteriorGroupRef}>
        {/* Recessed Courtyard Reflecting Pool on Front-Right Terrace */}
        <group position={[4.6, 0, 6.8]}>
          <mesh position={[0, 0.01, 0]} receiveShadow material={materials.darkSlate}>
            <boxGeometry args={[7.4, 0.02, 6.4]} />
          </mesh>
          <mesh position={[0, 0.06, 3.2]} material={materials.darkSlate}>
            <boxGeometry args={[7.4, 0.1, 0.15]} />
          </mesh>
          <mesh position={[0, 0.06, -3.2]} material={materials.darkSlate}>
            <boxGeometry args={[7.4, 0.1, 0.15]} />
          </mesh>
          <mesh position={[-3.7, 0.06, 0]} material={materials.darkSlate}>
            <boxGeometry args={[0.15, 0.1, 6.4]} />
          </mesh>
          <mesh position={[3.7, 0.06, 0]} material={materials.darkSlate}>
            <boxGeometry args={[0.15, 0.1, 6.4]} />
          </mesh>

          {/* Physical Reflective Water Surface */}
          <mesh
            ref={waterMeshRef}
            position={[0, 0.05, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            material={materials.poolWater}
          >
            <planeGeometry args={[7.2, 6.2]} />
          </mesh>

          {/* Floating Concrete Stepping Stones across the Pool */}
          {[-1.6, 0, 1.6].map((x, i) => (
            <mesh
              key={`pool-step-${i}`}
              position={[x, 0.09, 0]}
              receiveShadow
              castShadow
              material={materials.concrete}
            >
              <boxGeometry args={[1.2, 0.08, 0.7]} />
            </mesh>
          ))}
        </group>

        {/* --- 6.1 PERIMETER COURTYARD CONCRETE PRIVACY WALLS (AT PLINTH OUTER EDGES, WORLD-UV) --- */}
        <WorldUVBox args={[0.3, 3.0, 20.5]} tileSize={2.4} position={[-10.4, 1.5, -0.25]} receiveShadow castShadow material={materials.concrete} />
        <WorldUVBox args={[0.3, 3.0, 20.5]} tileSize={2.4} uvOffset={[0.45, 0]} position={[10.4, 1.5, -0.25]} receiveShadow castShadow material={materials.concrete} />
        <WorldUVBox args={[21.1, 3.0, 0.3]} tileSize={2.4} uvOffset={[0.2, 0]} position={[0, 1.5, -10.35]} receiveShadow castShadow material={materials.concrete} />

        {/* --- 6.2 FRONT-LEFT COURTYARD MODERN MINI GARDEN (NEXT TO REFLECTING POOL) --- */}
        {/* Travertine Threshold along living room facade */}
        <mesh position={[-4.6, 0.04, 4.3]} receiveShadow material={materials.travertine}>
          <boxGeometry args={[9.2, 0.08, 1.0]} />
        </mesh>
        {/* Central Entrance Travertine Walkway leading toward pool stepping stones */}
        <mesh position={[0.2, 0.04, 6.8]} receiveShadow material={materials.travertine}>
          <boxGeometry args={[1.4, 0.08, 6.0]} />
        </mesh>

        {/* Outer Dark Basalt Gravel Rockery Bed */}
        <mesh position={[-8.1, 0.02, 7.0]} receiveShadow material={materials.basaltGravel}>
          <boxGeometry args={[4.2, 0.03, 5.8]} />
        </mesh>
        <mesh position={[-4.5, 0.02, 9.6]} receiveShadow material={materials.basaltGravel}>
          <boxGeometry args={[7.4, 0.03, 0.8]} />
        </mesh>

        {/* Inner Lush Architectural Lawn Section */}
        <mesh position={[-3.6, 0.035, 7.0]} receiveShadow material={materials.lawnTurf}>
          <boxGeometry args={[4.8, 0.04, 4.6]} />
        </mesh>

        {/* Slim Limestone Edging framing the lawn */}
        <mesh position={[-3.6, 0.06, 4.65]} material={materials.limestoneEdging}>
          <boxGeometry args={[4.92, 0.08, 0.1]} />
        </mesh>
        <mesh position={[-3.6, 0.06, 9.35]} material={materials.limestoneEdging}>
          <boxGeometry args={[4.92, 0.08, 0.1]} />
        </mesh>
        <mesh position={[-6.05, 0.06, 7.0]} material={materials.limestoneEdging}>
          <boxGeometry args={[0.1, 0.08, 4.8]} />
        </mesh>
        <mesh position={[-1.15, 0.06, 7.0]} material={materials.limestoneEdging}>
          <boxGeometry args={[0.1, 0.08, 4.8]} />
        </mesh>

        {/* Instanced 3D Grass Blades across Front-Left & Both Rear Lawn Beds */}
        <LawnGrassBed />

        {/* Noise-Displaced Jagged Natural Boulders in the front-left gravel */}
        <JaggedBoulder position={[-7.2, 0.20, 6.8]} scale={[0.72, 0.44, 0.56]} rotation={[0.2, 0.8, -0.3]} material={materials.boulderStone1} seed={11} />
        <JaggedBoulder position={[-6.6, 0.16, 7.5]} scale={[0.52, 0.35, 0.46]} rotation={[-0.3, 1.2, 0.1]} material={materials.boulderStone2} seed={12} />
        <JaggedBoulder position={[-8.6, 0.24, 5.6]} scale={[0.82, 0.50, 0.68]} rotation={[0.4, -0.6, 0.2]} material={materials.boulderStone1} seed={13} />
        <JaggedBoulder position={[-5.2, 0.16, 9.5]} scale={[0.60, 0.32, 0.48]} rotation={[0.1, 0.4, 0.5]} material={materials.boulderStone2} seed={14} />
        <JaggedBoulder position={[-2.4, 0.14, 9.5]} scale={[0.48, 0.26, 0.40]} rotation={[-0.2, 0.9, -0.4]} material={materials.boulderStone1} seed={15} />

        {/* Spiky Agave / Yucca rosettes in front-left rockery */}
        {renderAgave("fl-agave-1", [-6.9, 0.03, 6.3], 1.1, true)}
        {renderAgave("fl-agave-2", [-6.3, 0.03, 7.8], 0.9, false)}
        {renderAgave("fl-agave-3", [-8.2, 0.03, 6.0], 1.05, true)}
        {renderAgave("fl-agave-4", [-4.6, 0.03, 9.5], 0.95, false)}
        {renderAgave("fl-agave-5", [-5.8, 0.03, 8.8], 0.85, true)}

        {/* Low-Lying Leafy Organic Shrubs in front-left rockery */}
        <LeafyShrub position={[-7.5, 0.03, 7.2]} scale={[1.1, 0.75, 1.0]} seed={21} />
        <LeafyShrub position={[-6.8, 0.03, 6.0]} scale={[0.9, 0.7, 0.9]} seed={22} />
        <LeafyShrub position={[-8.9, 0.03, 6.4]} scale={[1.0, 0.8, 1.0]} seed={23} />
        <LeafyShrub position={[-5.8, 0.03, 9.4]} scale={[0.85, 0.65, 0.85]} seed={24} />
        <LeafyShrub position={[-1.8, 0.03, 9.5]} scale={[0.8, 0.6, 0.8]} seed={25} />

        {/* Front-Left Trees: Multi-Branching Sculpted Olive + Multi-Stem Specimen (240+ Instanced Leaf Clusters each) */}
        <SculptedTree
          variant="olive"
          position={[-8.3, 0, 8.2]}
          scale={1.05}
          seed={101}
          withPlanter
          trunkMaterial={materials.treeTrunk}
          planterMaterial={materials.concreteDark}
          soilMaterial={materials.basaltGravel}
        />
        <SculptedTree
          variant="multistem"
          position={[-7.2, 0, 5.2]}
          scale={1.05}
          seed={102}
          trunkMaterial={materials.treeTrunk}
        />

        {/* Front-Right Courtyard Corner: Multi-Branching Olive + Agave & Leafy Shrub */}
        <SculptedTree
          variant="olive"
          position={[9.3, 0, 8.2]}
          scale={1.05}
          seed={103}
          withPlanter
          trunkMaterial={materials.treeTrunk}
          planterMaterial={materials.concreteDark}
          soilMaterial={materials.basaltGravel}
        />
        {renderAgave("fr-agave", [9.2, 0.03, 7.2], 0.95, false)}
        <LeafyShrub position={[9.4, 0.03, 9.2]} scale={[0.85, 0.65, 0.85]} seed={26} />

        {/* --- 6.3 REAR BACKYARD MODERN MINI GARDEN (FULL-WIDTH YARD BEHIND HOUSE) --- */}
        {/* Full-width Dark Basalt Gravel Bed */}
        <mesh position={[0, 0.02, -7.85]} receiveShadow material={materials.basaltGravel}>
          <boxGeometry args={[20.4, 0.03, 4.5]} />
        </mesh>

        {/* Two Structured Lawn Turf Insets with slim limestone edging */}
        {/* West Backyard Lawn */}
        <mesh position={[-6.2, 0.035, -7.8]} receiveShadow material={materials.lawnTurf}>
          <boxGeometry args={[5.6, 0.04, 3.2]} />
        </mesh>
        <mesh position={[-6.2, 0.06, -6.15]} material={materials.limestoneEdging}>
          <boxGeometry args={[5.8, 0.08, 0.1]} />
        </mesh>
        <mesh position={[-6.2, 0.06, -9.45]} material={materials.limestoneEdging}>
          <boxGeometry args={[5.8, 0.08, 0.1]} />
        </mesh>
        <mesh position={[-9.05, 0.06, -7.8]} material={materials.limestoneEdging}>
          <boxGeometry args={[0.1, 0.08, 3.4]} />
        </mesh>
        <mesh position={[-3.35, 0.06, -7.8]} material={materials.limestoneEdging}>
          <boxGeometry args={[0.1, 0.08, 3.4]} />
        </mesh>

        {/* East Backyard Lawn */}
        <mesh position={[5.2, 0.035, -7.8]} receiveShadow material={materials.lawnTurf}>
          <boxGeometry args={[6.4, 0.04, 3.2]} />
        </mesh>
        <mesh position={[5.2, 0.06, -6.15]} material={materials.limestoneEdging}>
          <boxGeometry args={[6.6, 0.08, 0.1]} />
        </mesh>
        <mesh position={[5.2, 0.06, -9.45]} material={materials.limestoneEdging}>
          <boxGeometry args={[6.6, 0.08, 0.1]} />
        </mesh>
        <mesh position={[1.95, 0.06, -7.8]} material={materials.limestoneEdging}>
          <boxGeometry args={[0.1, 0.08, 3.4]} />
        </mesh>
        <mesh position={[8.45, 0.06, -7.8]} material={materials.limestoneEdging}>
          <boxGeometry args={[0.1, 0.08, 3.4]} />
        </mesh>

        {/* Floating Concrete Stepping Stones traversing the rear yard */}
        {[-2.2, -0.7, 0.8].map((x, idx) => (
          <mesh key={`rear-step-a-${idx}`} position={[x, 0.06, -7.2]} receiveShadow castShadow material={materials.concrete}>
            <boxGeometry args={[1.0, 0.08, 0.6]} />
          </mesh>
        ))}
        {[-1.4, 0.1].map((x, idx) => (
          <mesh key={`rear-step-b-${idx}`} position={[x, 0.06, -8.4]} receiveShadow castShadow material={materials.concrete}>
            <boxGeometry args={[1.0, 0.08, 0.6]} />
          </mesh>
        ))}

        {/* Noise-Displaced Jagged Natural Boulders in the rear gravel */}
        <JaggedBoulder position={[-3.2, 0.20, -8.2]} scale={[0.78, 0.46, 0.60]} rotation={[0.3, 0.5, -0.2]} material={materials.boulderStone1} seed={31} />
        <JaggedBoulder position={[-2.4, 0.16, -8.6]} scale={[0.54, 0.34, 0.46]} rotation={[-0.2, 1.1, 0.3]} material={materials.boulderStone2} seed={32} />
        <JaggedBoulder position={[1.5, 0.22, -8.4]} scale={[0.70, 0.42, 0.56]} rotation={[0.1, -0.8, 0.4]} material={materials.boulderStone1} seed={33} />
        <JaggedBoulder position={[6.8, 0.18, -7.4]} scale={[0.62, 0.36, 0.48]} rotation={[-0.4, 0.6, -0.1]} material={materials.boulderStone2} seed={34} />
        <JaggedBoulder position={[-8.0, 0.20, -7.2]} scale={[0.58, 0.34, 0.48]} rotation={[0.2, 0.3, 0.2]} material={materials.boulderStone1} seed={35} />

        {/* Spiky Agave / Yucca rosettes in the rear backyard */}
        {renderAgave("rear-agave-1", [-3.6, 0.03, -8.6], 1.05, true)}
        {renderAgave("rear-agave-2", [-2.1, 0.03, -8.2], 0.9, false)}
        {renderAgave("rear-agave-3", [1.9, 0.03, -8.8], 1.1, true)}
        {renderAgave("rear-agave-4", [7.3, 0.03, -7.6], 0.95, false)}
        {renderAgave("rear-agave-5", [-7.4, 0.03, -7.5], 0.9, true)}

        {/* Low-Lying Leafy Organic Shrubs in the rear backyard */}
        <LeafyShrub position={[-3.0, 0.03, -7.8]} scale={[1.1, 0.75, 1.0]} seed={41} />
        <LeafyShrub position={[1.2, 0.03, -8.0]} scale={[0.95, 0.7, 0.95]} seed={42} />
        <LeafyShrub position={[6.4, 0.03, -7.2]} scale={[0.9, 0.7, 0.9]} seed={43} />
        <LeafyShrub position={[-8.4, 0.03, -7.6]} scale={[0.85, 0.65, 0.85]} seed={44} />

        {/* Varied Sculpted Trees in the rear backyard: Olive + Multi-Stem + 2 Tall Italian Cypresses */}
        <SculptedTree
          variant="olive"
          position={[-5.5, 0, -8.5]}
          scale={1.1}
          seed={104}
          withPlanter
          trunkMaterial={materials.treeTrunk}
          planterMaterial={materials.concreteDark}
          soilMaterial={materials.basaltGravel}
        />
        <SculptedTree
          variant="multistem"
          position={[-0.8, 0, -8.6]}
          scale={1.0}
          seed={105}
          trunkMaterial={materials.treeTrunk}
        />
        <SculptedTree
          variant="cypress"
          position={[3.2, 0, -8.8]}
          scale={1.05}
          seed={106}
          trunkMaterial={materials.treeTrunk}
        />
        <SculptedTree
          variant="cypress"
          position={[8.0, 0, -8.8]}
          scale={0.95}
          seed={107}
          trunkMaterial={materials.treeTrunk}
        />
      </group>
    </group>
  );
}
