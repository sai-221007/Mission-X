import React, { useState } from 'react';
import { Mission, Category, Priority, Difficulty, Subtask } from '../../types';
import { sound } from '../../services/audio';
import { X, Plus, Sparkles, Target, Tag, Trash } from 'lucide-react';

interface MissionCreateModalProps {
  onClose: () => void;
  onCreate: (mission: Omit<Mission, 'id' | 'createdAt' | 'rewardClaimed'>) => void;
}

const TEMPLATES: {
  title: string;
  category: Category;
  priority: Priority;
  difficulty: Difficulty;
  estimatedMinutes: number;
  subtasks: string[];
  tags: string[];
}[] = [
  {
    title: 'Deep Work Sprint: 50-Min Uninterrupted Code Craft',
    category: 'professional',
    priority: 'high',
    difficulty: 'standard',
    estimatedMinutes: 50,
    subtasks: ['Silence all notifications', 'Implement core unit logic', 'Run local tests & verify'],
    tags: ['deep-work', 'engineering'],
  },
  {
    title: 'Exam Domain Mastery & Active Recall Drill',
    category: 'study',
    priority: 'critical',
    difficulty: 'major',
    estimatedMinutes: 60,
    subtasks: ['Create 10 flashcard concepts', 'Complete 1 timed mock quiz', 'Review mistakes & formulas'],
    tags: ['study', 'active-recall'],
  },
  {
    title: 'Aerobic Interval Conditioning & Mobility Protocol',
    category: 'health',
    priority: 'medium',
    difficulty: 'standard',
    estimatedMinutes: 35,
    subtasks: ['10-min joint mobility warmup', '20-min cardio intervals', 'Post-workout hydration & stretch'],
    tags: ['fitness', 'cardio'],
  },
  {
    title: 'UI/UX Visual Refactoring & Component Polish',
    category: 'creative',
    priority: 'high',
    difficulty: 'standard',
    estimatedMinutes: 45,
    subtasks: ['Audit spacing & typography hierarchy', 'Normalize interactive hover states', 'Test dark/contrast modes'],
    tags: ['design', 'polish'],
  },
];

export const MissionCreateModal: React.FC<MissionCreateModalProps> = ({
  onClose,
  onCreate,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Category>('professional');
  const [priority, setPriority] = useState<Priority>('medium');
  const [difficulty, setDifficulty] = useState<Difficulty>('standard');
  const [estimatedMinutes, setEstimatedMinutes] = useState(30);
  const [dueDate, setDueDate] = useState('');
  const [subtasks, setSubtasks] = useState<{ id: string; title: string; completed: boolean }[]>([]);
  const [subtaskInput, setSubtaskInput] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>(['operation']);

  // Calculate XP reward dynamically based on difficulty
  const xpReward = 
    difficulty === 'quick' ? 15 :
    difficulty === 'standard' ? 35 :
    difficulty === 'major' ? 60 : 100;

  const handleApplyTemplate = (tpl: typeof TEMPLATES[0]) => {
    sound.playClick();
    setTitle(tpl.title);
    setCategory(tpl.category);
    setPriority(tpl.priority);
    setDifficulty(tpl.difficulty);
    setEstimatedMinutes(tpl.estimatedMinutes);
    setSubtasks(tpl.subtasks.map((st, i) => ({ id: `st-${i}`, title: st, completed: false })));
    setTags(tpl.tags);
  };

  const handleAddSubtask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subtaskInput.trim()) return;
    setSubtasks([...subtasks, { id: `st-${Date.now()}`, title: subtaskInput.trim(), completed: false }]);
    setSubtaskInput('');
  };

  const handleRemoveSubtask = (id: string) => {
    setSubtasks(subtasks.filter(s => s.id !== id));
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      if (tagInput.trim() && !tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim().toLowerCase()]);
        setTagInput('');
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    sound.playClick();

    onCreate({
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      difficulty,
      xpReward,
      status: 'backlog',
      dueDate: dueDate || undefined,
      estimatedMinutes,
      subtasks,
      tags,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="tactical-panel w-full max-w-2xl bg-slate-950 border border-slate-700 max-h-[92vh] flex flex-col overflow-hidden relative shadow-2xl">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-emerald-400" />
            <h2 className="font-display text-base font-bold text-white tracking-wide">
              AUTHORIZE NEW CLASSIFIED MISSION
            </h2>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto flex-1">
          {/* Quick Starter Templates */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-cyan-400" /> QUICK TACTICAL TEMPLATES
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {TEMPLATES.map((tpl, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => handleApplyTemplate(tpl)}
                  className="p-2 rounded bg-slate-900/60 border border-slate-800 hover:border-slate-600 text-left transition-colors text-[11px] font-mono"
                >
                  <div className="text-slate-300 font-semibold truncate">{tpl.title}</div>
                  <div className="text-slate-500 capitalize">{tpl.category} • {tpl.estimatedMinutes}m</div>
                </button>
              ))}
            </div>
          </div>

          {/* Mission Title */}
          <div>
            <label className="block text-xs font-mono text-slate-400 uppercase mb-1">
              MISSION OBJECTIVE TITLE *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Master Neural Architecture: Implement Transformer Feed-Forward Layer"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="tactical-input text-sm font-semibold"
            />
          </div>

          {/* Grid: Category, Priority, Difficulty, Est Duration */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase mb-1">CATEGORY</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as Category)}
                className="tactical-select w-full text-xs"
              >
                <option value="professional">Professional</option>
                <option value="study">Study</option>
                <option value="health">Health</option>
                <option value="creative">Creative</option>
                <option value="personal">Personal</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase mb-1">PRIORITY</label>
              <select
                value={priority}
                onChange={e => setPriority(e.target.value as Priority)}
                className="tactical-select w-full text-xs"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase mb-1">DIFFICULTY</label>
              <select
                value={difficulty}
                onChange={e => setDifficulty(e.target.value as Difficulty)}
                className="tactical-select w-full text-xs"
              >
                <option value="quick">Quick (15 XP)</option>
                <option value="standard">Standard (35 XP)</option>
                <option value="major">Major (60 XP)</option>
                <option value="legendary">Legendary (100 XP)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase mb-1">EST. MINUTES</label>
              <input
                type="number"
                min={5}
                max={600}
                value={estimatedMinutes}
                onChange={e => setEstimatedMinutes(Number(e.target.value))}
                className="tactical-input text-xs"
              />
            </div>
          </div>

          {/* Due Date & Description */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-1">
              <label className="block text-xs font-mono text-slate-400 uppercase mb-1">DEADLINE / DUE DATE</label>
              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
                className="tactical-input text-xs"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-mono text-slate-400 uppercase mb-1">DESCRIPTION / PROTOCOL</label>
              <textarea
                rows={2}
                placeholder="Tactical context, prerequisites, or success criteria..."
                value={description}
                onChange={e => setDescription(e.target.value)}
                className="tactical-input text-xs"
              />
            </div>
          </div>

          {/* Subtasks */}
          <div className="space-y-2">
            <label className="block text-xs font-mono text-slate-400 uppercase">
              CHECKLIST MILESTONES ({subtasks.length})
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Add subtask step..."
                value={subtaskInput}
                onChange={e => setSubtaskInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if (subtaskInput.trim()) {
                      setSubtasks([...subtasks, { id: `st-${Date.now()}`, title: subtaskInput.trim(), completed: false }]);
                      setSubtaskInput('');
                    }
                  }
                }}
                className="tactical-input text-xs flex-1"
              />
              <button
                type="button"
                onClick={() => {
                  if (subtaskInput.trim()) {
                    setSubtasks([...subtasks, { id: `st-${Date.now()}`, title: subtaskInput.trim(), completed: false }]);
                    setSubtaskInput('');
                  }
                }}
                className="btn-tactical btn-secondary text-xs px-3"
              >
                <Plus className="w-3.5 h-3.5" /> ADD
              </button>
            </div>

            {subtasks.length > 0 && (
              <div className="space-y-1.5 pt-1">
                {subtasks.map(st => (
                  <div key={st.id} className="flex items-center justify-between p-2 rounded bg-slate-900/60 border border-slate-800 text-xs">
                    <span className="text-slate-300">{st.title}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSubtask(st.id)}
                      className="text-slate-500 hover:text-rose-400 p-1"
                    >
                      <Trash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs font-mono text-slate-400 uppercase mb-1">
              TAGS (PRESS ENTER TO ADD)
            </label>
            <div className="flex items-center gap-1.5 flex-wrap">
              {tags.map((t, idx) => (
                <span
                  key={idx}
                  className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 flex items-center gap-1"
                >
                  #{t}
                  <button
                    type="button"
                    onClick={() => setTags(tags.filter((_, i) => i !== idx))}
                    className="hover:text-rose-400"
                  >
                    ×
                  </button>
                </span>
              ))}
              <input
                type="text"
                placeholder="type tag & enter..."
                value={tagInput}
                onChange={e => setTagInput(e.target.value)}
                onKeyDown={handleAddTag}
                className="bg-transparent border-none text-xs font-mono text-slate-300 outline-none w-32"
              />
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/60 flex items-center justify-between">
          <div className="text-xs font-mono text-emerald-400 font-bold">
            +{xpReward} XP REWARD CALIBRATED
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="btn-tactical btn-secondary text-xs"
            >
              CANCEL
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="btn-tactical btn-primary text-xs shadow-[0_0_15px_rgba(0,255,136,0.3)]"
            >
              INITIALIZE MISSION
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
