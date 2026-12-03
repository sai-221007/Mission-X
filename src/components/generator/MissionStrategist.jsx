import React, { useState, useRef } from 'react';
import { generateAIPlan, generateRuleBasedPlan } from '../../services/aiPlanner';
import { sound } from '../../services/audio';
import {
  Sparkles,
  Target,
  Clock,
  Layers,
  CheckCircle2,
  Cpu,
  Key,
  Calendar,
  Zap,
  ArrowRight,
  Trash2,
  Rocket
} from 'lucide-react';

const SUGGESTED_GOALS = [
  'Learn JavaScript & Modern React in 30 Days',
  'Prepare for Cloud Solutions Architect Exam',
  'Build and Deploy a Full-Stack Portfolio SaaS',
  'Establish a 10K Endurance Running Routine',
  'Complete 30 Days of Deep Work Systems Thinking',
];

export const MissionStrategist = ({ onAcceptPlan }) => {
  const [goal, setGoal] = useState('');
  const [category, setCategory] = useState('professional');
  const [timeframeDays, setTimeframeDays] = useState(30);
  const [dailyMinutes, setDailyMinutes] = useState(45);
  const [experienceLevel, setExperienceLevel] = useState('intermediate');
  const [customNotes, setCustomNotes] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [showApiKeyInput, setShowApiKeyInput] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState(null);
  const [notice, setNotice] = useState('');

  const roadmapRef = useRef(null);
  const inputRef = useRef(null);

  const handleGenerate = async (e, autoDeploy = false) => {
    if (e) e.preventDefault();
    
    let targetGoal = goal.trim();
    if (!targetGoal) {
      targetGoal = SUGGESTED_GOALS[0];
      setGoal(targetGoal);
      setNotice(`Activated default operational blueprint: "${targetGoal}"`);
      setTimeout(() => setNotice(''), 4000);
    }

    sound.playClick();
    setIsGenerating(true);

    try {
      // Synthesis latency for realistic tactical feedback
      await new Promise(r => setTimeout(r, 600));

      const plan = await generateAIPlan({
        goal: targetGoal,
        category,
        timeframeDays: timeframeDays || 30,
        dailyMinutes: dailyMinutes || 45,
        experienceLevel,
        customNotes,
      }, apiKey);

      setGeneratedPlan(plan);
      sound.playMissionComplete();
      setNotice(`✓ Tactical Roadmap successfully synthesized across ${plan.milestones.length} operational phases.`);

      if (autoDeploy) {
        sound.playLevelUp();
        const missionsToCreate = [];
        plan.milestones.forEach((m, mIdx) => {
          m.missions.forEach((task, tIdx) => {
            missionsToCreate.push({
              ...task,
              id: `m-plan-${Date.now()}-${mIdx}-${tIdx}`,
              status: 'backlog',
              createdAt: Date.now(),
              rewardClaimed: false,
              dueDate: new Date(Date.now() + 86400000 * (m.targetDay || 5)).toISOString().split('T')[0],
            });
          });
        });
        onAcceptPlan(missionsToCreate);
        setGeneratedPlan(null);
        setGoal('');
        return;
      }

      // Smoothly scroll down so the generated roadmap is immediately visible
      setTimeout(() => {
        if (roadmapRef.current) {
          roadmapRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
    } catch (err) {
      console.error('Plan generation fallback:', err);
      const fallback = generateRuleBasedPlan({
        goal: targetGoal,
        category,
        timeframeDays: timeframeDays || 30,
        dailyMinutes: dailyMinutes || 45,
        experienceLevel,
        customNotes,
      });
      setGeneratedPlan(fallback);
      sound.playMissionComplete();
      setNotice(`✓ Tactical Roadmap synthesized with built-in heuristic engine.`);

      if (autoDeploy) {
        sound.playLevelUp();
        const missionsToCreate = [];
        fallback.milestones.forEach((m, mIdx) => {
          m.missions.forEach((task, tIdx) => {
            missionsToCreate.push({
              ...task,
              id: `m-plan-${Date.now()}-${mIdx}-${tIdx}`,
              status: 'backlog',
              createdAt: Date.now(),
              rewardClaimed: false,
              dueDate: new Date(Date.now() + 86400000 * (m.targetDay || 5)).toISOString().split('T')[0],
            });
          });
        });
        onAcceptPlan(missionsToCreate);
        setGeneratedPlan(null);
        setGoal('');
        return;
      }

      setTimeout(() => {
        if (roadmapRef.current) {
          roadmapRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRemoveTask = (mIdx, tIdx) => {
    sound.playClick();
    setGeneratedPlan(prev => {
      if (!prev) return prev;
      const updatedMilestones = prev.milestones.map((m, mi) => {
        if (mi !== mIdx) return m;
        return {
          ...m,
          missions: m.missions.filter((_, ti) => ti !== tIdx),
        };
      });
      return {
        ...prev,
        milestones: updatedMilestones,
      };
    });
  };

  const handleDeployPlan = () => {
    if (!generatedPlan) return;
    sound.playLevelUp();
    const missionsToCreate = [];
    generatedPlan.milestones.forEach((m, mIdx) => {
      m.missions.forEach((task, tIdx) => {
        missionsToCreate.push({
          ...task,
          id: `m-plan-${Date.now()}-${mIdx}-${tIdx}`,
          status: 'backlog',
          createdAt: Date.now(),
          rewardClaimed: false,
          dueDate: new Date(Date.now() + 86400000 * (m.targetDay || 5)).toISOString().split('T')[0],
        });
      });
    });

    onAcceptPlan(missionsToCreate);
    setGeneratedPlan(null);
    setGoal('');
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="tactical-panel p-6 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-cyan-500/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-xs font-mono text-cyan-400 tracking-wider">
                STRATEGIC DECOMPOSITION PROTOCOL
              </span>
            </div>
            <h1 className="text-2xl font-display font-black text-white tracking-wide">
              AI MISSION STRATEGIST
            </h1>
            <p className="text-xs text-slate-300 max-w-xl">
              Deconstruct ambitious real-world goals into concrete tactical milestones, actionable focus sessions, and calibrated XP rewards.
            </p>
          </div>

          <button
            onClick={() => setShowApiKeyInput(!showApiKeyInput)}
            className="btn-tactical btn-secondary text-xs flex items-center gap-1.5 self-start md:self-auto"
          >
            <Key className="w-3.5 h-3.5 text-slate-400" />
            {showApiKeyInput ? 'HIDE API SETTINGS' : 'NEURAL ENGINE KEY (OPTIONAL)'}
          </button>
        </div>

        {/* Optional Custom API Key input */}
        {showApiKeyInput && (
          <div className="mt-4 p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-xs font-mono space-y-2 animate-fadeIn">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">CUSTOM LLM API KEY (OPENAI / GEMINI COMPATIBLE)</span>
              <span className="text-[10px] text-emerald-400">OPTIONAL // ZERO CLIENT TELEMETRY</span>
            </div>
            <input
              type="password"
              placeholder="sk-... (Leave empty to use transparent local heuristic synthesizer)"
              value={apiKey}
              onChange={e => setApiKey(e.target.value)}
              className="tactical-input text-xs"
            />
            <p className="text-[10px] text-slate-500">
              When unconfigured, Mission X runs entirely offline using its transparent rule-based cognitive synthesizer without sending prompts to any external server.
            </p>
          </div>
        )}
      </div>

      {/* Goal Intake Form */}
      <div className="tactical-panel p-6 bg-slate-950/80 border border-slate-800">
        <form onSubmit={handleGenerate} className="space-y-5">
          {/* Goal Input */}
          <div>
            <label className="block text-xs font-mono text-slate-400 uppercase mb-1.5 font-bold">
              DESCRIBE YOUR TARGET OBJECTIVE OR REAL-WORLD ASPIRATION *
            </label>
            <input
              ref={inputRef}
              type="text"
              required
              placeholder="e.g. Learn JavaScript & Build 5 Full-Stack Projects in 30 Days"
              value={goal}
              onChange={e => setGoal(e.target.value)}
              className="tactical-input text-sm font-semibold"
            />
          </div>

          {/* Quick Suggestions */}
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase">SUGGESTED OPERATIONAL BLUEPRINTS:</span>
            <div className="flex items-center gap-2 flex-wrap">
              {SUGGESTED_GOALS.map((sug, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => {
                    sound.playClick();
                    setGoal(sug);
                  }}
                  className="px-2.5 py-1 rounded bg-slate-900/60 border border-slate-800 hover:border-cyan-500/50 text-[11px] font-mono text-slate-400 hover:text-cyan-300 transition-colors"
                >
                  {sug}
                </button>
              ))}
            </div>
          </div>

          {/* Parameters Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">
            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase mb-1">SECTOR / CATEGORY</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="tactical-select w-full text-xs"
              >
                <option value="professional">Professional / Engineering</option>
                <option value="study">Study & Examination</option>
                <option value="health">Health & Bio-Conditioning</option>
                <option value="creative">Creative & Expression</option>
                <option value="personal">Personal Operations</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase mb-1">TIMEFRAME (DAYS)</label>
              <input
                type="number"
                min={7}
                max={365}
                value={timeframeDays}
                onChange={e => setTimeframeDays(Number(e.target.value))}
                className="tactical-input text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase mb-1">DAILY TIME (MINUTES)</label>
              <input
                type="number"
                min={15}
                max={480}
                value={dailyMinutes}
                onChange={e => setDailyMinutes(Number(e.target.value))}
                className="tactical-input text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase mb-1">OPERATIVE PROFICIENCY</label>
              <select
                value={experienceLevel}
                onChange={e => setExperienceLevel(e.target.value)}
                className="tactical-select w-full text-xs"
              >
                <option value="beginner">Beginner / Novice</option>
                <option value="intermediate">Intermediate / Practiced</option>
                <option value="advanced">Advanced / Veteran</option>
              </select>
            </div>
          </div>

          {notice && (
            <div className="p-3 rounded-lg bg-cyan-950/40 border border-cyan-500/40 text-xs font-mono text-cyan-300 flex items-center gap-2 animate-fadeIn">
              <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>{notice}</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={isGenerating}
              className="btn-tactical btn-primary flex-1 w-full py-3 text-sm font-bold shadow-[0_0_20px_rgba(0,255,136,0.25)] flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              {isGenerating ? (
                <>
                  <Cpu className="w-4 h-4 animate-spin text-emerald-300" />
                  SYNTHESIZING TACTICAL ROADMAP...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-emerald-300" />
                  DECOMPOSE GOAL INTO TACTICAL ROADMAP
                </>
              )}
            </button>

            <button
              type="button"
              disabled={isGenerating}
              onClick={(e) => handleGenerate(e, true)}
              className="btn-tactical text-xs font-bold py-3 px-5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-[0_0_20px_rgba(255,184,0,0.35)] flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto shrink-0 transition-all"
              title="Decompose goal and immediately inject tasks to your Mission Board"
            >
              <Zap className="w-4 h-4" />
              DECOMPOSE & DEPLOY DIRECTLY
            </button>
          </div>
        </form>
      </div>

      {/* Generated Strategic Roadmap Preview */}
      {generatedPlan && (
        <div ref={roadmapRef} className="tactical-panel p-6 bg-slate-950/90 border border-cyan-500/40 space-y-6 shadow-2xl animate-fadeIn scroll-mt-6">
          {/* Header Summary */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="badge-tag badge-quick">
                  MODE: {generatedPlan.mode === 'neural_llm' ? 'NEURAL LLM' : 'RULE-BASED ENGINE'}
                </span>
                <span className="badge-tag badge-major">
                  +{generatedPlan.totalXP} TOTAL XP YIELD
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {generatedPlan.totalEstimatedHours}h Estimated Effort
                </span>
              </div>
              <h2 className="text-xl font-display font-black text-white">
                ROADMAP: {generatedPlan.goalTitle}
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                {generatedPlan.strategySummary}
              </p>
            </div>

            <button
              onClick={handleDeployPlan}
              className="btn-tactical btn-primary px-5 py-2.5 text-xs font-bold shrink-0 shadow-[0_0_20px_rgba(0,255,136,0.3)] flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              DEPLOY TO MISSION BOARD
            </button>
          </div>

          {/* Milestones Breakdown */}
          <div className="space-y-5">
            {generatedPlan.milestones.map((milestone, mIdx) => (
              <div
                key={mIdx}
                className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-sm font-bold text-slate-100 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-cyan-400" />
                      {milestone.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">{milestone.description}</p>
                  </div>
                  <span className="text-xs font-mono text-cyan-400 font-bold px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-800/80">
                    TARGET: DAY {milestone.targetDay}
                  </span>
                </div>

                {/* Sub-Missions */}
                <div className="space-y-2 pt-2">
                  {milestone.missions.map((task, tIdx) => (
                    <div
                      key={tIdx}
                      className="p-3 rounded-lg bg-slate-950/80 border border-slate-800/80 flex items-start justify-between gap-3 text-xs"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className={`badge-tag badge-${task.difficulty}`}>
                            {task.difficulty}
                          </span>
                          <span className="font-semibold text-slate-100">{task.title}</span>
                        </div>
                        <p className="text-[11px] text-slate-400">{task.description}</p>
                        
                        {(task.subtasks || []).length > 0 && (
                          <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500 pt-1">
                            <span>Checklist items: {task.subtasks.map(s => s.title).join(' • ')}</span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <div className="text-right">
                          <span className="font-mono font-bold text-emerald-400">+{task.xpReward} XP</span>
                          <span className="text-[10px] font-mono text-slate-500 block">{task.estimatedMinutes}m est.</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveTask(mIdx, tIdx)}
                          className="p-1.5 text-slate-500 hover:text-rose-400 rounded hover:bg-slate-900 transition-colors"
                          title="Exclude this task from deployment"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
