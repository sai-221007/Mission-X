import type { Mission, Category } from '../types';

export interface PlanGenerationInput {
  goal: string;
  category: Category;
  timeframeDays: number;
  dailyMinutes: number;
  experienceLevel: 'beginner' | 'intermediate' | 'advanced';
  customNotes?: string;
}

export interface GeneratedPlanMilestone {
  title: string;
  description: string;
  targetDay: number;
  missions: Omit<Mission, 'id' | 'createdAt' | 'rewardClaimed'>[];
}

export interface StrategicPlan {
  goalTitle: string;
  strategySummary: string;
  totalXP: number;
  totalEstimatedHours: number;
  mode: 'rule_based_engine' | 'neural_llm';
  milestones: GeneratedPlanMilestone[];
}

// Built-in rule-based tactical blueprints with realistic milestones and durations
export function generateRuleBasedPlan(input: PlanGenerationInput): StrategicPlan {
  const goalLower = (input.goal || '').toLowerCase();
  const milestones: GeneratedPlanMilestone[] = [];

  // Determine difficulty multiplier based on experience
  const diffMultiplier = input.experienceLevel === 'advanced' ? 1.5 : input.experienceLevel === 'intermediate' ? 1.2 : 1.0;

  if (goalLower.includes('javascript') || goalLower.includes('python') || goalLower.includes('react') || goalLower.includes('code') || goalLower.includes('program') || goalLower.includes('software')) {
    milestones.push({
      title: 'Phase I: Foundations & Mental Models',
      description: 'Establish core syntax, data structures, and runtime semantics.',
      targetDay: Math.max(3, Math.round(input.timeframeDays * 0.2)),
      missions: [
        {
          title: `Setup Environment & Core Syntax Mastery`,
          description: `Configure tooling, linters, and complete structured exercises on ${input.goal}.`,
          category: input.category,
          priority: 'high',
          difficulty: 'standard',
          xpReward: Math.round(35 * diffMultiplier),
          status: 'backlog',
          estimatedMinutes: 45,
          subtasks: [
            { id: 'gen-1', title: 'Initialize playground project repository', completed: false },
            { id: 'gen-2', title: 'Complete fundamental syntax drills', completed: false },
            { id: 'gen-3', title: 'Document key language gotchas & idioms', completed: false }
          ],
          tags: ['engineering', 'fundamentals', 'phase-1']
        },
        {
          title: `Data Structures & Algorithmic Problem Solving`,
          description: `Implement foundational algorithms and manipulation techniques.`,
          category: input.category,
          priority: 'medium',
          difficulty: 'standard',
          xpReward: Math.round(40 * diffMultiplier),
          status: 'backlog',
          estimatedMinutes: 60,
          subtasks: [
            { id: 'gen-4', title: 'Solve 3 targeted algorithmic challenges', completed: false },
            { id: 'gen-5', title: 'Analyze time & space complexity', completed: false }
          ],
          tags: ['algorithms', 'problem-solving']
        }
      ]
    });

    milestones.push({
      title: 'Phase II: Architecture & Practical Execution',
      description: 'Build non-trivial functional components and connect subsystems.',
      targetDay: Math.max(7, Math.round(input.timeframeDays * 0.55)),
      missions: [
        {
          title: `Build Core Application Prototype for ${input.goal}`,
          description: `Assemble the foundational MVP module with persistent data flow.`,
          category: input.category,
          priority: 'critical',
          difficulty: 'major',
          xpReward: Math.round(65 * diffMultiplier),
          status: 'backlog',
          estimatedMinutes: 90,
          subtasks: [
            { id: 'gen-6', title: 'Implement primary user state and models', completed: false },
            { id: 'gen-7', title: 'Construct responsive interface components', completed: false },
            { id: 'gen-8', title: 'Verify error states and edge cases', completed: false }
          ],
          tags: ['mvp', 'build', 'prototype']
        }
      ]
    });

    milestones.push({
      title: 'Phase III: Production Hardening & Portfolio Polish',
      description: 'Refactor, write tests, optimize performance, and deploy.',
      targetDay: input.timeframeDays,
      missions: [
        {
          title: `Automated Testing & Edge-Case Validation`,
          description: `Add unit and integration tests to ensure deterministic reliability.`,
          category: input.category,
          priority: 'high',
          difficulty: 'standard',
          xpReward: Math.round(45 * diffMultiplier),
          status: 'backlog',
          estimatedMinutes: 60,
          subtasks: [
            { id: 'gen-9', title: 'Write tests for core utility logic', completed: false },
            { id: 'gen-10', title: 'Benchmark execution speed', completed: false }
          ],
          tags: ['testing', 'qa', 'hardening']
        },
        {
          title: `Final Deployment & Showcase Documentation`,
          description: `Deploy to production hosting, write comprehensive README, and publish demo.`,
          category: input.category,
          priority: 'high',
          difficulty: 'major',
          xpReward: Math.round(75 * diffMultiplier),
          status: 'backlog',
          estimatedMinutes: 75,
          subtasks: [
            { id: 'gen-11', title: 'Deploy live build to cloud provider', completed: false },
            { id: 'gen-12', title: 'Record 60-second architecture walkthrough', completed: false }
          ],
          tags: ['ship', 'portfolio', 'milestone']
        }
      ]
    });
  } else if (goalLower.includes('exam') || goalLower.includes('study') || goalLower.includes('cert') || goalLower.includes('course')) {
    milestones.push({
      title: 'Phase I: Syllabus Deconstruction & Diagnostics',
      description: 'Analyze exam blueprint, identify knowledge gaps, and compile reference material.',
      targetDay: Math.max(2, Math.round(input.timeframeDays * 0.2)),
      missions: [
        {
          title: `Diagnostic Assessment & Knowledge Gap Matrix`,
          description: `Take a practice diagnostic test to benchmark weak domains.`,
          category: 'study',
          priority: 'critical',
          difficulty: 'standard',
          xpReward: 35,
          status: 'backlog',
          estimatedMinutes: 60,
          subtasks: [
            { id: 'gen-13', title: 'Complete baseline benchmark assessment', completed: false },
            { id: 'gen-14', title: 'Identify top 3 vulnerability sectors', completed: false }
          ],
          tags: ['diagnostic', 'assessment']
        }
      ]
    });

    milestones.push({
      title: 'Phase II: Targeted Deep Dives & Spaced Repetition',
      description: 'Master high-weight syllabus domains through active recall.',
      targetDay: Math.max(6, Math.round(input.timeframeDays * 0.6)),
      missions: [
        {
          title: `High-Yield Topic Deep Dive (Focus Blocks)`,
          description: `Conduct two 25-minute Pomodoro sessions on highest weight topics.`,
          category: 'study',
          priority: 'high',
          difficulty: 'standard',
          xpReward: 45,
          status: 'backlog',
          estimatedMinutes: 50,
          subtasks: [
            { id: 'gen-15', title: 'Synthesize formula / conceptual cheat sheet', completed: false },
            { id: 'gen-16', title: 'Complete 15 active recall questions', completed: false }
          ],
          tags: ['active-recall', 'deep-study']
        }
      ]
    });

    milestones.push({
      title: 'Phase III: Simulated Testing & Final Rehearsal',
      description: 'Full-length timed exam simulation under realistic conditions.',
      targetDay: input.timeframeDays,
      missions: [
        {
          title: `Full-Length Mock Examination Simulation`,
          description: `Simulate full testing environment without external reference aids.`,
          category: 'study',
          priority: 'critical',
          difficulty: 'major',
          xpReward: 80,
          status: 'backlog',
          estimatedMinutes: 90,
          subtasks: [
            { id: 'gen-17', title: 'Sit uninterrupted mock examination', completed: false },
            { id: 'gen-18', title: 'Post-mortem review of all incorrect answers', completed: false }
          ],
          tags: ['simulation', 'final-prep']
        }
      ]
    });
  } else if (goalLower.includes('fitness') || goalLower.includes('exercise') || goalLower.includes('run') || goalLower.includes('workout') || goalLower.includes('health') || goalLower.includes('10k') || goalLower.includes('marathon')) {
    milestones.push({
      title: 'Phase I: Baseline Conditioning & Movement Patterns',
      description: 'Establish foundational mechanics and consistency.',
      targetDay: Math.max(3, Math.round(input.timeframeDays * 0.25)),
      missions: [
        {
          title: `Baseline Testing & Mobility Calibration`,
          description: `Record baseline benchmarks and establish dynamic warmup routine.`,
          category: 'health',
          priority: 'high',
          difficulty: 'quick',
          xpReward: 30,
          status: 'backlog',
          estimatedMinutes: 30,
          subtasks: [
            { id: 'gen-19', title: 'Test baseline endurance & strength metrics', completed: false },
            { id: 'gen-20', title: 'Perform 15-minute joint mobility sequence', completed: false }
          ],
          tags: ['mobility', 'baseline', 'bio']
        }
      ]
    });

    milestones.push({
      title: 'Phase II: Progressive Overload & Volume Building',
      description: 'Gradually increase aerobic volume or resistance intensity.',
      targetDay: Math.max(8, Math.round(input.timeframeDays * 0.65)),
      missions: [
        {
          title: `Targeted Conditioning Session: Interval Threshold`,
          description: `Perform high-intensity aerobic intervals with active recovery.`,
          category: 'health',
          priority: 'high',
          difficulty: 'standard',
          xpReward: 45,
          status: 'backlog',
          estimatedMinutes: 40,
          subtasks: [
            { id: 'gen-21', title: 'Execute 5x interval intervals', completed: false },
            { id: 'gen-22', title: 'Log heart rate and perceived exertion', completed: false }
          ],
          tags: ['intervals', 'stamina']
        }
      ]
    });

    milestones.push({
      title: 'Phase III: Peak Performance & Milestone Benchmark',
      description: 'Test peak capacity and evaluate progression against initial benchmarks.',
      targetDay: input.timeframeDays,
      missions: [
        {
          title: `Milestone Endurance Challenge Benchmark`,
          description: `Execute target distance/weight threshold with optimal pacing.`,
          category: 'health',
          priority: 'critical',
          difficulty: 'major',
          xpReward: 70,
          status: 'backlog',
          estimatedMinutes: 60,
          subtasks: [
            { id: 'gen-23', title: 'Complete challenge route / session', completed: false },
            { id: 'gen-24', title: 'Compare velocity vs initial baseline', completed: false }
          ],
          tags: ['peak', 'benchmark', 'victory']
        }
      ]
    });
  } else if (goalLower.includes('business') || goalLower.includes('saas') || goalLower.includes('startup') || goalLower.includes('product') || goalLower.includes('marketing') || goalLower.includes('youtube') || goalLower.includes('client') || goalLower.includes('brand')) {
    milestones.push({
      title: 'Phase I: Value Proposition & Customer Problem Blueprint',
      description: `Define target audience, competitive wedge, and core architecture for "${input.goal}".`,
      targetDay: Math.max(3, Math.round(input.timeframeDays * 0.2)),
      missions: [
        {
          title: `Market Discovery & Ideal Operative ICP Audit`,
          description: `Analyze top 3 customer pain points and draft core value thesis.`,
          category: 'professional',
          priority: 'high',
          difficulty: 'standard',
          xpReward: Math.round(40 * diffMultiplier),
          status: 'backlog',
          estimatedMinutes: Math.min(input.dailyMinutes, 45),
          subtasks: [
            { id: 'gen-b1', title: 'Document target user persona and key frustrations', completed: false },
            { id: 'gen-b2', title: 'Audit 3 existing solutions for critical differentiators', completed: false },
            { id: 'gen-b3', title: 'Draft single-sentence undeniable value offer', completed: false }
          ],
          tags: ['discovery', 'strategy', 'phase-1']
        },
        {
          title: `MVP Scope Definition & Essential Feature Pruning`,
          description: `Strip non-essential scope to reach fastest time-to-value milestone.`,
          category: 'professional',
          priority: 'critical',
          difficulty: 'quick',
          xpReward: Math.round(30 * diffMultiplier),
          status: 'backlog',
          estimatedMinutes: Math.min(input.dailyMinutes, 30),
          subtasks: [
            { id: 'gen-b4', title: 'List the 3 must-have core user actions', completed: false },
            { id: 'gen-b5', title: 'Define explicit success metrics for alpha launch', completed: false }
          ],
          tags: ['scoping', 'mvp']
        }
      ]
    });

    milestones.push({
      title: 'Phase II: Core Build Sprint & Distribution Setup',
      description: 'Ship the central functional product and set up acquisition funnels.',
      targetDay: Math.max(7, Math.round(input.timeframeDays * 0.55)),
      missions: [
        {
          title: `Sprint Alpha: Build Core Product Deliverable`,
          description: `Execute main build sprint for "${input.goal}" with high-fidelity finish.`,
          category: 'professional',
          priority: 'critical',
          difficulty: 'major',
          xpReward: Math.round(70 * diffMultiplier),
          status: 'backlog',
          estimatedMinutes: Math.max(60, input.dailyMinutes),
          subtasks: [
            { id: 'gen-b6', title: 'Construct core functioning workflow', completed: false },
            { id: 'gen-b7', title: 'Deploy functional landing / capture interface', completed: false },
            { id: 'gen-b8', title: 'Verify end-to-end user conversion loop', completed: false }
          ],
          tags: ['build', 'execution', 'sprint']
        },
        {
          title: `Channel Seeding & Initial Audience Engagement`,
          description: `Distribute teaser telemetry and engage first 10 prospective adopters.`,
          category: 'professional',
          priority: 'high',
          difficulty: 'standard',
          xpReward: Math.round(45 * diffMultiplier),
          status: 'backlog',
          estimatedMinutes: Math.min(input.dailyMinutes, 45),
          subtasks: [
            { id: 'gen-b9', title: 'Publish operational launch briefing across network', completed: false },
            { id: 'gen-b10', title: 'Collect initial direct feedback and objections', completed: false }
          ],
          tags: ['distribution', 'outreach']
        }
      ]
    });

    milestones.push({
      title: 'Phase III: Public Launch, Feedback Telemetry & Scaling',
      description: 'Deploy public launch, measure response, and lock in iterative improvements.',
      targetDay: input.timeframeDays,
      missions: [
        {
          title: `Public Launch Deployment & Live Operative Showcase`,
          description: `Orchestrate public reveal and track real user adoption telemetry.`,
          category: 'professional',
          priority: 'critical',
          difficulty: 'major',
          xpReward: Math.round(85 * diffMultiplier),
          status: 'backlog',
          estimatedMinutes: Math.max(60, input.dailyMinutes),
          subtasks: [
            { id: 'gen-b11', title: 'Execute coordinated public launch release', completed: false },
            { id: 'gen-b12', title: 'Monitor real-time error logs and telemetry', completed: false },
            { id: 'gen-b13', title: 'Document first cohort feedback and victory milestones', completed: false }
          ],
          tags: ['launch', 'public', 'victory']
        }
      ]
    });
  } else if (goalLower.includes('write') || goalLower.includes('book') || goalLower.includes('art') || goalLower.includes('music') || goalLower.includes('design') || goalLower.includes('creative')) {
    milestones.push({
      title: 'Phase I: Creative Architecture & Concept Prototyping',
      description: `Establish style guides, thematic pillars, and outline for "${input.goal}".`,
      targetDay: Math.max(3, Math.round(input.timeframeDays * 0.25)),
      missions: [
        {
          title: `Structural Outline & Creative Vision Board`,
          description: `Deconstruct narrative/composition into key movements and sequences.`,
          category: 'creative',
          priority: 'high',
          difficulty: 'standard',
          xpReward: Math.round(35 * diffMultiplier),
          status: 'backlog',
          estimatedMinutes: Math.min(input.dailyMinutes, 45),
          subtasks: [
            { id: 'gen-c1', title: 'Synthesize master creative brief and tone guide', completed: false },
            { id: 'gen-c2', title: 'Outline core milestones from start to climax', completed: false }
          ],
          tags: ['creative', 'outline']
        }
      ]
    });

    milestones.push({
      title: 'Phase II: Deep Immersion & Volume Drafting',
      description: 'Produce high-velocity creative volume without premature editing.',
      targetDay: Math.max(7, Math.round(input.timeframeDays * 0.65)),
      missions: [
        {
          title: `First Complete Draft: Sprint Alpha`,
          description: `Generate raw creative output and complete primary draft pass.`,
          category: 'creative',
          priority: 'critical',
          difficulty: 'major',
          xpReward: Math.round(65 * diffMultiplier),
          status: 'backlog',
          estimatedMinutes: Math.max(60, input.dailyMinutes),
          subtasks: [
            { id: 'gen-c3', title: 'Complete first 50% of creative deliverable', completed: false },
            { id: 'gen-c4', title: 'Deliver rough draft to completion of arc', completed: false }
          ],
          tags: ['drafting', 'volume']
        }
      ]
    });

    milestones.push({
      title: 'Phase III: Master Polish, Critique & Portfolio Exhibition',
      description: 'Refine nuances, edit with clinical precision, and publish to world.',
      targetDay: input.timeframeDays,
      missions: [
        {
          title: `Final Polish Pass & Public Showcase Publishing`,
          description: `Execute comprehensive polish audit and archive milestone accomplishment.`,
          category: 'creative',
          priority: 'critical',
          difficulty: 'major',
          xpReward: Math.round(75 * diffMultiplier),
          status: 'backlog',
          estimatedMinutes: Math.max(50, input.dailyMinutes),
          subtasks: [
            { id: 'gen-c5', title: 'Complete meticulous polish and continuity review', completed: false },
            { id: 'gen-c6', title: 'Publish and catalog final work in tactical portfolio', completed: false }
          ],
          tags: ['mastery', 'publish', 'showcase']
        }
      ]
    });
  } else {
    // General / Project / Universal Goal
    milestones.push({
      title: 'Phase I: Discovery, Scope Calibration & Blueprint',
      description: `Establish clear success metrics, gather resources, and plan architecture for "${input.goal}".`,
      targetDay: Math.max(3, Math.round(input.timeframeDays * 0.2)),
      missions: [
        {
          title: `Tactical Scoping & Objective Decomposition`,
          description: `Deconstruct "${input.goal}" into verifiable milestones, identify blockers, and set up tracking.`,
          category: input.category,
          priority: 'high',
          difficulty: 'quick',
          xpReward: Math.round(30 * diffMultiplier),
          status: 'backlog',
          estimatedMinutes: Math.min(input.dailyMinutes, 30),
          subtasks: [
            { id: 'gen-25', title: 'Define 3 concrete definitions of done', completed: false },
            { id: 'gen-26', title: 'Audit required references and environmental setup', completed: false },
            { id: 'gen-27', title: 'Schedule daily dedicated focus blocks', completed: false }
          ],
          tags: ['discovery', 'planning', 'phase-1']
        },
        {
          title: `Foundational Preparation & Initial Baseline Drill`,
          description: `Complete introductory work block to establish momentum on "${input.goal}".`,
          category: input.category,
          priority: 'medium',
          difficulty: 'standard',
          xpReward: Math.round(35 * diffMultiplier),
          status: 'backlog',
          estimatedMinutes: Math.min(input.dailyMinutes, 45),
          subtasks: [
            { id: 'gen-28', title: 'Review core references and best practices', completed: false },
            { id: 'gen-29', title: 'Complete first 20% warmup milestone', completed: false }
          ],
          tags: ['fundamentals', 'momentum']
        }
      ]
    });

    milestones.push({
      title: 'Phase II: Core Execution Sprints & Habitual Focus',
      description: 'Execute deep work blocks to deliver the substantive center of the goal.',
      targetDay: Math.max(7, Math.round(input.timeframeDays * 0.6)),
      missions: [
        {
          title: `Execution Sprint Alpha: The Heavy Lift`,
          description: `Tackle the most demanding component of "${input.goal}" in uninterrupted focus sessions.`,
          category: input.category,
          priority: 'critical',
          difficulty: 'major',
          xpReward: Math.round(65 * diffMultiplier),
          status: 'backlog',
          estimatedMinutes: Math.max(60, input.dailyMinutes),
          subtasks: [
            { id: 'gen-30', title: 'Complete primary implementation block', completed: false },
            { id: 'gen-31', title: 'Resolve primary friction points and bottlenecks', completed: false },
            { id: 'gen-32', title: 'Conduct mid-point quality audit', completed: false }
          ],
          tags: ['execution', 'deep-work', 'core-sprint']
        },
        {
          title: `Execution Sprint Beta: Iteration & Hardening`,
          description: `Reinforce learnings, optimize output quality, and connect components.`,
          category: input.category,
          priority: 'high',
          difficulty: 'standard',
          xpReward: Math.round(45 * diffMultiplier),
          status: 'backlog',
          estimatedMinutes: Math.min(input.dailyMinutes, 45),
          subtasks: [
            { id: 'gen-33', title: 'Review intermediate deliverable against initial criteria', completed: false },
            { id: 'gen-34', title: 'Refactor and refine for maximum durability', completed: false }
          ],
          tags: ['refinement', 'quality']
        }
      ]
    });

    milestones.push({
      title: 'Phase III: Final Polish Pass, Verification & Victory',
      description: 'Perform rigorous validation, complete showcase deliverable, and archive achievements.',
      targetDay: input.timeframeDays,
      missions: [
        {
          title: `Final Verification Benchmark & Showcase Delivery`,
          description: `Inspect complete outcome for "${input.goal}", verify against criteria, and lock in milestone.`,
          category: input.category,
          priority: 'critical',
          difficulty: 'major',
          xpReward: Math.round(75 * diffMultiplier),
          status: 'backlog',
          estimatedMinutes: Math.max(50, input.dailyMinutes),
          subtasks: [
            { id: 'gen-35', title: 'Final inspection against initial criteria of done', completed: false },
            { id: 'gen-36', title: 'Publish, deliver, or finalize work product', completed: false },
            { id: 'gen-37', title: 'Log retrospective learnings and claim XP reward', completed: false }
          ],
          tags: ['completion', 'verification', 'victory']
        }
      ]
    });
  }

  // Calculate totals
  let totalXP = 0;
  let totalMinutes = 0;
  milestones.forEach(m => {
    m.missions.forEach(task => {
      totalXP += task.xpReward;
      totalMinutes += task.estimatedMinutes;
    });
  });

  return {
    goalTitle: input.goal,
    strategySummary: `Tailored ${input.timeframeDays}-day tactical roadmap for "${input.goal}" across ${milestones.length} distinct operational phases. Recommended pace: ${input.dailyMinutes} min/day.`,
    totalXP,
    totalEstimatedHours: Number((totalMinutes / 60).toFixed(1)),
    mode: 'rule_based_engine',
    milestones
  };
}

// Optional API Planner for operatives with custom Gemini or OpenAI keys
export async function generateAIPlan(input: PlanGenerationInput, apiKey?: string): Promise<StrategicPlan> {
  // If no external API key is provided, use the rule-based strategist with transparency
  if (!apiKey || apiKey.trim() === '') {
    return generateRuleBasedPlan(input);
  }

  // If operative provided a key, call OpenAI / Gemini endpoint
  try {
    const prompt = `You are the Mission X Strategic Mission Planner.
Decompose this goal into a structured JSON tactical roadmap:
Goal: "${input.goal}"
Category: ${input.category}
Timeframe: ${input.timeframeDays} days
Daily Commitment: ${input.dailyMinutes} minutes
Level: ${input.experienceLevel}
Notes: ${input.customNotes || 'None'}

Return ONLY a valid JSON object matching this structure:
{
  "goalTitle": "${input.goal}",
  "strategySummary": "Short 2 sentence tactical overview",
  "milestones": [
    {
      "title": "Phase title",
      "description": "Phase focus",
      "targetDay": 5,
      "missions": [
        {
          "title": "Specific mission title",
          "description": "Concrete actionable instructions",
          "category": "${input.category}",
          "priority": "high",
          "difficulty": "standard",
          "xpReward": 35,
          "estimatedMinutes": 45,
          "subtasks": [{"id": "st-1", "title": "subtask", "completed": false}],
          "tags": ["tag1", "tag2"]
        }
      ]
    }
  ]
}`;

    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }],
        response_format: { type: 'json_object' }
      })
    });

    if (!res.ok) {
      throw new Error(`AI API responded with status ${res.status}`);
    }

    const data = await res.json();
    const parsed = JSON.parse(data.choices[0].message.content);

    let totalXP = 0;
    let totalMinutes = 0;
    parsed.milestones.forEach((m: GeneratedPlanMilestone) => {
      m.missions.forEach((task) => {
        totalXP += task.xpReward || 30;
        totalMinutes += task.estimatedMinutes || 30;
        task.status = 'backlog';
      });
    });

    return {
      goalTitle: parsed.goalTitle || input.goal,
      strategySummary: parsed.strategySummary || `AI-Generated plan for ${input.goal}`,
      totalXP,
      totalEstimatedHours: Number((totalMinutes / 60).toFixed(1)),
      mode: 'neural_llm',
      milestones: parsed.milestones
    };
  } catch (err) {
    console.warn('AI API call failed or misconfigured, gracefully falling back to rule-based engine:', err);
    return generateRuleBasedPlan(input);
  }
}
