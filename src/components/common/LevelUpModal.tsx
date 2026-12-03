import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { sound } from '../../services/audio';
import { Award, Zap, ChevronRight, X, Shield, Sparkles } from 'lucide-react';

interface LevelUpModalProps {
  newLevel: number;
  newRankTitle: string;
  onClose: () => void;
}

export const LevelUpModal: React.FC<LevelUpModalProps> = ({
  newLevel,
  newRankTitle,
  onClose,
}) => {
  useEffect(() => {
    sound.playLevelUp();
    // Confetti explosion
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00ff88', '#00f0ff', '#facc15', '#a855f7'],
      });
    } catch {
      // Graceful fallback
    }
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="tactical-panel w-full max-w-md p-6 bg-slate-950 border border-emerald-500/40 shadow-[0_0_50px_rgba(0,255,136,0.25)] relative overflow-hidden">
        {/* Top ambient highlight */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-cyan-400 to-purple-500" />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-slate-400 hover:text-white rounded"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center text-center my-4">
          <div className="w-20 h-20 rounded-2xl bg-emerald-950/60 border border-emerald-400/80 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(0,255,136,0.3)] animate-bounce">
            <Award className="w-10 h-10 text-emerald-300" />
          </div>

          <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-widest px-2 py-0.5 bg-emerald-950/80 border border-emerald-500/30 rounded mb-2">
            OPERATIVE PROMOTION
          </span>

          <h2 className="text-2xl font-display font-black text-white tracking-wide mb-1">
            LEVEL {newLevel} ATTAINED!
          </h2>

          <p className="text-sm font-mono text-cyan-300 font-semibold mb-4">
            NEW RANK: {newRankTitle.toUpperCase()}
          </p>

          <p className="text-xs text-slate-300 max-w-xs mb-6">
            Your persistence has reinforced neural synchrony. Companion chamber energy restored and higher-tier missions unlocked.
          </p>

          <div className="w-full bg-slate-900/80 border border-slate-800 rounded-lg p-3 text-left space-y-2 mb-6">
            <div className="flex items-center justify-between text-xs font-mono text-slate-300">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <Zap className="w-3.5 h-3.5" /> Skill Points Awarded:
              </span>
              <span className="font-bold text-white">+1 POINT</span>
            </div>
            <div className="flex items-center justify-between text-xs font-mono text-slate-300">
              <span className="flex items-center gap-1.5 text-cyan-400">
                <Sparkles className="w-3.5 h-3.5" /> Companion Capacity:
              </span>
              <span className="font-bold text-white">+10% BUFFER</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="btn-tactical btn-primary w-full py-2.5 text-sm font-bold shadow-[0_0_20px_rgba(0,255,136,0.3)]"
          >
            CONFIRM PROMOTION
          </button>
        </div>
      </div>
    </div>
  );
};
