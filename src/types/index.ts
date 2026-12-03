export type Sector = 
  | 'command' 
  | 'missions' 
  | 'generator' 
  | 'companion' 
  | 'focus' 
  | 'skills' 
  | 'habits' 
  | 'analytics' 
  | 'achievements' 
  | 'squads' 
  | 'settings';

export type Category = 'personal' | 'professional' | 'study' | 'creative' | 'health';
export type Priority = 'low' | 'medium' | 'high' | 'critical';
export type Difficulty = 'quick' | 'standard' | 'major' | 'legendary';
export type MissionStatus = 'backlog' | 'in_progress' | 'review' | 'completed' | 'archived';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  category: Category;
  priority: Priority;
  difficulty: Difficulty;
  xpReward: number;
  status: MissionStatus;
  dueDate?: string;
  estimatedMinutes: number;
  actualMinutes?: number;
  subtasks: Subtask[];
  tags: string[];
  createdAt: number;
  completedAt?: number;
  rewardClaimed: boolean;
  recurring?: 'none' | 'daily' | 'weekly';
}

export type CompanionSkin = 'scout' | 'sentinel' | 'apex';
export type CompanionMood = 'idle' | 'happy' | 'focus' | 'scanning';

export interface OperativeProfile {
  codename: string;
  callsign: string;
  title: string;
  level: number;
  currentXP: number;
  nextLevelXP: number;
  totalXP: number;
  discipline: string;
  avatarSeed: string;
  themeAccent: 'lime' | 'cyan' | 'amber' | 'violet' | 'rose';
  soundEnabled: boolean;
  reducedMotion: boolean;
  highContrast: boolean;
  activeCompanionSkin: CompanionSkin;
  companionMood: CompanionMood;
  companionEnergy: number; // 0 - 100
  companionLevel: number;
}

export interface FocusSession {
  id: string;
  missionId?: string;
  missionTitle?: string;
  durationMinutes: number;
  completedAt: number;
  xpAwarded: number;
  type: 'focus' | 'short_break' | 'long_break';
}

export interface Habit {
  id: string;
  title: string;
  category: Category;
  frequency: 'daily' | 'weekdays' | 'weekly';
  streak: number;
  bestStreak: number;
  completedDates: string[]; // YYYY-MM-DD
  restDaysAllowed: number;
  icon: string;
  xpReward: number;
}

export interface SkillNode {
  id: string;
  discipline: Category | 'leadership';
  name: string;
  description: string;
  tier: 1 | 2 | 3 | 4;
  prerequisites: string[]; // IDs
  unlocked: boolean;
  costXP: number;
  icon: string;
  buffDescription: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'missions' | 'focus' | 'habits' | 'companion' | 'special';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  unlocked: boolean;
  unlockedAt?: number;
  progress: number;
  maxProgress: number;
  xpReward: number;
}

export interface SquadMember {
  id: string;
  codename: string;
  avatar: string;
  level: number;
  role: 'Leader' | 'Vanguard' | 'Specialist' | 'Operative';
  weeklyXP: number;
  status: 'online' | 'in_mission' | 'offline';
}

export interface Squad {
  id: string;
  name: string;
  tag: string;
  motto: string;
  level: number;
  members: SquadMember[];
  targetXP: number;
  currentXP: number;
  activeChallenge: {
    title: string;
    description: string;
    progress: number;
    goal: number;
    deadline: string;
  };
}

export interface XPLedgerEntry {
  id: string;
  sourceType: 'mission' | 'focus' | 'habit' | 'achievement' | 'skill';
  sourceId: string;
  xpAmount: number;
  timestamp: number;
  note: string;
}

export interface AppState {
  profile: OperativeProfile;
  missions: Mission[];
  habits: Habit[];
  skills: SkillNode[];
  achievements: Achievement[];
  focusSessions: FocusSession[];
  squad: Squad;
  xpLedger: XPLedgerEntry[];
  lastActiveDate: string;
}
