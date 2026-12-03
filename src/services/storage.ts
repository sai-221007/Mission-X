import { AppState, Mission, Habit, SkillNode, Achievement, Squad, OperativeProfile, XPLedgerEntry } from '../types';

const STORAGE_KEY = 'mission_x_v1_save_data';

export const INITIAL_PROFILE: OperativeProfile = {
  codename: 'VALKYRIE-09',
  callsign: 'Kestrel',
  title: 'Novice Operative',
  level: 1,
  currentXP: 45,
  nextLevelXP: 100,
  totalXP: 45,
  discipline: 'Neural Architecture',
  avatarSeed: 'operative-1',
  themeAccent: 'lime',
  soundEnabled: true,
  reducedMotion: false,
  highContrast: false,
  activeCompanionSkin: 'scout',
  companionMood: 'idle',
  companionEnergy: 85,
  companionLevel: 1,
};

export const INITIAL_MISSIONS: Mission[] = [
  {
    id: 'm-init-01',
    title: 'Initialize Operative Telemetry Uplink',
    description: 'Establish initial synchrony with the Mission X Command Center and inspect your daily objectives.',
    category: 'professional',
    priority: 'high',
    difficulty: 'quick',
    xpReward: 25,
    status: 'in_progress',
    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    estimatedMinutes: 15,
    subtasks: [
      { id: 'st-1', title: 'Review Command Center overview', completed: true },
      { id: 'st-2', title: 'Examine active companion in the chamber', completed: false },
      { id: 'st-3', title: 'Verify daily tactical directives', completed: false },
    ],
    tags: ['onboarding', 'core', 'command'],
    createdAt: Date.now() - 3600000,
    rewardClaimed: false,
  },
  {
    id: 'm-init-02',
    title: 'Calibrate Focus Protocol: 25-Min Deep Work Sprint',
    description: 'Engage in a 25-minute distraction-free Pomodoro session to establish cognitive flow.',
    category: 'study',
    priority: 'critical',
    difficulty: 'standard',
    xpReward: 40,
    status: 'backlog',
    dueDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
    estimatedMinutes: 25,
    subtasks: [
      { id: 'st-4', title: 'Select high-priority milestone', completed: false },
      { id: 'st-5', title: 'Initiate Focus Protocol countdown', completed: false },
      { id: 'st-6', title: 'Complete first uninterrupted focus block', completed: false },
    ],
    tags: ['focus', 'productivity', 'deep-work'],
    createdAt: Date.now() - 7200000,
    rewardClaimed: false,
  },
  {
    id: 'm-init-03',
    title: 'Design Scalable Microservice Architecture Document',
    description: 'Draft the technical specification for distributed event streaming and data persistence.',
    category: 'professional',
    priority: 'high',
    difficulty: 'major',
    xpReward: 65,
    status: 'in_progress',
    dueDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    estimatedMinutes: 60,
    subtasks: [
      { id: 'st-7', title: 'Map data ingestion bottlenecks', completed: true },
      { id: 'st-8', title: 'Specify message queue schemas', completed: false },
      { id: 'st-9', title: 'Define failover recovery protocols', completed: false },
    ],
    tags: ['engineering', 'architecture', 'spec'],
    createdAt: Date.now() - 14400000,
    rewardClaimed: false,
  },
  {
    id: 'm-init-04',
    title: 'Cardiovascular Conditioning: 5km Interval Run',
    description: 'Execute zone-3 aerobic conditioning to reinforce physical resilience and stamina.',
    category: 'health',
    priority: 'medium',
    difficulty: 'standard',
    xpReward: 35,
    status: 'backlog',
    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    estimatedMinutes: 30,
    subtasks: [
      { id: 'st-10', title: 'Dynamic stretch warmup', completed: false },
      { id: 'st-11', title: 'Complete 5km route', completed: false },
      { id: 'st-12', title: 'Record heart rate telemetry', completed: false },
    ],
    tags: ['fitness', 'endurance', 'bio'],
    createdAt: Date.now() - 20000000,
    rewardClaimed: false,
  },
  {
    id: 'm-init-05',
    title: 'Daily Micro-Habit: 20 Pages of Systems Thinking',
    description: 'Review foundational principles of cybernetics, feedback loops, and mental models.',
    category: 'study',
    priority: 'low',
    difficulty: 'quick',
    xpReward: 20,
    status: 'completed',
    completedAt: Date.now() - 10000000,
    dueDate: new Date().toISOString().split('T')[0],
    estimatedMinutes: 20,
    actualMinutes: 18,
    subtasks: [
      { id: 'st-13', title: 'Read chapters 3 & 4', completed: true },
      { id: 'st-14', title: 'Highlight key heuristics', completed: true },
    ],
    tags: ['reading', 'knowledge'],
    createdAt: Date.now() - 40000000,
    rewardClaimed: true,
  }
];

export const INITIAL_HABITS: Habit[] = [
  {
    id: 'h-1',
    title: 'Morning Cognitive Priming & Hydration',
    category: 'health',
    frequency: 'daily',
    streak: 6,
    bestStreak: 14,
    completedDates: [
      new Date(Date.now() - 86400000 * 5).toISOString().split('T')[0],
      new Date(Date.now() - 86400000 * 4).toISOString().split('T')[0],
      new Date(Date.now() - 86400000 * 3).toISOString().split('T')[0],
      new Date(Date.now() - 86400000 * 2).toISOString().split('T')[0],
      new Date(Date.now() - 86400000).toISOString().split('T')[0],
      new Date().toISOString().split('T')[0],
    ],
    restDaysAllowed: 1,
    icon: 'Sun',
    xpReward: 15,
  },
  {
    id: 'h-2',
    title: 'Code Commit or Architecture Review',
    category: 'professional',
    frequency: 'weekdays',
    streak: 4,
    bestStreak: 21,
    completedDates: [
      new Date(Date.now() - 86400000 * 4).toISOString().split('T')[0],
      new Date(Date.now() - 86400000 * 3).toISOString().split('T')[0],
      new Date(Date.now() - 86400000 * 2).toISOString().split('T')[0],
      new Date(Date.now() - 86400000).toISOString().split('T')[0],
    ],
    restDaysAllowed: 2,
    icon: 'Code2',
    xpReward: 20,
  },
  {
    id: 'h-3',
    title: 'Zero Inbox & Task Triage Protocol',
    category: 'personal',
    frequency: 'daily',
    streak: 3,
    bestStreak: 9,
    completedDates: [
      new Date(Date.now() - 86400000 * 2).toISOString().split('T')[0],
      new Date(Date.now() - 86400000).toISOString().split('T')[0],
      new Date().toISOString().split('T')[0],
    ],
    restDaysAllowed: 1,
    icon: 'CheckSquare',
    xpReward: 10,
  },
  {
    id: 'h-4',
    title: 'Strength or Calisthenics Routine',
    category: 'health',
    frequency: 'daily',
    streak: 5,
    bestStreak: 12,
    completedDates: [
      new Date(Date.now() - 86400000 * 4).toISOString().split('T')[0],
      new Date(Date.now() - 86400000 * 3).toISOString().split('T')[0],
      new Date(Date.now() - 86400000 * 2).toISOString().split('T')[0],
      new Date(Date.now() - 86400000).toISOString().split('T')[0],
    ],
    restDaysAllowed: 2,
    icon: 'Activity',
    xpReward: 25,
  }
];

export const INITIAL_SKILLS: SkillNode[] = [
  // Learning
  {
    id: 'sk-learn-1',
    discipline: 'study',
    name: 'Neural Ingestion I',
    description: 'Foundational comprehension and high-speed information synthesis.',
    tier: 1,
    prerequisites: [],
    unlocked: true,
    costXP: 0,
    icon: 'BookOpen',
    buffDescription: '+5% XP on study missions'
  },
  {
    id: 'sk-learn-2',
    discipline: 'study',
    name: 'Deep Research Vanguard',
    description: 'Methodical cross-referencing and technical literature synthesis.',
    tier: 2,
    prerequisites: ['sk-learn-1'],
    unlocked: false,
    costXP: 80,
    icon: 'Layers',
    buffDescription: 'Unlock AI mission multi-tier decomposition'
  },
  {
    id: 'sk-learn-3',
    discipline: 'study',
    name: 'Synthetic Memory Palace',
    description: 'Algorithmic retention and spaced repetition mastery.',
    tier: 3,
    prerequisites: ['sk-learn-2'],
    unlocked: false,
    costXP: 180,
    icon: 'Cpu',
    buffDescription: 'Habit streaks require 50% fewer recovery days'
  },

  // Professional / Career
  {
    id: 'sk-pro-1',
    discipline: 'professional',
    name: 'Rapid Prototyping',
    description: 'Transforming technical specifications into functional code rapidly.',
    tier: 1,
    prerequisites: [],
    unlocked: true,
    costXP: 0,
    icon: 'Terminal',
    buffDescription: '+10 XP on completed engineering missions'
  },
  {
    id: 'sk-pro-2',
    discipline: 'professional',
    name: 'System Architecture',
    description: 'Designing fault-tolerant, scalable, multi-tenant digital systems.',
    tier: 2,
    prerequisites: ['sk-pro-1'],
    unlocked: false,
    costXP: 100,
    icon: 'Box',
    buffDescription: 'Unlocks advanced Kanban telemetry filters'
  },
  {
    id: 'sk-pro-3',
    discipline: 'professional',
    name: 'Strategic Execution',
    description: 'Elite delegation, deadline forecasting, and velocity optimization.',
    tier: 3,
    prerequisites: ['sk-pro-2'],
    unlocked: false,
    costXP: 220,
    icon: 'Zap',
    buffDescription: '+20% XP bonus on major priority tasks'
  },

  // Health / Physical
  {
    id: 'sk-health-1',
    discipline: 'health',
    name: 'Circadian Optimization',
    description: 'Harmonizing sleep-wake cycles with biological performance peaks.',
    tier: 1,
    prerequisites: [],
    unlocked: true,
    costXP: 0,
    icon: 'Heart',
    buffDescription: 'Focus timer energy drain reduced by 15%'
  },
  {
    id: 'sk-health-2',
    discipline: 'health',
    name: 'Endurance Protocol',
    description: 'Consistent cardiovascular stamina under extended cognitive workloads.',
    tier: 2,
    prerequisites: ['sk-health-1'],
    unlocked: false,
    costXP: 90,
    icon: 'Flame',
    buffDescription: '+15 XP on daily physical conditioning habits'
  },

  // Creative & Expression
  {
    id: 'sk-creat-1',
    discipline: 'creative',
    name: 'Visual Synthesis',
    description: 'Creating high-fidelity UI aesthetics, 3D forms, and artistic assets.',
    tier: 1,
    prerequisites: [],
    unlocked: true,
    costXP: 0,
    icon: 'Palette',
    buffDescription: 'Unlocks companion custom shader pulse frequencies'
  },
  {
    id: 'sk-creat-2',
    discipline: 'creative',
    name: 'World Building',
    description: 'Constructing immersive narrative and conceptual frameworks.',
    tier: 2,
    prerequisites: ['sk-creat-1'],
    unlocked: false,
    costXP: 110,
    icon: 'Compass',
    buffDescription: 'Unlocks exclusive Obsidian Bronze UI theme'
  }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-first-mission',
    title: 'First Contact',
    description: 'Successfully complete your initial classified mission.',
    icon: 'Target',
    category: 'missions',
    rarity: 'common',
    unlocked: true,
    unlockedAt: Date.now() - 10000000,
    progress: 1,
    maxProgress: 1,
    xpReward: 25,
  },
  {
    id: 'ach-five-missions',
    title: 'Field Operative',
    description: 'Execute 5 tactical missions across any discipline.',
    icon: 'Crosshair',
    category: 'missions',
    rarity: 'rare',
    unlocked: false,
    progress: 1,
    maxProgress: 5,
    xpReward: 50,
  },
  {
    id: 'ach-first-focus',
    title: 'Zen Overdrive',
    description: 'Complete your first verified 25-minute Focus Protocol.',
    icon: 'Clock',
    category: 'focus',
    rarity: 'common',
    unlocked: false,
    progress: 0,
    maxProgress: 1,
    xpReward: 30,
  },
  {
    id: 'ach-century-club',
    title: 'Quantum Centurion',
    description: 'Accumulate over 100 total experience points.',
    icon: 'Award',
    category: 'special',
    rarity: 'rare',
    unlocked: false,
    progress: 45,
    maxProgress: 100,
    xpReward: 50,
  },
  {
    id: 'ach-seven-streak',
    title: 'Unyielding Cadence',
    description: 'Maintain an uninterrupted 7-day streak on any recurring habit.',
    icon: 'Flame',
    category: 'habits',
    rarity: 'epic',
    unlocked: false,
    progress: 6,
    maxProgress: 7,
    xpReward: 75,
  },
  {
    id: 'ach-companion-bond',
    title: 'Cybernetic Resonance',
    description: 'Evolve your companion to Sentinel Prime or feed data core 10 times.',
    icon: 'Bot',
    category: 'companion',
    rarity: 'epic',
    unlocked: false,
    progress: 3,
    maxProgress: 10,
    xpReward: 100,
  },
  {
    id: 'ach-legend',
    title: 'Apex Vanguard',
    description: 'Attain Level 10 and unlock at least 5 skill tree nodes.',
    icon: 'Crown',
    category: 'special',
    rarity: 'legendary',
    unlocked: false,
    progress: 1,
    maxProgress: 10,
    xpReward: 250,
  }
];

export const INITIAL_SQUAD: Squad = {
  id: 'sq-alpha',
  name: 'Cyber Vanguards',
  tag: 'CV-01',
  motto: 'Execution is the only currency.',
  level: 4,
  targetXP: 2500,
  currentXP: 1820,
  members: [
    {
      id: 'sm-1',
      codename: 'VALKYRIE-09',
      avatar: 'V',
      level: 1,
      role: 'Operative',
      weeklyXP: 45,
      status: 'online',
    },
    {
      id: 'sm-2',
      codename: 'NEXUS-GHOST',
      avatar: 'N',
      level: 7,
      role: 'Leader',
      weeklyXP: 480,
      status: 'in_mission',
    },
    {
      id: 'sm-3',
      codename: 'AURA-CHRONOS',
      avatar: 'A',
      level: 5,
      role: 'Specialist',
      weeklyXP: 320,
      status: 'online',
    },
    {
      id: 'sm-4',
      codename: 'CIPHER-BLADE',
      avatar: 'C',
      level: 4,
      role: 'Vanguard',
      weeklyXP: 210,
      status: 'offline',
    }
  ],
  activeChallenge: {
    title: 'Operation Ironclad Focus',
    description: 'Log 50 cumulative focus hours across all squad operatives this week.',
    progress: 36.5,
    goal: 50,
    deadline: 'In 3 days',
  }
};

export const INITIAL_STATE: AppState = {
  profile: INITIAL_PROFILE,
  missions: INITIAL_MISSIONS,
  habits: INITIAL_HABITS,
  skills: INITIAL_SKILLS,
  achievements: INITIAL_ACHIEVEMENTS,
  focusSessions: [
    {
      id: 'fs-1',
      missionId: 'm-init-05',
      missionTitle: 'Daily Micro-Habit: 20 Pages of Systems Thinking',
      durationMinutes: 20,
      completedAt: Date.now() - 10000000,
      xpAwarded: 15,
      type: 'focus',
    }
  ],
  squad: INITIAL_SQUAD,
  xpLedger: [
    {
      id: 'xpl-1',
      sourceType: 'mission',
      sourceId: 'm-init-05',
      xpAmount: 20,
      timestamp: Date.now() - 10000000,
      note: 'Completed mission: Daily Micro-Habit: 20 Pages of Systems Thinking'
    },
    {
      id: 'xpl-2',
      sourceType: 'focus',
      sourceId: 'fs-1',
      xpAmount: 15,
      timestamp: Date.now() - 10000000,
      note: 'Focus session completed (20 mins)'
    },
    {
      id: 'xpl-3',
      sourceType: 'achievement',
      sourceId: 'ach-first-mission',
      xpAmount: 10,
      timestamp: Date.now() - 10000000,
      note: 'Achievement unlocked: First Contact'
    }
  ],
  lastActiveDate: new Date().toISOString().split('T')[0],
};

// Storage Management
export function loadState(): AppState {
  if (typeof window === 'undefined') return INITIAL_STATE;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      profile: { ...INITIAL_PROFILE, ...(parsed.profile || {}) },
      missions: parsed.missions || INITIAL_MISSIONS,
      habits: parsed.habits || INITIAL_HABITS,
      skills: parsed.skills || INITIAL_SKILLS,
      achievements: parsed.achievements || INITIAL_ACHIEVEMENTS,
      focusSessions: parsed.focusSessions || [],
      squad: parsed.squad || INITIAL_SQUAD,
      xpLedger: parsed.xpLedger || [],
      lastActiveDate: parsed.lastActiveDate || new Date().toISOString().split('T')[0],
    };
  } catch {
    return INITIAL_STATE;
  }
}

export function saveState(state: AppState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save state to localStorage', e);
  }
}

// XP & Level Calculation Heuristics
export function calculateLevel(totalXP: number): { level: number; currentXP: number; nextLevelXP: number; rankTitle: string } {
  // Configurable progression curve:
  // Level 1: 0-99 XP
  // Level 2: 100-249 XP (+150)
  // Level 3: 250-449 XP (+200)
  // Level 4: 450-699 XP (+250)
  // etc. Base 100 with incremental scaling
  let level = 1;
  let accumulatedXP = 0;
  let nextThreshold = 100;

  while (totalXP >= accumulatedXP + nextThreshold) {
    accumulatedXP += nextThreshold;
    level++;
    nextThreshold = 100 + (level - 1) * 50;
  }

  const currentLevelXP = totalXP - accumulatedXP;

  let rankTitle = 'Recruit';
  if (level >= 25) rankTitle = 'Legend Operative';
  else if (level >= 20) rankTitle = 'Elite Operator';
  else if (level >= 15) rankTitle = 'Vanguard Commander';
  else if (level >= 10) rankTitle = 'Master Specialist';
  else if (level >= 5) rankTitle = 'Field Agent';

  return {
    level,
    currentXP: currentLevelXP,
    nextLevelXP: nextThreshold,
    rankTitle
  };
}

export function exportBackup(state: AppState): string {
  return JSON.stringify(state, null, 2);
}

export function importBackup(jsonString: string): AppState | null {
  try {
    const data = JSON.parse(jsonString);
    if (!data.profile || !Array.isArray(data.missions)) {
      throw new Error('Invalid Mission X backup format');
    }
    return data as AppState;
  } catch {
    return null;
  }
}
