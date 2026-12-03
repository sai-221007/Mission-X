import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/common/Navbar';
import { Sidebar } from './components/common/Sidebar';
import { LevelUpModal } from './components/common/LevelUpModal';
import { ShortcutModal } from './components/common/ShortcutModal';

import { CommandCenter } from './components/dashboard/CommandCenter';
import { MissionBoard } from './components/missions/MissionBoard';
import { MissionBriefingModal } from './components/missions/MissionBriefingModal';
import { MissionCreateModal } from './components/missions/MissionCreateModal';
import { MissionStrategist } from './components/generator/MissionStrategist';
import { CompanionChamber } from './components/companion/CompanionChamber';
import { FocusProtocol } from './components/focus/FocusProtocol';
import { HabitMatrix } from './components/habits/HabitMatrix';
import { SkillTrees } from './components/skills/SkillTrees';
import { AnalyticsTelemetry } from './components/analytics/AnalyticsTelemetry';
import { AchievementsMedals } from './components/achievements/AchievementsMedals';
import { SocialSquads } from './components/squads/SocialSquads';
import { SettingsProfile } from './components/settings/SettingsProfile';
import { AuthPortal } from './components/auth/AuthPortal';
import { ThreeUIBackground } from './components/common/ThreeUIBackground';

import { loadState, saveState, calculateLevel, INITIAL_STATE } from './services/storage';
import { sound } from './services/audio';

import {
  Sparkles,
  Bot,
  Zap,
  Plus,
  Award,
  ChevronRight,
  Menu,
  X,
  Radio,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.warn('Tactical Sector warning caught by ErrorBoundary:', error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-6 rounded-xl bg-slate-950 border border-rose-500/50 text-slate-200">
          <div className="flex items-center gap-3 text-rose-400 mb-2 font-display font-bold">
            <AlertCircle className="w-5 h-5" />
            <span>SECTOR ANOMALY DETECTED // AUTO-RECOVERY ACTIVE</span>
          </div>
          <p className="text-xs font-mono text-slate-400 mb-4">
            A rendering boundary caught an unhandled issue. Other tactical sectors remain operational.
          </p>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="btn-tactical btn-secondary text-xs px-3 py-1.5"
          >
            RE-ENGAGE SECTOR TELEMETRY
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [state, setState] = useState(() => loadState());
  const [currentSector, setCurrentSector] = useState('command');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCreateMissionOpen, setIsCreateMissionOpen] = useState(false);
  const [selectedMission, setSelectedMission] = useState(null);
  const [levelUpData, setLevelUpData] = useState(null);
  const [isShortcutModalOpen, setIsShortcutModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [authUser, setAuthUser] = useState(() => {
    // Direct link visits always land on the Register / Enlistment page first unless explicitly authenticated in active session
    try {
      const sessionActive = sessionStorage.getItem('mission_x_session_active');
      if (sessionActive === 'true') {
        const saved = localStorage.getItem('mission_x_auth_user');
        return saved ? JSON.parse(saved) : null;
      }
      return null;
    } catch (e) {
      return null;
    }
  });

  const handleAuthenticate = useCallback((userData) => {
    setAuthUser(userData);
    try {
      sessionStorage.setItem('mission_x_session_active', 'true');
      localStorage.setItem('mission_x_auth_user', JSON.stringify(userData));
    } catch (e) {
      console.warn('Storage warning:', e);
    }

    if (userData) {
      setState(prev => ({
        ...prev,
        profile: {
          ...prev.profile,
          callsign: userData.callsign || prev.profile.callsign,
          codename: userData.codename || prev.profile.codename,
          discipline: userData.discipline || prev.profile.discipline,
          avatarUrl: userData.avatarUrl || prev.profile.avatarUrl
        },
        companion: userData.companionChassis ? {
          ...prev.companion,
          name: userData.companionChassis.name || prev.companion.name,
          archetype: userData.companionChassis.archetype || prev.companion.archetype,
          role: userData.companionChassis.role || prev.companion.role
        } : prev.companion
      }));
    }

    sound.playLevelUp();
    setToastMessage({
      id: Date.now(),
      type: 'success',
      msg: `Terminal Access Granted // Operative ${userData?.callsign || 'Commander'} Linked`
    });
  }, []);

  const handleSignOut = useCallback(() => {
    sound.playClick();
    setAuthUser(null);
    try {
      sessionStorage.removeItem('mission_x_session_active');
      localStorage.removeItem('mission_x_auth_user');
    } catch (e) {}
    setToastMessage({
      id: Date.now(),
      type: 'info',
      msg: 'Operative Terminal Locked. Session terminated.'
    });
  }, []);

  // Synchronize state with persistent storage on updates
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Apply theme accent & accessibility mode classes on html/body
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    // Remove existing theme classes
    ['theme-lime', 'theme-cyan', 'theme-amber', 'theme-violet', 'theme-rose'].forEach(t => {
      body.classList.remove(t);
    });

    const accent = state.profile?.themeAccent || 'lime';
    body.classList.add(`theme-${accent}`);

    if (state.profile?.highContrast) {
      body.classList.add('high-contrast');
    } else {
      body.classList.remove('high-contrast');
    }

    if (state.profile?.reducedMotion) {
      body.classList.add('reduced-motion');
    } else {
      body.classList.remove('reduced-motion');
    }

    // Sync sound engine mute setting
    sound.setEnabled(Boolean(state.profile?.soundEnabled));
  }, [state.profile]);

  // Display transient HUD toast
  const showToast = useCallback((msg, type = 'success') => {
    setToastMessage({ msg, type, id: Date.now() });
    setTimeout(() => {
      setToastMessage(prev => (prev?.msg === msg ? null : prev));
    }, 3500);
  }, []);

  // Keyboard Shortcuts Handler
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ignore if typing inside input, textarea, or contentEditable
      const target = e.target;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        return;
      }

      if (e.key === 'Escape') {
        setIsCreateMissionOpen(false);
        setSelectedMission(null);
        setLevelUpData(null);
        setIsShortcutModalOpen(false);
        setIsMobileMenuOpen(false);
        return;
      }

      if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        sound.playClick();
        setIsCreateMissionOpen(true);
      } else if (e.key === '?') {
        e.preventDefault();
        sound.playClick();
        setIsShortcutModalOpen(prev => !prev);
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        const nextState = !state.profile?.soundEnabled;
        sound.setEnabled(nextState);
        setState(prev => ({
          ...prev,
          profile: { ...prev.profile, soundEnabled: nextState }
        }));
        showToast(`Synthetic Audio ${nextState ? 'ONLINE' : 'MUTED'}`, 'info');
      } else if (e.key >= '1' && e.key <= '9') {
        const sectorMap = {
          '1': 'command',
          '2': 'missions',
          '3': 'generator',
          '4': 'companion',
          '5': 'focus',
          '6': 'habits',
          '7': 'skills',
          '8': 'analytics',
          '9': 'achievements',
        };
        const targetSector = sectorMap[e.key];
        if (targetSector) {
          e.preventDefault();
          sound.playClick();
          setCurrentSector(targetSector);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state.profile?.soundEnabled, showToast]);

  // Sector Navigation
  const handleNavigate = (sector) => {
    sound.playClick();
    setCurrentSector(sector);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Check achievements deterministically
  const evaluateAchievements = (currentState, eventType, eventData) => {
    let updatedAchievements = [...(currentState.achievements || [])];
    let newUnlockedXP = 0;

    const completedMissionsCount = currentState.missions.filter(m => m.status === 'completed').length;
    const bestStreak = currentState.habits.reduce((max, h) => Math.max(max, h.streak || 0), 0);

    updatedAchievements = updatedAchievements.map(ach => {
      if (ach.unlocked) return ach;
      let shouldUnlock = false;

      if (ach.id === 'ach-first-mission' && completedMissionsCount >= 1) {
        shouldUnlock = true;
      } else if (ach.id === 'ach-five-missions' && completedMissionsCount >= 5) {
        shouldUnlock = true;
      } else if (ach.id === 'ach-ten-missions' && completedMissionsCount >= 10) {
        shouldUnlock = true;
      } else if (ach.id === 'ach-hundred-xp' && currentState.profile.totalXP >= 100) {
        shouldUnlock = true;
      } else if (ach.id === 'ach-deep-focus' && eventType === 'focus_complete') {
        shouldUnlock = true;
      } else if (ach.id === 'ach-habit-streak' && bestStreak >= 3) {
        shouldUnlock = true;
      } else if (ach.id === 'ach-skill-unlocked' && eventType === 'skill_unlocked') {
        shouldUnlock = true;
      } else if (ach.id === 'ach-companion-bond' && currentState.profile.companionLevel >= 2) {
        shouldUnlock = true;
      }

      if (shouldUnlock) {
        showToast(`ACHIEVEMENT UNLOCKED: ${ach.title} (+${ach.xpReward} XP)`, 'achievement');
        newUnlockedXP += ach.xpReward;
        return {
          ...ach,
          unlocked: true,
          unlockedAt: Date.now(),
        };
      }
      return ach;
    });

    return { updatedAchievements, newUnlockedXP };
  };

  // Anti-Exploit Mission Completion & XP Ledger Update
  const handleCompleteMission = (missionId) => {
    const mission = state.missions.find(m => m.id === missionId);
    if (!mission || mission.status === 'completed') return;

    // Check anti-exploit rule: award XP only once per mission
    const alreadyRewarded = Boolean(mission.rewardClaimed);
    const xpToAdd = alreadyRewarded ? 0 : (mission.xpReward || 25);

    const oldTotalXP = state.profile.totalXP || 0;
    const newTotalXP = oldTotalXP + xpToAdd;

    // Calculate level progression
    const levelCalc = calculateLevel(newTotalXP);
    const hasLeveledUp = levelCalc.level > (state.profile.level || 1);

    // Prepare updated mission record
    const updatedMissions = state.missions.map(m =>
      m.id === missionId
        ? {
            ...m,
            status: 'completed',
            completedAt: Date.now(),
            rewardClaimed: true,
            subtasks: m.subtasks?.map(st => ({ ...st, completed: true })) || [],
          }
        : m
    );

    // Ledger entry
    const newLedgerEntry = xpToAdd > 0 ? {
      id: `xpl-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      sourceType: 'mission',
      sourceId: mission.id,
      xpAmount: xpToAdd,
      timestamp: Date.now(),
      note: `Completed mission: ${mission.title}`
    } : null;

    const updatedLedger = newLedgerEntry ? [newLedgerEntry, ...(state.xpLedger || [])] : (state.xpLedger || []);

    // Companion reaction: boost energy & trigger celebration mood
    const newEnergy = Math.min(100, (state.profile.companionEnergy || 85) + 8);

    const updatedProfile = {
      ...state.profile,
      totalXP: newTotalXP,
      level: levelCalc.level,
      currentXP: levelCalc.currentXP,
      nextLevelXP: levelCalc.nextLevelXP,
      title: levelCalc.rankTitle,
      companionMood: 'happy',
      companionEnergy: newEnergy,
    };

    // Evaluate achievements
    const tempState = {
      ...state,
      profile: updatedProfile,
      missions: updatedMissions,
      xpLedger: updatedLedger,
    };
    const { updatedAchievements } = evaluateAchievements(tempState, 'mission_complete', { missionId });

    setState(prev => ({
      ...prev,
      missions: updatedMissions,
      profile: updatedProfile,
      xpLedger: updatedLedger,
      achievements: updatedAchievements,
    }));

    if (alreadyRewarded) {
      sound.playClick();
      showToast(`Mission Completed (Objective already claimed - 0 XP)`, 'info');
    } else {
      sound.playMissionComplete();
      showToast(`MISSION ACCOMPLISHED! +${xpToAdd} XP Earned`, 'success');
    }

    if (hasLeveledUp) {
      setLevelUpData({
        newLevel: levelCalc.level,
        newRankTitle: levelCalc.rankTitle,
      });
    }

    // Reset companion mood back to idle after 4 seconds
    setTimeout(() => {
      setState(prev => ({
        ...prev,
        profile: { ...prev.profile, companionMood: 'idle' }
      }));
    }, 4500);
  };

  // Reopen mission without duplicate XP exploit
  const handleReopenMission = (missionId) => {
    sound.playClick();
    setState(prev => ({
      ...prev,
      missions: prev.missions.map(m =>
        m.id === missionId
          ? {
              ...m,
              status: 'in_progress',
              // Keep rewardClaimed: true to prevent repeated XP farming!
            }
          : m
      )
    }));
    showToast('Mission status updated to In Progress (Anti-farming ledger enforced)', 'info');
  };

  // Create new mission
  const handleCreateMission = (newMissionData) => {
    sound.playClick();
    const newMission = {
      ...newMissionData,
      id: `m-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      createdAt: Date.now(),
      status: 'backlog',
      rewardClaimed: false,
    };

    setState(prev => ({
      ...prev,
      missions: [newMission, ...prev.missions],
    }));

    setIsCreateMissionOpen(false);
    showToast(`Classified mission "${newMission.title}" registered`, 'success');
  };

  // Update existing mission
  const handleUpdateMission = (updatedMission) => {
    sound.playClick();
    setState(prev => ({
      ...prev,
      missions: prev.missions.map(m => (m.id === updatedMission.id ? updatedMission : m)),
    }));
    showToast('Mission telemetry updated', 'success');
  };

  // Delete mission
  const handleDeleteMission = (missionId) => {
    sound.playClick();
    setState(prev => ({
      ...prev,
      missions: prev.missions.filter(m => m.id !== missionId),
    }));
    setSelectedMission(null);
    showToast('Mission objective purged from tactical registry', 'info');
  };

  // Focus Session Complete
  const handleFocusSessionComplete = (sessionData) => {
    const xpBonus = sessionData.xpAwarded || 15;
    const oldTotalXP = state.profile.totalXP || 0;
    const newTotalXP = oldTotalXP + xpBonus;

    const levelCalc = calculateLevel(newTotalXP);
    const hasLeveledUp = levelCalc.level > (state.profile.level || 1);

    const newLedgerEntry = {
      id: `xpl-${Date.now()}`,
      sourceType: 'focus',
      sourceId: sessionData.id,
      xpAmount: xpBonus,
      timestamp: Date.now(),
      note: `Focus Protocol completed (${sessionData.durationMinutes} mins)`
    };

    const updatedProfile = {
      ...state.profile,
      totalXP: newTotalXP,
      level: levelCalc.level,
      currentXP: levelCalc.currentXP,
      nextLevelXP: levelCalc.nextLevelXP,
      title: levelCalc.rankTitle,
      companionEnergy: Math.min(100, (state.profile.companionEnergy || 85) + 5),
    };

    const tempState = {
      ...state,
      profile: updatedProfile,
      focusSessions: [sessionData, ...(state.focusSessions || [])],
      xpLedger: [newLedgerEntry, ...(state.xpLedger || [])],
    };

    const { updatedAchievements } = evaluateAchievements(tempState, 'focus_complete', sessionData);

    setState(prev => ({
      ...prev,
      focusSessions: [sessionData, ...(prev.focusSessions || [])],
      profile: updatedProfile,
      xpLedger: [newLedgerEntry, ...(prev.xpLedger || [])],
      achievements: updatedAchievements,
    }));

    showToast(`FOCUS PROTOCOL COMPLETE: +${xpBonus} XP Awarded`, 'success');

    if (hasLeveledUp) {
      setLevelUpData({
        newLevel: levelCalc.level,
        newRankTitle: levelCalc.rankTitle,
      });
    }
  };

  // Habit Toggle
  const handleToggleHabitDate = (habitId, dateStr) => {
    const todayStr = new Date().toISOString().split('T')[0];

    setState(prev => {
      const updatedHabits = prev.habits.map(h => {
        if (h.id !== habitId) return h;
        const dates = h.completedDates || [];
        const isCompleted = dates.includes(dateStr);
        const newDates = isCompleted
          ? dates.filter(d => d !== dateStr)
          : [...dates, dateStr];

        // Recalculate streak
        let streak = 0;
        let checkDate = new Date();
        while (true) {
          const checkStr = checkDate.toISOString().split('T')[0];
          if (newDates.includes(checkStr)) {
            streak++;
            checkDate.setDate(checkDate.getDate() - 1);
          } else {
            break;
          }
        }

        return {
          ...h,
          completedDates: newDates,
          streak,
          lastCompleted: !isCompleted && dateStr === todayStr ? Date.now() : h.lastCompleted
        };
      });

      return {
        ...prev,
        habits: updatedHabits
      };
    });

    showToast('Habit cadence updated', 'success');
  };

  // Create new habit
  const handleCreateHabit = (newHabitData) => {
    sound.playClick();
    const newHabit = {
      ...newHabitData,
      id: `h-${Date.now()}`,
      streak: 0,
      completedDates: [],
    };

    setState(prev => ({
      ...prev,
      habits: [...prev.habits, newHabit]
    }));

    showToast(`Recurring vector "${newHabit.title}" created`, 'success');
  };

  // Unlock Skill Node
  const handleUnlockSkill = (skillId) => {
    const skill = state.skills.find(s => s.id === skillId);
    if (!skill || skill.unlocked) return;

    sound.playLevelUp();

    const updatedSkills = state.skills.map(s =>
      s.id === skillId ? { ...s, unlocked: true } : s
    );

    const tempState = {
      ...state,
      skills: updatedSkills
    };

    const { updatedAchievements } = evaluateAchievements(tempState, 'skill_unlocked', { skillId });

    setState(prev => ({
      ...prev,
      skills: updatedSkills,
      achievements: updatedAchievements,
    }));

    showToast(`DISCIPLINE MASTERED: ${skill.name} unlocked!`, 'achievement');
  };

  // Claim Achievement XP Reward
  const handleClaimAchievementXP = (achievement) => {
    if (achievement.claimed) return;
    const xpBonus = achievement.xpReward || 20;
    const oldTotalXP = state.profile.totalXP || 0;
    const newTotalXP = oldTotalXP + xpBonus;

    const levelCalc = calculateLevel(newTotalXP);
    const hasLeveledUp = levelCalc.level > (state.profile.level || 1);

    const newLedgerEntry = {
      id: `xpl-${Date.now()}`,
      sourceType: 'achievement',
      sourceId: achievement.id,
      xpAmount: xpBonus,
      timestamp: Date.now(),
      note: `Achievement claimed: ${achievement.title}`
    };

    setState(prev => ({
      ...prev,
      achievements: prev.achievements.map(a =>
        a.id === achievement.id ? { ...a, claimed: true } : a
      ),
      profile: {
        ...prev.profile,
        totalXP: newTotalXP,
        level: levelCalc.level,
        currentXP: levelCalc.currentXP,
        nextLevelXP: levelCalc.nextLevelXP,
        title: levelCalc.rankTitle,
      },
      xpLedger: [newLedgerEntry, ...(prev.xpLedger || [])]
    }));

    showToast(`Reward claimed! +${xpBonus} XP`, 'success');

    if (hasLeveledUp) {
      setLevelUpData({
        newLevel: levelCalc.level,
        newRankTitle: levelCalc.rankTitle,
      });
    }
  };

  // Accept Generated Plan from AI Strategist
  const handleAcceptAIPlan = (planOrMissions) => {
    sound.playLevelUp();
    const newMissions = [];
    let count = 0;

    if (Array.isArray(planOrMissions)) {
      planOrMissions.forEach((task, idx) => {
        count++;
        newMissions.push({
          ...task,
          id: task.id || `m-ai-${Date.now()}-${idx}-${count}`,
          createdAt: task.createdAt || Date.now(),
          status: 'backlog',
          rewardClaimed: false,
          dueDate: task.dueDate || new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0],
          tags: [...new Set([...(task.tags || []), 'ai-strategist', 'roadmap'])],
        });
      });
    } else if (planOrMissions?.milestones) {
      planOrMissions.milestones.forEach((m, mIdx) => {
        const targetDays = m.targetDay || (mIdx + 1) * 7;
        const calculatedDueDate = new Date(Date.now() + 86400000 * targetDays).toISOString().split('T')[0];
        (m.missions || []).forEach((task, tIdx) => {
          count++;
          newMissions.push({
            ...task,
            id: `m-ai-${Date.now()}-${mIdx}-${tIdx}-${count}`,
            createdAt: Date.now(),
            status: 'backlog',
            rewardClaimed: false,
            dueDate: task.dueDate || calculatedDueDate,
            tags: [...new Set([...(task.tags || []), 'ai-strategist', 'roadmap', `phase-${mIdx + 1}`])],
          });
        });
      });
    }

    if (newMissions.length > 0) {
      setState(prev => ({
        ...prev,
        missions: [...newMissions, ...prev.missions],
      }));
    }

    setCurrentSector('missions');
    showToast(`TACTICAL ROADMAP DEPLOYED: ${count} missions injected to Mission Board`, 'success');
  };

  // Companion Chamber direct controls
  const handleCompanionFeed = () => {
    sound.playClick();
    setState(prev => ({
      ...prev,
      profile: {
        ...prev.profile,
        companionEnergy: Math.min(100, (prev.profile.companionEnergy || 85) + 15),
        companionMood: 'happy',
      }
    }));
    showToast('Companion power core recharged (+15% Energy)', 'info');
    setTimeout(() => {
      setState(prev => ({
        ...prev,
        profile: { ...prev.profile, companionMood: 'idle' }
      }));
    }, 3000);
  };

  const handleCompanionScan = () => {
    sound.playClick();
    setState(prev => ({
      ...prev,
      profile: {
        ...prev.profile,
        companionMood: 'scanning',
      }
    }));
    showToast('Companion telemetry radar engaged // Scanning environment', 'info');
    setTimeout(() => {
      setState(prev => ({
        ...prev,
        profile: { ...prev.profile, companionMood: 'idle' }
      }));
    }, 4000);
  };

  const handleCompanionEmote = () => {
    sound.playMissionComplete();
    setState(prev => ({
      ...prev,
      profile: {
        ...prev.profile,
        companionMood: 'happy',
      }
    }));
    setTimeout(() => {
      setState(prev => ({
        ...prev,
        profile: { ...prev.profile, companionMood: 'idle' }
      }));
    }, 3000);
  };

  const handleCompanionSkinChange = (skin) => {
    sound.playClick();
    setState(prev => ({
      ...prev,
      profile: {
        ...prev.profile,
        activeCompanionSkin: skin
      }
    }));
    showToast(`Companion Chassis calibrated to ${skin.toUpperCase()} matrix`, 'info');
  };

  // Profile update from settings
  const handleUpdateProfile = (updatedProfile) => {
    setState(prev => ({
      ...prev,
      profile: updatedProfile
    }));
    showToast('Operative settings saved to persistent matrix', 'success');
  };

  // Restore state from backup
  const handleRestoreState = (restoredState) => {
    setState(restoredState);
    showToast('Full telemetry archive restored', 'success');
  };

  // Factory reset
  const handleResetState = () => {
    setState(INITIAL_STATE);
    showToast('System reset to baseline operational parameters', 'info');
  };

  // Counts for sidebar badges
  const activeMissionCount = state.missions.filter(m => m.status === 'in_progress' || m.status === 'backlog').length;
  const todayStr = new Date().toISOString().split('T')[0];
  const habitsDueCount = state.habits.filter(h => !(h.completedDates || []).includes(todayStr)).length;

  // If not authenticated, display the cinematic 3D ThreeUI background with the authentication gateway
  if (!authUser) {
    return (
      <div className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col font-interface selection:bg-amber-400 selection:text-black relative overflow-x-hidden">
        <ThreeUIBackground opacity={0.65} />
        <AuthPortal onAuthenticate={handleAuthenticate} initialMode="register" />
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-950/95 border border-amber-500/50 text-slate-100 shadow-[0_0_25px_rgba(255,184,0,0.3)] backdrop-blur-md animate-fadeIn font-mono text-xs max-w-md">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="leading-snug">{toastMessage.msg}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col font-interface selection:bg-amber-400 selection:text-black relative overflow-x-hidden">
      {/* 3D Cybernetic ThreeUI background grid and floating polyhedrons */}
      <ThreeUIBackground opacity={0.2} />

      {/* Tactical Top Navbar */}
      <Navbar
        profile={state.profile}
        currentSector={currentSector}
        onNavigate={handleNavigate}
        onOpenNewMission={() => { sound.playClick(); setIsCreateMissionOpen(true); }}
        onToggleSound={() => {
          const next = !state.profile?.soundEnabled;
          sound.setEnabled(next);
          setState(prev => ({
            ...prev,
            profile: { ...prev.profile, soundEnabled: next }
          }));
          showToast(`Sound ${next ? 'Active' : 'Muted'}`, 'info');
        }}
        onOpenShortcuts={() => { sound.playClick(); setIsShortcutModalOpen(true); }}
        onSignOut={handleSignOut}
      />

      {/* Main Tactical Workspace Layout */}
      <div className="flex-1 flex w-full relative">
        {/* Desktop Sidebar Navigation */}
        <Sidebar
          currentSector={currentSector}
          onNavigate={handleNavigate}
          activeMissionCount={activeMissionCount}
          habitsDueCount={habitsDueCount}
        />

        {/* Sector Content Canvas */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl mx-auto w-full pb-24 md:pb-8">
          <ErrorBoundary>
            {currentSector === 'command' && (
            <CommandCenter
              state={state}
              onNavigate={handleNavigate}
              onCompleteMission={handleCompleteMission}
              onSelectMission={(m) => { sound.playClick(); setSelectedMission(m); }}
              onOpenNewMission={() => { sound.playClick(); setIsCreateMissionOpen(true); }}
            />
          )}

          {currentSector === 'missions' && (
            <MissionBoard
              missions={state.missions}
              onComplete={handleCompleteMission}
              onReopen={handleReopenMission}
              onDelete={handleDeleteMission}
              onSelectMission={(m) => { sound.playClick(); setSelectedMission(m); }}
              onOpenCreate={() => { sound.playClick(); setIsCreateMissionOpen(true); }}
              onNavigate={handleNavigate}
              onStatusChange={(missionId, newStatus) => {
                sound.playClick();
                setState(prev => ({
                  ...prev,
                  missions: prev.missions.map(m => m.id === missionId ? { ...m, status: newStatus } : m)
                }));
              }}
            />
          )}

          {currentSector === 'generator' && (
            <MissionStrategist onAcceptPlan={handleAcceptAIPlan} />
          )}

          {currentSector === 'companion' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-xl bg-slate-950/80 border border-slate-800">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
                    <span className="text-xs font-mono text-purple-400 font-bold uppercase tracking-widest">
                      SECTOR 04 // 3D CYBERNETIC CHAMBER
                    </span>
                  </div>
                  <h1 className="text-2xl font-display font-black text-white tracking-wide">
                    CYBERNETIC COMPANION CHAMBER
                  </h1>
                  <p className="text-sm text-slate-400 mt-1">
                    Direct visual telemetry with your operative companion. Evolves with level milestones.
                  </p>
                </div>
              </div>

              <div className="h-[520px] rounded-xl overflow-hidden border border-slate-800 bg-slate-950/60 shadow-2xl relative">
                <CompanionChamber
                  skin={state.profile?.activeCompanionSkin || 'scout'}
                  mood={state.profile?.companionMood || 'idle'}
                  energy={state.profile?.companionEnergy || 85}
                  level={state.profile?.companionLevel || 1}
                  onSkinChange={handleCompanionSkinChange}
                  onFeed={handleCompanionFeed}
                  onScan={handleCompanionScan}
                  onEmote={handleCompanionEmote}
                />
              </div>
            </div>
          )}

          {currentSector === 'focus' && (
            <FocusProtocol
              missions={state.missions}
              onSessionComplete={handleFocusSessionComplete}
              recentSessions={state.focusSessions}
            />
          )}

          {currentSector === 'habits' && (
            <HabitMatrix
              habits={state.habits}
              onToggleHabitDate={handleToggleHabitDate}
              onCreateHabit={handleCreateHabit}
            />
          )}

          {currentSector === 'skills' && (
            <SkillTrees
              skills={state.skills}
              operativeTotalXP={state.profile?.totalXP || 0}
              onUnlockSkill={handleUnlockSkill}
            />
          )}

          {currentSector === 'analytics' && (
            <AnalyticsTelemetry state={state} />
          )}

          {currentSector === 'achievements' && (
            <AchievementsMedals
              state={state}
              onClaimAchievementXP={handleClaimAchievementXP}
            />
          )}

          {currentSector === 'squads' && (
            <SocialSquads
              state={state}
              onUpdateSquad={(updatedSquad) => {
                setState(prev => ({ ...prev, squad: updatedSquad }));
                showToast('Squad directive updated', 'success');
              }}
            />
          )}

          {currentSector === 'settings' && (
            <SettingsProfile
              state={state}
              onUpdateProfile={handleUpdateProfile}
              onRestoreState={handleRestoreState}
              onResetState={handleResetState}
            />
          )}
          </ErrorBoundary>
        </main>
      </div>

      {/* Floating Tactical Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-950/95 border border-emerald-500/50 text-slate-100 shadow-[0_0_25px_rgba(0,255,136,0.3)] backdrop-blur-md animate-fadeIn font-mono text-xs max-w-md">
          {toastMessage.type === 'achievement' ? (
            <Award className="w-5 h-5 text-amber-400 shrink-0 animate-bounce" />
          ) : toastMessage.type === 'info' ? (
            <AlertCircle className="w-4 h-4 text-cyan-400 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          )}
          <span className="leading-snug">{toastMessage.msg}</span>
        </div>
      )}

      {/* MODALS */}
      {/* 1. Create Mission Modal */}
      {isCreateMissionOpen && (
        <MissionCreateModal
          onClose={() => setIsCreateMissionOpen(false)}
          onCreate={handleCreateMission}
        />
      )}

      {/* 2. Mission Briefing Details Modal */}
      {selectedMission && (
        <MissionBriefingModal
          mission={selectedMission}
          onClose={() => setSelectedMission(null)}
          onUpdate={handleUpdateMission}
          onComplete={(id) => {
            handleCompleteMission(id);
            setSelectedMission(null);
          }}
          onReopen={(id) => {
            handleReopenMission(id);
            setSelectedMission(null);
          }}
          onDelete={(id) => {
            handleDeleteMission(id);
            setSelectedMission(null);
          }}
          onArchive={(id) => {
            handleUpdateMission({ ...selectedMission, status: 'archived' });
            setSelectedMission(null);
            showToast('Mission archived to tactical records', 'info');
          }}
        />
      )}

      {/* 3. Level-Up Promotion Modal */}
      {levelUpData && (
        <LevelUpModal
          newLevel={levelUpData.newLevel}
          newRankTitle={levelUpData.newRankTitle}
          onClose={() => setLevelUpData(null)}
        />
      )}

      {/* 4. Keyboard Shortcuts Modal */}
      {isShortcutModalOpen && (
        <ShortcutModal onClose={() => setIsShortcutModalOpen(false)} />
      )}
    </div>
  );
}
