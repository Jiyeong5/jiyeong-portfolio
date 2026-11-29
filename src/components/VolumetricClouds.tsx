import { useEffect, useRef } from 'react';
import {
  CLOUD_LAYER_CONFIGS,
  CloudLayerRole,
  renderCloudLayerPixels,
} from '../utils/cloudRenderer';

const LAYER_DIMENSIONS: Record<CloudLayerRole, { width: number; height: number }> = {
  back: { width: 640, height: 184 },
  mid: { width: 760, height: 204 },
  front: { width: 840, height: 216 },
};

function drawLayerToCanvas(canvas: HTMLCanvasElement | null, role: CloudLayerRole) {
  if (!canvas) return;
  const { width, height } = LAYER_DIMENSIONS[role];
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const pixels = renderCloudLayerPixels(width, height, CLOUD_LAYER_CONFIGS[role]);
  const imageData = ctx.createImageData(width, height);
  imageData.data.set(pixels);
  ctx.putImageData(imageData, 0, 0);
}

/**
 * 3-layer volumetric luminous cumulus clouds synthesized once via billowed FBM noise.
 * Mouse parallax and autonomous drift are split onto separate wrappers so every
 * keyframe animation runs 100% on the compositor thread with zero main-thread repaint.
 */
export function VolumetricClouds() {
  const backCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const midCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const frontCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    drawLayerToCanvas(backCanvasRef.current, 'back');
    drawLayerToCanvas(midCanvasRef.current, 'mid');
    drawLayerToCanvas(frontCanvasRef.current, 'front');
  }, []);

  return (
    <div
      aria-hidden="true"
      data-testid="hero-volumetric-clouds"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[270px] sm:h-[340px] lg:h-[410px]"
    >
      {/* Luminous sunlit rose/violet horizon bloom radiating from behind the clouds */}
      <div className="hero-cloud-horizon-bloom" />

      {/* LAYER 1 (FAR BACK): Dreamy backlit violet-rose cumulus bank */}
      <div className="hero-cloud-parallax hero-cloud-parallax-back">
        <div className="hero-cloud-layer hero-cloud-layer-back">
          <canvas
            ref={backCanvasRef}
            className="h-full w-full block hero-cloud-canvas-back"
          />
        </div>
      </div>

      {/* LAYER 2 (MIDGROUND): Radiant white-core cumulus with pink-lavender rim bloom */}
      <div className="hero-cloud-parallax hero-cloud-parallax-mid">
        <div className="hero-cloud-layer hero-cloud-layer-mid">
          <canvas
            ref={midCanvasRef}
            className="h-full w-full block hero-cloud-canvas-mid"
          />
        </div>
      </div>

      {/* LAYER 3 (FOREGROUND): Crisp luminous bright white cumulus merging seamlessly into #FAF9FC */}
      <div className="hero-cloud-parallax hero-cloud-parallax-front">
        <div className="hero-cloud-layer hero-cloud-layer-front">
          <canvas
            ref={frontCanvasRef}
            className="h-full w-full block hero-cloud-canvas-front"
          />
        </div>
      </div>

      {/* Extra-soft seamless transition seal into the #FAF9FC section below */}
      <div
        className="absolute inset-x-0 bottom-0 h-7"
        style={{
          background: 'linear-gradient(180deg, rgba(250,249,252,0) 0%, #FAF9FC 82%)',
        }}
      />
    </div>
  );
}
