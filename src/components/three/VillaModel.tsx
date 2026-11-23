"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  createConcreteTextures,
  createCedarTextures,
  createTravertineTextures,
} from "@/utils/proceduralTextures";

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

  // Procedural PBR Textures generated via Canvas
  const concreteTextures = useMemo(() => createConcreteTextures(), []);
  const cedarTextures = useMemo(() => createCedarTextures(), []);
  const travertineTextures = useMemo(() => createTravertineTextures(), []);

  // Photorealistic Architectural Materials
  const materials = useMemo(() => {
    return {
      limestonePlinth: new THREE.MeshStandardMaterial({
        color: "#DFD8CE",
        roughness: 0.88,
        metalness: 0.02,
        bumpMap: concreteTextures.bumpMap,
        bumpScale: 0.02,
      }),
      concrete: new THREE.MeshStandardMaterial({
        color: "#C5C0B8",
        map: concreteTextures.map,
        bumpMap: concreteTextures.bumpMap,
        bumpScale: 0.035,
        roughnessMap: concreteTextures.roughnessMap,
        roughness: 0.88,
        metalness: 0.03,
      }),
      concreteDark: new THREE.MeshStandardMaterial({
        color: "#58544E",
        roughness: 0.85,
        metalness: 0.05,
      }),
      darkSlate: new THREE.MeshStandardMaterial({
        color: "#242A2C",
        roughness: 0.72,
        metalness: 0.08,
      }),
      timberLouver: new THREE.MeshStandardMaterial({
        color: "#9A6847",
        map: cedarTextures.map,
        bumpMap: cedarTextures.bumpMap,
        bumpScale: 0.04,
        roughnessMap: cedarTextures.roughnessMap,
        roughness: 0.72,
        metalness: 0.02,
      }),
      oakInterior: new THREE.MeshStandardMaterial({
        color: "#C2A783",
        map: cedarTextures.map,
        roughness: 0.65,
        metalness: 0.02,
      }),
      steelStringer: new THREE.MeshStandardMaterial({
        color: "#1E1E1E",
        roughness: 0.5,
        metalness: 0.75,
      }),
      darkSteel: new THREE.MeshStandardMaterial({
        color: "#181716",
        roughness: 0.45,
        metalness: 0.65,
      }),
      bronzeFrame: new THREE.MeshStandardMaterial({
        color: "#242220",
        roughness: 0.4,
        metalness: 0.6,
      }),
      glass: new THREE.MeshPhysicalMaterial({
        color: "#DCE3E6",
        transparent: true,
        opacity: 0.28,
        roughness: 0.04,
        metalness: 0.1,
        transmission: 0.82,
        ior: 1.5,
      }),
      poolWater: new THREE.MeshPhysicalMaterial({
        color: "#1E282C",
        roughness: 0.06,
        metalness: 0.1,
        reflectivity: 0.9,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        transmission: 0.2,
        ior: 1.333,
        transparent: true,
        opacity: 0.92,
      }),
      travertine: new THREE.MeshStandardMaterial({
        color: "#E8E2D8",
        map: travertineTextures.map,
        bumpMap: travertineTextures.bumpMap,
        bumpScale: 0.04,
        roughness: 0.85,
        metalness: 0.02,
      }),
      linenFabric: new THREE.MeshStandardMaterial({
        color: "#DDD6CB",
        roughness: 0.96,
      }),
      linenCharcoal: new THREE.MeshStandardMaterial({
        color: "#343230",
        roughness: 0.92,
      }),
      quartzIsland: new THREE.MeshStandardMaterial({
        color: "#DAD3C8",
        roughness: 0.28,
        metalness: 0.05,
      }),
      blueprintLines: new THREE.MeshBasicMaterial({
        color: "#282624",
        transparent: true,
        opacity: 0.85,
      }),
      foliageDark: new THREE.MeshStandardMaterial({
        color: "#4A5B3E",
        roughness: 0.85,
      }),
      foliageLight: new THREE.MeshStandardMaterial({
        color: "#5E7050",
        roughness: 0.85,
      }),
      treeTrunk: new THREE.MeshStandardMaterial({
        color: "#383028",
        roughness: 0.9,
      }),
      warmGlow: new THREE.MeshBasicMaterial({
        color: "#FFF0D4",
      }),
      artworkCanvas: new THREE.MeshStandardMaterial({
        color: "#E5DFD7",
        roughness: 0.9,
      }),
      artworkInk: new THREE.MeshBasicMaterial({
        color: "#201F1E",
      }),
      basaltGravel: new THREE.MeshStandardMaterial({
        color: "#222426",
        map: concreteTextures.map,
        bumpMap: concreteTextures.bumpMap,
        bumpScale: 0.08,
        roughness: 0.95,
        metalness: 0.04,
      }),
      lawnTurf: new THREE.MeshStandardMaterial({
        color: "#4E6537",
        map: concreteTextures.map,
        bumpMap: concreteTextures.bumpMap,
        bumpScale: 0.035,
        roughness: 0.92,
        metalness: 0.02,
      }),
      limestoneEdging: new THREE.MeshStandardMaterial({
        color: "#DCD5CB",
        roughness: 0.82,
        metalness: 0.02,
      }),
      boulderStone1: new THREE.MeshStandardMaterial({
        color: "#8D8982",
        bumpMap: concreteTextures.bumpMap,
        bumpScale: 0.06,
        roughness: 0.88,
      }),
      boulderStone2: new THREE.MeshStandardMaterial({
        color: "#A19C94",
        bumpMap: concreteTextures.bumpMap,
        bumpScale: 0.05,
        roughness: 0.85,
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
        roughness: 0.88,
      }),
      bushOlive: new THREE.MeshStandardMaterial({
        color: "#6C8054",
        roughness: 0.88,
      }),
      cypressFoliage: new THREE.MeshStandardMaterial({
        color: "#364A2F",
        roughness: 0.88,
      }),
    };
  }, [concreteTextures, cedarTextures, travertineTextures]);

  // Frame animation loop lerping each architectural stage
  useFrame((state, delta) => {
    const p = stageProgress;
    const lerpSpeed = Math.min(delta * 5.0, 0.25);

    // 1. Floorplan Blueprint Lines: full opacity at stage 0, subtle later
    if (floorplanGroupRef.current) {
      const targetOpacity = p < 0.8 ? 0.95 : p < 1.8 ? 0.4 : 0.12;
      materials.blueprintLines.opacity = THREE.MathUtils.lerp(
        materials.blueprintLines.opacity,
        targetOpacity,
        lerpSpeed
      );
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

  // Helper renderers for architectural landscape elements
  const renderBoulder = (
    key: string,
    pos: [number, number, number],
    scale: [number, number, number],
    rot: [number, number, number],
    mat: THREE.Material
  ) => (
    <mesh key={key} position={pos} scale={scale} rotation={rot} receiveShadow castShadow material={mat}>
      <dodecahedronGeometry args={[1, 1]} />
    </mesh>
  );

  const renderAgave = (key: string, pos: [number, number, number], scale = 1.0, dark = false) => (
    <group key={key} position={pos} scale={scale}>
      {Array.from({ length: 12 }).map((_, bIdx) => {
        const yaw = (bIdx / 12) * Math.PI * 2 + (bIdx % 2 ? 0.15 : 0);
        const pitch = bIdx % 3 === 0 ? 0.72 : bIdx % 3 === 1 ? 0.52 : 0.35;
        const bladeLen = bIdx % 3 === 0 ? 0.42 : bIdx % 3 === 1 ? 0.35 : 0.26;
        return (
          <group key={`ag-blade-${bIdx}`} rotation={[0, yaw, 0]}>
            <group rotation={[pitch, 0, 0]}>
              <mesh position={[0, bladeLen / 2, 0]} castShadow material={dark ? materials.agaveBladeDark : materials.agaveBladeLight}>
                <coneGeometry args={[0.032, bladeLen, 4]} />
              </mesh>
            </group>
          </group>
        );
      })}
      <mesh position={[0, 0.04, 0]} material={materials.agaveBladeDark}>
        <sphereGeometry args={[0.05, 8, 8]} />
      </mesh>
    </group>
  );

  const renderBush = (key: string, pos: [number, number, number], scale: [number, number, number] = [1, 1, 1], olive = false) => (
    <group key={key} position={pos} scale={scale}>
      <mesh position={[0, 0.16, 0]} castShadow material={olive ? materials.bushOlive : materials.bushMoss}>
        <dodecahedronGeometry args={[0.3, 1]} />
      </mesh>
      <mesh position={[0.15, 0.12, 0.08]} castShadow material={olive ? materials.bushOlive : materials.bushMoss}>
        <dodecahedronGeometry args={[0.22, 1]} />
      </mesh>
      <mesh position={[-0.12, 0.11, -0.07]} castShadow material={olive ? materials.bushMoss : materials.bushOlive}>
        <dodecahedronGeometry args={[0.2, 1]} />
      </mesh>
    </group>
  );

  const renderCypress = (key: string, pos: [number, number, number], scale = 1.0) => (
    <group key={key} position={pos} scale={scale}>
      <mesh position={[0, 0.6, 0]} castShadow material={materials.treeTrunk}>
        <cylinderGeometry args={[0.07, 0.11, 1.2, 8]} />
      </mesh>
      <mesh position={[0, 1.9, 0]} castShadow material={materials.cypressFoliage}>
        <coneGeometry args={[0.46, 2.5, 10]} />
      </mesh>
      <mesh position={[0, 3.2, 0]} castShadow material={materials.cypressFoliage}>
        <coneGeometry args={[0.36, 2.0, 10]} />
      </mesh>
      <mesh position={[0, 4.2, 0]} castShadow material={materials.cypressFoliage}>
        <coneGeometry args={[0.22, 1.5, 8]} />
      </mesh>
    </group>
  );

  const renderMultiStem = (key: string, pos: [number, number, number], scale = 1.0) => (
    <group key={key} position={pos} scale={scale}>
      <mesh position={[-0.1, 0.8, 0]} rotation={[0.15, 0, 0.2]} castShadow material={materials.treeTrunk}>
        <cylinderGeometry args={[0.035, 0.06, 1.6, 6]} />
      </mesh>
      <mesh position={[0.1, 0.85, 0.08]} rotation={[-0.18, 0.2, -0.22]} castShadow material={materials.treeTrunk}>
        <cylinderGeometry args={[0.03, 0.055, 1.7, 6]} />
      </mesh>
      <mesh position={[0, 0.75, -0.1]} rotation={[0.2, -0.3, -0.1]} castShadow material={materials.treeTrunk}>
        <cylinderGeometry args={[0.035, 0.05, 1.5, 6]} />
      </mesh>
      <mesh position={[-0.28, 1.75, 0.1]} castShadow material={materials.foliageLight}>
        <icosahedronGeometry args={[0.4, 1]} />
      </mesh>
      <mesh position={[0.3, 1.85, -0.1]} castShadow material={materials.foliageDark}>
        <icosahedronGeometry args={[0.38, 1]} />
      </mesh>
      <mesh position={[0.05, 2.15, -0.05]} castShadow material={materials.foliageLight}>
        <icosahedronGeometry args={[0.36, 1]} />
      </mesh>
      <mesh position={[-0.05, 1.5, -0.26]} castShadow material={materials.foliageDark}>
        <icosahedronGeometry args={[0.3, 1]} />
      </mesh>
    </group>
  );

  const renderOliveTree = (key: string, pos: [number, number, number], scale = 1.05) => (
    <group key={key} position={pos} scale={scale}>
      <mesh position={[0, 0.22, 0]} receiveShadow material={materials.concreteDark}>
        <boxGeometry args={[1.4, 0.44, 1.4]} />
      </mesh>
      <mesh position={[0, 0.44, 0]} material={materials.darkSlate}>
        <boxGeometry args={[1.2, 0.02, 1.2]} />
      </mesh>
      <mesh position={[0, 1.05, 0]} castShadow material={materials.treeTrunk}>
        <cylinderGeometry args={[0.08, 0.15, 1.3, 8]} />
      </mesh>
      <mesh position={[-0.15, 1.8, 0.06]} rotation={[0.22, 0.08, 0.35]} castShadow material={materials.treeTrunk}>
        <cylinderGeometry args={[0.05, 0.08, 1.0, 6]} />
      </mesh>
      <mesh position={[0.16, 1.85, -0.06]} rotation={[-0.18, 0.15, -0.3]} castShadow material={materials.treeTrunk}>
        <cylinderGeometry args={[0.045, 0.075, 1.05, 6]} />
      </mesh>
      <mesh position={[-0.22, 2.35, 0.12]} castShadow material={materials.foliageDark}>
        <icosahedronGeometry args={[0.48, 1]} />
      </mesh>
      <mesh position={[0.26, 2.45, -0.08]} castShadow material={materials.foliageLight}>
        <icosahedronGeometry args={[0.46, 1]} />
      </mesh>
      <mesh position={[0.04, 2.8, 0.04]} castShadow material={materials.foliageDark}>
        <icosahedronGeometry args={[0.44, 1]} />
      </mesh>
      <mesh position={[-0.06, 2.4, -0.24]} castShadow material={materials.foliageLight}>
        <icosahedronGeometry args={[0.38, 1]} />
      </mesh>
      <mesh position={[0.18, 2.15, 0.2]} castShadow material={materials.foliageDark}>
        <icosahedronGeometry args={[0.35, 1]} />
      </mesh>
    </group>
  );

  return (
    <group position={[0, 0, 0]}>
      {/* ================================================================= */}
      {/* 0. SOLID ARCHITECTURAL PLINTH & PERIMETER CURBS (GROUNDING BASE)  */}
      {/* ================================================================= */}
      <group position={[0, 0, 0]}>
        {/* Monolithic 0.6m thick Chamfered Limestone Plinth */}
        <mesh position={[0, -0.3, 0]} receiveShadow material={materials.limestonePlinth}>
          <boxGeometry args={[22.4, 0.6, 21.0]} />
        </mesh>

        {/* Crisp Perimeter Curb Walls Framing the Site */}
        <mesh position={[0, 0.08, 10.4]} receiveShadow material={materials.concrete}>
          <boxGeometry args={[22.4, 0.16, 0.25]} />
        </mesh>
        <mesh position={[0, 0.08, -10.4]} receiveShadow material={materials.concrete}>
          <boxGeometry args={[22.4, 0.16, 0.25]} />
        </mesh>
        <mesh position={[-11.1, 0.08, 0]} receiveShadow material={materials.concrete}>
          <boxGeometry args={[0.25, 0.16, 21.0]} />
        </mesh>
        <mesh position={[11.1, 0.08, 0]} receiveShadow material={materials.concrete}>
          <boxGeometry args={[0.25, 0.16, 21.0]} />
        </mesh>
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
        {/* Main Ground Floor Concrete Slab (Top surface at Y = 0.30) */}
        <mesh position={[0, 0.15, -0.8]} receiveShadow castShadow material={materials.concrete}>
          <boxGeometry args={[18.4, 0.3, 9.4]} />
        </mesh>

        {/* Upper Floor West Slab: ends at X = -0.5 (leaving open void between -0.5 and +1.5) */}
        <mesh position={[-4.85, 3.65, -0.8]} receiveShadow castShadow material={materials.concrete}>
          <boxGeometry args={[8.7, 0.3, 9.4]} />
        </mesh>
        {/* Upper Floor East Slab: starts at X = +1.5 */}
        <mesh position={[5.25, 3.65, -0.8]} receiveShadow castShadow material={materials.concrete}>
          <boxGeometry args={[7.5, 0.3, 9.4]} />
        </mesh>
        {/* Upper Floor Landing Bridge Slab: connects rear at Z = -3.8 (top at Y = 3.80) */}
        <mesh position={[0.5, 3.65, -3.8]} receiveShadow castShadow material={materials.concrete}>
          <boxGeometry args={[2.0, 0.3, 2.6]} />
        </mesh>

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
        {/* Guardrail returns around the upper landing opening (leaving clear central threshold for stairs arrival) */}
        {/* West return guardrail */}
        <mesh position={[-0.3, 4.3, -2.5]} material={materials.glass}>
          <boxGeometry args={[0.4, 1.0, 0.03]} />
        </mesh>
        <mesh position={[-0.3, 4.8, -2.5]} material={materials.bronzeFrame}>
          <boxGeometry args={[0.4, 0.04, 0.05]} />
        </mesh>
        {/* East return guardrail */}
        <mesh position={[1.3, 4.3, -2.5]} material={materials.glass}>
          <boxGeometry args={[0.4, 1.0, 0.03]} />
        </mesh>
        <mesh position={[1.3, 4.8, -2.5]} material={materials.bronzeFrame}>
          <boxGeometry args={[0.4, 0.04, 0.05]} />
        </mesh>

        {/* Continuous Solid Roof Slab Overhang with central skylight aperture */}
        <mesh position={[-4.8, 7.15, -0.4]} receiveShadow castShadow material={materials.concrete}>
          <boxGeometry args={[9.4, 0.3, 10.4]} />
        </mesh>
        <mesh position={[5.0, 7.15, -0.4]} receiveShadow castShadow material={materials.concrete}>
          <boxGeometry args={[9.0, 0.3, 10.4]} />
        </mesh>
        <mesh position={[0.5, 7.15, -4.5]} receiveShadow castShadow material={materials.concrete}>
          <boxGeometry args={[2.2, 0.3, 2.2]} />
        </mesh>
        <mesh position={[0.5, 7.15, 3.7]} receiveShadow castShadow material={materials.concrete}>
          <boxGeometry args={[2.2, 0.3, 2.2]} />
        </mesh>

        {/* Structural Pilotis / Columns (Grid of 10 architectural columns) */}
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
          <mesh
            key={`col-${idx}`}
            position={[x, 3.65, z]}
            receiveShadow
            castShadow
            material={materials.concrete}
          >
            <boxGeometry args={[0.38, 6.7, 0.38]} />
          </mesh>
        ))}

        {/* Structural Rear Concrete Shear Walls */}
        <mesh position={[-4.8, 3.65, -5.3]} receiveShadow castShadow material={materials.concrete}>
          <boxGeometry args={[8.8, 6.7, 0.3]} />
        </mesh>
        <mesh position={[5.0, 3.65, -5.3]} receiveShadow castShadow material={materials.concrete}>
          <boxGeometry args={[8.4, 6.7, 0.3]} />
        </mesh>
        <mesh position={[0.5, 3.65, -5.3]} receiveShadow castShadow material={materials.concrete}>
          <boxGeometry args={[2.0, 6.7, 0.3]} />
        </mesh>

        {/* West Side Shear Wall (Solid brutalist concrete flank) */}
        <mesh position={[-9.0, 3.65, -0.8]} receiveShadow castShadow material={materials.concrete}>
          <boxGeometry args={[0.3, 6.7, 9.4]} />
        </mesh>

        {/* East Side Wall with Vertical Slot Openings */}
        <mesh position={[9.0, 3.65, -2.5]} receiveShadow castShadow material={materials.concrete}>
          <boxGeometry args={[0.3, 6.7, 5.6]} />
        </mesh>
        <mesh position={[9.0, 3.65, 2.4]} receiveShadow castShadow material={materials.concrete}>
          <boxGeometry args={[0.3, 6.7, 2.2]} />
        </mesh>
      </group>

      {/* ================================================================= */}
      {/* 3. TIMBER LOUVERS & ARCHITECTURAL GLASS FACADE (STAGE 03)        */}
      {/* OPEN LIVING ROOM GLASS & REDUCED BRISE-SOLEIL TIMBER LOUVERS     */}
      {/* ================================================================= */}
      <group ref={facadeGroupRef}>
        {/* Left Upper Bay: Master Suite Cedar Brise-Soleil (8 vertical fins) */}
        {Array.from({ length: 8 }).map((_, i) => (
          <mesh
            key={`louver-left-${i}`}
            position={[-8.6 + i * 0.42, 5.4, 3.75]}
            receiveShadow
            castShadow
            material={materials.timberLouver}
          >
            <boxGeometry args={[0.06, 3.1, 0.18]} />
          </mesh>
        ))}

        {/* Far-Right Bay: Study Corner Cedar Brise-Soleil (6 vertical fins) */}
        {Array.from({ length: 6 }).map((_, i) => (
          <mesh
            key={`louver-right-${i}`}
            position={[6.4 + i * 0.42, 5.4, 3.75]}
            receiveShadow
            castShadow
            material={materials.timberLouver}
          >
            <boxGeometry args={[0.06, 3.1, 0.18]} />
          </mesh>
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
        <mesh position={[-4.6, 4.2, 3.5]} receiveShadow castShadow material={materials.concrete}>
          <boxGeometry args={[8.4, 0.8, 0.2]} />
        </mesh>
      </group>

      {/* ================================================================= */}
      {/* 5. FURNISHED INTERIOR ROOMS (ZERO FLOATING FURNITURE)             */}
      {/* ================================================================= */}
      <group ref={interiorGroupRef}>
        {/* --- ROOM A: DOUBLE-HEIGHT LIVING ROOM (WEST GROUND, FLOOR Y = 0.30) --- */}
        <group position={[-4.8, 0.30, 0.2]}>
          {/* Textured Wool Area Rug resting flush on floor Y = 0.30 */}
          <mesh position={[0, 0.01, 0.4]} receiveShadow material={materials.linenFabric}>
            <boxGeometry args={[4.6, 0.02, 3.4]} />
          </mesh>

          {/* Modular Sectional Sofa resting flush at Y = 0.02 */}
          <group position={[-0.2, 0.02, 0.0]}>
            <mesh position={[0, 0.22, 0]} receiveShadow castShadow material={materials.linenFabric}>
              <boxGeometry args={[3.4, 0.44, 1.1]} />
            </mesh>
            <mesh position={[-1.25, 0.22, 0.9]} receiveShadow castShadow material={materials.linenFabric}>
              <boxGeometry args={[0.9, 0.44, 1.4]} />
            </mesh>
            <mesh position={[0, 0.58, -0.42]} receiveShadow castShadow material={materials.linenFabric}>
              <boxGeometry args={[3.4, 0.4, 0.26]} />
            </mesh>
            <mesh position={[-0.4, 0.52, -0.18]} castShadow material={materials.linenCharcoal}>
              <boxGeometry args={[0.55, 0.35, 0.18]} />
            </mesh>
            <mesh position={[0.7, 0.52, -0.18]} castShadow material={materials.linenCharcoal}>
              <boxGeometry args={[0.55, 0.35, 0.18]} />
            </mesh>
          </group>

          {/* Low Coffee Table resting flush at Y = 0.02 */}
          <mesh position={[0, 0.15, 1.2]} receiveShadow castShadow material={materials.concreteDark}>
            <boxGeometry args={[2.0, 0.24, 0.9]} />
          </mesh>
          <mesh position={[0.3, 0.29, 1.2]} castShadow material={materials.artworkCanvas}>
            <boxGeometry args={[0.32, 0.04, 0.24]} />
          </mesh>
          <mesh position={[-0.4, 0.31, 1.2]} castShadow material={materials.darkSteel}>
            <cylinderGeometry args={[0.08, 0.06, 0.08, 16]} />
          </mesh>

          {/* Basalt Fireplace Hearth flush with floor */}
          <mesh position={[-3.8, 1.0, -0.2]} receiveShadow castShadow material={materials.concreteDark}>
            <boxGeometry args={[0.4, 2.0, 3.2]} />
          </mesh>
          <mesh position={[-3.55, 0.6, -0.2]} material={materials.warmGlow}>
            <boxGeometry args={[0.06, 0.14, 1.8]} />
          </mesh>

          {/* Recessed Wall Book Shelving */}
          <group position={[-3.8, 2.6, -2.6]}>
            {[0, 0.8, 1.6].map((y, i) => (
              <mesh key={`liv-shelf-${i}`} position={[0.1, y, 0]} material={materials.oakInterior}>
                <boxGeometry args={[0.28, 0.04, 2.4]} />
              </mesh>
            ))}
            <mesh position={[0.1, 0.95, -0.6]} castShadow material={materials.concrete}>
              <cylinderGeometry args={[0.14, 0.18, 0.3, 16]} />
            </mesh>
            <mesh position={[0.1, 0.16, 0.2]} material={materials.darkSteel}>
              <boxGeometry args={[0.16, 0.26, 0.7]} />
            </mesh>
          </group>
        </group>

        {/* --- ROOM B: KITCHEN & DINING PAVILION (EAST GROUND, FLOOR Y = 0.30) --- */}
        <group position={[4.6, 0.30, 0.2]}>
          <group position={[0, 0, 0]}>
            <mesh position={[0, 0.46, 0]} receiveShadow castShadow material={materials.quartzIsland}>
              <boxGeometry args={[3.8, 0.92, 1.2]} />
            </mesh>
            <mesh position={[0, 0.05, 0]} material={materials.darkSteel}>
              <boxGeometry args={[3.6, 0.1, 1.0]} />
            </mesh>
            <mesh position={[-0.8, 0.94, 0]} castShadow material={materials.oakInterior}>
              <boxGeometry args={[0.45, 0.03, 0.3]} />
            </mesh>
            <mesh position={[0.6, 0.98, 0.1]} castShadow material={materials.concrete}>
              <cylinderGeometry args={[0.16, 0.1, 0.12, 16]} />
            </mesh>
            {[-1.1, 0, 1.1].map((x, i) => (
              <group key={`stool-${i}`} position={[x, 0, 0.85]}>
                <mesh position={[0, 0.32, 0]} castShadow material={materials.darkSteel}>
                  <cylinderGeometry args={[0.02, 0.02, 0.64, 8]} />
                </mesh>
                <mesh position={[0, 0.66, 0]} castShadow material={materials.oakInterior}>
                  <cylinderGeometry args={[0.22, 0.22, 0.05, 16]} />
                </mesh>
              </group>
            ))}
          </group>

          <group position={[0, 0, -3.0]}>
            <mesh position={[0, 0.72, 0]} receiveShadow castShadow material={materials.oakInterior}>
              <boxGeometry args={[3.2, 0.06, 1.1]} />
            </mesh>
            <mesh position={[-1.3, 0.35, 0]} castShadow material={materials.darkSteel}>
              <boxGeometry args={[0.08, 0.7, 0.8]} />
            </mesh>
            <mesh position={[1.3, 0.35, 0]} castShadow material={materials.darkSteel}>
              <boxGeometry args={[0.08, 0.7, 0.8]} />
            </mesh>
            {[-1.0, 0, 1.0].map((x, i) => (
              <React.Fragment key={`chair-set-${i}`}>
                <mesh position={[x, 0.44, 0.7]} castShadow material={materials.linenCharcoal}>
                  <boxGeometry args={[0.48, 0.06, 0.44]} />
                </mesh>
                <mesh position={[x, 0.65, 0.9]} castShadow material={materials.darkSteel}>
                  <boxGeometry args={[0.48, 0.38, 0.04]} />
                </mesh>
                <mesh position={[x, 0.44, -0.7]} castShadow material={materials.linenCharcoal}>
                  <boxGeometry args={[0.48, 0.06, 0.44]} />
                </mesh>
                <mesh position={[x, 0.65, -0.9]} castShadow material={materials.darkSteel}>
                  <boxGeometry args={[0.48, 0.38, 0.04]} />
                </mesh>
              </React.Fragment>
            ))}
            <mesh position={[0, 2.2, 0]} material={materials.bronzeFrame}>
              <boxGeometry args={[2.8, 0.04, 0.04]} />
            </mesh>
            <mesh position={[0, 2.18, 0]} material={materials.warmGlow}>
              <boxGeometry args={[2.6, 0.02, 0.02]} />
            </mesh>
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
              {/* 14 Evenly Spaced Solid Oak Treads */}
              {Array.from({ length: numTreads }).map((_, i) => {
                const stepTopY = groundSlabTopY + (i + 1) * risePerTread;
                const stepCenterY = stepTopY - treadThickness / 2;
                const stepZ = startZ - i * (totalRunZ / (numTreads - 1));
                return (
                  <mesh
                    key={`tread-step-${i}`}
                    position={[0, stepCenterY, stepZ]}
                    receiveShadow
                    castShadow
                    material={materials.oakInterior}
                  >
                    <boxGeometry args={[treadWidth, treadThickness, treadDepth]} />
                  </mesh>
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
          <mesh position={[0, 0.18, 0]} receiveShadow castShadow material={materials.oakInterior}>
            <boxGeometry args={[2.8, 0.36, 2.4]} />
          </mesh>
          <mesh position={[0, 0.42, 0.1]} receiveShadow castShadow material={materials.linenFabric}>
            <boxGeometry args={[2.2, 0.28, 2.1]} />
          </mesh>
          <mesh position={[-0.55, 0.62, -0.75]} castShadow material={materials.linenFabric}>
            <boxGeometry args={[0.7, 0.16, 0.4]} />
          </mesh>
          <mesh position={[0.55, 0.62, -0.75]} castShadow material={materials.linenFabric}>
            <boxGeometry args={[0.7, 0.16, 0.4]} />
          </mesh>

          <mesh position={[0, 1.4, -1.18]} material={materials.oakInterior}>
            <boxGeometry args={[3.8, 2.2, 0.08]} />
          </mesh>
          <mesh position={[0, 2.45, -1.12]} material={materials.warmGlow}>
            <boxGeometry args={[3.6, 0.04, 0.04]} />
          </mesh>

          {[-1.6, 1.6].map((x, i) => (
            <group key={`nightstand-${i}`} position={[x, 0.32, -0.5]}>
              <mesh receiveShadow material={materials.oakInterior}>
                <boxGeometry args={[0.6, 0.06, 0.4]} />
              </mesh>
              <mesh position={[0, 0.22, 0]} material={materials.warmGlow}>
                <cylinderGeometry args={[0.08, 0.12, 0.25, 12]} />
              </mesh>
            </group>
          ))}

          {/* Upper Balcony Planks */}
          <mesh position={[0, -0.02, 3.4]} receiveShadow material={materials.timberLouver}>
            <boxGeometry args={[7.8, 0.06, 1.8]} />
          </mesh>
          <mesh position={[0, 0.55, 4.2]} material={materials.glass}>
            <boxGeometry args={[7.8, 1.0, 0.04]} />
          </mesh>
        </group>

        {/* --- ROOM E: UPPER-RIGHT ARCHITECTURAL STUDY / LOUNGE (EAST UPPER, FLOOR Y = 3.80) --- */}
        <group position={[4.6, 3.80, -0.8]}>
          <mesh position={[0, 0.01, 0]} receiveShadow material={materials.oakInterior}>
            <boxGeometry args={[7.6, 0.02, 8.0]} />
          </mesh>
          <mesh position={[0, 0.02, 0.2]} receiveShadow material={materials.linenFabric}>
            <cylinderGeometry args={[1.8, 1.8, 0.015, 32]} />
          </mesh>

          {/* Wall-Mounted Modular Oak Book Shelving against rear shear wall */}
          <group position={[0, 1.6, -3.6]}>
            {[0, 0.8, 1.6].map((y, i) => (
              <mesh key={`study-shelf-${i}`} position={[0, y, 0]} material={materials.oakInterior}>
                <boxGeometry args={[3.6, 0.04, 0.32]} />
              </mesh>
            ))}
            <mesh position={[-0.9, 0.18, 0]} material={materials.darkSteel}>
              <boxGeometry args={[0.7, 0.3, 0.2]} />
            </mesh>
            <mesh position={[0.6, 0.18, 0]} material={materials.concreteDark}>
              <boxGeometry args={[0.5, 0.3, 0.2]} />
            </mesh>
            <mesh position={[-0.2, 0.96, 0]} castShadow material={materials.limestonePlinth}>
              <cylinderGeometry args={[0.1, 0.12, 0.24, 16]} />
            </mesh>
          </group>

          {/* Modernist Lounge Chair: LEGS REST FLUSH ON RUG (Y = 0.02) */}
          <group position={[-0.8, 0.02, 0.4]} rotation={[0, 0.35, 0]}>
            {[-0.35, 0.35].map((x, ix) =>
              [-0.35, 0.35].map((z, iz) => (
                <mesh key={`chair-leg-${ix}-${iz}`} position={[x, 0.14, z]} castShadow material={materials.bronzeFrame}>
                  <cylinderGeometry args={[0.018, 0.015, 0.28, 8]} />
                </mesh>
              ))
            )}
            <mesh position={[0, 0.28, 0]} castShadow material={materials.bronzeFrame}>
              <boxGeometry args={[0.82, 0.04, 0.82]} />
            </mesh>
            <mesh position={[0, 0.36, 0]} receiveShadow castShadow material={materials.linenFabric}>
              <boxGeometry args={[0.78, 0.14, 0.78]} />
            </mesh>
            <mesh position={[0, 0.72, -0.32]} rotation={[-0.2, 0, 0]} castShadow material={materials.linenFabric}>
              <boxGeometry args={[0.76, 0.52, 0.12]} />
            </mesh>
          </group>

          {/* Low Round Side Table resting flush on rug */}
          <group position={[-0.1, 0.02, 0.4]}>
            <mesh position={[0, 0.2, 0]} receiveShadow castShadow material={materials.concreteDark}>
              <cylinderGeometry args={[0.24, 0.24, 0.4, 20]} />
            </mesh>
            <mesh position={[0, 0.44, 0]} castShadow material={materials.artworkCanvas}>
              <cylinderGeometry args={[0.06, 0.05, 0.08, 12]} />
            </mesh>
          </group>

          {/* Warm Minimalist Slender Floor Lamp resting flush on floor */}
          <group position={[1.4, 0.01, 1.2]}>
            <mesh position={[0, 0.015, 0]} material={materials.bronzeFrame}>
              <cylinderGeometry args={[0.18, 0.18, 0.03, 16]} />
            </mesh>
            <mesh position={[0, 0.95, 0]} material={materials.bronzeFrame}>
              <cylinderGeometry args={[0.015, 0.015, 1.9, 8]} />
            </mesh>
            <mesh position={[-0.15, 1.85, 0]} rotation={[0, 0, 0.3]} material={materials.warmGlow}>
              <coneGeometry args={[0.16, 0.22, 16]} />
            </mesh>
          </group>

          {/* Framed Architectural Artwork on East Shear Wall */}
          <group position={[3.6, 1.8, -0.5]} rotation={[0, -Math.PI / 2, 0]}>
            <mesh material={materials.bronzeFrame}>
              <boxGeometry args={[1.8, 1.3, 0.04]} />
            </mesh>
            <mesh position={[0, 0, 0.025]} material={materials.artworkCanvas}>
              <planeGeometry args={[1.7, 1.2]} />
            </mesh>
            <mesh position={[0, 0, 0.03]} material={materials.artworkInk}>
              <planeGeometry args={[0.6, 0.6]} />
            </mesh>
          </group>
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

        {/* --- 6.1 PERIMETER COURTYARD CONCRETE PRIVACY WALLS (AT PLINTH OUTER EDGES) --- */}
        <mesh position={[-10.4, 1.5, -0.25]} receiveShadow castShadow material={materials.concrete}>
          <boxGeometry args={[0.3, 3.0, 20.5]} />
        </mesh>
        <mesh position={[10.4, 1.5, -0.25]} receiveShadow castShadow material={materials.concrete}>
          <boxGeometry args={[0.3, 3.0, 20.5]} />
        </mesh>
        <mesh position={[0, 1.5, -10.35]} receiveShadow castShadow material={materials.concrete}>
          <boxGeometry args={[21.1, 3.0, 0.3]} />
        </mesh>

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

        {/* Sculpted Natural Boulders in the front-left gravel */}
        {renderBoulder("fl-boulder-1", [-7.2, 0.22, 6.8], [0.75, 0.45, 0.58], [0.2, 0.8, -0.3], materials.boulderStone1)}
        {renderBoulder("fl-boulder-2", [-6.6, 0.18, 7.5], [0.55, 0.36, 0.48], [-0.3, 1.2, 0.1], materials.boulderStone2)}
        {renderBoulder("fl-boulder-3", [-8.6, 0.26, 5.6], [0.85, 0.52, 0.72], [0.4, -0.6, 0.2], materials.boulderStone1)}
        {renderBoulder("fl-boulder-4", [-5.2, 0.18, 9.5], [0.62, 0.34, 0.52], [0.1, 0.4, 0.5], materials.boulderStone2)}
        {renderBoulder("fl-boulder-5", [-2.4, 0.15, 9.5], [0.50, 0.28, 0.42], [-0.2, 0.9, -0.4], materials.boulderStone1)}

        {/* Spiky Agave / Yucca rosettes in front-left rockery */}
        {renderAgave("fl-agave-1", [-6.9, 0.03, 6.3], 1.1, true)}
        {renderAgave("fl-agave-2", [-6.3, 0.03, 7.8], 0.9, false)}
        {renderAgave("fl-agave-3", [-8.2, 0.03, 6.0], 1.05, true)}
        {renderAgave("fl-agave-4", [-4.6, 0.03, 9.5], 0.95, false)}
        {renderAgave("fl-agave-5", [-5.8, 0.03, 8.8], 0.85, true)}

        {/* Low Groundcover Bushes in front-left rockery */}
        {renderBush("fl-bush-1", [-7.5, 0.03, 7.2], [1.1, 0.55, 1.0], false)}
        {renderBush("fl-bush-2", [-6.8, 0.03, 6.0], [0.9, 0.5, 0.9], true)}
        {renderBush("fl-bush-3", [-8.9, 0.03, 6.4], [1.0, 0.6, 1.0], false)}
        {renderBush("fl-bush-4", [-5.8, 0.03, 9.4], [0.85, 0.5, 0.85], true)}
        {renderBush("fl-bush-5", [-1.8, 0.03, 9.5], [0.8, 0.45, 0.8], false)}

        {/* Front-Left Trees: Sculptural Olive Tree + Multi-Stem Architectural Specimen */}
        {renderOliveTree("fl-olive", [-8.3, 0, 8.2], 1.05)}
        {renderMultiStem("fl-multistem", [-7.2, 0, 5.2], 1.05)}

        {/* Front-Right Courtyard Corner: Sculptural Olive Tree + Border Accents */}
        {renderOliveTree("fr-olive", [9.3, 0, 8.2], 1.05)}
        {renderAgave("fr-agave", [9.2, 0.03, 7.2], 0.95, false)}
        {renderBush("fr-bush", [9.4, 0.03, 9.2], [0.85, 0.5, 0.85], true)}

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

        {/* Sculpted Natural Boulders in the rear gravel */}
        {renderBoulder("rear-boulder-1", [-3.2, 0.22, -8.2], [0.8, 0.48, 0.62], [0.3, 0.5, -0.2], materials.boulderStone1)}
        {renderBoulder("rear-boulder-2", [-2.4, 0.18, -8.6], [0.55, 0.35, 0.48], [-0.2, 1.1, 0.3], materials.boulderStone2)}
        {renderBoulder("rear-boulder-3", [1.5, 0.24, -8.4], [0.72, 0.44, 0.58], [0.1, -0.8, 0.4], materials.boulderStone1)}
        {renderBoulder("rear-boulder-4", [6.8, 0.20, -7.4], [0.65, 0.38, 0.5], [-0.4, 0.6, -0.1], materials.boulderStone2)}
        {renderBoulder("rear-boulder-5", [-8.0, 0.22, -7.2], [0.6, 0.36, 0.5], [0.2, 0.3, 0.2], materials.boulderStone1)}

        {/* Spiky Agave / Yucca rosettes in the rear backyard */}
        {renderAgave("rear-agave-1", [-3.6, 0.03, -8.6], 1.05, true)}
        {renderAgave("rear-agave-2", [-2.1, 0.03, -8.2], 0.9, false)}
        {renderAgave("rear-agave-3", [1.9, 0.03, -8.8], 1.1, true)}
        {renderAgave("rear-agave-4", [7.3, 0.03, -7.6], 0.95, false)}
        {renderAgave("rear-agave-5", [-7.4, 0.03, -7.5], 0.9, true)}

        {/* Low Groundcover Bushes in the rear backyard */}
        {renderBush("rear-bush-1", [-3.0, 0.03, -7.8], [1.1, 0.55, 1.0], false)}
        {renderBush("rear-bush-2", [1.2, 0.03, -8.0], [0.95, 0.5, 0.95], true)}
        {renderBush("rear-bush-3", [6.4, 0.03, -7.2], [0.9, 0.5, 0.9], false)}
        {renderBush("rear-bush-4", [-8.4, 0.03, -7.6], [0.85, 0.45, 0.85], true)}

        {/* Varied Trees in the rear backyard: Sculptural Olive + Multi-Stem + 2 Tall Italian Cypresses */}
        {renderOliveTree("rear-olive", [-5.5, 0, -8.5], 1.1)}
        {renderMultiStem("rear-multistem", [-0.8, 0, -8.6], 1.0)}
        {renderCypress("rear-cypress-1", [3.2, 0, -8.8], 1.05)}
        {renderCypress("rear-cypress-2", [8.0, 0, -8.8], 0.95)}
      </group>
    </group>
  );
}
