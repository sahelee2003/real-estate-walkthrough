import * as THREE from "three";

/**
 * Procedural PBR Texture Generator using HTML5 Canvas
 * Generates subtle bump and roughness maps without external network assets
 */

// Generate procedural concrete texture (fine mineral grain + horizontal board-form lines)
export function createConcreteTextures(): {
  map: THREE.Texture;
  bumpMap: THREE.Texture;
  roughnessMap: THREE.Texture;
} {
  if (typeof window === "undefined") {
    const dummy = new THREE.Texture();
    return { map: dummy, bumpMap: dummy, roughnessMap: dummy };
  }

  const width = 512;
  const height = 512;

  // 1. Diffuse / Color Map
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = width;
  colorCanvas.height = height;
  const ctx = colorCanvas.getContext("2d");
  if (!ctx) {
    const dummy = new THREE.Texture();
    return { map: dummy, bumpMap: dummy, roughnessMap: dummy };
  }

  // Base fair-faced concrete tone
  ctx.fillStyle = "#C5C0B8";
  ctx.fillRect(0, 0, width, height);

  // Fine mineral speckles
  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const noise = (Math.random() - 0.5) * 16;
    data[i] = Math.min(255, Math.max(0, data[i] + noise));
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
  }
  ctx.putImageData(imgData, 0, 0);

  // Subtle horizontal board-form lines
  ctx.strokeStyle = "rgba(70, 68, 64, 0.12)";
  ctx.lineWidth = 1.5;
  const boardHeight = 64;
  for (let y = boardHeight; y < height; y += boardHeight) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();

    // Subtle formwork tie-rod points
    for (let x = 64; x < width; x += 128) {
      ctx.fillStyle = "rgba(60, 58, 55, 0.15)";
      ctx.beginPath();
      ctx.arc(x, y - boardHeight / 2, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 2. Bump Map
  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext("2d")!;
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, width, height);

  const bData = bCtx.getImageData(0, 0, width, height);
  for (let i = 0; i < bData.data.length; i += 4) {
    const n = (Math.random() - 0.5) * 30;
    bData.data[i] = 128 + n;
    bData.data[i + 1] = 128 + n;
    bData.data[i + 2] = 128 + n;
  }
  bCtx.putImageData(bData, 0, 0);

  // Board form grooves in bump
  bCtx.strokeStyle = "#505050";
  bCtx.lineWidth = 2;
  for (let y = boardHeight; y < height; y += boardHeight) {
    bCtx.beginPath();
    bCtx.moveTo(0, y);
    bCtx.lineTo(width, y);
    bCtx.stroke();
  }

  // 3. Roughness Map
  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = width;
  roughCanvas.height = height;
  const rCtx = roughCanvas.getContext("2d")!;
  rCtx.fillStyle = "#D8D8D8"; // High matte roughness ~0.85
  rCtx.fillRect(0, 0, width, height);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 2);

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 2);

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2, 2);

  return { map, bumpMap, roughnessMap };
}

// Generate natural cedar wood grain texture
export function createCedarTextures(): {
  map: THREE.Texture;
  bumpMap: THREE.Texture;
  roughnessMap: THREE.Texture;
} {
  if (typeof window === "undefined") {
    const dummy = new THREE.Texture();
    return { map: dummy, bumpMap: dummy, roughnessMap: dummy };
  }

  const width = 256;
  const height = 512;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    const dummy = new THREE.Texture();
    return { map: dummy, bumpMap: dummy, roughnessMap: dummy };
  }

  // Warm cedar base
  ctx.fillStyle = "#9A6847";
  ctx.fillRect(0, 0, width, height);

  // Directional wood fibers
  for (let x = 0; x < width; x += 3) {
    const darkness = 0.05 + Math.sin(x * 0.15) * 0.04;
    ctx.fillStyle = `rgba(50, 25, 10, ${darkness})`;
    ctx.fillRect(x, 0, 1.5, height);
  }

  // Soft annual ring curves
  for (let i = 0; i < 8; i++) {
    const yCenter = (height / 8) * i;
    ctx.strokeStyle = "rgba(60, 30, 15, 0.08)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(width / 2, yCenter, width * 0.8, 12, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Bump map
  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext("2d")!;
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, width, height);

  for (let x = 0; x < width; x += 2) {
    const n = Math.sin(x * 0.3) * 15;
    bCtx.fillStyle = `rgb(${128 + n}, ${128 + n}, ${128 + n})`;
    bCtx.fillRect(x, 0, 1.5, height);
  }

  const map = new THREE.CanvasTexture(canvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(1, 4);

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(1, 4);

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = width;
  roughCanvas.height = height;
  const rCtx = roughCanvas.getContext("2d")!;
  rCtx.fillStyle = "#A8A8A8"; // ~0.66 roughness
  rCtx.fillRect(0, 0, width, height);

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);

  return { map, bumpMap, roughnessMap };
}

// Generate travertine patio paving joints texture
export function createTravertineTextures(): {
  map: THREE.Texture;
  bumpMap: THREE.Texture;
} {
  if (typeof window === "undefined") {
    const dummy = new THREE.Texture();
    return { map: dummy, bumpMap: dummy };
  }

  const width = 512;
  const height = 512;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    const dummy = new THREE.Texture();
    return { map: dummy, bumpMap: dummy };
  }

  // Warm Roman travertine
  ctx.fillStyle = "#E8E2D8";
  ctx.fillRect(0, 0, width, height);

  // Subtle tonal stone variation
  const tileSize = 128;
  for (let x = 0; x < width; x += tileSize) {
    for (let y = 0; y < height; y += tileSize) {
      const shade = (Math.random() - 0.5) * 8;
      ctx.fillStyle = `rgba(0, 0, 0, ${Math.abs(shade) * 0.005})`;
      ctx.fillRect(x, y, tileSize, tileSize);
    }
  }

  // Crisp travertine paving joints
  ctx.strokeStyle = "#D0C8BC";
  ctx.lineWidth = 1.5;
  for (let x = 0; x <= width; x += tileSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y <= height; y += tileSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Bump map for tile joints
  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext("2d")!;
  bCtx.fillStyle = "#909090";
  bCtx.fillRect(0, 0, width, height);

  bCtx.strokeStyle = "#404040";
  bCtx.lineWidth = 2.5;
  for (let x = 0; x <= width; x += tileSize) {
    bCtx.beginPath();
    bCtx.moveTo(x, 0);
    bCtx.lineTo(x, height);
    bCtx.stroke();
  }
  for (let y = 0; y <= height; y += tileSize) {
    bCtx.beginPath();
    bCtx.moveTo(0, y);
    bCtx.lineTo(width, y);
    bCtx.stroke();
  }

  const map = new THREE.CanvasTexture(canvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(4, 4);

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(4, 4);

  return { map, bumpMap };
}
