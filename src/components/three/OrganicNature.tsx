"use client";

import React, { useMemo, useRef, useLayoutEffect } from "react";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";
import {
  createTaperedBranchGeometry,
  createLeafClusterGeometry,
  createGrassBladeGeometry,
  createJaggedRockGeometry,
  buildCanopyInstances,
  buildLawnBladeInstances,
} from "@/utils/organicGeometry";

interface InstancedFoliageMeshProps {
  geometry: THREE.BufferGeometry;
  material: THREE.Material;
  matrices: THREE.Matrix4[];
  colors: THREE.Color[];
  castShadow?: boolean;
  receiveShadow?: boolean;
}

/**
 * Reusable InstancedMesh renderer that applies transforms & per-instance vertex colors
 * inside useLayoutEffect cleanly for React Compiler compliance.
 */
function InstancedFoliageMesh({
  geometry,
  material,
  matrices,
  colors,
  castShadow = true,
  receiveShadow = true,
}: InstancedFoliageMeshProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    for (let i = 0; i < matrices.length; i++) {
      mesh.setMatrixAt(i, matrices[i]);
      mesh.setColorAt(i, colors[i]);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [matrices, colors]);

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, material, matrices.length]}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
      frustumCulled={false}
    />
  );
}

interface SculptedTreeProps {
  variant: "olive" | "multistem" | "cypress";
  position: [number, number, number];
  scale?: number;
  seed?: number;
  trunkMaterial: THREE.Material;
  planterMaterial?: THREE.Material;
  soilMaterial?: THREE.Material;
  withPlanter?: boolean;
}

/**
 * Multi-branching tapered trunk + 240+ InstancedMesh leaf-cluster canopy
 * rendered in 3 natural shades (deep forest, olive, sage green).
 */
export function SculptedTree({
  variant,
  position,
  scale = 1.0,
  seed = 1,
  trunkMaterial,
  planterMaterial,
  soilMaterial,
  withPlanter = false,
}: SculptedTreeProps) {
  const leafClusterGeo = useMemo(() => createLeafClusterGeometry(), []);

  // Neutral white DoubleSide standard material so instanced vertex colors control exact 3 leaf shades
  const leafMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#FFFFFF",
        roughness: 0.78,
        metalness: 0.02,
        side: THREE.DoubleSide,
      }),
    []
  );

  const treeData = useMemo(() => {
    if (variant === "olive") {
      const branches = [
        // Gnarled main trunk rising from planter soil
        createTaperedBranchGeometry(
          [
            [0, 0.38, 0],
            [0.05, 0.92, -0.02],
            [-0.04, 1.48, 0.04],
            [0.02, 1.95, 0.0],
          ],
          0.14,
          0.075,
          12,
          9
        ),
        // Primary spreading bough West
        createTaperedBranchGeometry(
          [
            [-0.03, 1.52, 0.02],
            [-0.28, 1.95, 0.14],
            [-0.56, 2.38, 0.22],
          ],
          0.068,
          0.022,
          10,
          7
        ),
        // Primary spreading bough East
        createTaperedBranchGeometry(
          [
            [0.02, 1.62, 0.0],
            [0.32, 2.02, -0.14],
            [0.62, 2.42, -0.18],
          ],
          0.065,
          0.022,
          10,
          7
        ),
        // Rear crown limb
        createTaperedBranchGeometry(
          [
            [0.0, 1.72, -0.02],
            [-0.12, 2.18, -0.32],
            [-0.22, 2.58, -0.52],
          ],
          0.055,
          0.018,
          9,
          6
        ),
        // Front upper crown limb
        createTaperedBranchGeometry(
          [
            [0.02, 1.85, 0.02],
            [0.14, 2.34, 0.28],
            [0.24, 2.74, 0.42],
          ],
          0.052,
          0.018,
          9,
          6
        ),
        // Central apex twig
        createTaperedBranchGeometry(
          [
            [0.02, 1.9, 0.0],
            [0.0, 2.45, -0.04],
            [0.06, 2.92, 0.02],
          ],
          0.048,
          0.015,
          8,
          6
        ),
      ];

      // 6 anchors * 44 clusters = 264 varied leaf clusters
      const canopy = buildCanopyInstances(
        [
          [-0.56, 2.46, 0.22],
          [0.62, 2.48, -0.18],
          [-0.22, 2.64, -0.5],
          [0.24, 2.78, 0.42],
          [0.05, 2.98, 0.02],
          [0.0, 2.38, 0.02],
        ],
        44,
        [0.44, 0.34, 0.44],
        seed + 10
      );

      return { branches, canopy };
    }

    if (variant === "multistem") {
      const branches = [
        createTaperedBranchGeometry(
          [
            [-0.08, 0.0, 0.0],
            [-0.18, 0.72, 0.08],
            [-0.36, 1.48, 0.18],
            [-0.46, 1.98, 0.24],
          ],
          0.065,
          0.018,
          12,
          7
        ),
        createTaperedBranchGeometry(
          [
            [0.08, 0.0, 0.06],
            [0.22, 0.8, -0.06],
            [0.42, 1.56, -0.14],
            [0.54, 2.08, -0.18],
          ],
          0.06,
          0.018,
          12,
          7
        ),
        createTaperedBranchGeometry(
          [
            [0.0, 0.0, -0.08],
            [-0.06, 0.78, -0.22],
            [-0.08, 1.58, -0.34],
            [0.04, 2.25, -0.26],
          ],
          0.058,
          0.016,
          12,
          7
        ),
        createTaperedBranchGeometry(
          [
            [0.02, 0.65, 0.02],
            [0.06, 1.38, 0.14],
            [0.14, 2.02, 0.24],
          ],
          0.045,
          0.014,
          9,
          6
        ),
      ];

      // 5 anchors * 46 clusters = 230 leaf clusters
      const canopy = buildCanopyInstances(
        [
          [-0.46, 2.04, 0.24],
          [0.54, 2.12, -0.18],
          [0.04, 2.32, -0.24],
          [0.14, 2.06, 0.24],
          [-0.12, 1.82, -0.04],
        ],
        46,
        [0.4, 0.3, 0.4],
        seed + 20
      );

      return { branches, canopy };
    }

    // variant === "cypress": Tapered upright spire of dense foliage tufts along central trunk
    const branches = [
      createTaperedBranchGeometry(
        [
          [0, 0, 0],
          [0.03, 1.4, -0.02],
          [-0.02, 2.8, 0.02],
          [0.0, 4.4, 0.0],
        ],
        0.11,
        0.02,
        14,
        8
      ),
    ];

    // Layered spire anchors tapering from base (y=1.35) to tip (y=4.85)
    const anchors: [number, number, number][] = [];
    for (let layer = 0; layer < 8; layer++) {
      const t = layer / 7;
      const y = 1.35 + t * 3.45;
      const r = (1.0 - t * 0.82) * 0.24;
      anchors.push([r, y, 0]);
      anchors.push([-r * 0.5, y + 0.12, r * 0.86]);
      anchors.push([-r * 0.5, y + 0.22, -r * 0.86]);
    }

    // 24 anchors * 11 clusters = 264 sculpted cypress clusters
    const canopy = buildCanopyInstances(anchors, 11, [0.22, 0.24, 0.22], seed + 30);
    return { branches, canopy };
  }, [variant, seed]);

  return (
    <group position={position} scale={scale}>
      {withPlanter && planterMaterial && soilMaterial && (
        <>
          <RoundedBox
            args={[1.4, 0.44, 1.4]}
            radius={0.02}
            smoothness={3}
            position={[0, 0.22, 0]}
            receiveShadow
            castShadow
            material={planterMaterial}
          />
          <mesh position={[0, 0.44, 0]} receiveShadow material={soilMaterial}>
            <boxGeometry args={[1.22, 0.025, 1.22]} />
          </mesh>
        </>
      )}

      {treeData.branches.map((branchGeo, idx) => (
        <mesh
          key={`branch-${idx}`}
          geometry={branchGeo}
          material={trunkMaterial}
          castShadow
          receiveShadow
        />
      ))}

      <InstancedFoliageMesh
        geometry={leafClusterGeo}
        material={leafMaterial}
        matrices={treeData.canopy.matrices}
        colors={treeData.canopy.colors}
      />
    </group>
  );
}

interface LeafyShrubProps {
  position: [number, number, number];
  scale?: [number, number, number];
  seed?: number;
}

/**
 * Low-lying leafy organic shrub composed of 42 angled leaf clusters
 * in 3 natural shades (no dodecahedrons/spheres).
 */
export function LeafyShrub({ position, scale = [1, 1, 1], seed = 1 }: LeafyShrubProps) {
  const leafClusterGeo = useMemo(() => createLeafClusterGeometry(), []);
  const leafMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#FFFFFF",
        roughness: 0.82,
        metalness: 0.01,
        side: THREE.DoubleSide,
      }),
    []
  );

  const canopy = useMemo(
    () =>
      buildCanopyInstances(
        [
          [0, 0.16, 0],
          [0.14, 0.12, 0.08],
          [-0.12, 0.12, -0.07],
        ],
        15,
        [0.24, 0.16, 0.24],
        seed + 500
      ),
    [seed]
  );

  return (
    <group position={position} scale={scale}>
      <InstancedFoliageMesh
        geometry={leafClusterGeo}
        material={leafMaterial}
        matrices={canopy.matrices}
        colors={canopy.colors}
      />
    </group>
  );
}

interface JaggedBoulderProps {
  position: [number, number, number];
  scale: [number, number, number];
  rotation: [number, number, number];
  material: THREE.Material;
  seed: number;
}

/**
 * Noise-displaced stratified jagged rock mesh.
 */
export function JaggedBoulder({
  position,
  scale,
  rotation,
  material,
  seed,
}: JaggedBoulderProps) {
  const geo = useMemo(() => createJaggedRockGeometry(seed), [seed]);
  return (
    <mesh
      geometry={geo}
      position={position}
      scale={scale}
      rotation={rotation}
      material={material}
      castShadow
      receiveShadow
    />
  );
}

/**
 * Instanced 3D Grass Blades spanning Front-Left & Rear Courtyard Lawn Beds.
 */
export function LawnGrassBed() {
  const bladeGeo = useMemo(() => createGrassBladeGeometry(), []);
  const bladeMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#FFFFFF",
        roughness: 0.88,
        metalness: 0.01,
        side: THREE.DoubleSide,
      }),
    []
  );

  const instances = useMemo(
    () =>
      buildLawnBladeInstances(
        [
          // Front-Left Lawn Bed
          { center: [-3.6, 0.052, 7.0], size: [4.7, 4.5], count: 680 },
          // West Rear Lawn Bed
          { center: [-6.2, 0.052, -7.8], size: [5.5, 3.1], count: 480 },
          // East Rear Lawn Bed
          { center: [5.2, 0.052, -7.8], size: [6.3, 3.1], count: 540 },
        ],
        777
      ),
    []
  );

  return (
    <InstancedFoliageMesh
      geometry={bladeGeo}
      material={bladeMaterial}
      matrices={instances.matrices}
      colors={instances.colors}
      castShadow={false}
      receiveShadow
    />
  );
}
