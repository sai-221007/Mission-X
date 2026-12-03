import React, { useState } from 'react';
import { Logo } from '../common/Logo';
import { sound } from '../../services/audio';
import {
  Shield,
  Key,
  User,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Lock,
  Zap,
  Terminal,
  BookOpen,
  Heart,
  Palette,
  Briefcase,
  AlertCircle
} from 'lucide-react';

const DISCIPLINES = [
  { id: 'Neural Architecture', label: 'Neural Architecture', sub: 'Software & Systems', icon: Terminal, color: '#ffb800' },
  { id: 'Cognitive Mastery', label: 'Cognitive Mastery', sub: 'Academic & Research', icon: BookOpen, color: '#38bdf8' },
  { id: 'Bio-Optimization', label: 'Bio-Optimization', sub: 'Athletics & Stamina', icon: Heart, color: '#f43f5e' },
  { id: 'Visual Synthesis', label: 'Visual Synthesis', sub: 'Design & Creative Arts', icon: Palette, color: '#a855f7' },
  { id: 'Tactical Command', label: 'Tactical Command', sub: 'Business & Operations', icon: Briefcase, color: '#00f5d4' },
];

export const AuthPortal = ({ onAuthenticate, initialMode = 'register' }) => {
  const [mode, setMode] = useState(initialMode); // 'register' | 'login'
  const [codename, setCodename] = useState('');
  const [callsign, setCallsign] = useState('');
  const [discipline, setDiscipline] = useState('Neural Architecture');
  const [companionSkin, setCompanionSkin] = useState('scout');
  const [passkey, setPasskey] = useState('');
  const [confirmPasskey, setConfirmPasskey] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    sound.playClick();
    setErrorMsg('');

    if (mode === 'login') {
      if (!codename.trim()) {
        setErrorMsg('Please specify your Operative Codename or Callsign.');
        return;
      }
      if (!passkey.trim()) {
        setErrorMsg('Security Passkey is required.');
        return;
      }

      setIsLoading(true);
      setTimeout(() => {
        sound.playLevelUp();
        const profile = {
          codename: codename.trim().toUpperCase(),
          callsign: callsign.trim() || 'Vanguard',
          title: 'Field Operative',
          discipline,
          level: 2,
          currentXP: 60,
          nextLevelXP: 100,
          totalXP: 160,
          themeAccent: 'amber',
          soundEnabled: true,
          reducedMotion: false,
          highContrast: false,
          activeCompanionSkin: companionSkin,
          companionMood: 'idle',
          companionEnergy: 90,
          companionLevel: 1,
        };
        onAuthenticate(profile);
      }, 600);
    } else {
      // Registration
      if (!codename.trim() || codename.trim().length < 3) {
        setErrorMsg('Codename must be at least 3 characters.');
        return;
      }
      if (!callsign.trim()) {
        setErrorMsg('Radio Callsign is required for communications.');
        return;
      }
      if (!passkey || passkey.length < 4) {
        setErrorMsg('Passkey must be at least 4 characters long.');
        return;
      }
      if (passkey !== confirmPasskey) {
        setErrorMsg('Security Passkeys do not match.');
        return;
      }

      setIsLoading(true);
      setTimeout(() => {
        sound.playLevelUp();
        const profile = {
          codename: codename.trim().toUpperCase(),
          callsign: callsign.trim(),
          title: 'Enlisted Recruit',
          discipline,
          level: 1,
          currentXP: 50,
          nextLevelXP: 100,
          totalXP: 50,
          themeAccent: 'amber',
          soundEnabled: true,
          reducedMotion: false,
          highContrast: false,
          activeCompanionSkin: companionSkin,
          companionMood: 'idle',
          companionEnergy: 100,
          companionLevel: 1,
        };
        onAuthenticate(profile);
      }, 700);
    }
  };

  // Instant Demo Guest Access
  const handleQuickEnlistDemo = () => {
    sound.playLevelUp();
    setIsLoading(true);
    setTimeout(() => {
      const demoProfile = {
        codename: 'VALKYRIE-09',
        callsign: 'Kestrel',
        title: 'Master Specialist',
        discipline: 'Neural Architecture',
        level: 3,
        currentXP: 85,
        nextLevelXP: 150,
        totalXP: 285,
        themeAccent: 'amber',
        soundEnabled: true,
        reducedMotion: false,
        highContrast: false,
        activeCompanionSkin: 'scout',
        companionMood: 'idle',
        companionEnergy: 85,
        companionLevel: 1,
      };
      onAuthenticate(demoProfile);
    }, 400);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative z-10 selection:bg-amber-400 selection:text-black">
      <div className="w-full max-w-xl tactical-panel rounded-2xl bg-slate-950/90 border border-amber-500/40 shadow-[0_0_60px_rgba(255,184,0,0.18)] p-6 md:p-8 backdrop-blur-xl relative overflow-hidden">
        {/* Top Glowing Header Accent Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-emerald-400 to-amber-500" />

        {/* Brand Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="mb-3">
            <Logo size="xl" showText={false} animated={true} />
          </div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl md:text-3xl font-display font-black text-white tracking-wider">
              MISSION<span className="text-amber-400 ml-1">X</span>
            </h1>
            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
              GATEWAY
            </span>
          </div>
          <p className="text-xs font-mono text-slate-400 max-w-sm">
            {mode === 'login'
              ? 'ACCESS SECURE OPERATIVE PROGRESSION UPLINK'
              : 'ENLIST IN THE NEXT-GENERATION PRODUCTIVITY UNIVERSE'}
          </p>
        </div>

        {/* Mode Selector Tabs */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-900/90 border border-slate-800 rounded-xl mb-6 font-mono text-xs">
          <button
            type="button"
            onClick={() => { sound.playClick(); setMode('login'); setErrorMsg(''); }}
            className={`py-2 rounded-lg font-bold transition-all ${
              mode === 'login'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            OPERATIVE SIGN IN
          </button>
          <button
            type="button"
            onClick={() => { sound.playClick(); setMode('register'); setErrorMsg(''); }}
            className={`py-2 rounded-lg font-bold transition-all ${
              mode === 'register'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            NEW ENLISTMENT (REGISTER)
          </button>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="p-3 mb-5 rounded-lg bg-rose-950/70 border border-rose-500/40 text-rose-300 text-xs font-mono flex items-center gap-2 animate-fadeIn">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Form Fields: Codename & Callsign */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-amber-400" />
                OPERATIVE CODENAME
              </label>
              <input
                type="text"
                required
                value={codename}
                onChange={(e) => setCodename(e.target.value)}
                placeholder="e.g. VALKYRIE-09"
                className="input-tactical w-full px-3.5 py-2.5 text-sm bg-slate-900/90 border border-slate-700/80 rounded-lg text-white font-mono focus:border-amber-400 outline-none transition-colors"
              />
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5 flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-amber-400" />
                  RADIO CALLSIGN
                </label>
                <input
                  type="text"
                  required
                  value={callsign}
                  onChange={(e) => setCallsign(e.target.value)}
                  placeholder="e.g. Kestrel"
                  className="input-tactical w-full px-3.5 py-2.5 text-sm bg-slate-900/90 border border-slate-700/80 rounded-lg text-white font-mono focus:border-amber-400 outline-none transition-colors"
                />
              </div>
            )}
          </div>

          {/* Registration Extra: Discipline Picker */}
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                PRIMARY DISCIPLINE SELECTION
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {DISCIPLINES.map((d) => {
                  const Icon = d.icon;
                  const isSelected = discipline === d.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => { sound.playClick(); setDiscipline(d.id); }}
                      className={`p-2.5 rounded-lg border text-left transition-all flex flex-col gap-1 ${
                        isSelected
                          ? 'bg-amber-500/15 border-amber-400 text-amber-300 shadow-sm'
                          : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <Icon className="w-4 h-4" style={{ color: d.color }} />
                        {isSelected && <CheckCircle2 className="w-3 h-3 text-amber-400" />}
                      </div>
                      <span className="text-xs font-display font-bold leading-tight text-slate-200">
                        {d.label}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500">
                        {d.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Registration Extra: Starting Companion Chassis */}
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-2 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                STARTING 3D COMPANION CHASSIS
              </label>
              <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                {[
                  { id: 'scout', label: 'I. Scout Core', desc: 'Agile Gyro Orb' },
                  { id: 'sentinel', label: 'II. Sentinel', desc: 'Armored Drone' },
                  { id: 'apex', label: 'III. Apex Quantum', desc: 'Polyhedral Singularity' },
                ].map(c => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => { sound.playClick(); setCompanionSkin(c.id); }}
                    className={`p-2 rounded-lg border text-center transition-all duration-300 origin-center transform hover:scale-75 cursor-pointer shadow-sm ${
                      companionSkin === c.id
                        ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-[0_0_12px_rgba(255,184,0,0.25)]'
                        : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                    title={`${c.label} // Cursor hover zooms out & rolls vector`}
                  >
                    <div className="font-bold text-[11px] text-white">{c.label}</div>
                    <div className="text-[9px] text-slate-500">{c.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Passkey Input */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5 text-amber-400" />
                SECURITY PASSKEY
              </label>
              <input
                type="password"
                required
                value={passkey}
                onChange={(e) => setPasskey(e.target.value)}
                placeholder="••••••••"
                className="input-tactical w-full px-3.5 py-2.5 text-sm bg-slate-900/90 border border-slate-700/80 rounded-lg text-white font-mono focus:border-amber-400 outline-none transition-colors"
              />
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-amber-400" />
                  CONFIRM PASSKEY
                </label>
                <input
                  type="password"
                  required
                  value={confirmPasskey}
                  onChange={(e) => setConfirmPasskey(e.target.value)}
                  placeholder="••••••••"
                  className="input-tactical w-full px-3.5 py-2.5 text-sm bg-slate-900/90 border border-slate-700/80 rounded-lg text-white font-mono focus:border-amber-400 outline-none transition-colors"
                />
              </div>
            )}
          </div>

          {/* Primary Action Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 font-display font-black text-sm tracking-wider flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.99] transition-all shadow-[0_0_25px_rgba(255,184,0,0.35)] mt-4 cursor-pointer"
          >
            {isLoading ? (
              <span className="flex items-center gap-2 font-mono text-xs">
                <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                ESTABLISHING SECURE PROTOCOL...
              </span>
            ) : mode === 'login' ? (
              <>
                <span>ENGAGE COMMAND DECK</span>
                <ArrowRight className="w-4 h-4" />
              </>
            ) : (
              <>
                <span>REGISTER OPERATIVE ENLISTMENT</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Divider & One-Click Demo Mode */}
        <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-col items-center gap-3">
          <div className="text-[11px] font-mono text-slate-400 text-center">
            LOOKING TO EXPLORE INSTANTLY?
          </div>
          <button
            type="button"
            onClick={handleQuickEnlistDemo}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-900/80 border border-slate-700 hover:border-amber-400/70 text-slate-200 hover:text-amber-300 font-mono text-xs flex items-center justify-center gap-2 transition-all group"
          >
            <Zap className="w-4 h-4 text-amber-400 group-hover:animate-bounce" />
            <span>ONE-CLICK GUEST ACCESS // VALKYRIE-09 LOADOUT</span>
          </button>
        </div>
      </div>
    </div>
  );
};
