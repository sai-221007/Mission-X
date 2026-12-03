# MISSION X — THE NEXT-GENERATION GAMIFIED PRODUCTIVITY UNIVERSE

> **“Your life is the mission. Progress is the power.”**

MISSION X is a bespoke, responsive, gamified productivity platform engineered to fuse high-octane tactical sci-fi aesthetics with uncompromising real-world productivity tools. It transforms real-life aspirations into classified missions, consistent effort into verifiable XP, and habit dedication into visible operative & 3D cybernetic companion evolution.

---

## 🚀 Key Features & The 11 Tactical Sectors

### 1. Command Center (`Sector 01`)
- **Operative HUD**: Live telemetry displaying codename, callsign, level, rank title, and interactive XP bar.
- **Immediate Tactical Directives**: Primary recommended mission and daily focus milestones.
- **Weekly Activity Heatmap**: Visual matrix tracking daily missions completed, focus sprint blocks, and habit consistency over the past 7 days.
- **Compact 3D Companion Live Feed**: Real-time status and energy levels of your cybernetic companion.
- **Quick Action Triggers**: Instant launcher for new missions and focus protocols.

### 2. Classified Mission Board (`Sector 02`)
- **Tri-View Architecture**: Toggle effortlessly between Tactical Kanban Columns, Dense List View, and Calendar Schedule View.
- **Multi-Vector Filtering**: Filter by category (`Personal`, `Professional`, `Study`, `Creative`, `Health`), priority (`Critical`, `High`, `Medium`, `Low`), and difficulty (`Quick`, `Standard`, `Major`, `Legendary`).
- **Interactive Briefing Modal**: Detailed task briefing, subtask checklists with dynamic progress bars, duration estimations, and due date tracking.
- **Strict Anti-Exploit XP Ledger**: Award XP exactly once upon initial completion. Reopening missions allows tactical revisions while strictly preventing duplicate XP farming.

### 3. AI Mission Strategist (`Sector 03`)
- **Autonomous Goal Decomposition**: Enter high-level goals (*"Learn JavaScript & React in 30 Days"*, *"Deploy SaaS"*, *"10K Endurance Routine"*) and receive a structured tactical blueprint.
- **Multi-Phase Roadmaps**: Realistic milestones, actionable subtasks, estimated completion minutes, and balanced XP rewards.
- **Dual-Engine Operation**: Powered by a robust, transparent rule-based heuristic engine with an optional OpenAI/LLM server-side or API key toggle.
- **One-Click Deployment**: Directly inject all generated phases and tasks into the active Mission Board.

### 4. 3D Companion Chamber (`Sector 04`)
- **Interactive Three.js Cybernetic Entity**: Real-time 3D procedural companion rendered with custom lighting, particle thrusters, orbital gyroscope rings, and pointer/touch tracking.
- **3 Milestone Visual Evolutions**:
  - **Form I: Scout Core** (Lv. 1+) — Compact cybernetic orb with rotating stabilization rings and optical sensors.
  - **Form II: Sentinel Prime** (Lv. 5+) — Reinforced orbital drone with dual outer armor shields and high-energy thrusters.
  - **Form III: Apex Quantum** (Lv. 10+) — Polyhedral quantum entity with multi-orbital energy crystals.
- **Interactive Protocols**: Recharge companion power core, engage telemetry radar sweep, and trigger celebratory emote animations.
- **High-Performance Fallback**: Built-in WebGL detection with graceful, animated CSS/SVG matrix fallback for low-power or mobile environments.

### 5. Focus Protocol (`Sector 05`)
- **Tactical Pomodoro Sanctuary**: 25m Deep Work, 50m Heavy Sprint, 5m Quick Recharge, and 15m Deep Rest presets + custom sliders.
- **Mission Association**: Link any active classified mission to track actual time invested versus estimates.
- **Tab-Drift Immunity**: Timestamp delta clock engine ensures zero timing drift when backgrounding browser tabs.
- **Minimalist Zen HUD**: One-click minimal distraction-free mode.
- **Procedural Audio Cues**: Web Audio API chime upon completion.

### 6. Habits & Streak Matrix (`Sector 06`)
- **21-Day Cadence Heatmap**: Real-time visual matrix displaying consistency history.
- **Compassionate Streak Engine**: Rest day allowances ensure a single missed day never wipes historical progress.
- **Distinct Habit XP**: Separate habit rewards prevent distortion of mission milestone telemetry.

### 7. Cybernetic Skill Trees (`Sector 07`)
- **6 Specialization Disciplines**:
  - *Neural Learning* (Study & Knowledge Acquisition)
  - *Engineering & Career* (Software Architecture & Projects)
  - *Bio-Conditioning* (Health, Mobility & Endurance)
  - *Visual Synthesis* (Design, UI/UX & Creative Arts)
  - *Mindset Matrix* (Discipline, Focus & Psychology)
  - *Tactical Ops* (Life Operations & Systems Administration)
- **Branching Cyber-Circuits**: Unlock prerequisite tiers by demonstrating operative XP mastery.

### 8. Operative Velocity Telemetry (`Sector 08`)
- **14-Day Velocity & Output Index**: Custom SVG analytics tracking missions, focus minutes, and XP gain trends.
- **Discipline Distribution**: Completion rates grouped across life categories.
- **Objective Pipeline**: Telemetry breakdown of backlog vs in-progress vs completed tasks.
- **Data Export**: Export complete telemetry dossiers in standard JSON format.

### 9. Collectible Holographic Medals (`Sector 09`)
- **Deterministic Milestones**: Achievements for initial contact, deep work focus blocks, streak milestones, and XP surges.
- **Rarity Tiers**: Standard, Rare, Epic, and Legendary holographic badges with claimable XP reserves and confetti fanfare.

### 10. Social Squads (`Sector 10`)
- **Team Directives**: Active collective squad goals with combined progress meters.
- **Operative Roster**: Review squad allies, active status, roles, and weekly XP contributions.
- **Encrypted Invite Codes**: Generate and copy squad join codes.
- **Performance Leaderboards**: Opt-in weekly rankings.

### 11. Operative Settings & Persistence (`Sector 11`)
- **Profile Customization**: Edit codename, callsign, and primary discipline.
- **Visual Engine Themes**: Select from 5 atmospheric accents: *Electric Lime*, *Cyan Beacon*, *Hazard Amber*, *Ultraviolet*, and *Neon Rose*.
- **Accessibility**: High-contrast tactical mode and reduced-motion toggles.
- **Encrypted Backup / Restore**: Export or import full state via JSON files, or perform factory reset.

---

## ⌨️ Tactical Keybindings

| Key | Action |
| :--- | :--- |
| `N` | Open Create New Mission modal |
| `1` – `9` | Quick-switch tactical sectors (Command, Board, AI, Companion, Focus, etc.) |
| `M` | Toggle synthetic sound effects (Mute / Active) |
| `?` | Toggle keybindings cheatsheet |
| `Esc` | Dismiss active modal or drawer |

---

## 🛠️ Technology Stack

- **Frontend Core**: React 19 (React.js JSX)
- **Styling**: Tailwind CSS v3.4 with custom Mission X visual engine tokens and atmospheric accents
- **3D Graphics**: Three.js (Procedural geometries, lighting, particles, pointer Lerp tracking)
- **Audio**: Procedural Web Audio API sound synthesizer (Zero external MP3 dependencies)
- **Icons**: Lucide React
- **FX**: Canvas Confetti
- **Build Tooling**: Vite 8 with Hot Module Replacement (HMR)

---

## 📦 Setup & Local Development

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

3. **Build for Production**:
   ```bash
   npm run build
   ```

4. **Preview Production Build**:
   ```bash
   npm run preview
   ```
