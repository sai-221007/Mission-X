import React from 'react';
import { Logo } from './Logo';
import { 
  Shield, 
  Volume2, 
  VolumeX, 
  Plus, 
  Sparkles, 
  Keyboard, 
  ChevronRight,
  LogOut,
  User
} from 'lucide-react';

export const Navbar = ({
  profile,
  currentSector,
  onNavigate,
  onOpenNewMission,
  onToggleSound,
  onOpenShortcuts,
  onSignOut,
}) => {
  const xpPercent = Math.min(100, Math.round(((profile?.currentXP || 0) / (profile?.nextLevelXP || 100)) * 100));

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-4 py-2.5 flex items-center justify-between shadow-lg">
      {/* Brand & Active Sector Status */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => onNavigate('command')} 
          className="flex items-center gap-3 text-left outline-none cursor-pointer group"
        >
          <Logo size="sm" showText={true} animated={true} />
        </button>

        <div className="hidden lg:flex items-center gap-1.5 pl-3 border-l border-slate-800 text-[11px] font-mono text-slate-400">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
          <span className="text-slate-500">SYS.ONLINE</span>
          <ChevronRight className="w-3 h-3 text-slate-600" />
          <span className="text-amber-400 font-bold uppercase tracking-wider">{currentSector}</span>
        </div>
      </div>

      {/* Operative XP Gauge Widget */}
      <div className="hidden md:flex items-center gap-4 bg-slate-900/70 border border-slate-800 rounded-xl px-3.5 py-1.5 min-w-[300px]">
        <div className="flex items-center gap-2.5 w-full">
          <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/40 flex items-center justify-center font-display font-black text-xs text-amber-300 shrink-0 shadow-[0_0_10px_rgba(255,184,0,0.25)]">
            {profile?.level || 1}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between text-[11px] font-mono gap-3">
              <span className="text-slate-200 font-bold truncate">{profile?.title || 'Operative'}</span>
              <span className="text-amber-400 font-bold whitespace-nowrap">
                {profile?.currentXP || 0} / {profile?.nextLevelXP || 100} XP
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden mt-1 border border-slate-800">
              <div 
                className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-400 transition-all duration-500 shadow-[0_0_8px_rgba(255,184,0,0.5)]"
                style={{ width: `${xpPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Action Controls & User Chip */}
      <div className="flex items-center gap-2.5">
        <button
          onClick={onOpenNewMission}
          className="btn-tactical text-xs flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-display font-black shadow-[0_0_15px_rgba(255,184,0,0.35)] transition-all cursor-pointer"
          title="Create New Classified Mission"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span className="hidden sm:inline">NEW MISSION</span>
        </button>

        <button
          onClick={onToggleSound}
          className="p-2 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-amber-400 hover:border-slate-700 transition-colors"
          title={profile?.soundEnabled ? 'Mute Synthetic Audio' : 'Enable Synthetic Audio'}
          aria-label="Toggle Sound"
        >
          {profile?.soundEnabled ? (
            <Volume2 className="w-4 h-4 text-amber-400" />
          ) : (
            <VolumeX className="w-4 h-4 text-slate-500" />
          )}
        </button>

        <button
          onClick={onOpenShortcuts}
          className="p-2 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors hidden sm:block"
          title="Tactical Keyboard Keybindings"
          aria-label="Shortcuts"
        >
          <Keyboard className="w-4 h-4" />
        </button>

        {/* Operative Badge & Sign Out */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
          <div className="hidden xl:flex flex-col text-right">
            <span className="text-xs font-display font-bold text-slate-200">
              {profile?.codename || 'OPERATIVE'}
            </span>
            <span className="text-[10px] font-mono text-slate-500">
              {profile?.callsign || 'Unassigned'}
            </span>
          </div>

          {onSignOut && (
            <button
              onClick={onSignOut}
              className="p-2 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-rose-500/50 text-slate-400 hover:text-rose-400 transition-colors"
              title="Sign Out / Switch Operative"
              aria-label="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
