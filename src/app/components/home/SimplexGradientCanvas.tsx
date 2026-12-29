"use client";

import { useEffect, useRef } from "react";

const F3 = 1 / 3;
const G3 = 1 / 6;

const GRAD3 = new Float32Array([
  1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0,
  -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1,
]);

class SimplexNoise3D {
  private perm: Uint8Array;
  private permMod12: Uint8Array;

  constructor() {
    const p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;
    // Deterministic seed for stable first-frame glow while staying organic
    let seed = 42197;
    for (let i = 0; i < 255; i++) {
      seed = (seed * 16807) % 2147483647;
      const r = i + Math.floor(((seed - 1) / 2147483646) * (256 - i));
      const tmp = p[i];
      p[i] = p[r];
      p[r] = tmp;
    }
    this.perm = new Uint8Array(512);
    this.permMod12 = new Uint8Array(512);
    for (let i = 0; i < 512; i++) {
      this.perm[i] = p[i & 255];
      this.permMod12[i] = this.perm[i] % 12;
    }
  }

  noise3D(xin: number, yin: number, zin: number): number {
    let n0 = 0;
    let n1 = 0;
    let n2 = 0;
    let n3 = 0;

    const s = (xin + yin + zin) * F3;
    const i = Math.floor(xin + s);
    const j = Math.floor(yin + s);
    const k = Math.floor(zin + s);
    const t = (i + j + k) * G3;
    const x0 = xin - (i - t);
    const y0 = yin - (j - t);
    const z0 = zin - (k - t);

    let i1: number, j1: number, k1: number;
    let i2: number, j2: number, k2: number;

    if (x0 >= y0) {
      if (y0 >= z0) {
        i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 1; k2 = 0;
      } else if (x0 >= z0) {
        i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 0; k2 = 1;
      } else {
        i1 = 0; j1 = 0; k1 = 1; i2 = 1; j2 = 0; k2 = 1;
      }
    } else if (y0 < z0) {
      i1 = 0; j1 = 0; k1 = 1; i2 = 0; j2 = 1; k2 = 1;
    } else if (x0 < z0) {
      i1 = 0; j1 = 1; k1 = 0; i2 = 0; j2 = 1; k2 = 1;
    } else {
      i1 = 0; j1 = 1; k1 = 0; i2 = 1; j2 = 1; k2 = 0;
    }

    const x1 = x0 - i1 + G3;
    const y1 = y0 - j1 + G3;
    const z1 = z0 - k1 + G3;
    const x2 = x0 - i2 + 2 * G3;
    const y2 = y0 - j2 + 2 * G3;
    const z2 = z0 - k2 + 2 * G3;
    const x3 = x0 - 1 + 0.5;
    const y3 = y0 - 1 + 0.5;
    const z3 = z0 - 1 + 0.5;

    const ii = i & 255;
    const jj = j & 255;
    const kk = k & 255;

    let t0 = 0.6 - x0 * x0 - y0 * y0 - z0 * z0;
    if (t0 >= 0) {
      const gi0 = 3 * this.permMod12[ii + this.perm[jj + this.perm[kk]]];
      t0 *= t0;
      n0 = t0 * t0 * (GRAD3[gi0] * x0 + GRAD3[gi0 + 1] * y0 + GRAD3[gi0 + 2] * z0);
    }

    let t1 = 0.6 - x1 * x1 - y1 * y1 - z1 * z1;
    if (t1 >= 0) {
      const gi1 = 3 * this.permMod12[ii + i1 + this.perm[jj + j1 + this.perm[kk + k1]]];
      t1 *= t1;
      n1 = t1 * t1 * (GRAD3[gi1] * x1 + GRAD3[gi1 + 1] * y1 + GRAD3[gi1 + 2] * z1);
    }

    let t2 = 0.6 - x2 * x2 - y2 * y2 - z2 * z2;
    if (t2 >= 0) {
      const gi2 = 3 * this.permMod12[ii + i2 + this.perm[jj + j2 + this.perm[kk + k2]]];
      t2 *= t2;
      n2 = t2 * t2 * (GRAD3[gi2] * x2 + GRAD3[gi2 + 1] * y2 + GRAD3[gi2 + 2] * z2);
    }

    let t3 = 0.6 - x3 * x3 - y3 * y3 - z3 * z3;
    if (t3 >= 0) {
      const gi3 = 3 * this.permMod12[ii + 1 + this.perm[jj + 1 + this.perm[kk + 1]]];
      t3 *= t3;
      n3 = t3 * t3 * (GRAD3[gi3] * x3 + GRAD3[gi3 + 1] * y3 + GRAD3[gi3 + 2] * z3);
    }

    return 32 * (n0 + n1 + n2 + n3);
  }
}

function parseHexRgb(hex: string) {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!m) return { r: 0, g: 7, b: 117 };
  return {
    r: parseInt(m[1], 16),
    g: parseInt(m[2], 16),
    b: parseInt(m[3], 16),
  };
}

interface SimplexGradientCanvasProps {
  color1: string;
  color2?: string;
  speed?: number;
  initialClock?: number;
  blendingMode?: "organic" | "linear";
  className?: string;
}

/**
 * Ports the reference Salient SimplexNoise canvas shader used behind the
 * Hero (#000775 organic on black) and Trusted By (#ffb10a linear on #f0f2f6) bands.
 */
export function SimplexGradientCanvas({
  color1,
  color2,
  speed = 850,
  initialClock = 240,
  blendingMode = "organic",
  className = "",
}: SimplexGradientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const noise = new SimplexNoise3D();
    const onMobile = window.innerWidth < 690;
    const resolution = onMobile ? 90 : 110;
    const resNorm = 1 / resolution;

    canvas.width = resolution;
    canvas.height = resolution;

    const imgData = ctx.getImageData(0, 0, resolution, resolution);
    const data = imgData.data;
    const cx = resolution / 2;
    const cy = resolution / 2;

    const c1 = parseHexRgb(color1);
    const c2 = color2 ? parseHexRgb(color2) : c1;
    const singleColor = !color2 || color1.toLowerCase() === color2.toLowerCase();
    const colorSpeed = speed === 1300 ? 0.5 : 0.9;

    let clock = initialClock;
    let inView = true;
    let rafId = 0;

    let aspectMod = { x: 1.4, y: 1.0 };
    const updateAspect = () => {
      const w = canvas.parentElement?.clientWidth || window.innerWidth;
      const h = canvas.parentElement?.clientHeight || 600;
      const ratio = h / Math.max(w, 1);
      aspectMod = ratio < 1 ? { x: 1.4, y: 1.4 * ratio } : { x: ratio / 3, y: 1 };
    };
    updateAspect();

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "250px" }
    );
    observer.observe(canvas);

    const mix = (a: number, b: number, t: number) => a * (1 - t) + b * t;
    const rotate = (x: number, y: number, deg: number) => {
      const rad = (Math.PI / 180) * deg;
      return Math.cos(rad) * (x - cx) + Math.sin(rad) * (y - cy) + cx;
    };

    const drawFrame = () => {
      if (inView) {
        const rotDeg = clock * colorSpeed;
        for (let x = 0; x < resolution; x++) {
          for (let y = 0; y < resolution; y++) {
            const n = noise.noise3D(
              (x / resolution) * aspectMod.x,
              (y / resolution) * aspectMod.y,
              clock / speed
            );
            const idx = 4 * (x + y * resolution);
            if (singleColor) {
              data[idx] = c1.r;
              data[idx + 1] = c1.g;
              data[idx + 2] = c1.b;
            } else {
              const rotVal = rotate(x, y, rotDeg) * resNorm;
              const factor =
                blendingMode === "organic" ? (rotVal * 3.5 * n) / 2 : rotVal * 2;
              data[idx] = mix(c1.r, c2.r, factor);
              data[idx + 1] = mix(c1.g, c2.g, factor);
              data[idx + 2] = mix(c1.b, c2.b, factor);
            }
            data[idx + 3] = Math.max(0, Math.min(255, 265 * n));
          }
        }
        clock++;
        ctx.putImageData(imgData, 0, 0);
      }
      rafId = requestAnimationFrame(drawFrame);
    };

    drawFrame();
    window.addEventListener("resize", updateAspect);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", updateAspect);
    };
  }, [color1, color2, speed, initialClock, blendingMode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}
