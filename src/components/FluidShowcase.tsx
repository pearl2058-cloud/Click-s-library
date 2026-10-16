import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowLeft, 
  Maximize2, 
  Minimize2, 
  Layers, 
  Zap, 
  RotateCcw, 
  Info,
  Waves,
  Sliders,
  CheckCircle2,
  Cpu
} from 'lucide-react';
import { InteractiveFluid } from '../../fluid/index';

interface FluidShowcaseProps {
  onBack: () => void;
}

export const FluidShowcase: React.FC<FluidShowcaseProps> = ({ onBack }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fluidKey, setFluidKey] = useState(0);
  const [showInfoPanel, setShowInfoPanel] = useState(true);
  const [gpuStatus, setGpuStatus] = useState<'loading' | 'ready' | 'unsupported' | 'error'>('loading');

  const handleReset = () => {
    setFluidKey(prev => prev + 1);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  return (
    <div className="relative w-full h-[calc(100vh-4rem)] min-h-[640px] bg-slate-950 text-white overflow-hidden flex flex-col">
      {/* Top Navigation & Controls Bar */}
      <div className="absolute top-0 inset-x-0 z-30 flex items-center justify-between p-4 sm:p-6 bg-gradient-to-b from-slate-950/90 via-slate-950/60 to-transparent pointer-events-none">
        {/* Left: Back & Title */}
        <div className="flex items-center gap-3 pointer-events-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold border border-slate-700/60 shadow-lg backdrop-blur-md transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Directory</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-700/60 backdrop-blur-md shadow-lg">
            <Waves className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span className="text-xs sm:text-sm font-bold tracking-tight bg-gradient-to-r from-cyan-300 via-indigo-300 to-fuchsia-300 bg-clip-text text-transparent">
              WebGPU Interactive Fluid Simulation
            </span>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 pointer-events-auto">
          {/* Status Badge */}
          <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-700/60 text-xs font-medium text-slate-300 backdrop-blur-md">
            <span className={`w-2 h-2 rounded-full ${gpuStatus === 'ready' ? 'bg-emerald-400 animate-ping' : gpuStatus === 'unsupported' ? 'bg-amber-400' : 'bg-cyan-400 animate-pulse'}`} />
            <span>{gpuStatus === 'ready' ? 'WebGPU 60 FPS' : gpuStatus === 'unsupported' ? 'Fallback Active' : 'Initializing...'}</span>
          </div>

          {/* Reset Fluid Button */}
          <button
            onClick={handleReset}
            title="Reset simulation state"
            className="p-2 sm:px-3 sm:py-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 text-xs font-semibold backdrop-blur-md transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          {/* Toggle Info Panel */}
          <button
            onClick={() => setShowInfoPanel(!showInfoPanel)}
            className={`p-2 sm:px-3 sm:py-2 rounded-xl border text-xs font-semibold backdrop-blur-md transition-all flex items-center gap-1.5 cursor-pointer ${
              showInfoPanel 
                ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-200' 
                : 'bg-slate-900/80 border-slate-700/60 text-slate-300 hover:text-white'
            }`}
          >
            <Info className="w-4 h-4" />
            <span className="hidden sm:inline">Specs</span>
          </button>

          {/* Fullscreen Button */}
          <button
            onClick={toggleFullscreen}
            className="p-2 sm:px-3 sm:py-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 text-xs font-semibold backdrop-blur-md transition-all flex items-center gap-1.5 cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Fluid Canvas Area */}
      <div className="relative flex-1 w-full h-full">
        <InteractiveFluid
          key={fluidKey}
          className="absolute inset-0 w-full h-full bg-slate-950"
          showInstructions={true}
          instructionText="Drag or swipe across canvas to stir fluid"
          onStatusChange={(status) => setGpuStatus(status)}
        />
      </div>

      {/* Floating Info & Physics Specification Panel */}
      {showInfoPanel && (
        <div className="absolute bottom-6 right-6 z-30 max-w-sm w-[calc(100%-3rem)] rounded-2xl bg-slate-950/85 border border-slate-800/80 p-4 sm:p-5 shadow-2xl backdrop-blur-xl text-slate-300 space-y-3 pointer-events-auto">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <h4 className="text-sm font-bold text-white">Simulation Pipeline</h4>
            </div>
            <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-800/50">
              Navier-Stokes
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800/60">
              <span className="text-slate-400 block text-[10px] uppercase">Dye Field</span>
              <span className="font-mono font-bold text-white text-xs">512 × 288</span>
            </div>
            <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800/60">
              <span className="text-slate-400 block text-[10px] uppercase">Velocity Grid</span>
              <span className="font-mono font-bold text-white text-xs">128 × 72</span>
            </div>
          </div>

          <div className="space-y-1.5 text-xs text-slate-400">
            <p className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
              <span><strong>Advection:</strong> Semi-Lagrangian velocity & dye transport</span>
            </p>
            <p className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-400 shrink-0" />
              <span><strong>Vorticity:</strong> Confinement step preserving small eddies</span>
            </p>
            <p className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
              <span><strong>Pressure:</strong> 3-pass Jacobi Poisson solver</span>
            </p>
            <p className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
              <span><strong>Projection:</strong> Divergence-free velocity field</span>
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
            <span>Interactions: Multi-pointer & Touch</span>
            <span className="text-cyan-400 font-semibold">vgpu runtime</span>
          </div>
        </div>
      )}
    </div>
  );
};
