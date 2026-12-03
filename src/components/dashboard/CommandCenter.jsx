import React from 'react';
import { CompanionChamber } from '../companion/CompanionChamber';
import { Logo } from '../common/Logo';
import { sound } from '../../services/audio';
import {
  Shield,
  Target,
  Flame,
  Clock,
  Award,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Zap,
  TrendingUp,
  Sparkles,
  Compass
} from 'lucide-react';

export const CommandCenter = ({
  state,
  onNavigate,
  onCompleteMission,
  onSelectMission,
  onOpenNewMission,
}) => {
  const { profile, missions = [], habits = [], achievements = [], focusSessions = [] } = state;

  const activeMissions = missions.filter(m => m.status === 'in_progress' || m.status === 'backlog');
  const completedMissions = missions.filter(m => m.status === 'completed');
  
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const todayFocusMinutes = focusSessions
    .filter(s => s.completedAt >= todayStart.getTime())
    .reduce((acc, s) => acc + s.durationMinutes, 0);

  const bestStreak = habits.reduce((max, h) => Math.max(max, h.streak || 0), 0);

  const nextMission = activeMissions.find(m => m.priority === 'critical' || m.priority === 'high') || activeMissions[0];

  const recentAchievements = achievements
    .filter(a => a.unlocked)
    .slice(0, 3);

  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toISOString().split('T')[0];
    const dayMissions = missions.filter(m => {
      if (!m.completedAt) return false;
      return new Date(m.completedAt).toISOString().split('T')[0] === dateStr;
    }).length;
    const dayFocus = focusSessions.filter(s => {
      return new Date(s.completedAt).toISOString().split('T')[0] === dateStr;
    }).length;
    const dayHabits = habits.filter(h => (h.completedDates || []).includes(dateStr)).length;
    return {
      dateStr,
      label: d.toLocaleDateString('en-US', { weekday: 'narrow' }),
      totalActivity: dayMissions + dayFocus + dayHabits,
    };
  });

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Operative Welcome & Tactical Status Banner */}
      <div className="tactical-panel tactical-corner p-6 relative overflow-hidden bg-gradient-to-r from-slate-950/90 via-slate-900/90 to-slate-950/90 border border-amber-500/30 shadow-[0_0_30px_rgba(255,184,0,0.12)]">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="hidden sm:block shrink-0 mt-1">
              <Logo size="lg" showText={false} animated={true} />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-xs font-mono text-amber-400 tracking-wider font-bold">
                  OPERATIVE DIRECTIVE ACTIVE // CLEARANCE LEVEL {profile.level}
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-display font-black tracking-wide text-white">
                GREETINGS, {profile.codename}
              </h1>
              <p className="text-sm text-slate-300 max-w-xl">
                Rank: <span className="text-amber-400 font-semibold">{profile.title}</span> • Discipline: <span className="text-emerald-400 font-mono">{profile.discipline}</span>. Systems calibrated and ready for deployment.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('generator')}
              className="btn-tactical btn-secondary text-xs flex items-center gap-1.5 py-2.5 hover:border-cyan-400 hover:text-cyan-300"
              title="Decompose any ambitious goal into an actionable tactical roadmap"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              DECOMPOSE GOAL
            </button>
            <button
              onClick={onOpenNewMission}
              className="btn-tactical text-xs flex items-center gap-1.5 py-2.5 px-4 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-display font-black shadow-[0_0_20px_rgba(255,184,0,0.35)] transition-all cursor-pointer"
            >
              <Target className="w-3.5 h-3.5" />
              NEW MISSION
            </button>
          </div>
        </div>
      </div>

      {/* Primary Telemetry Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="tactical-panel p-4 flex items-center gap-3 bg-slate-900/60 border border-slate-800">
          <div className="w-10 h-10 rounded-lg bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-mono text-slate-400 uppercase">Total Earned XP</div>
            <div className="text-xl font-display font-extrabold text-white">{profile.totalXP} <span className="text-xs text-emerald-400 font-mono">XP</span></div>
          </div>
        </div>

        <div className="tactical-panel p-4 flex items-center gap-3 bg-slate-900/60 border border-slate-800">
          <div className="w-10 h-10 rounded-lg bg-orange-950/60 border border-orange-500/30 flex items-center justify-center text-orange-400">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-mono text-slate-400 uppercase">Active / Done</div>
            <div className="text-xl font-display font-extrabold text-white">
              {activeMissions.length} <span className="text-slate-500 font-normal">/</span> {completedMissions.length}
            </div>
          </div>
        </div>

        <div className="tactical-panel p-4 flex items-center gap-3 bg-slate-900/60 border border-slate-800">
          <div className="w-10 h-10 rounded-lg bg-teal-950/60 border border-teal-500/30 flex items-center justify-center text-teal-400">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-mono text-slate-400 uppercase">Today's Focus</div>
            <div className="text-xl font-display font-extrabold text-white">
              {todayFocusMinutes} <span className="text-xs text-teal-400 font-mono">MIN</span>
            </div>
          </div>
        </div>

        <div className="tactical-panel p-4 flex items-center gap-3 bg-slate-900/60 border border-slate-800">
          <div className="w-10 h-10 rounded-lg bg-amber-950/60 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-mono text-slate-400 uppercase">Active Streak</div>
            <div className="text-xl font-display font-extrabold text-white">
              {bestStreak} <span className="text-xs text-amber-400 font-mono">DAYS</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Command Center Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {nextMission && (
            <div className="tactical-panel p-5 bg-gradient-to-r from-slate-900 to-slate-950 border border-orange-500/30 relative">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="badge-tag badge-priority-critical">
                      <AlertTriangle className="w-3 h-3 inline mr-1" />
                      RECOMMENDED TACTICAL DIRECTIVE
                    </span>
                    <span className="badge-tag badge-standard">+{nextMission.xpReward} XP</span>
                  </div>
                  <h3 className="text-base font-display font-bold text-white tracking-wide mt-1">
                    {nextMission.title}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-2">
                    {nextMission.description}
                  </p>
                </div>
                <div className="flex flex-col gap-2 shrink-0">
                  <button
                    onClick={() => onSelectMission(nextMission)}
                    className="btn-tactical btn-secondary text-xs flex items-center gap-1.5"
                  >
                    BRIEFING
                  </button>
                  <button
                    onClick={() => {
                      sound.playMissionComplete();
                      onCompleteMission(nextMission.id);
                    }}
                    className="btn-tactical btn-primary text-xs flex items-center gap-1.5 shadow-sm"
                  >
                    COMPLETE
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Daily Objectives List */}
          <div className="tactical-panel p-5 bg-slate-900/60 border border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display text-sm font-bold text-white tracking-wider flex items-center gap-2">
                  <Target className="w-4 h-4 text-emerald-400" />
                  DAILY CLASSIFIED MISSIONS
                </h2>
                <p className="text-xs font-mono text-slate-400">CURRENT OPERATIONAL QUEUE</p>
              </div>
              <button
                onClick={() => onNavigate('missions')}
                className="text-xs font-mono text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
              >
                VIEW BOARD <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div className="space-y-2.5">
              {activeMissions.slice(0, 4).map(mission => (
                <div
                  key={mission.id}
                  className="p-3 rounded-lg bg-slate-950/70 border border-slate-800/80 hover:border-slate-700 flex items-center justify-between gap-3 transition-colors"
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <button
                      onClick={() => {
                        sound.playMissionComplete();
                        onCompleteMission(mission.id);
                      }}
                      className="w-5 h-5 rounded border border-slate-600 hover:border-emerald-400 flex items-center justify-center shrink-0 transition-colors"
                      title="Mark as completed"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-transparent hover:text-emerald-400" />
                    </button>
                    <div 
                      onClick={() => onSelectMission(mission)}
                      className="cursor-pointer overflow-hidden"
                    >
                      <div className="text-xs font-semibold text-slate-200 truncate hover:text-emerald-400 transition-colors">
                        {mission.title}
                      </div>
                      <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500">
                        <span className="capitalize">{mission.category}</span>
                        <span>•</span>
                        <span>{mission.estimatedMinutes}m est.</span>
                        {mission.dueDate && (
                          <>
                            <span>•</span>
                            <span className="text-amber-400/80">Due {mission.dueDate}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-mono font-bold text-emerald-400">+{mission.xpReward} XP</span>
                    <button
                      onClick={() => onSelectMission(mission)}
                      className="p-1 text-slate-500 hover:text-slate-300"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}

              {activeMissions.length === 0 && (
                <div className="p-8 text-center text-slate-500 text-xs font-mono">
                  ALL MISSIONS CLEARED // STANDBY FOR NEXT DIRECTIVE
                </div>
              )}
            </div>
          </div>

          {/* Weekly Activity Telemetry */}
          <div className="tactical-panel p-5 bg-slate-900/60 border border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-display text-sm font-bold text-white tracking-wider flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-amber-400" />
                  WEEKLY ACTIVITY TELEMETRY
                </h3>
                <p className="text-xs font-mono text-slate-400">MEASURED EFFORT FREQUENCY // HOVER NUMBERS TO ZOOM OUT</p>
              </div>
              <span className="text-xs font-mono text-amber-400">VERIFIED LEDGER</span>
            </div>

            <div className="grid grid-cols-7 gap-2 pt-2">
              {last7Days.map((day, idx) => {
                const intensity = Math.min(day.totalActivity, 5);
                const bgColors = [
                  'bg-slate-950 border-slate-800 text-slate-600',
                  'bg-amber-950/40 border-amber-800/60 text-amber-400',
                  'bg-amber-900/50 border-amber-600/70 text-amber-300',
                  'bg-amber-800/60 border-amber-500/80 text-amber-200',
                  'bg-amber-500 border-amber-400 text-black font-bold shadow-[0_0_8px_rgba(255,184,0,0.3)]',
                  'bg-emerald-400 border-emerald-300 text-black font-extrabold shadow-[0_0_12px_rgba(0,245,212,0.4)]',
                ];
                return (
                  <div key={idx} className="flex flex-col items-center gap-1.5 group cursor-pointer">
                    <div
                      className={`w-full h-12 rounded border flex flex-col items-center justify-center text-xs font-mono transition-all duration-300 hover:border-amber-400/80 hover:shadow-[0_0_15px_rgba(255,184,0,0.2)] ${bgColors[intensity]}`}
                      title={`${day.dateStr}: ${day.totalActivity} total actions (Cursor over number zooms out)`}
                    >
                      <span className="inline-block transition-transform duration-300 ease-out transform group-hover:scale-50 hover:scale-50 origin-center font-bold tracking-tight select-none">
                        {day.totalActivity}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 transition-transform duration-300 group-hover:scale-75">{day.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Mini 3D Companion Chamber Preview & Launchers */}
        <div className="space-y-6">
          <div className="group">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-display font-bold text-slate-200 tracking-wider flex items-center gap-2">
                COMPANION MATRIX
                <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/30">
                  {profile.activeCompanionSkin ? profile.activeCompanionSkin.toUpperCase() : 'COMPANION'} // ZOOM-OUT & ROLL ACTIVE
                </span>
              </span>
              <button
                onClick={() => onNavigate('companion')}
                className="text-xs font-mono text-amber-400 hover:text-amber-300 flex items-center gap-1"
              >
                EXPAND <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="transition-transform duration-500 ease-out origin-center cursor-pointer group-hover:scale-75 hover:scale-75">
              <CompanionChamber
                skin={profile.activeCompanionSkin || 'scout'}
                mood={profile.companionMood}
                energy={profile.companionEnergy}
                level={profile.companionLevel}
                compact={true}
              />
            </div>
          </div>

          <div className="tactical-panel p-5 bg-gradient-to-br from-slate-900 to-slate-950 border border-teal-500/30">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded bg-teal-950 border border-teal-500/40 flex items-center justify-center text-teal-300">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-display text-xs font-bold text-white tracking-wide">
                  FOCUS PROTOCOL
                </h4>
                <p className="text-[10px] font-mono text-teal-400">25-MIN ZEN BLOCK READY</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 mb-4">
              Enter distraction-free cognitive flow. Earn +15 XP upon verified session completion.
            </p>
            <button
              onClick={() => onNavigate('focus')}
              className="btn-tactical w-full py-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs"
            >
              LAUNCH FOCUS PROTOCOL
            </button>
          </div>

          <div className="tactical-panel p-5 bg-slate-900/60 border border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-display text-xs font-bold text-white tracking-wider flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" />
                RECENT ACQUISITIONS
              </h4>
              <button
                onClick={() => onNavigate('achievements')}
                className="text-[10px] font-mono text-amber-400 hover:text-amber-300"
              >
                VAULT
              </button>
            </div>

            <div className="space-y-2">
              {recentAchievements.map(ach => (
                <div
                  key={ach.id}
                  className="flex items-center gap-2.5 p-2 rounded bg-slate-950/70 border border-slate-800"
                >
                  <div className="w-7 h-7 rounded bg-amber-950/80 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
                    <Award className="w-3.5 h-3.5" />
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-xs font-semibold text-slate-200 truncate">{ach.title}</div>
                    <div className="text-[10px] text-slate-400 truncate">{ach.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
