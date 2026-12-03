import React, { useState } from 'react';
import { sound } from '../../services/audio';
import confetti from 'canvas-confetti';
import {
  Award,
  Sparkles,
  Lock,
  CheckCircle2,
  Zap,
  Shield,
  Star,
  Flame,
  Clock,
  Target
} from 'lucide-react';

export const AchievementsMedals = ({ state, onClaimAchievementXP }) => {
  const { achievements = [], profile } = state;
  const [filterCategory, setFilterCategory] = useState('all');

  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const totalAchievements = achievements.length;
  const completionPercent = totalAchievements > 0 ? Math.round((unlockedCount / totalAchievements) * 100) : 0;

  const filtered = filterCategory === 'all'
    ? achievements
    : achievements.filter(a => a.category === filterCategory);

  const handleClaimReward = (achievement) => {
    sound.playLevelUp();
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#facc15', '#00ff88', '#00f0ff'],
      });
    } catch {
      // Graceful
    }
    if (onClaimAchievementXP) {
      onClaimAchievementXP(achievement);
    }
  };

  const getRarityBadge = (rarity) => {
    switch (rarity) {
      case 'legendary':
        return 'text-amber-400 bg-amber-950/80 border-amber-500/50';
      case 'epic':
        return 'text-purple-400 bg-purple-950/80 border-purple-500/50';
      case 'rare':
        return 'text-cyan-400 bg-cyan-950/80 border-cyan-500/50';
      default:
        return 'text-emerald-400 bg-emerald-950/80 border-emerald-500/50';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-xl bg-slate-950/80 border border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest">
              SECTOR 09 // HOLOGRAPHIC VAULT
            </span>
          </div>
          <h1 className="text-2xl font-display font-black text-white tracking-wide">
            COLLECTIBLE ACHIEVEMENTS & MEDALS
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Verifiable milestone records. Unlocking medals awards bonus XP and permanent operative prestige.
          </p>
        </div>

        {/* Progress Pill */}
        <div className="flex items-center gap-4 bg-slate-900 border border-slate-800 p-3 rounded-xl">
          <div className="w-12 h-12 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
            <Award className="w-6 h-6 text-amber-400" />
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-display font-black text-white">{unlockedCount}</span>
              <span className="text-xs font-mono text-slate-400">/ {totalAchievements} Unlocked</span>
            </div>
            <div className="w-32 h-1.5 bg-slate-800 rounded-full mt-1 overflow-hidden">
              <div
                className="h-full bg-amber-400 rounded-full transition-all duration-500"
                style={{ width: `${completionPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-mono">
        {[
          { id: 'all', label: 'All Medals' },
          { id: 'mission', label: 'Missions' },
          { id: 'focus', label: 'Focus & Zen' },
          { id: 'habit', label: 'Habit Streaks' },
          { id: 'progression', label: 'Levels & Skills' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => { sound.playClick(); setFilterCategory(tab.id); }}
            className={`px-3 py-1.5 rounded-lg border font-bold transition-all whitespace-nowrap ${
              filterCategory === tab.id
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-[0_0_12px_rgba(250,204,21,0.2)]'
                : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Achievements Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(ach => {
          const isUnlocked = ach.unlocked;

          return (
            <div
              key={ach.id}
              className={`p-5 rounded-xl border relative transition-all duration-300 ${
                isUnlocked
                  ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border-amber-500/30 hover:border-amber-400/60 shadow-[0_4px_20px_rgba(0,0,0,0.5)] group'
                  : 'bg-slate-950/40 border-slate-800/80 opacity-60 hover:opacity-80'
              }`}
            >
              {/* Top Bar: Rarity & XP */}
              <div className="flex items-center justify-between mb-4">
                <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border font-bold ${getRarityBadge(ach.rarity)}`}>
                  {ach.rarity || 'standard'}
                </span>

                <div className="flex items-center gap-1 text-xs font-mono text-amber-400 font-bold">
                  <Zap className="w-3.5 h-3.5" />
                  <span>+{ach.xpReward} XP</span>
                </div>
              </div>

              {/* Medal Icon & Status */}
              <div className="flex items-start gap-4 mb-4">
                <div
                  className={`relative w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border transition-all duration-300 ${
                    isUnlocked
                      ? 'bg-gradient-to-br from-amber-500/20 to-amber-700/10 border-amber-400/50 shadow-[0_0_20px_rgba(250,204,21,0.25)] group-hover:scale-95'
                      : 'bg-slate-900 border-slate-800 text-slate-600'
                  }`}
                >
                  {isUnlocked ? (
                    <Award className="w-7 h-7 text-amber-300" />
                  ) : (
                    <Lock className="w-6 h-6 text-slate-500" />
                  )}

                  {isUnlocked && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-slate-950 flex items-center justify-center">
                      <CheckCircle2 className="w-2.5 h-2.5 text-black" />
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className={`font-display font-bold text-base leading-snug tracking-wide ${
                    isUnlocked ? 'text-white' : 'text-slate-400'
                  }`}>
                    {ach.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {ach.description}
                  </p>
                </div>
              </div>

              {/* Footer Status */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono">
                {isUnlocked ? (
                  <span className="text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    UNLOCKED {ach.unlockedAt ? new Date(ach.unlockedAt).toLocaleDateString() : 'ACTIVE'}
                  </span>
                ) : (
                  <span className="text-slate-500 flex items-center gap-1">
                    <Lock className="w-3.5 h-3.5" />
                    CLASSIFIED // INCOMPLETE
                  </span>
                )}

                {isUnlocked && !ach.claimed && onClaimAchievementXP && (
                  <button
                    onClick={() => handleClaimReward(ach)}
                    className="px-2.5 py-1 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 font-bold transition-all"
                  >
                    CLAIM REWARD
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
