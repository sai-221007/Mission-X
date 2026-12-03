import React, { useState } from 'react';
import { sound } from '../../services/audio';
import {
  Flame,
  CheckCircle2,
  Plus,
  Calendar,
  Sparkles,
  Shield,
  Activity,
  Heart,
  Code2,
  BookOpen,
  Coffee,
  X
} from 'lucide-react';

export const HabitMatrix = ({
  habits = [],
  onToggleHabitDate,
  onCreateHabit,
}) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('health');
  const [frequency, setFrequency] = useState('daily');
  const [restDaysAllowed, setRestDaysAllowed] = useState(1);
  const [xpReward, setXpReward] = useState(15);

  const todayStr = new Date().toISOString().split('T')[0];

  // Past 21 days matrix columns
  const past21Days = Array.from({ length: 21 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (20 - i));
    return {
      dateStr: d.toISOString().split('T')[0],
      dayName: d.toLocaleDateString('en-US', { weekday: 'narrow' }),
      dayNumber: d.getDate(),
      isToday: d.toISOString().split('T')[0] === todayStr,
    };
  });

  const handleToggle = (habitId, dateStr) => {
    sound.playClick();
    onToggleHabitDate(habitId, dateStr);
  };

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    sound.playClick();
    onCreateHabit({
      id: `h-${Date.now()}`,
      title: title.trim(),
      category,
      frequency,
      streak: 0,
      bestStreak: 0,
      completedDates: [],
      restDaysAllowed,
      icon: 'Activity',
      xpReward,
    });
    setTitle('');
    setShowCreateModal(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Header */}
      <div className="tactical-panel p-6 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-amber-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-xs font-mono text-amber-400 tracking-wider">
              CONSISTENCY CADENCE PROTOCOL
            </span>
          </div>
          <h1 className="text-2xl font-display font-black text-white">
            HABITS & STREAK MATRIX
          </h1>
          <p className="text-xs text-slate-300">
            Automate high-yield behaviors. Built-in buffer grace days ensure sustainable momentum without burnout.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-tactical btn-primary text-xs flex items-center gap-1.5 py-2.5 shadow-[0_0_15px_rgba(251,191,36,0.3)] bg-amber-400 hover:bg-amber-300 text-black font-bold"
        >
          <Plus className="w-3.5 h-3.5" /> NEW CADENCE HABIT
        </button>
      </div>

      {/* Habits Matrix Grid */}
      <div className="tactical-panel bg-slate-950/80 border border-slate-800 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
          <span className="text-xs font-mono text-slate-400 uppercase font-semibold">
            HABIT DIRECTIVE & 21-DAY MATRIX
          </span>
          <div className="flex items-center gap-4 text-[11px] font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-amber-400 inline-block" /> Completed
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-slate-900 border border-slate-700 inline-block" /> Pending
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/70 border-b border-slate-800 text-[10px] font-mono text-slate-400">
              <tr>
                <th className="p-3 w-64">Operational Habit</th>
                <th className="p-3 w-24">Streak</th>
                {past21Days.map((d, i) => (
                  <th
                    key={i}
                    className={`p-1.5 text-center min-w-[28px] ${d.isToday ? 'text-amber-400 font-bold bg-amber-950/20' : ''}`}
                  >
                    <div>{d.dayName}</div>
                    <div className="text-[9px] text-slate-500">{d.dayNumber}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {habits.map(habit => {
                const isCompletedToday = (habit.completedDates || []).includes(todayStr);

                return (
                  <tr key={habit.id} className="hover:bg-slate-900/30 transition-colors">
                    <td className="p-3">
                      <div className="font-semibold text-slate-200 text-xs">{habit.title}</div>
                      <div className="text-[10px] text-slate-500 capitalize flex items-center gap-2">
                        <span>{habit.category}</span>
                        <span>•</span>
                        <span>+{habit.xpReward} XP/day</span>
                        <span>•</span>
                        <span>{habit.restDaysAllowed} Rest days buffer</span>
                      </div>
                    </td>

                    <td className="p-3">
                      <div className="flex items-center gap-1 text-amber-400 font-bold">
                        <Flame className="w-3.5 h-3.5 fill-current" />
                        <span>{habit.streak}d</span>
                      </div>
                      <span className="text-[9px] text-slate-500">Best: {habit.bestStreak}d</span>
                    </td>

                    {past21Days.map((d, i) => {
                      const isDone = (habit.completedDates || []).includes(d.dateStr);
                      return (
                        <td
                          key={i}
                          className={`p-1 text-center ${d.isToday ? 'bg-amber-950/10' : ''}`}
                        >
                          <button
                            onClick={() => handleToggle(habit.id, d.dateStr)}
                            className={`w-6 h-6 rounded flex items-center justify-center transition-all ${
                              isDone
                                ? 'bg-amber-400 text-black font-bold shadow-sm'
                                : 'bg-slate-900 border border-slate-800 text-transparent hover:border-slate-600'
                            }`}
                            title={`${habit.title} on ${d.dateStr}: ${isDone ? 'Completed' : 'Click to toggle'}`}
                          >
                            ✓
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Habit Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="tactical-panel w-full max-w-md p-6 bg-slate-950 border border-slate-700 shadow-2xl relative">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
              <h3 className="font-display text-sm font-bold text-white tracking-wider flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-400" />
                CREATE CADENCE RECURRING HABIT
              </h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase mb-1">
                  HABIT OBJECTIVE TITLE *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 20 Pages Systems Architecture or 5km Run"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="tactical-input text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase mb-1">CATEGORY</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="tactical-select w-full text-xs"
                  >
                    <option value="health">Health</option>
                    <option value="professional">Professional</option>
                    <option value="study">Study</option>
                    <option value="creative">Creative</option>
                    <option value="personal">Personal</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase mb-1">FREQUENCY</label>
                  <select
                    value={frequency}
                    onChange={e => setFrequency(e.target.value)}
                    className="tactical-select w-full text-xs"
                  >
                    <option value="daily">Daily</option>
                    <option value="weekdays">Weekdays</option>
                    <option value="weekly">Weekly</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase mb-1">
                    REST DAYS PER WEEK
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={4}
                    value={restDaysAllowed}
                    onChange={e => setRestDaysAllowed(Number(e.target.value))}
                    className="tactical-input text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase mb-1">
                    XP PER COMPLETION
                  </label>
                  <input
                    type="number"
                    min={5}
                    max={50}
                    value={xpReward}
                    onChange={e => setXpReward(Number(e.target.value))}
                    className="tactical-input text-xs"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="btn-tactical btn-secondary text-xs"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="btn-tactical btn-primary text-xs bg-amber-400 hover:bg-amber-300 text-black font-bold"
                >
                  INITIALIZE HABIT
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
