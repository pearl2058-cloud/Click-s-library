"use client";

import React, { useEffect, useRef, useState } from "react";
import { createRenderer } from "./renderer";

export interface InteractiveFluidProps {
  className?: string;
  showInstructions?: boolean;
  instructionText?: string;
  showFallbackNotice?: boolean;
  listenToWindow?: boolean;
  onStatusChange?: (status: 'loading' | 'ready' | 'unsupported' | 'error', errorMsg?: string) => void;
}

export function InteractiveFluid({
  className = "relative h-full w-full overflow-hidden bg-black",
  showInstructions = true,
  instructionText = "move to stir",
  showFallbackNotice = true,
  listenToWindow = false,
  onStatusChange,
}: InteractiveFluidProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fallbackCanvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'unsupported' | 'error'>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Check WebGPU availability upfront
    if (typeof navigator === "undefined" || !("gpu" in navigator) || !navigator.gpu) {
      const msg = "WebGPU is not supported on this browser or device.";
      setStatus('unsupported');
      setErrorMessage(msg);
      onStatusChange?.('unsupported', msg);
      return;
    }

    let disposed = false;
    const renderer = createRenderer({ canvas, listenToWindow });

    renderer.ready
      .then(() => {
        if (!disposed) {
          setStatus('ready');
          onStatusChange?.('ready');
        }
      })
      .catch((err: unknown) => {
        if (!disposed) {
          const msg = err instanceof Error ? err.message : String(err);
          console.warn("WebGPU Fluid initialization failed:", msg);
          setStatus('unsupported');
          setErrorMessage(msg);
          onStatusChange?.('unsupported', msg);
        }
      });

    return () => {
      disposed = true;
      renderer.dispose();
    };
  }, [listenToWindow, onStatusChange]);

  // Fallback 2D ambient fluid ripple animation if WebGPU is not supported
  useEffect(() => {
    if (status !== 'unsupported' && status !== 'error') return;
    const canvas = fallbackCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let t = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;

    const handlePointerMove = (e: MouseEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointerX = e.clientX / w;
      pointerY = e.clientY / h;
    };

    if (listenToWindow) {
      window.addEventListener('mousemove', handlePointerMove, { passive: true });
    }

    const resize = () => {
      canvas.width = canvas.offsetWidth || window.innerWidth || 300;
      canvas.height = canvas.offsetHeight || window.innerHeight || 200;
    };
    resize();
    window.addEventListener('resize', resize);

    const drawFallback = () => {
      t += 0.015;
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#03050c';
      ctx.fillRect(0, 0, w, h);

      const targetX = 0.7 * (0.5 + 0.3 * Math.sin(t * 0.7)) + 0.3 * pointerX;
      const targetY = 0.7 * (0.5 + 0.25 * Math.cos(t * 0.9)) + 0.3 * pointerY;

      // Render colorful simulated fluid waves
      const grad = ctx.createRadialGradient(
        w * targetX,
        h * targetY,
        15,
        w * 0.5,
        h * 0.5,
        Math.max(w, h) * 0.75
      );
      grad.addColorStop(0, 'rgba(56, 189, 248, 0.4)');
      grad.addColorStop(0.3, 'rgba(168, 85, 247, 0.3)');
      grad.addColorStop(0.6, 'rgba(59, 130, 246, 0.2)');
      grad.addColorStop(1, 'rgba(2, 6, 23, 0.95)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      animId = requestAnimationFrame(drawFallback);
    };
    animId = requestAnimationFrame(drawFallback);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      if (listenToWindow) {
        window.removeEventListener('mousemove', handlePointerMove);
      }
    };
  }, [status, listenToWindow]);

  return (
    <div className={className}>
      {status !== 'unsupported' && status !== 'error' ? (
        <canvas ref={canvasRef} className="block h-full w-full touch-none" />
      ) : (
        <canvas ref={fallbackCanvasRef} className="block h-full w-full touch-none opacity-85" />
      )}

      {/* Interactive instruction pill */}
      {showInstructions && status === 'ready' && (
        <div className="pointer-events-none absolute bottom-[18px] left-1/2 z-[2] -translate-x-1/2 rounded-full border border-white/20 bg-black/50 px-3.5 py-1 text-xs font-medium uppercase tracking-[.08em] text-white/90 backdrop-blur-md shadow-lg select-none">
          {instructionText}
        </div>
      )}

      {/* Fallback notice if WebGPU is unsupported */}
      {showFallbackNotice && (status === 'unsupported' || status === 'error') && (
        <div className="pointer-events-none absolute bottom-4 left-1/2 z-[2] -translate-x-1/2 max-w-sm rounded-xl border border-amber-500/30 bg-slate-950/80 px-4 py-2 text-center text-xs text-amber-200/90 backdrop-blur-md shadow-md">
          <p className="font-semibold">WebGPU not detected</p>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Running 2D ambient fallback. Use Chrome or Edge with WebGPU enabled for hardware-accelerated Navier-Stokes fluid.
          </p>
        </div>
      )}
    </div>
  );
}

// Keep Example as named export and default export for original compatibility
export const Example = InteractiveFluid;
export default InteractiveFluid;
