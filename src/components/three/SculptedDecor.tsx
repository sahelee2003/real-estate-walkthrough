"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";
import {
  createLatheVaseGeometry,
  createLatheBowlGeometry,
  createTaperedBranchGeometry,
  createLeafClusterGeometry,
} from "@/utils/organicGeometry";
import { createArtworkTexture } from "@/utils/proceduralTextures";

interface VaseWithBranchesProps {
  position: [number, number, number];
  variant?: "amphora" | "bulbous" | "fluted";
  scale?: number;
  withBranches?: boolean;
  vaseMaterial: THREE.Material;
  branchMaterial?: THREE.Material;
  leafMaterial?: THREE.Material;
}

export function VaseWithBranches({
  position,
  variant = "amphora",
  scale = 1.0,
  withBranches = true,
  vaseMaterial,
  branchMaterial,
  leafMaterial,
}: VaseWithBranchesProps) {
  const vaseGeo = useMemo(() => createLatheVaseGeometry(variant, scale), [variant, scale]);
  const stemGeos = useMemo(() => {
    if (!withBranches) return [];
    return [
      createTaperedBranchGeometry(
        [
          [0, 0.34 * scale, 0],
          [-0.04 * scale, 0.56 * scale, 0.03 * scale],
          [-0.12 * scale, 0.78 * scale, 0.06 * scale],
        ],
        0.008 * scale,
        0.003 * scale,
        7,
        5
      ),
      createTaperedBranchGeometry(
        [
          [0, 0.34 * scale, 0],
          [0.05 * scale, 0.54 * scale, -0.02 * scale],
          [0.14 * scale, 0.72 * scale, -0.05 * scale],
        ],
        0.007 * scale,
        0.003 * scale,
        7,
        5
      ),
    ];
  }, [withBranches, scale]);
  const leafGeo = useMemo(() => createLeafClusterGeometry(), []);

  return (
    <group position={position}>
      <mesh geometry={vaseGeo} material={vaseMaterial} castShadow receiveShadow />
      {withBranches && branchMaterial && leafMaterial && (
        <>
          {stemGeos.map((g, idx) => (
            <mesh key={`stem-${idx}`} geometry={g} material={branchMaterial} castShadow />
          ))}
          <mesh
            geometry={leafGeo}
            material={leafMaterial}
            position={[-0.11 * scale, 0.76 * scale, 0.05 * scale]}
            rotation={[0.3, 0.5, 0.2]}
            scale={0.55 * scale}
            castShadow
          />
          <mesh
            geometry={leafGeo}
            material={leafMaterial}
            position={[0.13 * scale, 0.7 * scale, -0.04 * scale]}
            rotation={[-0.2, 2.2, -0.3]}
            scale={0.48 * scale}
            castShadow
          />
          <mesh
            geometry={leafGeo}
            material={leafMaterial}
            position={[-0.04 * scale, 0.63 * scale, 0.02 * scale]}
            rotation={[0.1, -1.2, 0.4]}
            scale={0.42 * scale}
            castShadow
          />
        </>
      )}
    </group>
  );
}

interface CeramicBowlProps {
  position: [number, number, number];
  radius?: number;
  height?: number;
  material: THREE.Material;
}

export function CeramicBowl({
  position,
  radius = 0.21,
  height = 0.11,
  material,
}: CeramicBowlProps) {
  const geo = useMemo(() => createLatheBowlGeometry(radius, height), [radius, height]);
  return <mesh geometry={geo} position={position} material={material} castShadow receiveShadow />;
}

interface BookStackProps {
  position: [number, number, number];
  rotationY?: number;
  coverMatA: THREE.Material;
  coverMatB: THREE.Material;
  pagesMat: THREE.Material;
}

export function BookStack({
  position,
  rotationY = 0,
  coverMatA,
  coverMatB,
  pagesMat,
}: BookStackProps) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Bottom large monograph */}
      <RoundedBox
        args={[0.34, 0.036, 0.26]}
        radius={0.006}
        smoothness={2}
        position={[0, 0.018, 0]}
        castShadow
        receiveShadow
        material={coverMatA}
      />
      <mesh position={[0.01, 0.018, 0]} material={pagesMat}>
        <boxGeometry args={[0.31, 0.026, 0.24]} />
      </mesh>
      {/* Middle design book rotated slightly */}
      <group position={[-0.01, 0.052, 0.01]} rotation={[0, 0.16, 0]}>
        <RoundedBox
          args={[0.29, 0.03, 0.22]}
          radius={0.005}
          smoothness={2}
          castShadow
          receiveShadow
          material={coverMatB}
        />
      </group>
      {/* Top slim art volume */}
      <group position={[0.01, 0.08, -0.01]} rotation={[0, -0.1, 0]}>
        <RoundedBox
          args={[0.24, 0.024, 0.19]}
          radius={0.005}
          smoothness={2}
          castShadow
          receiveShadow
          material={pagesMat}
        />
      </group>
    </group>
  );
}

interface ShelfBookRowProps {
  position: [number, number, number];
  rotationY?: number;
  matDark: THREE.Material;
  matLight: THREE.Material;
  matWood: THREE.Material;
}

export function ShelfBookRow({
  position,
  rotationY = 0,
  matDark,
  matLight,
  matWood,
}: ShelfBookRowProps) {
  const books = [
    { x: -0.32, h: 0.28, w: 0.042, tilt: 0, mat: matDark },
    { x: -0.27, h: 0.26, w: 0.038, tilt: 0, mat: matLight },
    { x: -0.22, h: 0.30, w: 0.048, tilt: 0, mat: matDark },
    { x: -0.16, h: 0.24, w: 0.035, tilt: 0, mat: matWood },
    { x: -0.11, h: 0.29, w: 0.045, tilt: 0, mat: matLight },
    { x: -0.04, h: 0.27, w: 0.04, tilt: -0.18, mat: matDark },
  ];

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {books.map((b, i) => (
        <RoundedBox
          key={`shelf-book-${i}`}
          args={[b.w, b.h, 0.21]}
          radius={0.005}
          smoothness={2}
          position={[b.x, b.h / 2, 0]}
          rotation={[0, 0, b.tilt]}
          castShadow
          material={b.mat}
        />
      ))}
    </group>
  );
}

interface FramedCanvasArtProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  size?: [number, number];
  variant?: "arch" | "terracotta" | "relief";
  frameMaterial: THREE.Material;
}

export function FramedCanvasArt({
  position,
  rotation = [0, 0, 0],
  size = [1.8, 1.3],
  variant = "arch",
  frameMaterial,
}: FramedCanvasArtProps) {
  const artTexture = useMemo(() => createArtworkTexture(variant), [variant]);
  const [w, h] = size;
  const bar = 0.035;

  return (
    <group position={position} rotation={rotation}>
      {/* Gallery backing */}
      <RoundedBox
        args={[w, h, 0.032]}
        radius={0.006}
        smoothness={2}
        material={frameMaterial}
        castShadow
      />
      {/* Perimeter frame rails */}
      <mesh position={[0, h / 2 - bar / 2, 0.022]} material={frameMaterial}>
        <boxGeometry args={[w, bar, 0.024]} />
      </mesh>
      <mesh position={[0, -h / 2 + bar / 2, 0.022]} material={frameMaterial}>
        <boxGeometry args={[w, bar, 0.024]} />
      </mesh>
      <mesh position={[-w / 2 + bar / 2, 0, 0.022]} material={frameMaterial}>
        <boxGeometry args={[bar, h - bar * 2, 0.024]} />
      </mesh>
      <mesh position={[w / 2 - bar / 2, 0, 0.022]} material={frameMaterial}>
        <boxGeometry args={[bar, h - bar * 2, 0.024]} />
      </mesh>
      {/* Textured canvas art print */}
      <mesh position={[0, 0, 0.018]}>
        <planeGeometry args={[w - bar * 2, h - bar * 2]} />
        <meshStandardMaterial map={artTexture} roughness={0.88} metalness={0.01} />
      </mesh>
    </group>
  );
}
