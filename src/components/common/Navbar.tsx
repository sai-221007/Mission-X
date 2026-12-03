import React from 'react';
import { OperativeProfile, Sector } from '../../types';
import { sound } from '../../services/audio';
import { 
  Shield, 
  Volume2, 
  VolumeX, 
  Plus, 
  Sparkles, 
  Keyboard, 
  HelpCircle,
  Zap,
  ChevronRight
} from 'lucide-react';

interface NavbarProps {
  profile: OperativeProfile;
  currentSector: Sector;
  onNavigate: (sector: Sector) => void;
  onOpenNewMission: () => void;
  onToggleSound: () => void;
  onOpenShortcuts: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  currentSector,
  onNavigate,
  onOpenNewMission,
  onToggleSound,
  onOpenShortcuts,
}) => {
  const xpPercent = Math.min(100, Math.round((profile.currentXP / profile.nextLevelXP) * 100));

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 px-4 py-2.5 flex items-center justify-between">
      {/* Brand & Sector Indicator */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => onNavigate('command')} 
          className="flex items-center gap-2.5 text-left group outline-none"
        >
          {/* Geometric Mission X Logo */}
          <div className="relative w-8 h-8 rounded bg-gradient-to-br from-slate-900 to-slate-950 border border-emerald-500/50 flex items-center justify-center shadow-[0_0_12px_rgba(0,255,136,0.25)] group-hover:border-emerald-400 transition-all">
            <span className="font-display font-black text-emerald-400 text-sm tracking-tighter">MX</span>
            <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display font-extrabold text-sm tracking-wider text-slate-100 group-hover:text-emerald-400 transition-colors">
                MISSION X
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.2 bg-emerald-950/80 text-emerald-400 border border-emerald-500/30 rounded">
                v2.4
              </span>
            </div>
            <p className="text-[10px] font-mono text-slate-400 tracking-tight flex items-center gap-1">
              <span>SYS.ACTIVE</span>
              <ChevronRight className="w-2.5 h-2.5 text-slate-600" />
              <span className="text-emerald-400 capitalize">{currentSector}</span>
            </p>
          </div>
        </button>
      </div>

      {/* Operative Progress & XP Telemetry Bar */}
      <div className="hidden md:flex items-center gap-4 bg-slate-900/60 border border-slate-800/80 rounded-lg px-3 py-1.5 min-w-[280px]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded bg-slate-800 border border-slate-700 flex items-center justify-center font-display font-bold text-xs text-amber-400">
            {profile.level}
          </div>
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono gap-3">
              <span className="text-slate-200 font-semibold">{profile.title}</span>
              <span className="text-emerald-400 font-bold">{profile.currentXP} / {profile.nextLevelXP} XP</span>
            </div>
            {/* XP Progress Bar */}
            <div className="w-48 h-1.5 bg-slate-950 rounded-full overflow-hidden mt-0.5 border border-slate-800">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 transition-all duration-500"
                style={{ width: `${xpPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tactical Quick Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={onOpenNewMission}
          className="btn-tactical btn-primary text-xs flex items-center gap-1.5 px-3 py-1.5 shadow-[0_0_14px_rgba(0,255,136,0.3)]"
          title="Create New Classified Mission"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span className="hidden sm:inline">NEW MISSION</span>
        </button>

        {/* Audio Toggle */}
        <button
          onClick={onToggleSound}
          className="p-2 rounded bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-slate-100 hover:border-slate-700 transition-colors"
          title={profile.soundEnabled ? 'Mute Synthetic Audio' : 'Enable Synthetic Audio'}
          aria-label="Toggle Sound"
        >
          {profile.soundEnabled ? (
            <Volume2 className="w-4 h-4 text-emerald-400" />
          ) : (
            <VolumeX className="w-4 h-4 text-slate-500" />
          )}
        </button>

        {/* Keyboard Shortcuts */}
        <button
          onClick={onOpenShortcuts}
          className="p-2 rounded bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-slate-100 hover:border-slate-700 transition-colors hidden sm:block"
          title="Tactical Keyboard Keybindings"
          aria-label="Shortcuts"
        >
          <Keyboard className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
