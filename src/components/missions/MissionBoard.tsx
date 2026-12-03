import React, { useState, useMemo } from 'react';
import { Mission, Category, Priority, Difficulty, MissionStatus } from '../../types';
import { sound } from '../../services/audio';
import {
  Target,
  LayoutGrid,
  List,
  Calendar,
  Search,
  Filter,
  Plus,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowUpDown,
  Tag,
  ChevronRight,
  MoreVertical,
  RotateCcw
} from 'lucide-react';

interface MissionBoardProps {
  missions: Mission[];
  onComplete: (missionId: string) => void;
  onReopen: (missionId: string) => void;
  onDelete: (missionId: string) => void;
  onSelectMission: (mission: Mission) => void;
  onOpenCreate: () => void;
  onStatusChange: (missionId: string, newStatus: MissionStatus) => void;
}

type ViewMode = 'kanban' | 'list' | 'calendar';

export const MissionBoard: React.FC<MissionBoardProps> = ({
  missions,
  onComplete,
  onReopen,
  onDelete,
  onSelectMission,
  onOpenCreate,
  onStatusChange,
}) => {
  const [viewMode, setViewMode] = useState<ViewMode>('kanban');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [selectedPriority, setSelectedPriority] = useState<Priority | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'all'>('all');
  const [sortBy, setSortBy] = useState<'dueDate' | 'xp' | 'priority' | 'createdAt'>('dueDate');

  // Filter and sort missions
  const filteredMissions = useMemo(() => {
    return missions.filter(m => {
      if (m.status === 'archived') return false;

      // Search matching title, description, or tags
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = m.title.toLowerCase().includes(q);
        const matchesDesc = m.description.toLowerCase().includes(q);
        const matchesTags = m.tags.some(t => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesDesc && !matchesTags) return false;
      }

      // Category filter
      if (selectedCategory !== 'all' && m.category !== selectedCategory) return false;

      // Priority filter
      if (selectedPriority !== 'all' && m.priority !== selectedPriority) return false;

      // Difficulty filter
      if (selectedDifficulty !== 'all' && m.difficulty !== selectedDifficulty) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'dueDate') {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      }
      if (sortBy === 'xp') {
        return b.xpReward - a.xpReward;
      }
      if (sortBy === 'priority') {
        const rank = { critical: 4, high: 3, medium: 2, low: 1 };
        return rank[b.priority] - rank[a.priority];
      }
      return b.createdAt - a.createdAt;
    });
  }, [missions, searchQuery, selectedCategory, selectedPriority, selectedDifficulty, sortBy]);

  // Kanban Columns
  const kanbanColumns: { id: MissionStatus; title: string; color: string }[] = [
    { id: 'backlog', title: 'BACKLOG // QUEUED', color: '#64748b' },
    { id: 'in_progress', title: 'IN FLIGHT // ACTIVE', color: '#38bdf8' },
    { id: 'review', title: 'VERIFICATION // TRIAGE', color: '#f59e0b' },
    { id: 'completed', title: 'CLEARED // ARCHIVE', color: '#00ff88' },
  ];

  const handleQuickAdvance = (mission: Mission, e: React.MouseEvent) => {
    e.stopPropagation();
    sound.playClick();
    if (mission.status === 'backlog') onStatusChange(mission.id, 'in_progress');
    else if (mission.status === 'in_progress') onStatusChange(mission.id, 'review');
    else if (mission.status === 'review') {
      sound.playMissionComplete();
      onComplete(mission.id);
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn pb-12">
      {/* Board Header & Controls */}
      <div className="tactical-panel p-5 bg-slate-950/80 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="status-dot bg-orange-500" />
            <h1 className="text-xl font-display font-black text-white tracking-wider flex items-center gap-2">
              <Target className="w-5 h-5 text-orange-400" />
              CLASSIFIED MISSION BOARD
            </h1>
          </div>
          <p className="text-xs font-mono text-slate-400 mt-0.5">
            TACTICAL DISPATCH // {filteredMissions.length} ACTIVE DIRECTIVES MONITORED
          </p>
        </div>

        {/* View Mode Switcher & Create Button */}
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-1">
            <button
              onClick={() => setViewMode('kanban')}
              className={`p-1.5 rounded text-xs font-mono flex items-center gap-1.5 transition-colors ${
                viewMode === 'kanban' ? 'bg-slate-800 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Kanban Board View"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">KANBAN</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded text-xs font-mono flex items-center gap-1.5 transition-colors ${
                viewMode === 'list' ? 'bg-slate-800 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Tactical List View"
            >
              <List className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">LIST</span>
            </button>
            <button
              onClick={() => setViewMode('calendar')}
              className={`p-1.5 rounded text-xs font-mono flex items-center gap-1.5 transition-colors ${
                viewMode === 'calendar' ? 'bg-slate-800 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Tactical Calendar Schedule"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">CALENDAR</span>
            </button>
          </div>

          <button
            onClick={onOpenCreate}
            className="btn-tactical btn-primary text-xs flex items-center gap-1.5 py-2 shadow-[0_0_15px_rgba(0,255,136,0.25)]"
          >
            <Plus className="w-3.5 h-3.5" /> NEW MISSION
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
        {/* Search Input */}
        <div className="relative md:col-span-2">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3 pointer-events-none" />
          <input
            type="text"
            placeholder="Search objectives, directives, #tags..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="tactical-input pl-9 text-xs"
          />
        </div>

        {/* Category Filter */}
        <div>
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value as Category | 'all')}
            className="tactical-select w-full text-xs"
          >
            <option value="all">All Sectors / Categories</option>
            <option value="professional">Professional</option>
            <option value="study">Study</option>
            <option value="health">Health</option>
            <option value="creative">Creative</option>
            <option value="personal">Personal</option>
          </select>
        </div>

        {/* Priority Filter */}
        <div>
          <select
            value={selectedPriority}
            onChange={e => setSelectedPriority(e.target.value as Priority | 'all')}
            className="tactical-select w-full text-xs"
          >
            <option value="all">All Priorities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        {/* Sorting Dropdown */}
        <div>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as any)}
            className="tactical-select w-full text-xs"
          >
            <option value="dueDate">Sort: Due Date</option>
            <option value="xp">Sort: XP Yield</option>
            <option value="priority">Sort: Priority</option>
            <option value="createdAt">Sort: Created Date</option>
          </select>
        </div>
      </div>

      {/* VIEW 1: KANBAN BOARD */}
      {viewMode === 'kanban' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-start">
          {kanbanColumns.map(col => {
            const colMissions = filteredMissions.filter(m => m.status === col.id);
            return (
              <div
                key={col.id}
                className="tactical-panel bg-slate-950/70 border border-slate-800/80 rounded-xl p-3 flex flex-col min-h-[500px]"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800/80 px-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: col.color }}
                    />
                    <h3 className="font-display text-xs font-bold text-slate-200 tracking-wider">
                      {col.title}
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800 font-bold">
                    {colMissions.length}
                  </span>
                </div>

                {/* Cards Container */}
                <div className="space-y-3 flex-1 overflow-y-auto">
                  {colMissions.map(m => (
                    <div
                      key={m.id}
                      onClick={() => onSelectMission(m)}
                      className="tactical-panel p-3.5 bg-slate-900/70 border border-slate-800 hover:border-slate-700 cursor-pointer space-y-2.5 transition-all group"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className={`badge-tag badge-priority-${m.priority}`}>
                          {m.priority}
                        </span>
                        <span className="text-xs font-mono font-bold text-emerald-400">
                          +{m.xpReward} XP
                        </span>
                      </div>

                      <h4 className="text-xs font-semibold text-slate-100 group-hover:text-emerald-400 transition-colors line-clamp-2">
                        {m.title}
                      </h4>

                      {/* Subtasks snippet */}
                      {m.subtasks.length > 0 && (
                        <div className="text-[10px] font-mono text-slate-400 flex items-center justify-between">
                          <span>Checklist</span>
                          <span>
                            {m.subtasks.filter(s => s.completed).length} / {m.subtasks.length}
                          </span>
                        </div>
                      )}

                      {/* Bottom row: category and due date */}
                      <div className="flex items-center justify-between pt-1 border-t border-slate-800/60 text-[10px] font-mono text-slate-500">
                        <span className="capitalize">{m.category}</span>
                        {m.dueDate ? (
                          <span className="flex items-center gap-1 text-slate-400">
                            <Clock className="w-3 h-3 text-amber-400" />
                            {m.dueDate}
                          </span>
                        ) : (
                          <span>{m.estimatedMinutes}m est.</span>
                        )}
                      </div>

                      {/* Quick Move Button */}
                      {m.status !== 'completed' && (
                        <button
                          onClick={e => handleQuickAdvance(m, e)}
                          className="w-full mt-1 py-1 rounded bg-slate-800/60 hover:bg-slate-800 text-[10px] font-mono text-slate-300 flex items-center justify-center gap-1 transition-colors"
                        >
                          {m.status === 'backlog' && 'START MISSION →'}
                          {m.status === 'in_progress' && 'MOVE TO REVIEW →'}
                          {m.status === 'review' && 'COMPLETE & CLAIM XP →'}
                        </button>
                      )}
                    </div>
                  ))}

                  {colMissions.length === 0 && (
                    <div className="h-32 flex items-center justify-center text-center text-xs font-mono text-slate-600 border border-dashed border-slate-800/80 rounded-lg">
                      SECTOR EMPTY
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW 2: LIST VIEW */}
      {viewMode === 'list' && (
        <div className="tactical-panel bg-slate-950/70 border border-slate-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900/80 border-b border-slate-800 text-[11px] font-mono text-slate-400 uppercase">
                <tr>
                  <th className="p-3 w-10">Done</th>
                  <th className="p-3">Mission Objective</th>
                  <th className="p-3">Sector</th>
                  <th className="p-3">Priority</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Due Date</th>
                  <th className="p-3">XP Reward</th>
                  <th className="p-3 w-10">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredMissions.map(m => (
                  <tr
                    key={m.id}
                    onClick={() => onSelectMission(m)}
                    className="hover:bg-slate-900/40 cursor-pointer transition-colors"
                  >
                    <td className="p-3" onClick={e => e.stopPropagation()}>
                      {m.status === 'completed' ? (
                        <button
                          onClick={() => onReopen(m.id)}
                          className="w-5 h-5 rounded border border-emerald-500 bg-emerald-950/40 text-emerald-400 flex items-center justify-center"
                          title="Reopen mission"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            sound.playMissionComplete();
                            onComplete(m.id);
                          }}
                          className="w-5 h-5 rounded border border-slate-600 hover:border-emerald-400 flex items-center justify-center text-transparent hover:text-emerald-400"
                          title="Complete mission"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </td>
                    <td className="p-3">
                      <div className={`font-semibold text-slate-100 ${m.status === 'completed' ? 'line-through text-slate-500' : ''}`}>
                        {m.title}
                      </div>
                      <div className="text-[10px] font-mono text-slate-500 line-clamp-1">{m.description}</div>
                    </td>
                    <td className="p-3 capitalize font-mono text-slate-400">{m.category}</td>
                    <td className="p-3">
                      <span className={`badge-tag badge-priority-${m.priority}`}>{m.priority}</span>
                    </td>
                    <td className="p-3">
                      <span className="font-mono text-xs text-slate-300 uppercase">{m.status}</span>
                    </td>
                    <td className="p-3 font-mono text-slate-400">{m.dueDate || '—'}</td>
                    <td className="p-3 font-mono font-bold text-emerald-400">+{m.xpReward} XP</td>
                    <td className="p-3 text-right">
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 3: CALENDAR VIEW */}
      {viewMode === 'calendar' && (
        <div className="tactical-panel p-5 bg-slate-950/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-white tracking-wider">
              OPERATIONAL TIMELINE & COMMITMENTS
            </h3>
            <span className="text-xs font-mono text-slate-400">NEXT 14 DAYS HORIZON</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
            {Array.from({ length: 14 }, (_, i) => {
              const d = new Date();
              d.setDate(d.getDate() + i);
              const dateStr = d.toISOString().split('T')[0];
              const dayMissions = filteredMissions.filter(m => m.dueDate === dateStr);
              const isToday = i === 0;

              return (
                <div
                  key={i}
                  className={`p-3 rounded-lg border min-h-[120px] flex flex-col justify-between ${
                    isToday
                      ? 'bg-emerald-950/20 border-emerald-500/50'
                      : 'bg-slate-900/50 border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between pb-1 border-b border-slate-800/60">
                    <span className="text-xs font-mono font-bold text-slate-300">
                      {d.toLocaleDateString('en-US', { weekday: 'short', month: 'numeric', day: 'numeric' })}
                    </span>
                    {isToday && (
                      <span className="text-[9px] font-mono px-1 rounded bg-emerald-400 text-black font-extrabold">
                        TODAY
                      </span>
                    )}
                  </div>

                  <div className="space-y-1.5 py-1.5 flex-1">
                    {dayMissions.map(m => (
                      <div
                        key={m.id}
                        onClick={() => onSelectMission(m)}
                        className="p-1.5 rounded bg-slate-950 border border-slate-800 hover:border-slate-700 text-[10px] cursor-pointer"
                      >
                        <div className="text-slate-200 truncate font-semibold">{m.title}</div>
                        <div className="text-emerald-400 font-mono">+{m.xpReward} XP</div>
                      </div>
                    ))}
                    {dayMissions.length === 0 && (
                      <span className="text-[10px] font-mono text-slate-600 block pt-2">No deadlines</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
