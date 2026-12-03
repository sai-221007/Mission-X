import React from 'react';
import { sound } from '../../services/audio';
import {
  LayoutDashboard,
  Target,
  Sparkles,
  Bot,
  Timer,
  Flame,
  GitBranch,
  BarChart3,
  Award,
  Users,
  Settings
} from 'lucide-react';

export const Sidebar = ({
  currentSector,
  onNavigate,
  activeMissionCount = 0,
  habitsDueCount = 0,
}) => {
  const sectors = [
    {
      id: 'command',
      label: 'Command Center',
      sublabel: 'Tactical Overview',
      icon: LayoutDashboard,
      color: '#ffb800',
    },
    {
      id: 'missions',
      label: 'Mission Board',
      sublabel: 'Classified Tasks',
      icon: Target,
      badge: activeMissionCount > 0 ? activeMissionCount : undefined,
      color: '#ff6b35',
    },
    {
      id: 'generator',
      label: 'AI Strategist',
      sublabel: 'Decomposition Engine',
      icon: Sparkles,
      color: '#00f5d4',
    },
    {
      id: 'companion',
      label: '3D Companion',
      sublabel: 'Chamber Evolution',
      icon: Bot,
      color: '#c084fc',
    },
    {
      id: 'focus',
      label: 'Focus Protocol',
      sublabel: 'Pomodoro Sanctuary',
      icon: Timer,
      color: '#10e7ba',
    },
    {
      id: 'habits',
      label: 'Habits & Matrix',
      sublabel: 'Streak Cadence',
      icon: Flame,
      badge: habitsDueCount > 0 ? habitsDueCount : undefined,
      color: '#ffaa00',
    },
    {
      id: 'skills',
      label: 'Skill Trees',
      sublabel: 'Cybernetic Disciplines',
      icon: GitBranch,
      color: '#a3e635',
    },
    {
      id: 'analytics',
      label: 'Analytics',
      sublabel: 'Velocity Telemetry',
      icon: BarChart3,
      color: '#00e5ff',
    },
    {
      id: 'achievements',
      label: 'Achievements',
      sublabel: 'Holographic Medals',
      icon: Award,
      color: '#facc15',
    },
    {
      id: 'squads',
      label: 'Social Squads',
      sublabel: 'Team Operations',
      icon: Users,
      badge: 'CHALLENGE',
      color: '#ff3366',
    },
    {
      id: 'settings',
      label: 'Settings',
      sublabel: 'Profile & Themes',
      icon: Settings,
      color: '#94a3b8',
    },
  ];

  const handleSelect = (sectorId) => {
    sound.playClick();
    onNavigate(sectorId);
  };

  return (
    <>
      <aside className="hidden lg:flex flex-col w-64 bg-slate-950/90 border-r border-slate-800/80 p-3 select-none justify-between h-[calc(100vh-53px)] sticky top-[53px]">
        <div className="space-y-1 overflow-y-auto pr-1">
          <div className="px-3 py-2 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            Tactical Sectors
          </div>
          {sectors.map((sec) => {
            const Icon = sec.icon;
            const isActive = currentSector === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => handleSelect(sec.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-all ${
                  isActive
                    ? 'bg-slate-900 border border-slate-700/80 text-slate-100 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-md flex items-center justify-center transition-all"
                    style={{
                      backgroundColor: isActive ? `${sec.color}20` : 'rgba(255,255,255,0.03)',
                      color: isActive ? sec.color : 'inherit',
                      border: isActive ? `1px solid ${sec.color}40` : '1px solid rgba(255,255,255,0.05)',
                    }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold font-display tracking-wide">{sec.label}</div>
                    <div className="text-[10px] text-slate-500 font-mono">{sec.sublabel}</div>
                  </div>
                </div>

                {sec.badge && (
                  <span
                    className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border"
                    style={{
                      backgroundColor: `${sec.color}20`,
                      borderColor: `${sec.color}40`,
                      color: sec.color,
                    }}
                  >
                    {sec.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="pt-3 border-t border-slate-800/80 px-2">
          <div className="flex items-center gap-2 p-2 rounded bg-slate-900/50 border border-slate-800 text-[11px] font-mono text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="truncate">LOCAL CIPHER // SECURE</span>
          </div>
        </div>
      </aside>

      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 flex items-center justify-around py-2 px-1">
        {[sectors[0], sectors[1], sectors[2], sectors[3], sectors[4], sectors[10]].map((sec) => {
          const Icon = sec.icon;
          const isActive = currentSector === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => handleSelect(sec.id)}
              className={`flex flex-col items-center gap-1 p-1.5 rounded transition-colors ${
                isActive ? 'text-emerald-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[9px] font-mono uppercase">{sec.id}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
