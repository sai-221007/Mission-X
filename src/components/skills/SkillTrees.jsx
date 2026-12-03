import React, { useState } from 'react';
import { sound } from '../../services/audio';
import {
  GitBranch,
  Lock,
  Unlock,
  Zap,
  BookOpen,
  Terminal,
  Heart,
  Palette,
  Layers,
  Cpu,
  Compass,
  Flame,
  CheckCircle2,
  Box
} from 'lucide-react';

const ICON_MAP = {
  BookOpen,
  Layers,
  Cpu,
  Terminal,
  Box,
  Zap,
  Heart,
  Flame,
  Palette,
  Compass,
};

export const SkillTrees = ({
  skills = [],
  operativeTotalXP = 0,
  onUnlockSkill,
}) => {
  const [selectedDiscipline, setSelectedDiscipline] = useState('study');
  const [inspectedSkillId, setInspectedSkillId] = useState(skills[0]?.id || null);

  const disciplines = [
    { id: 'study', label: 'Neural Learning', icon: BookOpen, color: '#38bdf8' },
    { id: 'professional', label: 'Engineering & Career', icon: Terminal, color: '#00ff88' },
    { id: 'health', label: 'Bio-Conditioning', icon: Heart, color: '#f43f5e' },
    { id: 'creative', label: 'Visual Synthesis', icon: Palette, color: '#a855f7' },
  ];

  const filteredSkills = skills.filter(s => s.discipline === selectedDiscipline);
  const inspectedSkill = skills.find(s => s.id === inspectedSkillId) || filteredSkills[0];

  const handleInspect = (skill) => {
    sound.playClick();
    setInspectedSkillId(skill.id);
  };

  const handleUnlock = (skill) => {
    // Check prerequisites
    const prereqsMet = (skill.prerequisites || []).every(preId => {
      const parent = skills.find(s => s.id === preId);
      return parent && parent.unlocked;
    });

    if (!prereqsMet) {
      alert('Prerequisites not yet unlocked!');
      return;
    }

    if (operativeTotalXP < skill.costXP) {
      alert(`Requires at least ${skill.costXP} Total XP to unlock!`);
      return;
    }

    sound.playSkillUnlock();
    onUnlockSkill(skill.id);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="tactical-panel p-6 bg-gradient-to-r from-slate-950 via-[#0a1815] to-slate-950 border border-lime-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
            <span className="text-xs font-mono text-lime-400 tracking-wider">
              CYBERNETIC MASTERY PROTOCOL
            </span>
          </div>
          <h1 className="text-2xl font-display font-black text-white">
            BRANCHING SKILL TREES
          </h1>
          <p className="text-xs text-slate-300">
            Channel operational telemetry into permanent neural enhancements and procedural operative buffs.
          </p>
        </div>

        <div className="flex items-center gap-2 p-2 rounded bg-slate-900 border border-slate-800 text-xs font-mono">
          <Zap className="w-4 h-4 text-lime-400" />
          <span className="text-slate-300">Available Operative XP:</span>
          <span className="font-bold text-lime-400">{operativeTotalXP} XP</span>
        </div>
      </div>

      {/* Discipline Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {disciplines.map(d => {
          const Icon = d.icon;
          const isActive = selectedDiscipline === d.id;
          return (
            <button
              key={d.id}
              onClick={() => {
                sound.playClick();
                setSelectedDiscipline(d.id);
              }}
              className={`tactical-panel p-3.5 flex items-center gap-3 text-left transition-all ${
                isActive
                  ? 'bg-slate-900 border-lime-500/60 shadow-sm'
                  : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: `${d.color}20`,
                  color: d.color,
                  border: `1px solid ${d.color}40`,
                }}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-display font-bold text-white tracking-wide">{d.label}</div>
                <div className="text-[10px] text-slate-500 font-mono">
                  {skills.filter(s => s.discipline === d.id && s.unlocked).length} / {skills.filter(s => s.discipline === d.id).length} Unlocked
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Tree Area (Layout: Visual Node Map & Detail Drawer) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Node Spatial Graph (2 Cols) */}
        <div className="lg:col-span-2 tactical-panel p-6 bg-slate-950/90 border border-slate-800 relative overflow-hidden min-h-[420px] flex flex-col justify-between">
          <div className="text-xs font-mono text-slate-500 uppercase tracking-widest pb-3 border-b border-slate-800/80">
            CIRCUIT TOPOLOGY // {selectedDiscipline.toUpperCase()} DISCIPLINE
          </div>

          {/* Spatial Nodes */}
          <div className="flex-1 flex flex-col justify-around py-6 space-y-6">
            {[1, 2, 3].map(tier => {
              const tierSkills = filteredSkills.filter(s => s.tier === tier);
              if (tierSkills.length === 0) return null;

              return (
                <div key={tier} className="relative flex flex-col items-center">
                  <div className="text-[10px] font-mono text-slate-500 uppercase mb-2">
                    TIER {tier} SYNCHRONY
                  </div>
                  <div className="flex items-center justify-center gap-6 flex-wrap">
                    {tierSkills.map(skill => {
                      const IconComponent = ICON_MAP[skill.icon] || Cpu;
                      const isSelected = inspectedSkill?.id === skill.id;
                      const prereqsMet = (skill.prerequisites || []).every(preId => {
                        const parent = skills.find(s => s.id === preId);
                        return parent && parent.unlocked;
                      });

                      return (
                        <div
                          key={skill.id}
                          onClick={() => handleInspect(skill)}
                          className={`relative flex flex-col items-center p-3 rounded-xl border cursor-pointer transition-all duration-300 w-44 ${
                            skill.unlocked
                              ? 'bg-lime-950/30 border-lime-500/80 shadow-[0_0_15px_rgba(163,230,53,0.2)]'
                              : prereqsMet
                              ? 'bg-slate-900 border-slate-700 hover:border-lime-400'
                              : 'bg-slate-950/60 border-slate-800 opacity-60'
                          } ${isSelected ? 'ring-2 ring-lime-400 shadow-[0_0_20px_rgba(163,230,53,0.4)]' : 'hover:scale-95'}`}
                        >
                          <div
                            className={`w-10 h-10 rounded-lg flex items-center justify-center mb-2 transition-colors ${
                              skill.unlocked
                                ? 'bg-lime-900 text-lime-300'
                                : prereqsMet
                                ? 'bg-slate-800 text-slate-300'
                                : 'bg-slate-900 text-slate-600'
                            }`}
                          >
                            <IconComponent className="w-5 h-5" />
                          </div>

                          <div className="text-center">
                            <div className="text-xs font-semibold text-slate-100 truncate w-36">
                              {skill.name}
                            </div>
                            <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                              {skill.unlocked ? (
                                <span className="text-lime-400 font-bold">UNLOCKED</span>
                              ) : (
                                <span>{skill.costXP} XP</span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Node Inspection Drawer */}
        <div className="tactical-panel p-6 bg-slate-950 border border-slate-800 flex flex-col justify-between">
          {inspectedSkill ? (
            <div className="space-y-4">
              <div className="pb-3 border-b border-slate-800">
                <span className="text-[10px] font-mono text-slate-500 uppercase">
                  NODE TELEMETRY & SPECIFICATION
                </span>
                <h3 className="text-base font-display font-black text-white mt-1">
                  {inspectedSkill.name}
                </h3>
                <span className="text-xs font-mono text-lime-400 uppercase font-semibold">
                  TIER {inspectedSkill.tier} // {inspectedSkill.discipline}
                </span>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-slate-400 uppercase">Description</span>
                <p className="text-xs text-slate-300 bg-slate-900/60 p-3 rounded border border-slate-800">
                  {inspectedSkill.description}
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-mono text-lime-400 uppercase font-bold flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" /> SYSTEM BUFF EFFECT
                </span>
                <div className="text-xs font-mono text-slate-200 bg-lime-950/20 border border-lime-800/40 p-2.5 rounded">
                  {inspectedSkill.buffDescription}
                </div>
              </div>

              <div className="space-y-1 text-xs font-mono">
                <div className="flex items-center justify-between text-slate-400">
                  <span>Prerequisites:</span>
                  <span className="text-slate-200">
                    {inspectedSkill.prerequisites.length === 0 ? 'None (Root Node)' : 'Tier ' + (inspectedSkill.tier - 1)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>Activation Cost:</span>
                  <span className="text-lime-400 font-bold">{inspectedSkill.costXP} XP</span>
                </div>
              </div>

              <div className="pt-4">
                {inspectedSkill.unlocked ? (
                  <div className="p-2.5 rounded bg-lime-950/60 border border-lime-500/40 text-center text-xs font-mono text-lime-400 font-bold flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> NEURAL NODE ACTIVE
                  </div>
                ) : (
                  <button
                    onClick={() => handleUnlock(inspectedSkill)}
                    className="btn-tactical btn-primary w-full py-2.5 text-xs font-bold shadow-[0_0_15px_rgba(163,230,53,0.3)] bg-lime-400 hover:bg-lime-300 text-black"
                  >
                    UNLOCK PROTOCOL (-{inspectedSkill.costXP} XP)
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-500 font-mono text-xs">
              SELECT A NODE TO INSPECT TELEMETRY
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
