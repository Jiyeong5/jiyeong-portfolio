export type CloudLayerRole = 'back' | 'mid' | 'front';

export interface CloudLayerConfig {
  role: CloudLayerRole;
  seed: number;
  /** Baseline valley height fraction (0 = top of canvas, 1 = bottom) */
  baseLine: number;
  /** How much higher the left flank rises */
  leftRise: number;
  /** How much higher the right flank rises */
  rightRise: number;
  /** Amplitude of organic cumulus domes */
  billowAmp: number;
  /** Horizontal noise frequency */
  freqX: number;
  /** Vertical noise frequency */
  freqY: number;
  /** Edge softness (larger = dreamier / softer rim) */
  edgeSoftness: number;
  /** Luminous outer rim color (RGB 0..255) */
  rimColor: [number, number, number];
  /** Mid-body ambient tint (RGB 0..255) */
  midColor: [number, number, number];
  /** Sunlit bright core color (RGB 0..255) */
  coreColor: [number, number, number];
  /** Cool pearl shadow inside deep puffs (RGB 0..255) */
  shadowColor: [number, number, number];
  /** Overall maximum alpha (0..1) */
  maxAlpha: number;
  /** Whether to fade smoothly into solid #FAF9FC at the bottom edge */
  blendToCanvasBottom: boolean;
}

export const CLOUD_LAYER_CONFIGS: Record<CloudLayerRole, CloudLayerConfig> = {
  back: {
    role: 'back',
    seed: 137,
    baseLine: 0.60,
    leftRise: 0.25,
    rightRise: 0.27,
    billowAmp: 0.26,
    freqX: 5.4,
    freqY: 3.1,
    edgeSoftness: 0.20,
    rimColor: [244, 178, 240],
    midColor: [238, 204, 248],
    coreColor: [255, 246, 255],
    shadowColor: [194, 156, 236],
    maxAlpha: 0.84,
    blendToCanvasBottom: false,
  },
  mid: {
    role: 'mid',
    seed: 419,
    baseLine: 0.68,
    leftRise: 0.24,
    rightRise: 0.26,
    billowAmp: 0.25,
    freqX: 7.4,
    freqY: 4.1,
    edgeSoftness: 0.12,
    rimColor: [252, 194, 234],
    midColor: [253, 240, 252],
    coreColor: [255, 255, 255],
    shadowColor: [222, 198, 246],
    maxAlpha: 0.96,
    blendToCanvasBottom: false,
  },
  front: {
    role: 'front',
    seed: 883,
    baseLine: 0.76,
    leftRise: 0.23,
    rightRise: 0.23,
    billowAmp: 0.22,
    freqX: 9.6,
    freqY: 5.4,
    edgeSoftness: 0.08,
    rimColor: [252, 212, 242],
    midColor: [255, 253, 255],
    coreColor: [255, 255, 255],
    shadowColor: [236, 224, 248],
    maxAlpha: 1.0,
    blendToCanvasBottom: true,
  },
};

function hash2D(ix: number, iy: number, seed: number): number {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) | 0;
  n = Math.imul(n, 1274126177);
  n = n ^ (n >>> 16);
  return (n >>> 0) / 4294967295;
}

function valueNoise2D(x: number, y: number, seed: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;

  // Quintic smoothstep for organic, artifact-free gradients
  const ux = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
  const uy = fy * fy * fy * (fy * (fy * 6 - 15) + 10);

  const a = hash2D(ix, iy, seed);
  const b = hash2D(ix + 1, iy, seed);
  const c = hash2D(ix, iy + 1, seed);
  const d = hash2D(ix + 1, iy + 1, seed);

  const ab = a + (b - a) * ux;
  const cd = c + (d - c) * ux;
  return ab + (cd - ab) * uy;
}

/**
 * Multi-octave billowed FBM noise that creates realistic puffy cumulus cauliflower
 * shapes instead of smooth geometric curves.
 */
export function billowFbm(x: number, y: number, seed: number, octaves = 5): number {
  let total = 0;
  let amplitude = 0.52;
  let frequency = 1.0;
  let norm = 0;

  for (let i = 0; i < octaves; i++) {
    const n = valueNoise2D(x * frequency, y * frequency, seed + i * 79);
    // Blend standard FBM with ridged-billow puffs (1 - |2n - 1|) for fluffy lobes
    const billow = 1.0 - Math.abs(n * 2.0 - 1.0);
    const shaped = n * 0.42 + billow * billow * 0.58;
    total += shaped * amplitude;
    norm += amplitude;
    frequency *= 2.07;
    amplitude *= 0.5;
  }

  return total / norm;
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Computes macro cumulus horizon ridge height at normalized x in [0, 1].
 * Rises gracefully on left & right edges and dips in the center beneath the hero CTA,
 * matching Gertin's amphitheater cloud framing.
 */
function sampleMacroRidge(nx: number, cfg: CloudLayerConfig): number {
  const leftSlope = Math.pow(clamp01(1 - nx * 2.05), 1.65) * cfg.leftRise;
  const rightSlope = Math.pow(clamp01((nx - 0.51) * 2.05), 1.6) * cfg.rightRise;

  // Natural asymmetric cumulus peaks across the horizon
  const harmonic =
    Math.sin(nx * Math.PI * 3.1 + cfg.seed * 0.05) * 0.045 +
    Math.sin(nx * Math.PI * 6.7 + cfg.seed * 0.11) * 0.028 +
    Math.cos(nx * Math.PI * 11.3 + cfg.seed * 0.19) * 0.014;

  return cfg.baseLine - leftSlope - rightSlope + harmonic;
}

/**
 * Generates an RGBA pixel buffer (Uint8ClampedArray) for a single volumetric
 * cumulus cloud layer with backlit pastel rose/violet rims, bright sunlit white
 * cores, and gentle 3D internal shading.
 */
export function renderCloudLayerPixels(
  width: number,
  height: number,
  cfg: CloudLayerConfig
): Uint8ClampedArray {
  const pixels = new Uint8ClampedArray(width * height * 4);
  const canvasR = 250;
  const canvasG = 249;
  const canvasB = 252;

  // Precompute macro ridge across x for speed
  const ridgeByX = new Float32Array(width);
  for (let x = 0; x < width; x++) {
    ridgeByX[x] = sampleMacroRidge(x / Math.max(1, width - 1), cfg);
  }

  const invW = 1 / Math.max(1, width - 1);
  const invH = 1 / Math.max(1, height - 1);

  for (let y = 0; y < height; y++) {
    const ny = y * invH;
    const nyFreq = ny * cfg.freqY;
    const rowOffset = y * width * 4;
    // Guaranteed smooth fade-out at top boundary so canvas edge never forms a visible seam
    const topEdgeMask = smoothstep(0.02, 0.18, ny);
    if (topEdgeMask <= 0.002) {
      continue;
    }

    for (let x = 0; x < width; x++) {
      const nx = x * invW;
      const ridge = ridgeByX[x];

      // Quick sky early-out well above any possible cumulus peak + outer bloom halo
      const bloomRange = cfg.edgeSoftness * 1.9;
      if (ny < ridge - cfg.billowAmp - bloomRange - 0.04) {
        continue;
      }

      const u = nx * cfg.freqX;
      // Domain-warped billow FBM for realistic cauliflower tufts & wisps
      const warpX = (valueNoise2D(u * 0.85, nyFreq * 0.85, cfg.seed + 311) - 0.5) * 0.45;
      const warpY = (valueNoise2D(u * 0.85 + 7.3, nyFreq * 0.85 + 3.1, cfg.seed + 523) - 0.5) * 0.35;

      const fbmMain = billowFbm(u + warpX, nyFreq + warpY, cfg.seed, 5);
      // Sample slightly upward toward overhead aurora light to estimate volumetric self-shadow
      const fbmUp = billowFbm(u + warpX - 0.08, nyFreq + warpY - 0.26, cfg.seed, 3);

      const surfaceY = ridge - (fbmMain - 0.42) * cfg.billowAmp;
      const depth = ny - surfaceY;

      if (depth <= -bloomRange) {
        continue;
      }

      // Sculptural organic cloud density + focused backlit luminous outer bloom
      const density = smoothstep(-cfg.edgeSoftness, cfg.edgeSoftness * 0.85, depth);
      const outerBloom =
        depth < cfg.edgeSoftness
          ? smoothstep(-bloomRange, 0, depth) * 0.34
          : 0;

      const combinedAlpha = Math.max(density, outerBloom) * topEdgeMask;
      if (combinedAlpha <= 0.004) {
        continue;
      }

      // Rim glow strongest near upper silhouette edge; bright pure white core inside
      const rimFactor = clamp01(1 - smoothstep(0.06, 0.64, density));
      // Sunlit crest illumination when puff rises sharply above its upper neighbor
      const crestLight = clamp01((fbmMain - fbmUp) * 2.7 + 0.58);
      // Soft cool pearl shadow in lower/thicker pockets (adds real 3D puff relief)
      const pocketShadow = clamp01((1 - crestLight) * smoothstep(0.38, 0.92, density) * 0.48);

      // Blend rim -> mid -> sunlit bright white core -> subtle volumetric pearl shadow
      let r = lerp(cfg.midColor[0], cfg.coreColor[0], crestLight);
      let g = lerp(cfg.midColor[1], cfg.coreColor[1], crestLight);
      let b = lerp(cfg.midColor[2], cfg.coreColor[2], crestLight);

      // Add warm sunlit pink/peach/lavender glow around the outer cloud edges & bloom aura
      const rimStrength = rimFactor * 0.90;
      r = lerp(r, cfg.rimColor[0], rimStrength);
      g = lerp(g, cfg.rimColor[1], rimStrength);
      b = lerp(b, cfg.rimColor[2], rimStrength);

      // Apply subtle cool lavender interior volume shading
      r = lerp(r, cfg.shadowColor[0], pocketShadow);
      g = lerp(g, cfg.shadowColor[1], pocketShadow);
      b = lerp(b, cfg.shadowColor[2], pocketShadow);

      let alpha = combinedAlpha * cfg.maxAlpha;

      // Seamless merge into #FAF9FC at the bottom of the foreground cloud bank
      if (cfg.blendToCanvasBottom) {
        const bottomMix = smoothstep(0.76, 0.97, ny);
        r = lerp(r, canvasR, bottomMix);
        g = lerp(g, canvasG, bottomMix);
        b = lerp(b, canvasB, bottomMix);
        alpha = Math.max(alpha, bottomMix);
      }

      const idx = rowOffset + x * 4;
      pixels[idx] = Math.round(r);
      pixels[idx + 1] = Math.round(g);
      pixels[idx + 2] = Math.round(b);
      pixels[idx + 3] = Math.round(clamp01(alpha) * 255);
    }
  }

  return pixels;
}
