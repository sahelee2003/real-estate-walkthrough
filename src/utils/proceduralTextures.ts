import * as THREE from "three";

export interface PBRTextureSet {
  map: THREE.Texture;
  bumpMap: THREE.Texture;
  roughnessMap: THREE.Texture;
}

/**
 * Deterministic pseudo-random generator so procedural textures look
 * consistent across reloads without flickering or hydrating differences.
 */
function createSeededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function createDummyTextureSet(): PBRTextureSet {
  const dummy = new THREE.Texture();
  return { map: dummy, bumpMap: dummy, roughnessMap: dummy };
}

function configureTexture(
  canvas: HTMLCanvasElement,
  repeat: [number, number],
  isColorMap: boolean
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat[0], repeat[1]);
  tex.anisotropy = 8;
  if (isColorMap) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

/**
 * Reusable CanvasTexture PBR builder.
 * Paints color, bump, and roughness canvases in one coordinated pass.
 */
function buildProceduralTextureSet(
  width: number,
  height: number,
  repeat: [number, number],
  painter: (
    colorCtx: CanvasRenderingContext2D,
    bumpCtx: CanvasRenderingContext2D,
    roughCtx: CanvasRenderingContext2D,
    w: number,
    h: number
  ) => void
): PBRTextureSet {
  if (typeof window === "undefined") {
    return createDummyTextureSet();
  }

  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = width;
  colorCanvas.height = height;
  const colorCtx = colorCanvas.getContext("2d");

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bumpCtx = bumpCanvas.getContext("2d");

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = width;
  roughCanvas.height = height;
  const roughCtx = roughCanvas.getContext("2d");

  if (!colorCtx || !bumpCtx || !roughCtx) {
    return createDummyTextureSet();
  }

  painter(colorCtx, bumpCtx, roughCtx, width, height);

  return {
    map: configureTexture(colorCanvas, repeat, true),
    bumpMap: configureTexture(bumpCanvas, repeat, false),
    roughnessMap: configureTexture(roughCanvas, repeat, false),
  };
}

/**
 * a1) Photorealistic Architectural Concrete (1024x1024, designed for world-UV mapping):
 *     - Multi-layered mineral noise & subtle warm-grey tonal clouding
 *     - Tiny irregular air-pocket pinholes (zero uniform polka-dot grids)
 *     - Razor-thin recessed architectural panel joints with subtle edge highlights
 *     - High-frequency bumpMap & roughnessMap (0.78–0.94)
 */
export function createConcreteTextures(repeat: [number, number] = [1, 1]): PBRTextureSet {
  const rand = createSeededRandom(101);
  return buildProceduralTextureSet(1024, 1024, repeat, (cCtx, bCtx, rCtx, w, h) => {
    // Fair-faced warm architectural concrete base
    cCtx.fillStyle = "#E6E1D8";
    cCtx.fillRect(0, 0, w, h);

    bCtx.fillStyle = "#808080";
    bCtx.fillRect(0, 0, w, h);

    // Calibrated matte roughness centered ~0.86 (219) within 0.78-0.94 (199-240)
    rCtx.fillStyle = "rgb(219,219,219)";
    rCtx.fillRect(0, 0, w, h);

    // Layer 1: Broad architectural concrete batching tonal clouds
    for (let i = 0; i < 140; i++) {
      const cx = rand() * w;
      const cy = rand() * h;
      const rad = 36 + rand() * 130;
      const grad = cCtx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      const dark = rand() > 0.48;
      grad.addColorStop(0, dark ? "rgba(82, 76, 68, 0.045)" : "rgba(255, 252, 246, 0.05)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      cCtx.fillStyle = grad;
      cCtx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);

      // Subtle corresponding roughness clouding in [199, 240]
      const rVal = Math.floor(200 + rand() * 38);
      rCtx.fillStyle = `rgba(${rVal},${rVal},${rVal},0.22)`;
      rCtx.beginPath();
      rCtx.arc(cx, cy, rad * 0.75, 0, Math.PI * 2);
      rCtx.fill();
    }

    // Layer 2: Multi-frequency mineral pixel grain & tiny irregular air-pocket pinholes
    const cData = cCtx.getImageData(0, 0, w, h);
    const bData = bCtx.getImageData(0, 0, w, h);
    const rData = rCtx.getImageData(0, 0, w, h);
    for (let i = 0; i < cData.data.length; i += 4) {
      const grain = (rand() - 0.5) * 14;
      const fineSand = (rand() - 0.5) * 8;
      const deltaC = grain + fineSand;

      cData.data[i] = Math.min(255, Math.max(0, cData.data[i] + deltaC));
      cData.data[i + 1] = Math.min(255, Math.max(0, cData.data[i + 1] + deltaC));
      cData.data[i + 2] = Math.min(255, Math.max(0, cData.data[i + 2] + deltaC));

      const bVal = Math.min(255, Math.max(0, 128 + (rand() - 0.5) * 34));
      bData.data[i] = bData.data[i + 1] = bData.data[i + 2] = bVal;

      const rVal = Math.min(240, Math.max(199, rData.data[i] + (rand() - 0.5) * 20));
      rData.data[i] = rData.data[i + 1] = rData.data[i + 2] = rVal;
    }
    cCtx.putImageData(cData, 0, 0);
    bCtx.putImageData(bData, 0, 0);
    rCtx.putImageData(rData, 0, 0);

    // Layer 3: Tiny irregular scattered air-pocket pinholes (organic non-grid)
    for (let i = 0; i < 520; i++) {
      const px = rand() * w;
      const py = rand() * h;
      const rx = 0.6 + rand() * 1.1;
      const ry = 0.6 + rand() * 1.1;
      const alpha = 0.14 + rand() * 0.16;

      cCtx.fillStyle = `rgba(56, 52, 47, ${alpha.toFixed(2)})`;
      cCtx.beginPath();
      cCtx.ellipse(px, py, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
      cCtx.fill();

      bCtx.fillStyle = "rgb(48,48,48)";
      bCtx.beginPath();
      bCtx.ellipse(px, py, rx * 1.15, ry * 1.15, 0, 0, Math.PI * 2);
      bCtx.fill();

      rCtx.fillStyle = "rgb(240,240,240)";
      rCtx.fillRect(px, py, 2, 2);
    }

    // Layer 4: Razor-thin architectural panel joints with subtle edge highlights
    const horizSeams = [341, 682, 1023];
    const vertSeams = [512, 1023];

    for (const y of horizSeams) {
      // Recessed razor joint
      cCtx.strokeStyle = "rgba(58, 54, 49, 0.28)";
      cCtx.lineWidth = 1.25;
      cCtx.beginPath();
      cCtx.moveTo(0, y);
      cCtx.lineTo(w, y);
      cCtx.stroke();

      // Subtle chamfer edge highlight below seam
      cCtx.strokeStyle = "rgba(255, 252, 246, 0.22)";
      cCtx.lineWidth = 1.0;
      cCtx.beginPath();
      cCtx.moveTo(0, y + 1.4);
      cCtx.lineTo(w, y + 1.4);
      cCtx.stroke();

      bCtx.strokeStyle = "rgb(52,52,52)";
      bCtx.lineWidth = 1.8;
      bCtx.beginPath();
      bCtx.moveTo(0, y);
      bCtx.lineTo(w, y);
      bCtx.stroke();

      bCtx.strokeStyle = "rgb(154,154,154)";
      bCtx.lineWidth = 1.0;
      bCtx.beginPath();
      bCtx.moveTo(0, y + 1.5);
      bCtx.lineTo(w, y + 1.5);
      bCtx.stroke();

      rCtx.strokeStyle = "rgb(238,238,238)";
      rCtx.lineWidth = 1.8;
      rCtx.beginPath();
      rCtx.moveTo(0, y);
      rCtx.lineTo(w, y);
      rCtx.stroke();
    }

    for (const x of vertSeams) {
      cCtx.strokeStyle = "rgba(58, 54, 49, 0.24)";
      cCtx.lineWidth = 1.1;
      cCtx.beginPath();
      cCtx.moveTo(x, 0);
      cCtx.lineTo(x, h);
      cCtx.stroke();

      cCtx.strokeStyle = "rgba(255, 252, 246, 0.18)";
      cCtx.lineWidth = 0.9;
      cCtx.beginPath();
      cCtx.moveTo(x + 1.3, 0);
      cCtx.lineTo(x + 1.3, h);
      cCtx.stroke();

      bCtx.strokeStyle = "rgb(56,56,56)";
      bCtx.lineWidth = 1.6;
      bCtx.beginPath();
      bCtx.moveTo(x, 0);
      bCtx.lineTo(x, h);
      bCtx.stroke();
    }
  });
}

/**
 * a2) Warm Tactile Architectural Limestone Plaster (1024x1024, world-UV ready):
 *     - Soft hand-troweled mineral sweeps & subtle off-white limestone clouding
 *     - High-frequency micro-mineral grain & matte roughness (0.78–0.92)
 */
export function createPlasterTextures(repeat: [number, number] = [1, 1]): PBRTextureSet {
  const rand = createSeededRandom(155);
  return buildProceduralTextureSet(1024, 1024, repeat, (cCtx, bCtx, rCtx, w, h) => {
    cCtx.fillStyle = "#EEE8DF";
    cCtx.fillRect(0, 0, w, h);

    bCtx.fillStyle = "#808080";
    bCtx.fillRect(0, 0, w, h);

    // Calibrated interior mineral plaster roughness ~0.85 (216) within 0.78-0.92 (199-235)
    rCtx.fillStyle = "rgb(216,216,216)";
    rCtx.fillRect(0, 0, w, h);

    // Soft Venetian trowel clouding
    for (let i = 0; i < 180; i++) {
      const cx = rand() * w;
      const cy = rand() * h;
      const rx = 45 + rand() * 140;
      const ry = 24 + rand() * 85;
      const rot = (rand() - 0.5) * 1.4;
      const warm = rand() > 0.45;

      cCtx.save();
      cCtx.translate(cx, cy);
      cCtx.rotate(rot);
      const grad = cCtx.createRadialGradient(0, 0, 0, 0, 0, rx);
      grad.addColorStop(0, warm ? "rgba(255, 251, 245, 0.055)" : "rgba(155, 146, 134, 0.045)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      cCtx.fillStyle = grad;
      cCtx.scale(1, ry / rx);
      cCtx.beginPath();
      cCtx.arc(0, 0, rx, 0, Math.PI * 2);
      cCtx.fill();
      cCtx.restore();

      const rVal = Math.floor(199 + rand() * 36);
      rCtx.fillStyle = `rgba(${rVal},${rVal},${rVal},0.22)`;
      rCtx.beginPath();
      rCtx.arc(cx, cy, rx * 0.5, 0, Math.PI * 2);
      rCtx.fill();
    }

    // Fine chalky limestone micro-grain
    const cData = cCtx.getImageData(0, 0, w, h);
    const bData = bCtx.getImageData(0, 0, w, h);
    const rData = rCtx.getImageData(0, 0, w, h);
    for (let i = 0; i < cData.data.length; i += 4) {
      const g = (rand() - 0.5) * 10;
      cData.data[i] = Math.min(255, Math.max(0, cData.data[i] + g));
      cData.data[i + 1] = Math.min(255, Math.max(0, cData.data[i + 1] + g));
      cData.data[i + 2] = Math.min(255, Math.max(0, cData.data[i + 2] + g));

      const bVal = Math.min(255, Math.max(0, 128 + (rand() - 0.5) * 28));
      bData.data[i] = bData.data[i + 1] = bData.data[i + 2] = bVal;

      const rVal = Math.min(235, Math.max(199, rData.data[i] + (rand() - 0.5) * 18));
      rData.data[i] = rData.data[i + 1] = rData.data[i + 2] = rVal;
    }
    cCtx.putImageData(cData, 0, 0);
    bCtx.putImageData(bData, 0, 0);
    rCtx.putImageData(rData, 0, 0);
  });
}

/**
 * b) Natural walnut / oak / cedar wood grain (512x512):
 *    - Tight, straight directional architectural wood fibers & crisp micro-pores
 *    - Satin roughness ~0.42 for walnut/oak veneer panels (range 0.36–0.52)
 *    - High-frequency wood grain bump map
 */
export function createWoodTextures(
  variant: "cedar" | "oak" | "walnut" = "oak",
  repeat: [number, number] = [1, 1]
): PBRTextureSet {
  const rand = createSeededRandom(variant === "cedar" ? 202 : variant === "walnut" ? 203 : 204);
  const palette =
    variant === "cedar"
      ? { base: "#AA7450", grainRgb: "58, 30, 14", highlightRgb: "212, 165, 125" }
      : variant === "walnut"
      ? { base: "#674732", grainRgb: "34, 20, 11", highlightRgb: "140, 102, 74" }
      : { base: "#C9AD88", grainRgb: "105, 74, 44", highlightRgb: "235, 214, 184" };

  return buildProceduralTextureSet(512, 512, repeat, (cCtx, bCtx, rCtx, w, h) => {
    cCtx.fillStyle = palette.base;
    cCtx.fillRect(0, 0, w, h);

    bCtx.fillStyle = "#828282";
    bCtx.fillRect(0, 0, w, h);

    // Satin veneer base roughness ~0.42 (107 / 255)
    rCtx.fillStyle = "rgb(107,107,107)";
    rCtx.fillRect(0, 0, w, h);

    // Tight straight vertical wood fibers (high frequency, zero big wavy blobs)
    for (let x = 0; x < w; x += 1.5) {
      const bandShade = (Math.sin(x * 0.14) * 0.5 + 0.5) * 0.08 + (Math.sin(x * 0.43) * 0.5 + 0.5) * 0.08;
      const darkFactor = 0.03 + bandShade + rand() * 0.07;

      cCtx.strokeStyle =
        rand() > 0.22
          ? `rgba(${palette.grainRgb}, ${darkFactor.toFixed(3)})`
          : `rgba(${palette.highlightRgb}, ${(darkFactor * 0.55).toFixed(3)})`;
      cCtx.lineWidth = 0.8 + rand() * 0.9;
      cCtx.beginPath();
      const jitter = (rand() - 0.5) * 0.8;
      cCtx.moveTo(x, 0);
      cCtx.lineTo(x + jitter, h);
      cCtx.stroke();

      // Fine fiber pore bump & satin roughness (~0.36 to 0.50, centered 0.42)
      const isPore = rand() > 0.42;
      const bVal = isPore ? Math.floor(104 + rand() * 20) : Math.floor(132 + rand() * 18);
      bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
      bCtx.fillRect(x, 0, 1.2, h);

      const rVal = isPore ? Math.floor(112 + rand() * 16) : Math.floor(94 + rand() * 14);
      rCtx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
      rCtx.fillRect(x, 0, 1.2, h);
    }

    // Subtle open-pore vertical dashes typical of walnut & rift-cut oak
    for (let i = 0; i < 650; i++) {
      const px = rand() * w;
      const py = rand() * h;
      const len = 8 + rand() * 24;
      cCtx.fillStyle = `rgba(${palette.grainRgb}, 0.18)`;
      cCtx.fillRect(px, py, 1, len);
      bCtx.fillStyle = "rgb(72,72,72)";
      bCtx.fillRect(px, py, 1, len);
    }
  });
}

// Backward-compatible export wrapper
export function createCedarTextures(): PBRTextureSet {
  return createWoodTextures("cedar", [1, 4]);
}

/**
 * c) Woven linen / bouclé textile fabric:
 *    - Fine warp/weft crosshatch weave & slub yarn variation
 *    - High diffuse matte roughness (0.86–0.98)
 *    - Light neutral map so material.color tints cleanly for both cream linen & charcoal bouclé
 */
export function createLinenTextures(repeat: [number, number] = [6, 6]): PBRTextureSet {
  const rand = createSeededRandom(303);
  return buildProceduralTextureSet(256, 256, repeat, (cCtx, bCtx, rCtx, w, h) => {
    cCtx.fillStyle = "#F4F2EE";
    cCtx.fillRect(0, 0, w, h);

    bCtx.fillStyle = "#808080";
    bCtx.fillRect(0, 0, w, h);

    // High matte fabric roughness 0.88–0.98 (224–250)
    rCtx.fillStyle = "rgb(236,236,236)";
    rCtx.fillRect(0, 0, w, h);

    const step = 4;
    // Horizontal weft threads
    for (let y = 0; y < h; y += step) {
      const shade = 0.04 + rand() * 0.07;
      cCtx.fillStyle = `rgba(90, 82, 72, ${shade.toFixed(3)})`;
      cCtx.fillRect(0, y, w, 1.8);

      const bVal = Math.floor(142 + rand() * 32);
      bCtx.fillStyle = `rgba(${bVal},${bVal},${bVal},0.65)`;
      bCtx.fillRect(0, y, w, 2);
    }

    // Vertical warp threads + bouclé slub knots
    for (let x = 0; x < w; x += step) {
      const shade = 0.04 + rand() * 0.07;
      cCtx.fillStyle = `rgba(75, 68, 60, ${shade.toFixed(3)})`;
      cCtx.fillRect(x, 0, 1.8, h);

      const bVal = Math.floor(105 + rand() * 48);
      bCtx.fillStyle = `rgba(${bVal},${bVal},${bVal},0.55)`;
      bCtx.fillRect(x, 0, 2, h);
    }

    // Organic bouclé micro-loops
    for (let i = 0; i < 420; i++) {
      const lx = rand() * w;
      const ly = rand() * h;
      const rad = 1.0 + rand() * 1.6;
      const bright = rand() > 0.45;
      cCtx.fillStyle = bright ? "rgba(255,255,255,0.16)" : "rgba(70,65,58,0.14)";
      cCtx.beginPath();
      cCtx.arc(lx, ly, rad, 0, Math.PI * 2);
      cCtx.fill();

      bCtx.fillStyle = bright ? "rgb(180,180,180)" : "rgb(95,95,95)";
      bCtx.beginPath();
      bCtx.arc(lx, ly, rad, 0, Math.PI * 2);
      bCtx.fill();

      const rVal = Math.floor(224 + rand() * 26);
      rCtx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
      rCtx.fillRect(lx, ly, 2, 2);
    }
  });
}

/**
 * d) Brushed dark anodized aluminum:
 *    - Fine directional brushed grain lines
 *    - Anodized satin roughness ~0.22–0.30 (centered around 0.25)
 *    - Designed for metalness 0.85 materials (mullions, stringers, railings)
 */
export function createBrushedMetalTextures(repeat: [number, number] = [2, 2]): PBRTextureSet {
  const rand = createSeededRandom(404);
  return buildProceduralTextureSet(256, 256, repeat, (cCtx, bCtx, rCtx, w, h) => {
    cCtx.fillStyle = "#DCDAD7";
    cCtx.fillRect(0, 0, w, h);

    bCtx.fillStyle = "#808080";
    bCtx.fillRect(0, 0, w, h);

    // Base roughness ~0.25 (64 / 255)
    rCtx.fillStyle = "rgb(64,64,64)";
    rCtx.fillRect(0, 0, w, h);

    // Fine directional micro-scratches
    for (let y = 0; y < h; y += 1) {
      const delta = (rand() - 0.5) * 26;
      const cVal = Math.floor(Math.min(245, Math.max(180, 218 + delta)));
      cCtx.fillStyle = `rgb(${cVal},${cVal},${cVal})`;
      cCtx.fillRect(0, y, w, 1);

      const bVal = Math.floor(Math.min(180, Math.max(80, 128 + delta * 1.1)));
      bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
      bCtx.fillRect(0, y, w, 1);

      // Roughness subtle variation around 0.25 (52 to 78)
      const rVal = Math.floor(Math.min(82, Math.max(50, 64 + delta * 0.45)));
      rCtx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
      rCtx.fillRect(0, y, w, 1);
    }
  });
}

/**
 * e1) Realistic architectural grass / turf:
 *     - Layered blade strokes in olive, sage, and moss greens
 *     - Fine blade bump and high natural matte roughness (0.86–0.96)
 */
export function createGrassTextures(repeat: [number, number] = [4, 4]): PBRTextureSet {
  const rand = createSeededRandom(505);
  return buildProceduralTextureSet(512, 512, repeat, (cCtx, bCtx, rCtx, w, h) => {
    cCtx.fillStyle = "#4C6335";
    cCtx.fillRect(0, 0, w, h);

    bCtx.fillStyle = "#767676";
    bCtx.fillRect(0, 0, w, h);

    rCtx.fillStyle = "rgb(232,232,232)";
    rCtx.fillRect(0, 0, w, h);

    // Soil & moss color mottling beneath turf
    for (let i = 0; i < 60; i++) {
      const cx = rand() * w;
      const cy = rand() * h;
      const rad = 18 + rand() * 44;
      const grad = cCtx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      grad.addColorStop(0, rand() > 0.5 ? "rgba(58, 76, 38, 0.22)" : "rgba(104, 124, 68, 0.18)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      cCtx.fillStyle = grad;
      cCtx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
    }

    // Thousands of fine grass blades
    const tones = ["#3F542B", "#566E3D", "#68804A", "#465B31", "#788E56"];
    for (let i = 0; i < 6500; i++) {
      const gx = rand() * w;
      const gy = rand() * h;
      const len = 4 + rand() * 7;
      const ang = (rand() - 0.5) * 0.9;
      cCtx.strokeStyle = tones[Math.floor(rand() * tones.length)];
      cCtx.lineWidth = 1.1;
      cCtx.beginPath();
      cCtx.moveTo(gx, gy);
      cCtx.lineTo(gx + Math.sin(ang) * len, gy - Math.cos(ang) * len);
      cCtx.stroke();

      const bVal = Math.floor(110 + rand() * 80);
      bCtx.strokeStyle = `rgb(${bVal},${bVal},${bVal})`;
      bCtx.lineWidth = 1.2;
      bCtx.beginPath();
      bCtx.moveTo(gx, gy);
      bCtx.lineTo(gx + Math.sin(ang) * len, gy - Math.cos(ang) * len);
      bCtx.stroke();

      const rVal = Math.floor(218 + rand() * 28);
      rCtx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
      rCtx.fillRect(gx, gy, 2, 2);
    }
  });
}

/**
 * e2) Dark soil / basalt garden mulch & gravel:
 *     - Rich organic dark earth & crushed basalt stone granules
 *     - Pronounced granular bump & high roughness (0.90–0.98)
 */
export function createSoilMulchTextures(repeat: [number, number] = [5, 5]): PBRTextureSet {
  const rand = createSeededRandom(606);
  return buildProceduralTextureSet(512, 512, repeat, (cCtx, bCtx, rCtx, w, h) => {
    cCtx.fillStyle = "#262523";
    cCtx.fillRect(0, 0, w, h);

    bCtx.fillStyle = "#6E6E6E";
    bCtx.fillRect(0, 0, w, h);

    rCtx.fillStyle = "rgb(242,242,242)";
    rCtx.fillRect(0, 0, w, h);

    // Crushed gravel pebbles & mulch fragments
    for (let i = 0; i < 4500; i++) {
      const px = rand() * w;
      const py = rand() * h;
      const rx = 1.4 + rand() * 3.4;
      const ry = 1.0 + rand() * 2.6;
      const rot = rand() * Math.PI;
      const shade = Math.floor(24 + rand() * 44);
      const warmShift = Math.floor(rand() * 8);

      cCtx.fillStyle = `rgb(${shade + warmShift}, ${shade + Math.floor(warmShift * 0.5)}, ${shade})`;
      cCtx.beginPath();
      cCtx.ellipse(px, py, rx, ry, rot, 0, Math.PI * 2);
      cCtx.fill();

      const bVal = Math.floor(75 + rand() * 145);
      bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
      bCtx.beginPath();
      bCtx.ellipse(px, py, rx, ry, rot, 0, Math.PI * 2);
      bCtx.fill();

      const rVal = Math.floor(225 + rand() * 28);
      rCtx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
      rCtx.fillRect(px, py, 2, 2);
    }
  });
}

/**
 * e3) Natural mineral stone / boulder texture:
 *     - Sedimentary striations, mineral flecks, and lichen/mineral speckles
 *     - Used for courtyard boulders, limestone plinth, and stepping stones
 */
export function createStoneTextures(repeat: [number, number] = [2, 2]): PBRTextureSet {
  const rand = createSeededRandom(707);
  return buildProceduralTextureSet(512, 512, repeat, (cCtx, bCtx, rCtx, w, h) => {
    cCtx.fillStyle = "#DFD8CE";
    cCtx.fillRect(0, 0, w, h);

    bCtx.fillStyle = "#808080";
    bCtx.fillRect(0, 0, w, h);

    rCtx.fillStyle = "rgb(216,216,216)";
    rCtx.fillRect(0, 0, w, h);

    // Mineral mottling
    for (let i = 0; i < 90; i++) {
      const cx = rand() * w;
      const cy = rand() * h;
      const rad = 14 + rand() * 48;
      const grad = cCtx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      grad.addColorStop(0, rand() > 0.5 ? "rgba(110, 102, 90, 0.10)" : "rgba(255, 250, 242, 0.12)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      cCtx.fillStyle = grad;
      cCtx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
    }

    // Subtle geological veins
    for (let i = 0; i < 16; i++) {
      let vx = rand() * w;
      let vy = rand() * h;
      cCtx.strokeStyle = "rgba(92, 85, 75, 0.14)";
      cCtx.lineWidth = 0.8 + rand() * 1.4;
      bCtx.strokeStyle = "rgb(98,98,98)";
      bCtx.lineWidth = 1.5;

      cCtx.beginPath();
      bCtx.beginPath();
      cCtx.moveTo(vx, vy);
      bCtx.moveTo(vx, vy);
      for (let step = 0; step < 12; step++) {
        vx += 24 + (rand() - 0.3) * 18;
        vy += (rand() - 0.5) * 26;
        cCtx.lineTo(vx, vy);
        bCtx.lineTo(vx, vy);
      }
      cCtx.stroke();
      bCtx.stroke();
    }

    // Mineral speckles
    for (let i = 0; i < 2400; i++) {
      const sx = rand() * w;
      const sy = rand() * h;
      const dark = rand() > 0.35;
      cCtx.fillStyle = dark ? "rgba(80,74,66,0.16)" : "rgba(255,252,245,0.22)";
      cCtx.fillRect(sx, sy, 1.5, 1.5);

      const bVal = Math.floor(96 + rand() * 68);
      bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
      bCtx.fillRect(sx, sy, 1.5, 1.5);

      const rVal = Math.floor(196 + rand() * 44);
      rCtx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
      rCtx.fillRect(sx, sy, 2, 2);
    }
  });
}

// Generate travertine patio paving joints texture with roughness map
export function createTravertineTextures(): PBRTextureSet {
  const rand = createSeededRandom(808);
  return buildProceduralTextureSet(512, 512, [4, 4], (cCtx, bCtx, rCtx, w, h) => {
    cCtx.fillStyle = "#EAE4DA";
    cCtx.fillRect(0, 0, w, h);

    bCtx.fillStyle = "#909090";
    bCtx.fillRect(0, 0, w, h);

    rCtx.fillStyle = "rgb(205,205,205)";
    rCtx.fillRect(0, 0, w, h);

    const tileSize = 128;
    for (let x = 0; x < w; x += tileSize) {
      for (let y = 0; y < h; y += tileSize) {
        const shade = (rand() - 0.5) * 14;
        cCtx.fillStyle =
          shade > 0 ? `rgba(255, 250, 240, ${shade * 0.01})` : `rgba(80, 72, 62, ${-shade * 0.01})`;
        cCtx.fillRect(x, y, tileSize, tileSize);

        // Travertine horizontal pores inside each tile
        for (let p = 0; p < 35; p++) {
          const px = x + rand() * (tileSize - 14);
          const py = y + rand() * (tileSize - 4);
          const pw = 4 + rand() * 12;
          cCtx.fillStyle = "rgba(115, 106, 94, 0.14)";
          cCtx.fillRect(px, py, pw, 1.2);
          bCtx.fillStyle = "rgb(110,110,110)";
          bCtx.fillRect(px, py, pw, 1.4);
        }
      }
    }

    // Crisp travertine paving joints
    cCtx.strokeStyle = "#CCC3B6";
    cCtx.lineWidth = 1.8;
    bCtx.strokeStyle = "#3E3E3E";
    bCtx.lineWidth = 2.5;
    rCtx.strokeStyle = "rgb(238,238,238)";
    rCtx.lineWidth = 2.5;

    for (let x = 0; x <= w; x += tileSize) {
      cCtx.beginPath();
      cCtx.moveTo(x, 0);
      cCtx.lineTo(x, h);
      cCtx.stroke();

      bCtx.beginPath();
      bCtx.moveTo(x, 0);
      bCtx.lineTo(x, h);
      bCtx.stroke();

      rCtx.beginPath();
      rCtx.moveTo(x, 0);
      rCtx.lineTo(x, h);
      rCtx.stroke();
    }
    for (let y = 0; y <= h; y += tileSize) {
      cCtx.beginPath();
      cCtx.moveTo(0, y);
      cCtx.lineTo(w, y);
      cCtx.stroke();

      bCtx.beginPath();
      bCtx.moveTo(0, y);
      bCtx.lineTo(w, y);
      bCtx.stroke();

      rCtx.beginPath();
      rCtx.moveTo(0, y);
      rCtx.lineTo(w, y);
      rCtx.stroke();
    }
  });
}

/**
 * f) Framed Abstract / Architectural Canvas Print Texture:
 *    Generates warm fine-art cotton paper compositions with organic arches,
 *    terracotta accents, and crisp modernist ink lines.
 */
export function createArtworkTexture(
  variant: "arch" | "terracotta" | "relief" = "arch"
): THREE.Texture {
  if (typeof window === "undefined") {
    return new THREE.Texture();
  }

  const rand = createSeededRandom(variant === "arch" ? 901 : variant === "terracotta" ? 902 : 903);
  const w = 512;
  const h = 384;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();

  // Warm archival cotton rag background
  ctx.fillStyle = "#F0EAE1";
  ctx.fillRect(0, 0, w, h);

  // Subtle paper fiber grain
  for (let i = 0; i < 3200; i++) {
    const px = rand() * w;
    const py = rand() * h;
    ctx.fillStyle = rand() > 0.5 ? "rgba(90, 82, 70, 0.05)" : "rgba(255, 255, 255, 0.14)";
    ctx.fillRect(px, py, 1.5, 1.5);
  }

  if (variant === "arch") {
    // Architectural sun arch & monolith blocks
    ctx.fillStyle = "#D8CFC3";
    ctx.fillRect(48, 42, 416, 300);

    // Warm ochre architectural sun disc
    ctx.fillStyle = "#C98A5B";
    ctx.beginPath();
    ctx.arc(330, 145, 58, 0, Math.PI * 2);
    ctx.fill();

    // Deep charcoal brutalist arch
    ctx.fillStyle = "#22201E";
    ctx.beginPath();
    ctx.moveTo(105, 315);
    ctx.lineTo(105, 175);
    ctx.arc(195, 175, 90, Math.PI, 0, false);
    ctx.lineTo(285, 315);
    ctx.closePath();
    ctx.fill();

    // Cream inner portal cutout
    ctx.fillStyle = "#F0EAE1";
    ctx.beginPath();
    ctx.moveTo(150, 315);
    ctx.lineTo(150, 198);
    ctx.arc(195, 198, 45, Math.PI, 0, false);
    ctx.lineTo(240, 315);
    ctx.closePath();
    ctx.fill();

    // Fine architectural horizon rules
    ctx.strokeStyle = "#3A3632";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(75, 275);
    ctx.lineTo(435, 275);
    ctx.stroke();
  } else if (variant === "terracotta") {
    // Organic terracotta & umber brush composition
    ctx.fillStyle = "#E6DEC8";
    ctx.fillRect(42, 36, 428, 312);

    ctx.fillStyle = "#A95B3E";
    ctx.beginPath();
    ctx.arc(210, 185, 96, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#262320";
    ctx.beginPath();
    ctx.moveTo(245, 290);
    ctx.bezierCurveTo(260, 120, 370, 110, 410, 270);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#181716";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(90, 110);
    ctx.quadraticCurveTo(220, 220, 405, 130);
    ctx.stroke();
  } else {
    // Monochrome sculptural contour relief
    ctx.fillStyle = "#E5DFD5";
    ctx.fillRect(42, 36, 428, 312);

    const grays = ["#C8C0B4", "#8F877D", "#35322F"];
    grays.forEach((col, idx) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(256 + (idx - 1) * 58, 192 + idx * 14, 92 - idx * 14, 118 - idx * 18, idx * 0.25, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // Crisp inner gallery mat border
  ctx.strokeStyle = "rgba(40, 36, 32, 0.22)";
  ctx.lineWidth = 2;
  ctx.strokeRect(42, 36, 428, 312);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}
