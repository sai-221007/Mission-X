import React, { useState } from 'react';
import { sound } from '../../services/audio';
import {
  Users,
  Shield,
  Trophy,
  Share2,
  Copy,
  Check,
  Plus,
  Flame,
  Award,
  Zap,
  Globe,
  Radio,
  Lock
} from 'lucide-react';

export const SocialSquads = ({ state, onUpdateSquad }) => {
  const { squad, profile } = state;
  const [copiedInvite, setCopiedInvite] = useState(false);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'roster' | 'leaderboard'
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [inviteCodeInput, setInviteCodeInput] = useState('');

  const members = squad?.members || [];
  const challenge = squad?.activeChallenge || {
    title: 'Operation Ironclad Focus',
    description: 'Log 50 cumulative focus hours across all squad operatives this week.',
    progress: 36.5,
    goal: 50,
    deadline: 'In 3 days',
  };

  const challengePercent = Math.min(100, Math.round((challenge.progress / challenge.goal) * 100));

  const handleCopyInvite = () => {
    sound.playClick();
    const code = `MX-SQD-${(squad?.tag || 'APEX').toUpperCase()}-99`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
    }
    setCopiedInvite(true);
    setTimeout(() => setCopiedInvite(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Sector Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-xl bg-slate-950/80 border border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            <span className="text-xs font-mono text-rose-400 font-bold uppercase tracking-widest">
              SECTOR 10 // SQUAD NETWORK
            </span>
          </div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-display font-black text-white tracking-wide">
              {squad?.name || 'APEX VANGUARD'}
            </h1>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-rose-950/80 text-rose-400 border border-rose-500/40 font-bold">
              [{squad?.tag || 'APEX'}]
            </span>
          </div>
          <p className="text-sm text-slate-400 mt-1 italic">
            "{squad?.motto || 'Per aspera ad astra. Individual discipline fuels collective dominance.'}"
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleCopyInvite}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 hover:border-rose-400 text-xs font-mono text-slate-300 hover:text-white transition-all shadow-sm"
          >
            {copiedInvite ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>CODE COPIED</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-rose-400" />
                <span>INVITE OPERATIVE</span>
              </>
            )}
          </button>

          <div className="px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-xs font-mono text-emerald-400 flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>LOCAL SECURE MESH</span>
          </div>
        </div>
      </div>

      {/* Squad Navigation Tabs */}
      <div className="flex items-center gap-2 text-xs font-mono border-b border-slate-800 pb-2">
        {[
          { id: 'overview', label: 'Squad Directive & Challenge' },
          { id: 'roster', label: `Operative Roster (${members.length})` },
          { id: 'leaderboard', label: 'Tactical Leaderboard' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => { sound.playClick(); setActiveTab(tab.id); }}
            className={`px-4 py-2 rounded-lg border font-bold transition-all ${
              activeTab === tab.id
                ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 shadow-[0_0_12px_rgba(244,63,94,0.2)]'
                : 'bg-slate-950/40 border-transparent text-slate-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW & ACTIVE CHALLENGE */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Active Weekly Squad Challenge */}
          <div className="p-6 rounded-xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-rose-500/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
              <div>
                <span className="text-xs font-mono text-rose-400 font-bold uppercase tracking-wider flex items-center gap-1.5 mb-1">
                  <Flame className="w-4 h-4 text-rose-400" />
                  ACTIVE WEEKLY SQUAD DIRECTIVE
                </span>
                <h3 className="text-xl font-display font-black text-white">
                  {challenge.title}
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  {challenge.description}
                </p>
              </div>

              <div className="text-right">
                <span className="text-xs font-mono text-slate-500 block">TIME REMAINING</span>
                <span className="text-sm font-mono font-bold text-amber-400">{challenge.deadline}</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-400">
                  Collective Output: <span className="text-white font-bold">{challenge.progress}</span> / {challenge.goal} Hours
                </span>
                <span className="text-rose-400 font-bold">{challengePercent}% Achieved</span>
              </div>
              <div className="w-full h-3 bg-slate-950 rounded-full border border-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-400 rounded-full transition-all duration-700 shadow-[0_0_15px_rgba(244,63,94,0.5)]"
                  style={{ width: `${challengePercent}%` }}
                />
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>REWARD UPON COMPLETION: <span className="text-amber-400 font-bold">+250 XP to all operatives</span></span>
              <span className="text-slate-500">Autonomous Server Sync: Standby</span>
            </div>
          </div>

          {/* Squad Vital Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-slate-400 uppercase">Squad Tier</span>
                <Shield className="w-4 h-4 text-rose-400" />
              </div>
              <div className="text-2xl font-display font-black text-white">
                LEVEL {squad?.level || 4}
              </div>
              <p className="text-[11px] font-mono text-slate-500 mt-1">
                Unlocked squad banner & encrypted voice-ready
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-slate-400 uppercase">Weekly Squad XP</span>
                <Zap className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-2xl font-display font-black text-white">
                {members.reduce((acc, m) => acc + (m.weeklyXP || 0), 0) + profile.currentXP} XP
              </div>
              <p className="text-[11px] font-mono text-slate-500 mt-1">
                Aggregated across active roster members
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-slate-400 uppercase">Mesh Status</span>
                <Globe className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-display font-black text-emerald-400">
                OPTIMAL
              </div>
              <p className="text-[11px] font-mono text-slate-500 mt-1">
                End-to-end local synchronization active
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: OPERATIVE ROSTER */}
      {activeTab === 'roster' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Current User Operative Card */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950/30 to-slate-950 border border-emerald-500/40 relative">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/30">
                  YOU // ACTIVE OPERATIVE
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-400 flex items-center justify-center font-display font-black text-emerald-300 text-lg">
                  {profile.codename.charAt(0)}
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-base">
                    {profile.codename}
                  </h4>
                  <div className="text-xs font-mono text-slate-400 flex items-center gap-2 mt-0.5">
                    <span className="text-cyan-400">Lv. {profile.level}</span>
                    <span>•</span>
                    <span>{profile.title}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between text-xs font-mono text-slate-400">
                <span>Discipline: <span className="text-slate-200">{profile.discipline}</span></span>
                <span className="text-amber-400 font-bold">{profile.currentXP} XP this cycle</span>
              </div>
            </div>

            {/* Other Squad Members */}
            {members.map(member => (
              <div
                key={member.id}
                className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">
                    ROLE: {member.role || 'Operative'}
                  </span>
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400">
                    <span className={`w-2 h-2 rounded-full ${member.status === 'online' ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'}`} />
                    <span>{member.status.toUpperCase()}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center font-display font-bold text-slate-300 text-lg">
                    {member.avatar || member.codename.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-white text-base">
                      {member.codename}
                    </h4>
                    <div className="text-xs font-mono text-slate-400 flex items-center gap-2 mt-0.5">
                      <span className="text-cyan-400">Lv. {member.level}</span>
                      <span>•</span>
                      <span>{member.role}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between text-xs font-mono text-slate-400">
                  <span>Weekly Output</span>
                  <span className="text-amber-400 font-bold">+{member.weeklyXP} XP</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: LEADERBOARD */}
      {activeTab === 'leaderboard' && (
        <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-base text-white tracking-wide flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400" />
              WEEKLY TACTICAL PERFORMANCE LEADERBOARD
            </h3>
            <span className="text-xs font-mono text-slate-500">Opt-in Cycle</span>
          </div>

          <div className="divide-y divide-slate-800/80">
            {[
              { rank: 1, codename: profile.codename, level: profile.level, xp: profile.totalXP, isSelf: true },
              ...members.map((m, i) => ({ rank: i + 2, codename: m.codename, level: m.level, xp: m.weeklyXP * 2, isSelf: false }))
            ]
              .sort((a, b) => b.xp - a.xp)
              .map((entry, idx) => (
                <div
                  key={idx}
                  className={`py-3.5 px-3 flex items-center justify-between rounded-lg transition-colors ${
                    entry.isSelf ? 'bg-emerald-500/10 border border-emerald-500/30' : 'hover:bg-slate-900/40'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`w-6 text-center font-display font-bold text-sm ${
                      idx === 0 ? 'text-amber-400' : idx === 1 ? 'text-slate-300' : idx === 2 ? 'text-amber-600' : 'text-slate-500'
                    }`}>
                      #{idx + 1}
                    </span>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display font-bold text-sm text-white">
                          {entry.codename}
                        </span>
                        {entry.isSelf && (
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30">
                            YOU
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] font-mono text-slate-400">Operative Level {entry.level}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-sm font-mono font-bold text-amber-400">{entry.xp} XP</span>
                    <span className="text-[10px] font-mono text-slate-500 block">Total Telemetry</span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};
