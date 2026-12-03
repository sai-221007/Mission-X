import React from 'react';

export const Logo = ({ size = 'md', showText = true, animated = true }) => {
  const sizeClasses = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
  };

  return (
    <div className="flex items-center gap-3 group select-none">
      {/* 3D Metallic Emblem Container */}
      <div
        className={`relative ${sizeClasses[size] || sizeClasses.md} rounded-xl overflow-hidden p-[2px] bg-gradient-to-br from-amber-400 via-amber-600 to-emerald-400 shadow-[0_0_15px_rgba(255,184,0,0.35)] group-hover:shadow-[0_0_25px_rgba(255,184,0,0.6)] transition-all duration-300`}
      >
        <div className="w-full h-full rounded-[10px] overflow-hidden bg-[#07090e] relative flex items-center justify-center">
          <img
            src="/mission_x_logo.jpg"
            alt="Mission X Logo"
            className={`w-full h-full object-cover transform ${
              animated ? 'group-hover:scale-90 transition-transform duration-500' : ''
            }`}
          />
          {/* Subtle luminous sweep overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-amber-400/10 to-transparent pointer-events-none" />
        </div>

        {/* Live operational ping indicator */}
        {animated && (
          <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
          </span>
        )}
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="flex flex-col text-left">
          <div className="flex items-center gap-1.5">
            <span className="font-display font-black text-sm md:text-base tracking-wider text-white group-hover:text-amber-400 transition-colors">
              MISSION<span className="text-amber-400 font-extrabold ml-1">X</span>
            </span>
            <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
              v2.5
            </span>
          </div>
          <span className="text-[10px] font-mono tracking-tight text-slate-400 uppercase -mt-0.5">
            Progress Is The Power
          </span>
        </div>
      )}
    </div>
  );
};
