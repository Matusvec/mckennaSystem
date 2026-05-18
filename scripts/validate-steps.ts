/**
 * @file scripts/validate-steps.ts
 *
 * Validates the 80 Steps seed data in lib/data/steps.ts.
 *
 * Run via: pnpm validate:steps
 *
 * Asserts:
 *   1. STEPS.length === 80
 *   2. Every step number 1–80 appears exactly once
 *   3. Every step has a valid stage
 *   4. MILESTONES is consistent with STEPS
 *   5. stepCountByStage() sums to 80
 *   6. isMilestone() is consistent with MILESTONES array
 */

import { STEPS, STAGES, MILESTONES, getStep, stepsByStage, stepCountByStage, isMilestone } from '../lib/data/steps.js'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

let failures = 0
let passes = 0

function assert(condition: boolean, label: string, detail?: string): void {
  if (condition) {
    console.log(`  PASS  ${label}`)
    passes++
  } else {
    console.error(`  FAIL  ${label}${detail ? ` — ${detail}` : ''}`)
    failures++
  }
}

// ---------------------------------------------------------------------------
// Assertions
// ---------------------------------------------------------------------------

console.log('\n80 Steps seed data validator\n')

// 1. Total count
assert(STEPS.length === 80, 'STEPS.length === 80', `got ${STEPS.length}`)

// 2. Every step number 1–80 appears exactly once
const stepNumbers = STEPS.map((s) => s.number)
const uniqueNumbers = new Set(stepNumbers)
assert(uniqueNumbers.size === 80, 'All 80 step numbers are unique', `got ${uniqueNumbers.size} unique numbers`)
for (let i = 1; i <= 80; i++) {
  assert(uniqueNumbers.has(i), `Step ${i} is present`)
}

// 3. Steps are sorted ascending
let sortedOk = true
for (let i = 1; i < STEPS.length; i++) {
  if (STEPS[i].number <= STEPS[i - 1].number) {
    sortedOk = false
    break
  }
}
assert(sortedOk, 'STEPS are sorted ascending by number')

// 4. Every step has a valid stage
const validStages = new Set<string>(['planning', 'launch', 'stabilization'])
const invalidStageSteps = STEPS.filter((s) => !validStages.has(s.stage))
assert(invalidStageSteps.length === 0, 'Every step has a valid stage', invalidStageSteps.map((s) => `#${s.number}`).join(', '))

// 5. Stage ranges are coherent
const [planningMin, planningMax] = STAGES.planning.range
const [launchMin, launchMax] = STAGES.launch.range
const [stabMin, stabMax] = STAGES.stabilization.range

assert(planningMin === 1 && planningMax === 27, 'Planning range is [1, 27]')
assert(launchMin === 28 && launchMax === 58, 'Launch range is [28, 58]')
assert(stabMin === 59 && stabMax === 80, 'Stabilization range is [59, 80]')

// 6. stepCountByStage sums to 80
const counts = stepCountByStage()
const totalCount = counts.planning + counts.launch + counts.stabilization
assert(totalCount === 80, `stepCountByStage() sums to 80`, `got ${totalCount}`)
assert(counts.planning === 27, `planning count === 27`, `got ${counts.planning}`)
assert(counts.launch === 31, `launch count === 31`, `got ${counts.launch}`)
assert(counts.stabilization === 22, `stabilization count === 22`, `got ${counts.stabilization}`)

// 7. stepsByStage covers all steps
const allViaStage = [
  ...stepsByStage('planning'),
  ...stepsByStage('launch'),
  ...stepsByStage('stabilization'),
]
assert(allViaStage.length === 80, 'stepsByStage() total is 80', `got ${allViaStage.length}`)

// 8. MILESTONES is consistent with STEPS
const stepsWithMilestone = STEPS.filter((s) => s.isMilestone).map((s) => s.number)
const milestoneSorted = [...MILESTONES].sort((a, b) => a - b)
const stepsWithMilestoneSorted = [...stepsWithMilestone].sort((a, b) => a - b)
assert(
  JSON.stringify(milestoneSorted) === JSON.stringify(stepsWithMilestoneSorted),
  'MILESTONES matches isMilestone flags on STEPS',
  `MILESTONES=[${milestoneSorted}] vs flags=[${stepsWithMilestoneSorted}]`
)

// Expected milestones from ROADMAP.md Phase 4
const EXPECTED_MILESTONES = [28, 33, 48, 49, 58, 78]
assert(
  JSON.stringify(milestoneSorted) === JSON.stringify(EXPECTED_MILESTONES),
  `MILESTONES === [${EXPECTED_MILESTONES.join(', ')}]`,
  `got [${milestoneSorted.join(', ')}]`
)
assert(MILESTONES.length === 6, `6 milestones total`, `got ${MILESTONES.length}`)

// 9. isMilestone() is consistent
for (const n of EXPECTED_MILESTONES) {
  assert(isMilestone(n), `isMilestone(${n}) === true`)
}
assert(!isMilestone(1), 'isMilestone(1) === false')
assert(!isMilestone(80), 'isMilestone(80) === false')

// 10. getStep() works correctly
const step28 = getStep(28)
assert(step28 !== undefined && step28.title === 'Register the business', 'getStep(28) returns correct step')
assert(getStep(0) === undefined, 'getStep(0) === undefined')
assert(getStep(81) === undefined, 'getStep(81) === undefined')

// ---------------------------------------------------------------------------
// Summary
// ---------------------------------------------------------------------------

console.log(`\nResults: ${passes} passed, ${failures} failed\n`)

if (failures > 0) {
  process.exit(1)
}
