import React, { useState } from 'react';

interface DeskLampProps {
  isOn: boolean;
  onToggle: () => void;
  className?: string;
}

export const DeskLamp: React.FC<DeskLampProps> = ({
  isOn,
  onToggle,
  className = '',
}) => {
  const [isPulling, setIsPulling] = useState(false);

  // Play a realistic mechanical switch click sound using Web Audio API
  const playClickSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(950, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch {
      // AudioContext not allowed or unsupported
    }
  };

  const handlePullString = (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    setIsPulling(true);
    playClickSound();
    onToggle();

    setTimeout(() => {
      setIsPulling(false);
    }, 280);
  };

  return (
    <div className={`relative flex flex-col items-center select-none ${className}`}>
      
      {/* 1. Volumetric Light Halo & Radial Beam (Active when lamp is ON) */}
      <div 
        className={`absolute pointer-events-none transition-all duration-700 ease-out ${
          isOn ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
        }`}
        style={{
          top: '30px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '750px',
          height: '650px',
          zIndex: 1,
        }}
      >
        {/* Intense Core Glow underneath the shade */}
        <div 
          className="absolute top-[80px] left-[50%] -translate-x-1/2 w-[340px] h-[220px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 50% 30%, rgba(255, 255, 255, 0.95) 0%, rgba(254, 240, 138, 0.8) 35%, rgba(245, 158, 11, 0.45) 60%, transparent 80%)',
            filter: 'blur(28px)',
          }}
        />

        {/* Wide Warm Ambient Light casting toward the Right (Illuminates the Login Form) */}
        <div 
          className="absolute top-[60px] left-[45%] w-[580px] h-[480px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 30% 40%, rgba(253, 230, 138, 0.35) 0%, rgba(245, 158, 11, 0.18) 45%, rgba(168, 85, 247, 0.1) 70%, transparent 85%)',
            filter: 'blur(45px)',
          }}
        />

        {/* Ambient Desk Reflection Oval */}
        <div 
          className="absolute bottom-[40px] left-[50%] -translate-x-1/2 w-[480px] h-[100px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse, rgba(254, 243, 199, 0.4) 0%, rgba(251, 191, 36, 0.15) 50%, transparent 75%)',
            filter: 'blur(20px)',
          }}
        />
      </div>

      {/* 2. Minimalist White Mushroom Lamp Body (Identical to Video) */}
      <div className="relative z-10 w-[260px] sm:w-[280px] h-[360px] sm:h-[390px] flex flex-col items-center justify-end">
        
        {/* LAMP SHADE: Smooth White Curved Mushroom Dome */}
        <div className="relative z-20 flex flex-col items-center">
          
          {/* Top Mushroom Curved Dome */}
          <div 
            className={`w-[230px] sm:w-[250px] h-[105px] sm:h-[115px] rounded-t-[130px] transition-all duration-500 relative overflow-hidden ${
              isOn 
                ? 'bg-gradient-to-b from-[#ffffff] via-[#f8fafc] to-[#f1f5f9] shadow-[0_4px_30px_rgba(255,255,255,0.4)]' 
                : 'bg-gradient-to-b from-[#e2e8f0] via-[#cbd5e1] to-[#94a3b8] shadow-md'
            }`}
          >
            {/* Top Curved Specular Highlight Reflection */}
            <div className="absolute top-2 left-6 right-6 h-6 rounded-t-full bg-white/40 blur-[2px] pointer-events-none" />

            {/* Inner Bulb Light bleed through translucent shade when ON */}
            {isOn && (
              <div 
                className="absolute inset-0 bg-gradient-to-t from-amber-300/30 via-yellow-100/20 to-transparent pointer-events-none animate-pulse"
                style={{ animationDuration: '3s' }}
              />
            )}
          </div>

          {/* Bottom Lip of Shade (The Glowing Aperture when ON) */}
          <div 
            className={`w-[230px] sm:w-[250px] h-3.5 rounded-b-xl transition-all duration-300 relative ${
              isOn 
                ? 'bg-gradient-to-r from-amber-200 via-white to-amber-200 shadow-[0_8px_25px_rgba(255,255,255,0.95)]' 
                : 'bg-slate-700/80'
            }`}
          >
            {isOn && (
              <div className="absolute inset-0 bg-white blur-[2px] rounded-b-xl" />
            )}
          </div>

          {/* Under-Shade Bulb Core (Visible under the rim) */}
          {isOn && (
            <div 
              className="absolute -bottom-2 w-32 h-6 rounded-full bg-white shadow-[0_0_20px_#ffffff,0_0_40px_#fef08a] pointer-events-none z-15"
              style={{ filter: 'blur(2px)' }}
            />
          )}

          {/* PULL STRING WITH ROUND PEACH BEAD (Interactive - Pull to toggle light!) */}
          <div 
            className="absolute top-[108px] sm:top-[118px] right-[48px] sm:right-[54px] z-30 cursor-pointer group"
            onClick={handlePullString}
            title="Click or pull to turn lamp ON/OFF"
          >
            {/* Hanging Cord */}
            <div 
              className="w-[2px] bg-slate-300 group-hover:bg-amber-300 transition-all duration-150 origin-top shadow-xs"
              style={{
                height: isPulling ? '95px' : '75px',
                transform: isPulling ? 'scaleY(1.2)' : 'scaleY(1)',
                transition: 'all 0.15s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
            />

            {/* Round Peach/Wood Bead at bottom of cord */}
            <div 
              className={`w-4 h-4 rounded-full transition-all duration-150 relative -ml-[7px] ${
                isOn 
                  ? 'bg-gradient-to-tr from-[#e29578] via-[#ffddd2] to-[#ffffff] shadow-[0_0_10px_rgba(255,221,210,0.8)]' 
                  : 'bg-gradient-to-tr from-[#94a3b8] via-[#cbd5e1] to-[#f1f5f9] shadow-xs'
              } group-hover:scale-125 active:scale-95`}
              style={{
                transform: isPulling ? 'translateY(18px) scale(1.1)' : 'translateY(0) scale(1)',
                transition: 'all 0.15s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
            >
              {/* Cord knot inside bead */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-slate-800/40" />
            </div>

            {/* Gentle pull hint pulse */}
            <div className="absolute -bottom-6 -left-6 w-16 text-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-[9px] font-bold tracking-wider uppercase text-amber-300 bg-black/75 px-1.5 py-0.5 rounded shadow">
                {isOn ? 'Turn Off' : 'Turn On'}
              </span>
            </div>
          </div>
        </div>

        {/* LAMP POLE: Straight Vertical White Cylinder */}
        <div 
          className={`w-3.5 sm:w-4 flex-1 -mt-1 transition-colors duration-500 relative z-10 ${
            isOn 
              ? 'bg-gradient-to-r from-[#cbd5e1] via-[#ffffff] to-[#94a3b8]' 
              : 'bg-gradient-to-r from-[#64748b] via-[#94a3b8] to-[#475569]'
          }`}
          style={{ minHeight: '190px' }}
        >
          {/* Subtle vertical specular stripe */}
          <div className="absolute top-0 bottom-0 left-1 w-0.5 bg-white/60 pointer-events-none" />
        </div>

        {/* LAMP BASE: Flat White Circular Disc on the table */}
        <div className="relative z-10 flex flex-col items-center">
          {/* Base Top Dome Bevel */}
          <div 
            className={`w-28 sm:w-32 h-2.5 rounded-t-full transition-colors duration-500 ${
              isOn 
                ? 'bg-gradient-to-r from-[#e2e8f0] via-[#ffffff] to-[#cbd5e1]' 
                : 'bg-gradient-to-r from-[#64748b] via-[#94a3b8] to-[#475569]'
            }`}
          />
          {/* Base Rim Cylinder */}
          <div 
            className={`w-32 sm:w-36 h-2 rounded-b-lg transition-colors duration-500 ${
              isOn 
                ? 'bg-gradient-to-r from-[#94a3b8] via-[#cbd5e1] to-[#64748b]' 
                : 'bg-gradient-to-r from-[#334155] via-[#475569] to-[#1e293b]'
            }`}
          />
          {/* Table Surface Drop Shadow */}
          <div 
            className="w-40 sm:w-44 h-3 bg-black/60 rounded-full blur-[4px] -mt-1 pointer-events-none" 
          />
        </div>

      </div>

      {/* Helpful Interactive Caption Badge underneath */}
      <button 
        onClick={handlePullString}
        className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-medium text-slate-300 hover:text-white transition-all cursor-pointer shadow-md active:scale-95"
      >
        <span className={`w-2 h-2 rounded-full ${isOn ? 'bg-amber-400 shadow-[0_0_8px_#fbbf24] animate-pulse' : 'bg-slate-500'}`} />
        <span>{isOn ? 'Lamp is ON (Click bead to turn off)' : 'Lamp is OFF (Click bead to turn on)'}</span>
      </button>

    </div>
  );
};
