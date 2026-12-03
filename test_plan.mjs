import { generateRuleBasedPlan, generateAIPlan } from './src/services/aiPlanner.js';

console.log('====================================================');
console.log('   MISSION X: STRATEGIC DECOMPOSITION RUNNER        ');
console.log('====================================================\n');

const testGoals = [
  {
    goal: 'Learn JavaScript & Modern React in 30 Days',
    category: 'professional',
    timeframeDays: 30,
    dailyMinutes: 45,
    experienceLevel: 'intermediate',
  },
  {
    goal: 'Prepare for Cloud Solutions Architect Exam',
    category: 'study',
    timeframeDays: 21,
    dailyMinutes: 60,
    experienceLevel: 'advanced',
  },
  {
    goal: 'Establish a 10K Endurance Running Routine',
    category: 'health',
    timeframeDays: 45,
    dailyMinutes: 40,
    experienceLevel: 'beginner',
  }
];

for (const input of testGoals) {
  console.log(`\n🎯 TARGET OBJECTIVE: "${input.goal}"`);
  console.log(`   Sector: ${input.category.toUpperCase()} | Timeframe: ${input.timeframeDays} days | Pace: ${input.dailyMinutes} min/day | Level: ${input.experienceLevel}`);
  
  const plan = await generateAIPlan(input);
  
  console.log(`\n📋 ROADMAP SUMMARY: ${plan.strategySummary}`);
  console.log(`   Mode: ${plan.mode} | Total Yield: +${plan.totalXP} XP | Est Effort: ${plan.totalEstimatedHours} hours\n`);

  plan.milestones.forEach((phase, pIdx) => {
    console.log(`   [PHASE ${pIdx + 1}] ${phase.title.toUpperCase()} (Target: Day ${phase.targetDay})`);
    console.log(`   ${phase.description}`);
    
    phase.missions.forEach((m, mIdx) => {
      console.log(`     • [${m.difficulty.toUpperCase()} | +${m.xpReward} XP | ${m.estimatedMinutes}m] ${m.title}`);
      if (m.subtasks && m.subtasks.length > 0) {
        console.log(`       Checklist: ${m.subtasks.map(s => s.title).join(' | ')}`);
      }
    });
    console.log('');
  });

  console.log('----------------------------------------------------');
}

console.log('\n🚀 ALL DECOMPOSITION RUNS EXECUTED SUCCESSFULLY!');
