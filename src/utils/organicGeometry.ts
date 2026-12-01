import * as THREE from "three";

/**
 * Organic & Sculpted 3D Geometry Builders
 * All functions produce smooth, watertight BufferGeometries with computed vertex normals.
 */

function createSeededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Smooth 3D pseudo-noise using layered sinusoidal harmonics (deterministic, zero deps).
 */
export function fbm3D(x: number, y: number, z: number, seed = 1): number {
  const s = seed * 13.37;
  let val = 0;
  val += Math.sin(x * 2.1 + s) * Math.cos(y * 1.9 - s * 0.5) * Math.sin(z * 2.3 + s * 0.3) * 0.55;
  val += Math.sin(x * 4.7 - y * 3.1 + s * 1.7) * Math.cos(z * 4.3 + x * 2.2) * 0.3;
  val += Math.cos(y * 8.3 + z * 7.9 - s * 2.3) * Math.sin(x * 7.1 + y * 5.2) * 0.15;
  return val;
}

/**
 * a) Plump Pillow:
 *    High-segment mesh pinched at the 4 corners & perimeter seams,
 *    puffed softly in the body, with a gentle natural middle indentation.
 */
export function createPlumpPillowGeometry(
  width = 0.72,
  height = 0.18,
  depth = 0.44
): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(width, height, depth, 24, 12, 18);
  const pos = geo.attributes.position;
  const hw = width / 2;
  const hh = height / 2;
  const hd = depth / 2;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const nx = x / hw; // [-1, 1]
    const ny = y / hh; // [-1, 1]
    const nz = z / hd; // [-1, 1]

    // Distance from center on XZ plane
    const r2 = nx * nx + nz * nz;
    const edgeFactor = Math.max(Math.pow(Math.abs(nx), 2.4), Math.pow(Math.abs(nz), 2.4));

    // Pinch seam & corners flat along Y
    const pinch = Math.max(0.08, 1.0 - edgeFactor * 0.88);
    // Loft/puff center smoothly + subtle center dimple indentation on upper face
    const puff = (1.0 - Math.min(1, r2 * 0.48)) * 1.25;
    const centerDimple = Math.exp(-r2 * 4.5) * 0.18;
    const cornerEar = Math.pow(Math.abs(nx * nz), 1.6);

    y = y * pinch * puff - (ny > 0 ? centerDimple * hh : 0);

    // Pull corners gently outward like tailored pillow ears & round the sides
    x *= 1.0 - 0.06 * (1.0 - Math.abs(nz)) + cornerEar * 0.08;
    z *= 1.0 - 0.06 * (1.0 - Math.abs(nx)) + cornerEar * 0.08;

    // Subtle organic fabric crease
    y += Math.sin(nx * 5.0 + nz * 3.0) * 0.004 * (1.0 - edgeFactor);

    pos.setXYZ(i, x, y, z);
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/**
 * b1) Draped Duvet:
 *     Subdivided solid quilt mesh resting over the master mattress with
 *     soft organic fabric wave ripples and rounded overhanging side/foot pleats.
 */
export function createDrapedDuvetGeometry(
  width = 2.46,
  height = 0.048,
  depth = 1.78,
  overhang = 0.24
): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(width, height, depth, 44, 2, 36);
  const pos = geo.attributes.position;
  const hw = width / 2;
  const hd = depth / 2;
  const topInnerX = hw - overhang;
  const topInnerZ = hd - overhang;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const nx = x / hw;
    const nz = z / hd;

    // Smooth edge rounding at front corners
    const cornerMask = Math.max(0, Math.abs(nx) - 0.82) * Math.max(0, nz - 0.78);
    x *= 1.0 - cornerMask * 0.45;
    z *= 1.0 - cornerMask * 0.45;

    // Overhang drop on left/right sides and foot (+Z); headboard end (-Z) stays tucked flat
    const sideDrop = Math.max(0, (Math.abs(x) - topInnerX) / overhang);
    const footDrop = Math.max(0, (z - topInnerZ) / overhang);
    const dropFactor = Math.min(1, Math.sqrt(sideDrop * sideDrop + footDrop * footDrop));

    // Smooth waterfall curve down along mattress sides
    const dropY = -Math.pow(dropFactor, 1.55) * 0.24;

    // Soft pleat folds on overhanging skirt + gentle puff ripples on top
    const skirtPleat = Math.sin(z * 11.0 + x * 4.5) * 0.018 * dropFactor;
    const topPuff =
      Math.cos(nx * 2.8) * 0.014 * (1.0 - dropFactor) +
      Math.sin(x * 5.2 + z * 3.8) * 0.008;

    // Soft quilted tuck near edges
    const edgeTaper = 1.0 - dropFactor * 0.25;
    y = y * edgeTaper + dropY + topPuff;
    x += Math.sign(x || 1) * skirtPleat * sideDrop;
    z += skirtPleat * footDrop;

    pos.setXYZ(i, x, y, z);
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/**
 * b2) Folded Throw Blanket draped across the foot of the bed.
 */
export function createFoldedThrowBlanketGeometry(
  width = 2.48,
  height = 0.036,
  depth = 0.66,
  overhang = 0.22
): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(width, height, depth, 38, 2, 16);
  const pos = geo.attributes.position;
  const hw = width / 2;
  const hd = depth / 2;
  const innerX = hw - overhang;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    const z = pos.getZ(i);

    const sideDrop = Math.max(0, (Math.abs(x) - innerX) / overhang);
    const dropY = -Math.pow(sideDrop, 1.5) * 0.22;
    const foldWave = Math.cos((z / hd) * Math.PI) * 0.015;
    const pleat = Math.sin(z * 14.0 + Math.abs(x) * 3.0) * 0.012 * sideDrop;

    y += dropY + foldWave + Math.sin(x * 4.4) * 0.006;
    x += Math.sign(x || 1) * pleat;

    pos.setXYZ(i, x, y, z);
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/**
 * c1) Plump Sofa & Armchair Cushions:
 *     Rounded silhouette, subtly crowned center, perimeter piping/seam indentation.
 */
export function createSculptedCushionGeometry(
  width: number,
  height: number,
  depth: number,
  crown = 0.038,
  seamIndent = 0.012
): THREE.BufferGeometry {
  const segW = Math.max(14, Math.round(width * 14));
  const segH = 8;
  const segD = Math.max(14, Math.round(depth * 14));
  const geo = new THREE.BoxGeometry(width, height, depth, segW, segH, segD);
  const pos = geo.attributes.position;
  const hw = width / 2;
  const hh = height / 2;
  const hd = depth / 2;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const nx = x / hw;
    const ny = y / hh;
    const nz = z / hd;

    // Round outer box profile into plump tailored cushion corners
    const edgeX = Math.max(0, Math.abs(nx) - 0.72) / 0.28;
    const edgeZ = Math.max(0, Math.abs(nz) - 0.72) / 0.28;
    const cornerBlend = Math.min(1, Math.sqrt(edgeX * edgeX + edgeZ * edgeZ));

    // Crown top & slightly tighten underside
    const centerWeight = Math.max(0, 1.0 - (nx * nx * 0.55 + nz * nz * 0.55));
    const seamRing = Math.exp(-Math.pow(Math.max(Math.abs(nx), Math.abs(nz)) - 0.88, 2) * 180);

    // Smooth vertical bevel on perimeter + piping lip
    const heightScale = 1.0 - cornerBlend * 0.28;
    const crownOffset = ny > 0 ? crown * centerWeight : -crown * 0.2 * centerWeight;
    const seamOffset = (ny > 0 ? -1 : 1) * seamIndent * seamRing;

    // Slight natural crease toward center
    const fabricRipple = Math.sin(nx * 4.2) * Math.cos(nz * 3.8) * 0.004 * centerWeight;

    y = y * heightScale + crownOffset + seamOffset + fabricRipple;

    // Tuck corners gently inward for tailored upholstery curve
    const cornerPinch = Math.pow(Math.abs(nx * nz), 2.2) * 0.06;
    x *= 1.0 - cornerPinch;
    z *= 1.0 - cornerPinch;

    pos.setXYZ(i, x, y, z);
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/**
 * c2) Cylindrical Bolster Pillow with pinched gathered ends.
 */
export function createBolsterPillowGeometry(
  radius = 0.1,
  length = 0.62
): THREE.BufferGeometry {
  const points: THREE.Vector2[] = [];
  const halfLen = length / 2;
  const steps = 18;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps; // 0 to 1
    const y = (t - 0.5) * length;
    const endDist = Math.abs(t - 0.5) * 2; // 0 at center, 1 at ends
    // Taper ends smoothly into gathered seam button
    const r = radius * (1.0 - Math.pow(endDist, 4.2) * 0.88) + Math.sin(t * Math.PI) * 0.008;
    points.push(new THREE.Vector2(Math.max(0.004, r), y));
  }
  // Cap bottom & top cleanly
  points[0].x = 0.001;
  points[points.length - 1].x = 0.001;

  const geo = new THREE.LatheGeometry(points, 24);
  geo.rotateZ(Math.PI / 2); // Align horizontally along X axis
  // Keep unused halfLen reference clean
  if (halfLen < 0) geo.computeBoundingBox();
  geo.computeVertexNormals();
  return geo;
}

/**
 * d1) LatheGeometry Ceramic Vase (organic silhouette profiles).
 */
export function createLatheVaseGeometry(
  variant: "amphora" | "bulbous" | "fluted" = "amphora",
  scale = 1.0
): THREE.BufferGeometry {
  let profile: [number, number][] = [];

  if (variant === "amphora") {
    profile = [
      [0.001, 0.0],
      [0.065, 0.0],
      [0.072, 0.02],
      [0.105, 0.10],
      [0.125, 0.19],
      [0.11, 0.27],
      [0.055, 0.34],
      [0.048, 0.39],
      [0.062, 0.43],
      [0.054, 0.435],
      [0.042, 0.38],
      [0.001, 0.36],
    ];
  } else if (variant === "bulbous") {
    profile = [
      [0.001, 0.0],
      [0.075, 0.0],
      [0.12, 0.05],
      [0.145, 0.12],
      [0.135, 0.20],
      [0.085, 0.26],
      [0.058, 0.29],
      [0.07, 0.32],
      [0.06, 0.325],
      [0.048, 0.28],
      [0.001, 0.26],
    ];
  } else {
    profile = [
      [0.001, 0.0],
      [0.06, 0.0],
      [0.065, 0.08],
      [0.078, 0.20],
      [0.072, 0.30],
      [0.052, 0.35],
      [0.06, 0.37],
      [0.05, 0.37],
      [0.042, 0.33],
      [0.001, 0.30],
    ];
  }

  const pts = profile.map(([r, y]) => new THREE.Vector2(r * scale, y * scale));
  const geo = new THREE.LatheGeometry(pts, 28);
  geo.computeVertexNormals();
  return geo;
}

/**
 * d2) LatheGeometry Sculptural Ceramic Bowl.
 */
export function createLatheBowlGeometry(radius = 0.21, height = 0.11): THREE.BufferGeometry {
  const pts = [
    new THREE.Vector2(0.001, 0.0),
    new THREE.Vector2(radius * 0.42, 0.0),
    new THREE.Vector2(radius * 0.50, height * 0.18),
    new THREE.Vector2(radius * 0.85, height * 0.52),
    new THREE.Vector2(radius, height * 0.92),
    new THREE.Vector2(radius * 0.98, height),
    new THREE.Vector2(radius * 0.91, height * 0.96),
    new THREE.Vector2(radius * 0.78, height * 0.55),
    new THREE.Vector2(radius * 0.38, height * 0.22),
    new THREE.Vector2(0.001, height * 0.18),
  ];
  const geo = new THREE.LatheGeometry(pts, 28);
  geo.computeVertexNormals();
  return geo;
}

/**
 * e1) Ergonomic Curved Dining Chair Seat with waterfall front edge & subtle pan scoop.
 */
export function createCurvedDiningSeatGeometry(
  width = 0.48,
  height = 0.046,
  depth = 0.44
): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(width, height, depth, 16, 4, 16);
  const pos = geo.attributes.position;
  const hw = width / 2;
  const hd = depth / 2;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    const z = pos.getZ(i);

    const nx = x / hw;
    const nz = z / hd;

    // Gentle seat pan scoop in center
    const scoop = -(1.0 - nx * nx * 0.7) * (1.0 - nz * nz * 0.7) * 0.012;
    // Waterfall front edge roll-off (+Z or -Z depending on orientation; curve both gently)
    const frontDrop = Math.pow(Math.max(0, Math.abs(nz) - 0.75) / 0.25, 2) * 0.014;
    // Round rear corners subtly
    const taper = 1.0 - Math.max(0, -nz) * 0.06;

    x *= taper;
    y += scoop - frontDrop;
    pos.setXYZ(i, x, y, z);
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/**
 * e2) Ergonomic Wrap-Around Curved Dining Backrest cradling the sitter.
 */
export function createCurvedDiningBackrestGeometry(
  width = 0.50,
  height = 0.32,
  thickness = 0.036
): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(width, height, thickness, 22, 8, 4);
  const pos = geo.attributes.position;
  const hw = width / 2;
  const hh = height / 2;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const nx = x / hw;
    const ny = y / hh;

    // Wrap wings forward in a circular ergonomic arc
    const arcRadius = 0.34;
    const angle = nx * 0.85;
    const curvedX = Math.sin(angle) * arcRadius * (width / 0.5);
    const curvedZ = (1.0 - Math.cos(angle)) * 0.16 * -1.0;

    // Soften top & bottom corner edges
    const edgeRound = Math.pow(Math.abs(nx * ny), 2.5) * 0.025;
    y *= 1.0 - edgeRound * 2.0;

    x = curvedX;
    z += curvedZ;

    pos.setXYZ(i, x, y, z);
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/**
 * e3) Contoured Saddle Bar Stool Seat via LatheGeometry.
 */
export function createContouredStoolSeatGeometry(radius = 0.22): THREE.BufferGeometry {
  const pts = [
    new THREE.Vector2(0.001, 0.0),
    new THREE.Vector2(radius * 0.65, 0.0),
    new THREE.Vector2(radius * 0.94, 0.012),
    new THREE.Vector2(radius, 0.032),
    new THREE.Vector2(radius * 0.96, 0.052),
    new THREE.Vector2(radius * 0.72, 0.050),
    new THREE.Vector2(radius * 0.35, 0.042),
    new THREE.Vector2(0.001, 0.040),
  ];
  const geo = new THREE.LatheGeometry(pts, 28);
  geo.computeVertexNormals();
  return geo;
}

/**
 * 2a) Noise-Displaced Jagged Rock / Natural Courtyard Boulder:
 *     Subdivided icosahedron displaced with layered 3D harmonics & flat grounded base.
 */
export function createJaggedRockGeometry(seed = 1): THREE.BufferGeometry {
  const geo = new THREE.IcosahedronGeometry(1.0, 3);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const n = fbm3D(x, y, z, seed);
    const strata = Math.sin(y * 5.5 + x * 2.0 + seed) * 0.08;
    const ridge = Math.abs(fbm3D(x * 1.8, y * 1.8, z * 1.8, seed + 7)) * 0.26;
    const factor = 0.88 + n * 0.32 + strata + ridge;

    x *= factor;
    y *= factor;
    z *= factor;

    // Flatten bottom bed slightly so rock sits embedded naturally in gravel
    if (y < -0.45) {
      y = -0.45 + (y + 0.45) * 0.25;
    }

    pos.setXYZ(i, x, y, z);
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/**
 * 2b) Tapered Curved Organic Tree Branch/Trunk along a 3D CatmullRomCurve3:
 *     Smoothly tapers from radiusBottom to radiusTop with subtle bark flutes.
 */
export function createTaperedBranchGeometry(
  points: [number, number, number][],
  radiusBottom: number,
  radiusTop: number,
  tubularSegs = 12,
  radialSegs = 8
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  const frames = curve.computeFrenetFrames(tubularSegs, false);

  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= tubularSegs; i++) {
    const u = i / tubularSegs;
    const p = curve.getPointAt(u);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    const radius = THREE.MathUtils.lerp(radiusBottom, radiusTop, Math.pow(u, 0.85));

    for (let j = 0; j <= radialSegs; j++) {
      const v = j / radialSegs;
      const theta = v * Math.PI * 2;
      // Subtle organic trunk fluting near base
      const barkRipple = 1.0 + Math.sin(theta * 5.0 + u * 4.0) * 0.06 * (1.0 - u);
      const r = radius * barkRipple;

      const sin = Math.sin(theta);
      const cos = -Math.cos(theta);

      const nx = cos * N.x + sin * B.x;
      const ny = cos * N.y + sin * B.y;
      const nz = cos * N.z + sin * B.z;

      positions.push(p.x + r * nx, p.y + r * ny, p.z + r * nz);
      normals.push(nx, ny, nz);
      uvs.push(v, u * 2);
    }
  }

  for (let i = 0; i < tubularSegs; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = (radialSegs + 1) * i + j;
      const b = (radialSegs + 1) * (i + 1) + j;
      const c = (radialSegs + 1) * (i + 1) + (j + 1);
      const d = (radialSegs + 1) * i + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * 2c) Multi-Leaf Cluster Geometry (3 intersecting organic curved leaves):
 *     Used as the base mesh for 220+ InstancedMesh leaf clusters per tree
 *     and for low-lying leafy garden shrubs.
 */
export function createLeafClusterGeometry(): THREE.BufferGeometry {
  const positions: number[] = [];
  const normals: number[] = [];
  const indices: number[] = [];

  const leafAngles = [
    { yaw: 0, pitch: 0.25, roll: 0.1, scale: 1.0 },
    { yaw: 2.1, pitch: -0.2, roll: -0.25, scale: 0.88 },
    { yaw: 4.2, pitch: 0.35, roll: 0.2, scale: 0.92 },
  ];

  const euler = new THREE.Euler();
  const mat = new THREE.Matrix4();
  const vec = new THREE.Vector3();

  // Single diamond/ovate leaf profile with camber bend (6 vertices -> 4 triangles)
  const baseVerts: [number, number, number][] = [
    [0.0, 0.0, 0.0], // 0: stem
    [-0.08, 0.015, 0.08], // 1: left lower
    [0.08, 0.015, 0.08], // 2: right lower
    [-0.065, 0.025, 0.20], // 3: left upper
    [0.065, 0.025, 0.20], // 4: right upper
    [0.0, -0.015, 0.29], // 5: curved tip
  ];
  const baseTris = [
    [0, 2, 1],
    [1, 2, 3],
    [2, 4, 3],
    [3, 4, 5],
  ];

  let vOffset = 0;
  for (const cfg of leafAngles) {
    euler.set(cfg.pitch, cfg.yaw, cfg.roll);
    mat.makeRotationFromEuler(euler);

    for (const [bx, by, bz] of baseVerts) {
      vec.set(bx * cfg.scale, by * cfg.scale, bz * cfg.scale).applyMatrix4(mat);
      positions.push(vec.x, vec.y, vec.z);
      normals.push(0, 1, 0);
    }
    for (const [a, b, c] of baseTris) {
      indices.push(vOffset + a, vOffset + b, vOffset + c);
    }
    vOffset += baseVerts.length;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * 2d) Tapered Arched 3D Grass Blade Geometry (for InstancedMesh lawn beds).
 */
export function createGrassBladeGeometry(): THREE.BufferGeometry {
  // 3 vertical segments tapering smoothly to a pointed tip with natural arch
  const positions = new Float32Array([
    -0.016, 0.0, 0.0, // 0 base L
    0.016, 0.0, 0.0, // 1 base R
    -0.012, 0.048, 0.008, // 2 mid-low L
    0.012, 0.048, 0.008, // 3 mid-low R
    -0.006, 0.095, 0.025, // 4 mid-high L
    0.006, 0.095, 0.025, // 5 mid-high R
    0.0, 0.135, 0.052, // 6 tip
  ]);
  const indices = [0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4, 4, 5, 6];

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates deterministic placement transforms and colors for 220+ leaf clusters
 * distributed around branch crown anchor points.
 */
export function buildCanopyInstances(
  anchors: [number, number, number][],
  clustersPerAnchor: number,
  radiusSpread: [number, number, number],
  seed: number
): { matrices: THREE.Matrix4[]; colors: THREE.Color[] } {
  const rand = createSeededRandom(seed);
  const matrices: THREE.Matrix4[] = [];
  const colors: THREE.Color[] = [];

  // 3 natural olive/forest/sage shades
  const palette = [
    new THREE.Color("#2D4225"), // deep forest
    new THREE.Color("#4C6038"), // warm olive
    new THREE.Color("#6D815C"), // silvery sage
  ];

  const dummy = new THREE.Object3D();

  for (const [ax, ay, az] of anchors) {
    for (let i = 0; i < clustersPerAnchor; i++) {
      // Uniform-ish spherical shell distribution slightly biased outward
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const dist = 0.25 + Math.pow(rand(), 0.55) * 0.75;

      const x = ax + Math.sin(phi) * Math.cos(theta) * dist * radiusSpread[0];
      const y = ay + Math.cos(phi) * dist * radiusSpread[1];
      const z = az + Math.sin(phi) * Math.sin(theta) * dist * radiusSpread[2];

      dummy.position.set(x, y, z);
      dummy.rotation.set(
        (rand() - 0.5) * 1.4,
        rand() * Math.PI * 2,
        (rand() - 0.5) * 1.2
      );
      const s = 0.65 + rand() * 0.75;
      dummy.scale.set(s, s * (0.85 + rand() * 0.35), s);
      dummy.updateMatrix();

      matrices.push(dummy.matrix.clone());
      colors.push(palette[Math.floor(rand() * palette.length)]);
    }
  }

  return { matrices, colors };
}

/**
 * Generates InstancedMesh matrices & colors for 3D grass blades inside a rectangular lawn bed.
 */
export function buildLawnBladeInstances(
  beds: { center: [number, number, number]; size: [number, number]; count: number }[],
  seed: number
): { matrices: THREE.Matrix4[]; colors: THREE.Color[] } {
  const rand = createSeededRandom(seed);
  const matrices: THREE.Matrix4[] = [];
  const colors: THREE.Color[] = [];

  const palette = [
    new THREE.Color("#3D5328"),
    new THREE.Color("#4F6836"),
    new THREE.Color("#647C45"),
  ];
  const dummy = new THREE.Object3D();

  for (const bed of beds) {
    const [cx, cy, cz] = bed.center;
    const [w, d] = bed.size;
    for (let i = 0; i < bed.count; i++) {
      const px = cx + (rand() - 0.5) * (w - 0.14);
      const pz = cz + (rand() - 0.5) * (d - 0.14);
      dummy.position.set(px, cy, pz);
      dummy.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
      const h = 0.7 + rand() * 0.8;
      dummy.scale.set(0.85 + rand() * 0.45, h, 0.85 + rand() * 0.45);
      dummy.updateMatrix();

      matrices.push(dummy.matrix.clone());
      colors.push(palette[Math.floor(rand() * palette.length)]);
    }
  }

  return { matrices, colors };
}
