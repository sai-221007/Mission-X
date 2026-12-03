import React, { useState, useRef } from 'react';
import { sound } from '../../services/audio';
import { exportBackup, importBackup } from '../../services/storage';
import {
  Settings,
  User,
  Palette,
  Volume2,
  VolumeX,
  Eye,
  Download,
  Upload,
  RotateCcw,
  ShieldAlert,
  Check,
  AlertTriangle,
  Sparkles,
  Sliders
} from 'lucide-react';

export const SettingsProfile = ({
  state,
  onUpdateProfile,
  onRestoreState,
  onResetState,
}) => {
  const { profile, missions = [], habits = [], focusSessions = [] } = state;

  const [codename, setCodename] = useState(profile.codename || 'VALKYRIE-09');
  const [callsign, setCallsign] = useState(profile.callsign || 'Kestrel');
  const [discipline, setDiscipline] = useState(profile.discipline || 'Neural Architecture');
  const [themeAccent, setThemeAccent] = useState(profile.themeAccent || 'lime');
  const [highContrast, setHighContrast] = useState(Boolean(profile.highContrast));
  const [reducedMotion, setReducedMotion] = useState(Boolean(profile.reducedMotion));
  const [soundEnabled, setSoundEnabled] = useState(Boolean(profile.soundEnabled));

  const [saveFeedback, setSaveFeedback] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [importError, setImportError] = useState(null);
  const fileInputRef = useRef(null);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    sound.playClick();
    const updated = {
      ...profile,
      codename: codename.trim() || 'OPERATIVE',
      callsign: callsign.trim() || 'Echo',
      discipline: discipline.trim() || 'Generalist',
      themeAccent,
      highContrast,
      reducedMotion,
      soundEnabled,
    };
    sound.setEnabled(soundEnabled);
    onUpdateProfile(updated);
    setSaveFeedback(true);
    setTimeout(() => setSaveFeedback(false), 2000);
  };

  // Export JSON backup
  const handleExportBackup = () => {
    sound.playClick();
    const jsonStr = exportBackup(state);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MissionX_Backup_${profile.codename}_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Import JSON backup
  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result;
        const parsed = importBackup(text);
        if (parsed) {
          sound.playLevelUp();
          onRestoreState(parsed);
          setImportError(null);
          alert('Telemetry backup restored successfully!');
        } else {
          setImportError('Invalid Mission X backup file format.');
        }
      } catch (err) {
        setImportError('Failed to parse JSON backup file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-xl bg-slate-950/80 border border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-slate-400" />
            <span className="text-xs font-mono text-slate-400 font-bold uppercase tracking-widest">
              SECTOR 11 // SYSTEM PREFERENCES
            </span>
          </div>
          <h1 className="text-2xl font-display font-black text-white tracking-wide">
            OPERATIVE PROFILE & ENGINE CONFIGURATION
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Personalize callsign, accent themes, synthetic audio cues, and manage encrypted local persistence.
          </p>
        </div>

        {saveFeedback && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/80 border border-emerald-500/40 text-xs font-mono text-emerald-400 animate-fadeIn">
            <Check className="w-4 h-4" />
            <span>CONFIG SAVED</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSaveProfile} className="space-y-6">
        {/* Operative Identity Panel */}
        <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-4">
          <h3 className="font-display font-bold text-base text-white tracking-wide flex items-center gap-2">
            <User className="w-4 h-4 text-emerald-400" />
            OPERATIVE CREDENTIALS
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1.5">
                OPERATIVE CODENAME
              </label>
              <input
                type="text"
                value={codename}
                onChange={(e) => setCodename(e.target.value)}
                className="input-tactical w-full px-3 py-2 text-sm bg-slate-900 border border-slate-700 rounded-lg text-white font-mono focus:border-emerald-400 outline-none"
                placeholder="e.g. VALKYRIE-09"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1.5">
                RADIO CALLSIGN
              </label>
              <input
                type="text"
                value={callsign}
                onChange={(e) => setCallsign(e.target.value)}
                className="input-tactical w-full px-3 py-2 text-sm bg-slate-900 border border-slate-700 rounded-lg text-white font-mono focus:border-emerald-400 outline-none"
                placeholder="e.g. Kestrel"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1.5">
                PRIMARY DISCIPLINE
              </label>
              <input
                type="text"
                value={discipline}
                onChange={(e) => setDiscipline(e.target.value)}
                className="input-tactical w-full px-3 py-2 text-sm bg-slate-900 border border-slate-700 rounded-lg text-white font-mono focus:border-emerald-400 outline-none"
                placeholder="e.g. Neural Architecture"
              />
            </div>
          </div>
        </div>

        {/* Visual Engine Theme Accent */}
        <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-4">
          <h3 className="font-display font-bold text-base text-white tracking-wide flex items-center gap-2">
            <Palette className="w-4 h-4 text-cyan-400" />
            MISSION X VISUAL ENGINE ACCENTS
          </h3>

          <p className="text-xs text-slate-400">
            Select an atmospheric accent palette to tune the command deck lighting across all sectors:
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              { id: 'amber', label: 'Solar Gold', color: '#ffb800', glow: 'rgba(255,184,0,0.35)' },
              { id: 'mint', label: 'Prismatic Mint', color: '#00f5d4', glow: 'rgba(0,245,212,0.35)' },
              { id: 'cyan', label: 'Quantum Topaz', color: '#00e5ff', glow: 'rgba(0,229,255,0.35)' },
              { id: 'violet', label: 'Celestial Violet', color: '#a855f7', glow: 'rgba(168,85,247,0.35)' },
              { id: 'rose', label: 'Neon Coral', color: '#ff3366', glow: 'rgba(255,51,102,0.35)' },
            ].map(theme => (
              <button
                key={theme.id}
                type="button"
                onClick={() => { sound.playClick(); setThemeAccent(theme.id); }}
                className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                  themeAccent === theme.id
                    ? 'bg-slate-900 border-white shadow-[0_0_15px_rgba(255,255,255,0.2)]'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div
                  className="w-6 h-6 rounded-full border border-black shadow-md"
                  style={{ backgroundColor: theme.color, boxShadow: `0 0 10px ${theme.glow}` }}
                />
                <span className="text-xs font-mono font-bold text-slate-200">
                  {theme.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Audio & Accessibility Controls */}
        <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-4">
          <h3 className="font-display font-bold text-base text-white tracking-wide flex items-center gap-2">
            <Sliders className="w-4 h-4 text-amber-400" />
            ACCESSIBILITY & TELEMETRY PROTOCOLS
          </h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900/60 border border-slate-800">
              <div className="flex items-center gap-3">
                {soundEnabled ? (
                  <Volume2 className="w-5 h-5 text-emerald-400" />
                ) : (
                  <VolumeX className="w-5 h-5 text-slate-500" />
                )}
                <div>
                  <h4 className="text-sm font-display font-bold text-white">Synthetic Web Audio</h4>
                  <p className="text-xs text-slate-400">Tactical sound synthesis for clicks, timers, fanfare, and level-ups</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={soundEnabled}
                onChange={(e) => setSoundEnabled(e.target.checked)}
                className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900/60 border border-slate-800">
              <div className="flex items-center gap-3">
                <Eye className="w-5 h-5 text-cyan-400" />
                <div>
                  <h4 className="text-sm font-display font-bold text-white">Tactical High-Contrast Mode</h4>
                  <p className="text-xs text-slate-400">Enhanced text luminosity, elevated borders, and high visibility outlines</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={highContrast}
                onChange={(e) => setHighContrast(e.target.checked)}
                className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900/60 border border-slate-800">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <div>
                  <h4 className="text-sm font-display font-bold text-white">Reduced Motion Support</h4>
                  <p className="text-xs text-slate-400">Minimize animations and pause background continuous particle flows</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={reducedMotion}
                onChange={(e) => setReducedMotion(e.target.checked)}
                className="w-4 h-4 accent-purple-500 rounded cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="btn-tactical btn-primary px-6 py-2.5 text-xs font-bold shadow-[0_0_20px_rgba(0,255,136,0.25)]"
          >
            APPLY CONFIGURATION
          </button>
        </div>
      </form>

      {/* Persistence & Data Backup Panel */}
      <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-4">
        <h3 className="font-display font-bold text-base text-white tracking-wide flex items-center gap-2">
          <Download className="w-4 h-4 text-emerald-400" />
          ENCRYPTED LOCAL STORAGE & DATA MANAGEMENT
        </h3>

        <p className="text-xs text-slate-400 leading-relaxed">
          Mission X operates on a privacy-first, local-first progression architecture. All missions, XP ledgers, habits, and focus history remain stored in your browser's persistent sandbox.
        </p>

        {importError && (
          <div className="p-3 rounded-lg bg-rose-950/60 border border-rose-500/40 text-xs font-mono text-rose-300 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{importError}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <button
            type="button"
            onClick={handleExportBackup}
            className="flex items-center justify-center gap-2 p-3 rounded-lg bg-slate-900 border border-slate-700 hover:border-emerald-400 text-xs font-mono text-slate-200 transition-all"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            EXPORT BACKUP (JSON)
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center justify-center gap-2 p-3 rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-400 text-xs font-mono text-slate-200 transition-all"
          >
            <Upload className="w-4 h-4 text-cyan-400" />
            RESTORE BACKUP
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImportFile}
            accept=".json"
            className="hidden"
          />

          <button
            type="button"
            onClick={() => setShowResetConfirm(true)}
            className="flex items-center justify-center gap-2 p-3 rounded-lg bg-rose-950/30 border border-rose-500/30 hover:border-rose-400 text-xs font-mono text-rose-300 transition-all"
          >
            <RotateCcw className="w-4 h-4 text-rose-400" />
            FACTORY RESET
          </button>
        </div>
      </div>

      {/* Confirmation Modal for Reset */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="tactical-panel w-full max-w-md p-6 bg-slate-950 border border-rose-500/50 shadow-2xl relative">
            <div className="flex items-center gap-3 text-rose-400 mb-3">
              <ShieldAlert className="w-6 h-6" />
              <h3 className="font-display font-bold text-lg text-white">CONFIRM FACTORY RESET</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-6 font-mono">
              WARNING: This will reset all missions, XP progress, habit streaks, and restore initial starter telemetry. This action cannot be reversed without an exported backup.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="btn-tactical btn-secondary px-4 py-2 text-xs"
              >
                CANCEL
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setShowResetConfirm(false);
                  onResetState();
                }}
                className="px-4 py-2 rounded bg-rose-600 hover:bg-rose-500 text-white font-mono text-xs font-bold transition-all shadow-[0_0_15px_rgba(244,63,94,0.4)]"
              >
                YES, RESET EVERYTHING
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
