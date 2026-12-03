import React, { useState } from 'react';
import { Mission, Subtask } from '../../types';
import { sound } from '../../services/audio';
import {
  X,
  CheckCircle2,
  Clock,
  Calendar,
  AlertTriangle,
  Trash2,
  RotateCcw,
  Tag,
  Plus,
  Save,
  Archive
} from 'lucide-react';

interface MissionBriefingModalProps {
  mission: Mission;
  onClose: () => void;
  onUpdate: (updatedMission: Mission) => void;
  onComplete: (missionId: string) => void;
  onReopen: (missionId: string) => void;
  onDelete: (missionId: string) => void;
  onArchive: (missionId: string) => void;
}

export const MissionBriefingModal: React.FC<MissionBriefingModalProps> = ({
  mission,
  onClose,
  onUpdate,
  onComplete,
  onReopen,
  onDelete,
  onArchive,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(mission.title);
  const [description, setDescription] = useState(mission.description);
  const [estimatedMinutes, setEstimatedMinutes] = useState(mission.estimatedMinutes);
  const [dueDate, setDueDate] = useState(mission.dueDate || '');
  const [subtasks, setSubtasks] = useState<Subtask[]>(mission.subtasks || []);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');

  const handleToggleSubtask = (subtaskId: string) => {
    sound.playClick();
    const updated = subtasks.map(st =>
      st.id === subtaskId ? { ...st, completed: !st.completed } : st
    );
    setSubtasks(updated);
    onUpdate({ ...mission, subtasks: updated });
  };

  const handleAddSubtask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubtaskTitle.trim()) return;
    sound.playClick();
    const newSt: Subtask = {
      id: `st-${Date.now()}`,
      title: newSubtaskTitle.trim(),
      completed: false,
    };
    const updated = [...subtasks, newSt];
    setSubtasks(updated);
    setNewSubtaskTitle('');
    onUpdate({ ...mission, subtasks: updated });
  };

  const handleSaveEdits = () => {
    sound.playClick();
    onUpdate({
      ...mission,
      title,
      description,
      estimatedMinutes,
      dueDate: dueDate || undefined,
      subtasks,
    });
    setIsEditing(false);
  };

  const completedSubtasks = subtasks.filter(st => st.completed).length;
  const progressPercent = subtasks.length > 0 ? Math.round((completedSubtasks / subtasks.length) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="tactical-panel w-full max-w-2xl bg-slate-950 border border-slate-700 max-h-[90vh] flex flex-col overflow-hidden relative shadow-2xl">
        {/* Top Header */}
        <div className="p-5 border-b border-slate-800 flex items-start justify-between bg-slate-900/60">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className={`badge-tag badge-${mission.difficulty}`}>
                {mission.difficulty}
              </span>
              <span className={`badge-tag badge-priority-${mission.priority}`}>
                {mission.priority} priority
              </span>
              <span className="text-xs font-mono text-emerald-400 font-bold">
                +{mission.xpReward} XP
              </span>
              {mission.rewardClaimed && (
                <span className="text-[10px] font-mono text-slate-400 px-1.5 py-0.5 bg-slate-800 rounded">
                  REWARD CLAIMED
                </span>
              )}
            </div>

            {isEditing ? (
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="tactical-input text-lg font-display font-bold mt-2"
              />
            ) : (
              <h2 className="text-lg font-display font-bold text-white tracking-wide mt-1">
                {mission.title}
              </h2>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="text-xs font-mono text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-800/80"
            >
              {isEditing ? 'CANCEL' : 'EDIT'}
            </button>
            <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 overflow-y-auto flex-1">
          {/* Metadata Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 rounded-lg bg-slate-900/50 border border-slate-800/80 text-xs font-mono">
            <div>
              <span className="text-slate-500 block">CATEGORY</span>
              <span className="text-slate-200 capitalize font-semibold">{mission.category}</span>
            </div>
            <div>
              <span className="text-slate-500 block">EST. DURATION</span>
              {isEditing ? (
                <input
                  type="number"
                  value={estimatedMinutes}
                  onChange={e => setEstimatedMinutes(Number(e.target.value))}
                  className="tactical-input py-1 text-xs"
                />
              ) : (
                <span className="text-slate-200 font-semibold">{mission.estimatedMinutes} mins</span>
              )}
            </div>
            <div>
              <span className="text-slate-500 block">DUE DATE</span>
              {isEditing ? (
                <input
                  type="date"
                  value={dueDate}
                  onChange={e => setDueDate(e.target.value)}
                  className="tactical-input py-1 text-xs"
                />
              ) : (
                <span className="text-slate-200 font-semibold">{mission.dueDate || 'Open'}</span>
              )}
            </div>
            <div>
              <span className="text-slate-500 block">STATUS</span>
              <span className="text-emerald-400 uppercase font-bold">{mission.status}</span>
            </div>
          </div>

          {/* Mission Briefing Description */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
              TACTICAL DIRECTIVE / BRIEFING
            </h4>
            {isEditing ? (
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                rows={4}
                className="tactical-input text-xs"
              />
            ) : (
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/30 p-3 rounded border border-slate-800/50">
                {mission.description || 'No detailed directive provided.'}
              </p>
            )}
          </div>

          {/* Subtasks / Checklist */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                OBJECTIVE CHECKLIST ({completedSubtasks}/{subtasks.length})
              </h4>
              <span className="text-xs font-mono text-emerald-400 font-semibold">{progressPercent}%</span>
            </div>

            {/* Checklist progress bar */}
            <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
              <div
                className="h-full bg-emerald-400 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="space-y-2">
              {subtasks.map(st => (
                <label
                  key={st.id}
                  className={`flex items-center gap-3 p-2.5 rounded border text-xs cursor-pointer transition-colors ${
                    st.completed
                      ? 'bg-slate-900/30 border-slate-800/60 text-slate-500 line-through'
                      : 'bg-slate-900/60 border-slate-800 text-slate-200 hover:border-slate-700'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={st.completed}
                    onChange={() => handleToggleSubtask(st.id)}
                    className="rounded border-slate-700 text-emerald-500 focus:ring-emerald-500"
                  />
                  <span>{st.title}</span>
                </label>
              ))}

              {/* Add Subtask Input */}
              <form onSubmit={handleAddSubtask} className="flex gap-2 pt-1">
                <input
                  type="text"
                  placeholder="Add tactical subtask checklist item..."
                  value={newSubtaskTitle}
                  onChange={e => setNewSubtaskTitle(e.target.value)}
                  className="tactical-input text-xs flex-1"
                />
                <button
                  type="submit"
                  className="btn-tactical btn-secondary text-xs px-3"
                  disabled={!newSubtaskTitle.trim()}
                >
                  <Plus className="w-3.5 h-3.5" /> ADD
                </button>
              </form>
            </div>
          </div>

          {/* Tags */}
          {mission.tags.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap pt-2">
              <Tag className="w-3.5 h-3.5 text-slate-500" />
              {mission.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-400 border border-slate-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/60 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (window.confirm('Delete this mission permanently?')) {
                  onDelete(mission.id);
                  onClose();
                }
              }}
              className="p-2 text-rose-400 hover:bg-rose-950/40 rounded transition-colors"
              title="Delete Mission"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                onArchive(mission.id);
                onClose();
              }}
              className="p-2 text-slate-400 hover:bg-slate-800 rounded transition-colors"
              title="Archive Mission"
            >
              <Archive className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {isEditing && (
              <button
                onClick={handleSaveEdits}
                className="btn-tactical btn-secondary text-xs flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" /> SAVE
              </button>
            )}

            {mission.status === 'completed' ? (
              <button
                onClick={() => {
                  onReopen(mission.id);
                  onClose();
                }}
                className="btn-tactical btn-secondary text-xs flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> REOPEN MISSION
              </button>
            ) : (
              <button
                onClick={() => {
                  sound.playMissionComplete();
                  onComplete(mission.id);
                  onClose();
                }}
                className="btn-tactical btn-primary text-xs flex items-center gap-1.5 shadow-[0_0_15px_rgba(0,255,136,0.3)]"
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> COMPLETE & CLAIM XP
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
