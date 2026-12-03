import React, { useState } from 'react';
import { sound } from '../../services/audio';
import {
  BarChart3,
  TrendingUp,
  Target,
  Clock,
  Flame,
  Award,
  Calendar,
  Download,
  Filter,
  PieChart,
  Zap
} from 'lucide-react';

export const AnalyticsTelemetry = ({ state }) => {
  const { missions = [], habits = [], focusSessions = [], xpLedger = [], profile } = state;
  const [timeRange, setTimeRange] = useState('7d'); // '7d' | '30d' | 'all'

  // Completion stats
  const totalMissions = missions.length;
  const completedMissions = missions.filter(m => m.status === 'completed').length;
  const inProgressMissions = missions.filter(m => m.status === 'in_progress').length;
  const backlogMissions = missions.filter(m => m.status === 'backlog').length;
  const completionRate = totalMissions > 0 ? Math.round((completedMissions / totalMissions) * 100) : 0;

  // Total Focus minutes
  const totalFocusMinutes = focusSessions.reduce((acc, s) => acc + (s.durationMinutes || 0), 0);
  const totalFocusHours = (totalFocusMinutes / 60).toFixed(1);

  // Category breakdown
  const categories = ['personal', 'professional', 'study', 'creative', 'health'];
  const categoryStats = categories.map(cat => {
    const totalInCat = missions.filter(m => m.category === cat).length;
    const completedInCat = missions.filter(m => m.category === cat && m.status === 'completed').length;
    return {
      category: cat,
      total: totalInCat,
      completed: completedInCat,
      rate: totalInCat > 0 ? Math.round((completedInCat / totalInCat) * 100) : 0
    };
  });

  // Daily activity for the past 14 days
  const pastDays = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - i));
    const dateStr = d.toISOString().split('T')[0];
    
    // Count missions completed on this day
    const mCount = missions.filter(m => {
      if (!m.completedAt) return false;
      return new Date(m.completedAt).toISOString().split('T')[0] === dateStr;
    }).length;

    // Count focus minutes on this day
    const focusMins = focusSessions
      .filter(s => new Date(s.completedAt).toISOString().split('T')[0] === dateStr)
      .reduce((sum, s) => sum + (s.durationMinutes || 0), 0);

    // Count habits checked on this day
    const habitsCount = habits.filter(h => (h.completedDates || []).includes(dateStr)).length;

    // XP earned on this day
    const dayXP = xpLedger
      .filter(l => new Date(l.timestamp).toISOString().split('T')[0] === dateStr)
      .reduce((sum, l) => sum + (l.xpAmount || 0), 0);

    return {
      dateStr,
      dayLabel: d.toLocaleDateString('en-US', { weekday: 'narrow' }),
      dateFormatted: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      missionsCount: mCount,
      focusMins,
      habitsCount,
      xp: dayXP,
      totalScore: mCount * 10 + focusMins + habitsCount * 5
    };
  });

  const maxDailyScore = Math.max(...pastDays.map(d => d.totalScore), 1);

  // Export Telemetry Report
  const handleExportTelemetry = () => {
    sound.playClick();
    const telemetryData = {
      operative: profile.codename,
      rank: profile.title,
      level: profile.level,
      totalXP: profile.totalXP,
      metrics: {
        totalMissions,
        completedMissions,
        completionRate: `${completionRate}%`,
        totalFocusMinutes,
        totalFocusHours: `${totalFocusHours} hrs`,
      },
      categoryDistribution: categoryStats,
      activity14Days: pastDays,
      generatedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(telemetryData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MissionX_Telemetry_${profile.codename}_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Sector Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-xl bg-slate-950/80 border border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-widest">
              SECTOR 08 // TELEMETRY & ANALYTICS
            </span>
          </div>
          <h1 className="text-2xl font-display font-black text-white tracking-wide">
            OPERATIVE VELOCITY TELEMETRY
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Real data-driven progression telemetry, mission velocity, focus dedication, and habit consistency.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-1 text-xs font-mono">
            {['7d', '14d', 'all'].map(range => (
              <button
                key={range}
                onClick={() => { sound.playClick(); setTimeRange(range); }}
                className={`px-3 py-1 rounded font-bold transition-colors ${
                  timeRange === range
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {range.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            onClick={handleExportTelemetry}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-400 text-xs font-mono text-slate-300 hover:text-white transition-all shadow-sm"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            EXPORT TELEMETRY
          </button>
        </div>
      </div>

      {/* KPI Overview Tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-emerald-500/40 transition-colors group cursor-pointer">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-slate-400 uppercase">Completion Rate</span>
            <Target className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-display font-black text-white inline-block transition-transform duration-300 ease-out origin-left group-hover:scale-75 hover:scale-75 select-none">{completionRate}%</span>
            <span className="text-xs font-mono text-emerald-400">({completedMissions}/{totalMissions})</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full mt-3 overflow-hidden">
            <div
              className="h-full bg-emerald-400 rounded-full transition-all duration-500"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-cyan-500/40 transition-colors group cursor-pointer">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-slate-400 uppercase">Focus Telemetry</span>
            <Clock className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-display font-black text-white inline-block transition-transform duration-300 ease-out origin-left group-hover:scale-75 hover:scale-75 select-none">{totalFocusHours}</span>
            <span className="text-xs font-mono text-cyan-400">Hours ({totalFocusMinutes}m)</span>
          </div>
          <p className="text-[11px] font-mono text-slate-400 mt-2">
            {focusSessions.length} total deep work sessions logged
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-amber-500/40 transition-colors group cursor-pointer">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-slate-400 uppercase">Total XP Gained</span>
            <Zap className="w-4 h-4 text-amber-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-display font-black text-white inline-block transition-transform duration-300 ease-out origin-left group-hover:scale-75 hover:scale-75 select-none">{profile.totalXP}</span>
            <span className="text-xs font-mono text-amber-400">XP</span>
          </div>
          <p className="text-[11px] font-mono text-slate-400 mt-2">
            Level {profile.level} // {profile.title}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-purple-500/40 transition-colors group cursor-pointer">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-slate-400 uppercase">Habit Cadence</span>
            <Flame className="w-4 h-4 text-purple-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-display font-black text-white inline-block transition-transform duration-300 ease-out origin-left group-hover:scale-75 hover:scale-75 select-none">
              {habits.reduce((max, h) => Math.max(max, h.streak || 0), 0)}
            </span>
            <span className="text-xs font-mono text-purple-400">Days Best Streak</span>
          </div>
          <p className="text-[11px] font-mono text-slate-400 mt-2">
            {habits.length} recurring tracking vectors active
          </p>
        </div>
      </div>

      {/* 14-Day Velocity & Telemetry Chart */}
      <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <h3 className="font-display font-bold text-base text-white tracking-wide flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-400" />
              14-DAY ACTIVITY & PROGRESSION VELOCITY
            </h3>
            <p className="text-xs font-mono text-slate-400">
              Aggregated output index: Missions (10 pts) + Focus Minutes (1 pt) + Habit Check-ins (5 pts)
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-emerald-400" /> Missions
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-cyan-400" /> Focus Time
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-amber-400" /> XP Bloom
            </span>
          </div>
        </div>

        {/* Custom SVG / Bar Visualization */}
        <div className="h-48 flex items-end justify-between gap-2 pt-6 pb-2 border-b border-slate-800">
          {pastDays.map((day, idx) => {
            const heightPercent = Math.max(8, Math.round((day.totalScore / maxDailyScore) * 100));
            return (
              <div
                key={idx}
                className="flex-1 flex flex-col items-center gap-1 group relative h-full justify-end"
              >
                {/* Tooltip on Hover */}
                <div className="absolute -top-16 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 bg-slate-900 border border-slate-700 p-2 rounded shadow-xl text-[10px] font-mono whitespace-nowrap">
                  <div className="font-bold text-white mb-0.5">{day.dateFormatted}</div>
                  <div className="text-emerald-400">{day.missionsCount} missions completed</div>
                  <div className="text-cyan-400">{day.focusMins} mins focus</div>
                  <div className="text-amber-400">+{day.xp} XP earned</div>
                </div>

                {/* Animated Bar with gradient */}
                <div
                  className="w-full max-w-[32px] rounded-t transition-all duration-300 group-hover:brightness-125 relative overflow-hidden"
                  style={{
                    height: `${heightPercent}%`,
                    background: day.totalScore > 0
                      ? 'linear-gradient(to top, rgba(0, 240, 255, 0.4), rgba(0, 255, 136, 0.8))'
                      : 'rgba(255, 255, 255, 0.05)',
                  }}
                >
                  {day.totalScore > 0 && (
                    <div className="absolute top-0 left-0 right-0 h-1 bg-emerald-300" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Date labels below bars */}
        <div className="flex justify-between gap-2 mt-2">
          {pastDays.map((day, idx) => (
            <div key={idx} className="flex-1 text-center">
              <span className="text-[10px] font-mono text-slate-400 block">{day.dayLabel}</span>
              <span className="text-[9px] font-mono text-slate-500 hidden sm:block">
                {day.dateFormatted.split(' ')[1]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Grid: Category Distribution & Mission Status Triage */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Breakdown */}
        <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-base text-white tracking-wide flex items-center gap-2">
              <PieChart className="w-4 h-4 text-emerald-400" />
              DISCIPLINE COMPLETION BREAKDOWN
            </h3>
            <span className="text-xs font-mono text-slate-400">5 Categories</span>
          </div>

          <div className="space-y-3.5">
            {categoryStats.map(stat => (
              <div key={stat.category} className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="capitalize text-slate-300 font-semibold">{stat.category}</span>
                  <span className="text-slate-400">
                    <span className="text-white font-bold">{stat.completed}</span> / {stat.total} missions ({stat.rate}%)
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full transition-all duration-500"
                    style={{ width: `${stat.rate}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Status Pipeline & Telemetry Notes */}
        <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-base text-white tracking-wide flex items-center gap-2">
                <Target className="w-4 h-4 text-amber-400" />
                OBJECTIVE PIPELINE STATUS
              </h3>
              <span className="text-xs font-mono text-slate-400">Authoritative</span>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-5">
              <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 text-center">
                <span className="text-[10px] font-mono text-slate-400 uppercase block mb-1">Backlog</span>
                <span className="text-xl font-display font-black text-slate-300">{backlogMissions}</span>
              </div>
              <div className="p-3 rounded-lg bg-cyan-950/30 border border-cyan-500/30 text-center">
                <span className="text-[10px] font-mono text-cyan-400 uppercase block mb-1">In Progress</span>
                <span className="text-xl font-display font-black text-cyan-300">{inProgressMissions}</span>
              </div>
              <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-500/30 text-center">
                <span className="text-[10px] font-mono text-emerald-400 uppercase block mb-1">Completed</span>
                <span className="text-xl font-display font-black text-emerald-300">{completedMissions}</span>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-slate-900/40 border border-slate-800/80 text-xs text-slate-300 space-y-1.5">
              <div className="font-mono text-cyan-400 font-bold flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5" />
                DIAGNOSTIC STRATEGIC NOTE:
              </div>
              <p className="text-slate-400 leading-relaxed text-[11px]">
                {completionRate >= 70
                  ? 'Operative throughput is performing at optimal velocity. Ensure adequate recovery in Focus Protocol short breaks to prevent cognitive fatigue.'
                  : completionRate >= 40
                  ? 'Steady progression detected. Focus on clearing in-progress tasks before scheduling new high-priority missions.'
                  : 'High volume of outstanding missions detected. Recommend utilizing the AI Strategist to decompose complex objectives into quick 15-minute sprints.'}
              </p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500">
            <span>LAST LOGGED TIMESTAMP</span>
            <span>{new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
