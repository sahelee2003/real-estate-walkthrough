"use client";

import React, { useMemo } from "react";
import * as THREE from "three";

/**
 * Generates a BoxGeometry whose UVs are scaled proportionally to each face's
 * physical world dimensions (width, height, depth) divided by `tileSize` (meters).
 * Guarantees zero texture stretching or squashing across columns, beams, and long walls.
 */
export function createWorldUVBoxGeometry(
  width: number,
  height: number,
  depth: number,
  tileSize = 2.4,
  uvOffset: [number, number] = [0, 0]
): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(width, height, depth);
  const pos = geo.attributes.position;
  const norm = geo.attributes.normal;
  const uv = geo.attributes.uv;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    const nx = Math.abs(norm.getX(i));
    const ny = Math.abs(norm.getY(i));

    let u = 0;
    let v = 0;

    if (nx > 0.5) {
      // ±X face: spans depth (Z) x height (Y)
      u = (z / (depth || 1) + 0.5) * (depth / tileSize);
      v = (y / (height || 1) + 0.5) * (height / tileSize);
    } else if (ny > 0.5) {
      // ±Y face: spans width (X) x depth (Z)
      u = (x / (width || 1) + 0.5) * (width / tileSize);
      v = (z / (depth || 1) + 0.5) * (depth / tileSize);
    } else {
      // ±Z face: spans width (X) x height (Y)
      u = (x / (width || 1) + 0.5) * (width / tileSize);
      v = (y / (height || 1) + 0.5) * (height / tileSize);
    }

    uv.setXY(i, u + uvOffset[0], v + uvOffset[1]);
  }

  uv.needsUpdate = true;
  return geo;
}

interface WorldUVBoxProps {
  args: [number, number, number];
  tileSize?: number;
  uvOffset?: [number, number];
  position?: [number, number, number];
  rotation?: [number, number, number];
  material: THREE.Material;
  castShadow?: boolean;
  receiveShadow?: boolean;
}

/**
 * Reusable mesh wrapper with automatic 1:1 world-scale UVs per face.
 */
export function WorldUVBox({
  args,
  tileSize = 2.4,
  uvOffset = [0, 0],
  position,
  rotation,
  material,
  castShadow = false,
  receiveShadow = false,
}: WorldUVBoxProps) {
  const [w, h, d] = args;
  const [ou, ov] = uvOffset;

  const geometry = useMemo(
    () => createWorldUVBoxGeometry(w, h, d, tileSize, [ou, ov]),
    [w, h, d, tileSize, ou, ov]
  );

  return (
    <mesh
      geometry={geometry}
      position={position}
      rotation={rotation}
      material={material}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
    />
  );
}

interface ArchitecturalWallPanelProps {
  /** Base center [x, floorY, z] on the structural wall's interior face */
  floorCenter: [number, number, number];
  /** Clear floor-to-ceiling height in meters (e.g. 3.20m) */
  height: number;
  /** Horizontal span along wall axis */
  length: number;
  /** "z" means wall runs along Z axis (West/East wall); "x" means along X axis (Rear wall) */
  axis: "x" | "z";
  /** Direction pointing into the room (+1 or -1) */
  inwardDir: 1 | -1;
  plasterMaterial: THREE.Material;
  revealMaterial: THREE.Material;
  trimMaterial: THREE.Material;
  uvOffset?: [number, number];
}

/**
 * Architectural interior wall lining with warm plaster finish,
 * 4cm recessed shadow-gap floor skirting, and 4cm ceiling shadow reveal.
 */
export function ArchitecturalWallPanel({
  floorCenter,
  height,
  length,
  axis,
  inwardDir,
  plasterMaterial,
  revealMaterial,
  trimMaterial,
  uvOffset = [0, 0],
}: ArchitecturalWallPanelProps) {
  const [cx, floorY, cz] = floorCenter;
  const gap = 0.04;
  const panelHeight = height - gap * 2;
  const panelThickness = 0.026;
  const revealThickness = 0.014;
  const offset = inwardDir * (panelThickness / 2);
  const revealOffset = inwardDir * (revealThickness / 2);

  const panelSize: [number, number, number] =
    axis === "x"
      ? [length, panelHeight, panelThickness]
      : [panelThickness, panelHeight, length];

  const gapSize: [number, number, number] =
    axis === "x" ? [length, gap, revealThickness] : [revealThickness, gap, length];

  const beadSize: [number, number, number] =
    axis === "x"
      ? [length, 0.01, panelThickness + 0.004]
      : [panelThickness + 0.004, 0.01, length];

  const posWithOffset = (y: number, off: number): [number, number, number] =>
    axis === "x" ? [cx, y, cz + off] : [cx + off, y, cz];

  return (
    <group>
      {/* Main World-UV Tactile Plaster Feature Panel */}
      <WorldUVBox
        args={panelSize}
        tileSize={2.4}
        uvOffset={uvOffset}
        position={posWithOffset(floorY + height / 2, offset)}
        material={plasterMaterial}
        receiveShadow
        castShadow
      />

      {/* Recessed Shadow-Gap Floor Skirting */}
      <mesh
        position={posWithOffset(floorY + gap / 2, revealOffset)}
        material={revealMaterial}
        receiveShadow
      >
        <boxGeometry args={gapSize} />
      </mesh>
      <mesh
        position={posWithOffset(floorY + gap + 0.005, offset)}
        material={trimMaterial}
      >
        <boxGeometry args={beadSize} />
      </mesh>

      {/* Clean Ceiling Shadow Reveal */}
      <mesh
        position={posWithOffset(floorY + height - gap / 2, revealOffset)}
        material={revealMaterial}
      >
        <boxGeometry args={gapSize} />
      </mesh>
      <mesh
        position={posWithOffset(floorY + height - gap - 0.005, offset)}
        material={trimMaterial}
      >
        <boxGeometry args={beadSize} />
      </mesh>
    </group>
  );
}
