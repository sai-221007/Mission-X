import React, { useState, useEffect, useRef } from 'react';
import { sound } from '../../services/audio';
import {
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Maximize2,
  Minimize2,
  CheckCircle2,
  Clock,
  Coffee,
  Brain,
  Volume2,
  VolumeX,
  Target
} from 'lucide-react';

const PRESETS = [
  { id: 'focus_25', label: '25m Focus Block', minutes: 25, type: 'focus' },
  { id: 'focus_50', label: '50m Deep Protocol', minutes: 50, type: 'focus' },
  { id: 'break_5', label: '5m Quick Recharge', minutes: 5, type: 'short_break' },
  { id: 'break_15', label: '15m Deep Rest', minutes: 15, type: 'long_break' },
];

export const FocusProtocol = ({
  missions = [],
  onSessionComplete,
  recentSessions = [],
}) => {
  const [sessionType, setSessionType] = useState('focus'); // 'focus' | 'short_break' | 'long_break'
  const [totalSeconds, setTotalSeconds] = useState(25 * 60);
  const [secondsRemaining, setSecondsRemaining] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [selectedMissionId, setSelectedMissionId] = useState('');
  const [isMinimalMode, setIsMinimalMode] = useState(false);

  // Reliable timestamp refs to prevent tab blur drift
  const endTimeRef = useRef(null);
  const timerRef = useRef(null);

  // Active missions available for linking
  const activeMissions = missions.filter(m => m.status === 'in_progress' || m.status === 'backlog');

  useEffect(() => {
    if (isActive) {
      if (!endTimeRef.current) {
        endTimeRef.current = Date.now() + secondsRemaining * 1000;
      }

      timerRef.current = setInterval(() => {
        const remaining = Math.max(0, Math.round((endTimeRef.current - Date.now()) / 1000));
        setSecondsRemaining(remaining);

        if (remaining <= 0) {
          clearInterval(timerRef.current);
          handleTimerFinish();
        }
      }, 250);
    } else {
      clearInterval(timerRef.current);
      endTimeRef.current = null;
    }

    return () => clearInterval(timerRef.current);
  }, [isActive, secondsRemaining]);

  const handleTimerFinish = () => {
    setIsActive(false);
    endTimeRef.current = null;
    sound.playTimerComplete();

    const durationMinutes = Math.round(totalSeconds / 60);
    const xp = sessionType === 'focus' ? (durationMinutes >= 45 ? 30 : 15) : 0;

    const mission = activeMissions.find(m => m.id === selectedMissionId);

    onSessionComplete({
      id: `fs-${Date.now()}`,
      missionId: selectedMissionId || undefined,
      missionTitle: mission ? mission.title : undefined,
      durationMinutes,
      completedAt: Date.now(),
      xpAwarded: xp,
      type: sessionType,
    });
  };

  const handleToggleTimer = () => {
    sound.playClick();
    if (!isActive) {
      endTimeRef.current = Date.now() + secondsRemaining * 1000;
    } else {
      endTimeRef.current = null;
    }
    setIsActive(!isActive);
  };

  const handleResetTimer = () => {
    sound.playClick();
    setIsActive(false);
    endTimeRef.current = null;
    setSecondsRemaining(totalSeconds);
  };

  const handleSelectPreset = (preset) => {
    sound.playClick();
    setIsActive(false);
    endTimeRef.current = null;
    setSessionType(preset.type);
    const secs = preset.minutes * 60;
    setTotalSeconds(secs);
    setSecondsRemaining(secs);
  };

  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  const progressPercent = totalSeconds > 0 ? ((totalSeconds - secondsRemaining) / totalSeconds) * 100 : 0;

  return (
    <div className={`space-y-6 animate-fadeIn pb-12 transition-all ${isMinimalMode ? 'max-w-xl mx-auto pt-8' : 'max-w-4xl mx-auto'}`}>
      {/* Top Banner */}
      {!isMinimalMode && (
        <div className="tactical-panel p-6 bg-gradient-to-r from-slate-950 via-[#0b1411] to-slate-950 border border-emerald-500/30 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono text-emerald-400 tracking-wider">
                COGNITIVE FLOW PROTOCOL
              </span>
            </div>
            <h1 className="text-2xl font-display font-black text-white">
              POMODORO FOCUS SANCTUARY
            </h1>
            <p className="text-xs text-slate-300">
              Calibrated intervals of uninterrupted high-urgency effort followed by active recovery.
            </p>
          </div>

          <button
            onClick={() => setIsMinimalMode(true)}
            className="btn-tactical btn-secondary text-xs flex items-center gap-1.5"
            title="Enter distraction-free zen mode"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            ZEN MODE
          </button>
        </div>
      )}

      {/* Main Timer Display Panel */}
      <div className={`tactical-panel ${isMinimalMode ? 'p-8 border-emerald-500/50 shadow-[0_0_60px_rgba(0,255,136,0.2)]' : 'p-8'} bg-slate-950/90 border border-slate-800 flex flex-col items-center justify-center relative overflow-hidden`}>
        {/* Ambient Ring Glow */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            background: isActive
              ? 'radial-gradient(circle at 50% 50%, rgba(0,255,136,0.3) 0%, transparent 60%)'
              : 'none',
          }}
        />

        {isMinimalMode && (
          <button
            onClick={() => setIsMinimalMode(false)}
            className="absolute top-4 right-4 p-2 text-slate-500 hover:text-white rounded"
            title="Exit Zen Mode"
          >
            <Minimize2 className="w-4 h-4" />
          </button>
        )}

        {/* Preset Selector Tabs */}
        <div className="flex items-center gap-2 mb-6 z-10 flex-wrap justify-center">
          {PRESETS.map(p => (
            <button
              key={p.id}
              onClick={() => handleSelectPreset(p)}
              className={`px-3 py-1 text-xs font-mono rounded border transition-all ${
                totalSeconds === p.minutes * 60 && sessionType === p.type
                  ? 'bg-emerald-950 border-emerald-400 text-emerald-300 shadow-sm'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Big Circular Countdown Display */}
        <div className="relative w-64 h-64 flex items-center justify-center my-4 z-10">
          <svg className="w-full h-full -rotate-90">
            <circle
              cx="128"
              cy="128"
              r="114"
              className="text-slate-900"
              strokeWidth="10"
              stroke="currentColor"
              fill="transparent"
            />
            <circle
              cx="128"
              cy="128"
              r="114"
              className="transition-all duration-300"
              strokeWidth="10"
              strokeDasharray={2 * Math.PI * 114}
              strokeDashoffset={(2 * Math.PI * 114) * (1 - progressPercent / 100)}
              strokeLinecap="round"
              stroke={sessionType === 'focus' ? '#00ff88' : '#38bdf8'}
              fill="transparent"
            />
          </svg>

          <div className="absolute flex flex-col items-center">
            <span className="font-mono text-5xl font-black text-white tracking-wider">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </span>
            <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-widest mt-1">
              {sessionType === 'focus' ? 'FOCUS PROTOCOL' : 'ACTIVE REST'}
            </span>
          </div>
        </div>

        {/* Active Mission Link Selector */}
        {!isMinimalMode && (
          <div className="w-full max-w-sm my-4 z-10">
            <label className="block text-[10px] font-mono text-slate-400 uppercase text-center mb-1">
              LINK SESSION TO ACTIVE CLASSIFIED MISSION (OPTIONAL)
            </label>
            <select
              value={selectedMissionId}
              onChange={e => setSelectedMissionId(e.target.value)}
              className="tactical-select w-full text-xs"
            >
              <option value="">General Deep Work Block</option>
              {activeMissions.map(m => (
                <option key={m.id} value={m.id}>
                  {m.title} (+{m.xpReward} XP)
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Controls */}
        <div className="flex items-center gap-4 mt-2 z-10">
          <button
            onClick={handleResetTimer}
            className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
            title="Reset Timer"
          >
            <RotateCcw className="w-5 h-5" />
          </button>

          <button
            onClick={handleToggleTimer}
            className={`btn-tactical px-8 py-3.5 text-sm font-bold flex items-center gap-2 rounded-xl transition-all ${
              isActive
                ? 'bg-amber-500 hover:bg-amber-400 text-black shadow-[0_0_20px_rgba(245,158,11,0.3)]'
                : 'btn-primary shadow-[0_0_25px_rgba(0,255,136,0.35)]'
            }`}
          >
            {isActive ? (
              <>
                <Pause className="w-5 h-5 fill-current" /> PAUSE PROTOCOL
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-current" /> INITIATE FLOW
              </>
            )}
          </button>
        </div>
      </div>

      {/* Focus Protocol Telemetry History */}
      {!isMinimalMode && (
        <div className="tactical-panel p-5 bg-slate-950/80 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h3 className="font-display text-xs font-bold text-slate-200 tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-400" />
              VERIFIED FOCUS PROTOCOL HISTORY
            </h3>
            <span className="text-xs font-mono text-emerald-400 font-bold">
              {recentSessions.length} SESSIONS RECORDED
            </span>
          </div>

          <div className="space-y-2">
            {recentSessions.slice(0, 5).map(s => (
              <div
                key={s.id}
                className="flex items-center justify-between p-2.5 rounded bg-slate-900/60 border border-slate-800 text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <div>
                    <span className="font-semibold text-slate-200">
                      {s.durationMinutes} Minutes Focus
                    </span>
                    {s.missionTitle && (
                      <span className="text-slate-400 text-[11px] block truncate max-w-md">
                        Linked: {s.missionTitle}
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-right font-mono">
                  <span className="text-emerald-400 font-bold">+{s.xpAwarded} XP</span>
                  <span className="text-[10px] text-slate-500 block">
                    {new Date(s.completedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}

            {recentSessions.length === 0 && (
              <div className="text-center py-6 text-xs font-mono text-slate-600">
                NO RECENT FOCUS SESSIONS RECORDED // COMMENCE FLOW PROTOCOL
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
