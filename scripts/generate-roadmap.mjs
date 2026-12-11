import fs from 'node:fs';
import path from 'node:path';

const projectRoot = path.resolve(import.meta.dirname, '..');
const mdPath = path.join(projectRoot, 'src', 'data', 'roadmap.md');
const outPath = path.join(projectRoot, 'src', 'data', 'roadmapData.ts');

const raw = fs.readFileSync(mdPath, 'utf8').replace(/\r\n/g, '\n');
const lines = raw.split('\n');

const MONTHS_FULL = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];
const WEEKDAYS = [
  'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday',
];

function computeOfficialDate(dayNumber) {
  // Official start date: Day 1 = 11 December 2026
  const base = new Date(Date.UTC(2026, 11, 11));
  base.setUTCDate(base.getUTCDate() + (dayNumber - 1));
  const y = base.getUTCFullYear();
  const m = base.getUTCMonth();
  const d = base.getUTCDate();
  const dd = String(d).padStart(2, '0');
  const mm = String(m + 1).padStart(2, '0');
  return {
    dateIso: `${y}-${mm}-${dd}`,
    dateDisplay: `${dd} ${MONTHS_SHORT[m]} ${y}`,
    fullDateDisplay: `${dd} ${MONTHS_FULL[m]} ${y}`,
    weekday: WEEKDAYS[base.getUTCDay()],
  };
}

function getCanonicalTitle(title) {
  let clean = title.trim();
  const suffixPatterns = [
    /\s*-\s*timed redo$/i,
    /\s*-\s*review$/i,
    /\s*-\s*explain without code$/i,
    /\s*-\s*explain invariant$/i,
    /\s*-\s*compare heap\/quickselect$/i,
    /\s*-\s*compare heap and quickselect$/i,
    /\s*-\s*explain recursion$/i,
    /\s*-\s*derive recursion$/i,
    /\s*-\s*explain cycle detection$/i,
    /\s*-\s*derive cycle detection$/i,
    /\s*-\s*explain state and transition$/i,
    /\s*-\s*derive state and transition$/i,
    /\s*-\s*derive recurrence$/i,
    /\s*-\s*explain O\(1\) design$/i,
    /\s*-\s*derive and dry-run$/i,
    /\s*-\s*explain two heaps$/i,
    /\s*-\s*explain BFS shortest path$/i,
    /\s*-\s*derive 2D DP$/i,
    /\s*-\s*compare two pointers and stack$/i,
    /\s*-\s*explain binary-search invariant$/i,
    /\s*-\s*explain encoding$/i,
    /\s*-\s*design review$/i,
    /\s*-\s*two-pointer review$/i,
    /\s*-\s*partition review$/i,
    /\s*-\s*prefix\/hash review$/i,
    /\s*-\s*window review$/i,
    /\s*-\s*proof review$/i,
    /\s*-\s*alternate binary-search bounds$/i,
    /\s*-\s*stack method$/i,
    /\s*-\s*deque method$/i,
    /\s*-\s*heap method$/i,
    /\s*-\s*recursive baseline$/i,
    /\s*-\s*recursive tree$/i,
    /\s*-\s*recursive$/i,
    /\s*-\s*merge sort$/i,
    /\s*-\s*quicksort$/i,
    /\s*-\s*trie approach$/i,
    /\s*-\s*multi-source BFS$/i,
    /\s*-\s*DSU$/i,
    /\s*-\s*greedy proof$/i,
    /\s*-\s*greedy heap$/i,
    /\s*-\s*greedy$/i,
    /\s*-\s*tabulation$/i,
    /\s*-\s*DP formulation$/i,
    /\s*-\s*DP$/i,
    /\s*-\s*2D$/i,
    /\s*-\s*subset transform$/i,
    /\s*-\s*minimum coins$/i,
    /\s*-\s*unbounded knapsack$/i,
    /\s*-\s*order matters$/i,
    /\s*-\s*bitmask DP$/i,
    /\s*-\s*bitmask$/i,
    /\s*-\s*XOR$/i,
    /\s*-\s*Sieve of Eratosthenes$/i,
    /\s*-\s*binary exponentiation$/i,
    /\s*-\s*cycle detection$/i,
  ];
  for (const pat of suffixPatterns) {
    clean = clean.replace(pat, '');
  }
  return clean.trim();
}

// 1. Parse calendar at a glance (topics & day numbers; dates overridden by official 11 Dec 2026 start)
const calendarMap = new Map();
for (const line of lines) {
  const m = line.match(/^- \*\*Day (\d+) — (\d+) (\w+) (\d{4}) \((\w+)\):\*\* (.+)$/);
  if (m) {
    const dayNumber = parseInt(m[1], 10);
    const official = computeOfficialDate(dayNumber);
    const topic = m[6].trim();
    calendarMap.set(dayNumber, { dayNumber, ...official, topic });
  }
}

// 2. Parse daily execution protocol
const dailyExecutionProtocol = [];
let inProtocol = false;
for (const line of lines) {
  if (line.startsWith('## Daily execution protocol')) { inProtocol = true; continue; }
  if (inProtocol && line.startsWith('## ')) { inProtocol = false; break; }
  if (inProtocol) {
    const m = line.match(/^\d+\.\s+(.+)$/);
    if (m) dailyExecutionProtocol.push(m[1].trim());
  }
}

// 3. Parse Weekly checkpoints
const weeklyCheckpoints = [];
let inCheckpoints = false;
for (const line of lines) {
  if (line.startsWith('# Weekly checkpoints and quality gates')) { inCheckpoints = true; continue; }
  if (inCheckpoints && line.startsWith('# ')) { inCheckpoints = false; break; }
  if (inCheckpoints && line.startsWith('| After Day ')) {
    const cols = line.split('|').map(s => s.trim()).filter(Boolean);
    if (cols.length >= 2) {
      const dm = cols[0].match(/After Day (\d+)/);
      if (dm) {
        weeklyCheckpoints.push({
          afterDay: parseInt(dm[1], 10),
          title: cols[0],
          requiredEvidence: cols[1],
        });
      }
    }
  }
}

// 4. Parse Java implementation rules
const javaImplementationRules = [];
let inRules = false;
for (const line of lines) {
  if (line.startsWith('# Recommended Java implementation rules')) { inRules = true; continue; }
  if (inRules && line.startsWith('# ')) { inRules = false; break; }
  if (inRules && line.startsWith('- ')) {
    javaImplementationRules.push(line.slice(2).trim());
  }
}

// 5. Parse all 50 days
const days = [];
const dateMismatches = [];
const warnings = [];

let i = 0;
while (i < lines.length) {
  const dayHeader = lines[i].match(/^## Day (\d+) — (\d+) (\w+) (\d{4}): (.+)$/);
  if (!dayHeader) {
    i++;
    continue;
  }

  const dayNumber = parseInt(dayHeader[1], 10);
  const official = computeOfficialDate(dayNumber);
  const fullDateDisplay = official.fullDateDisplay;
  const dateIso = official.dateIso;
  const topic = dayHeader[5].trim();
  const cal = calendarMap.get(dayNumber);

  if (!cal) {
    warnings.push(`Day ${dayNumber} missing from 50-day calendar at a glance.`);
  } else {
    if (cal.dateIso !== dateIso) {
      dateMismatches.push(`Day ${dayNumber}: calendar date ${cal.dateIso} != section date ${dateIso}`);
    }
    if (cal.topic !== topic) {
      warnings.push(`Day ${dayNumber}: calendar topic "${cal.topic}" != section topic "${topic}"`);
    }
  }

  const isCoreJava = dayNumber <= 6;
  const dayObj = {
    dayNumber,
    dateIso,
    dateDisplay: official.dateDisplay,
    weekday: official.weekday,
    fullDateDisplay,
    topic,
    subtopics: [],
    type: isCoreJava ? 'core-java' : 'dsa',
  };

  i++;
  let section = '';
  const learnInOrder = [];
  const codingDrills = [];
  const exitCriteria = [];
  const conceptsToMaster = [];
  const activeSolve = [];
  const approachBased = [];
  const dailyChecklist = [];

  while (i < lines.length && !lines[i].match(/^## Day \d+/) && !lines[i].startsWith('# Part II') && !lines[i].startsWith('# Weekly checkpoints')) {
    const l = lines[i];
    if (l.startsWith('### Learn in this order')) { section = 'learn'; i++; continue; }
    if (l.startsWith('### Required coding drills')) { section = 'drills'; i++; continue; }
    if (l.startsWith('### Day-end exit criteria')) { section = 'exit'; i++; continue; }
    if (l.startsWith('### Concepts to master')) { section = 'concepts'; i++; continue; }
    if (l.startsWith('### Active-Solve')) { section = 'active'; i++; continue; }
    if (l.startsWith('### Approach-Based')) { section = 'approach'; i++; continue; }
    if (l.startsWith('### Daily completion checklist')) { section = 'checklist'; i++; continue; }

    if (section === 'learn') {
      const m = l.match(/^(\d+)\.\s+(.+)$/);
      if (m) learnInOrder.push({ id: `d${dayNumber}-learn-${m[1]}`, text: m[2].trim() });
    } else if (section === 'drills') {
      const m = l.match(/^- \[ \] (.+)$/);
      if (m) codingDrills.push({ id: `d${dayNumber}-drill-${codingDrills.length + 1}`, text: m[1].trim() });
    } else if (section === 'exit') {
      const m = l.match(/^- \[ \] (.+)$/);
      if (m) exitCriteria.push({ id: `d${dayNumber}-exit-${exitCriteria.length + 1}`, text: m[1].trim() });
    } else if (section === 'concepts') {
      const m = l.match(/^- (.+)$/);
      if (m) conceptsToMaster.push(m[1].trim());
    } else if (section === 'checklist') {
      const m = l.match(/^- \[ \] (.+)$/);
      if (m) dailyChecklist.push({ id: `d${dayNumber}-chk-${dailyChecklist.length + 1}`, text: m[1].trim() });
    } else if (section === 'active' && l.startsWith('|') && !l.startsWith('| #') && !l.startsWith('|---')) {
      const cols = l.split('|').map(s => s.trim()).filter(Boolean);
      if (cols.length >= 4) {
        const order = parseInt(cols[0], 10);
        const title = cols[1];
        const difficulty = cols[2];
        const priority = cols[3].replace(/\*\*/g, '').trim();
        const canonicalTitle = getCanonicalTitle(title);
        activeSolve.push({
          id: `day-${String(dayNumber).padStart(2, '0')}-active-${order}`,
          dayNumber,
          dateIso,
          dateDisplay: dayObj.dateDisplay,
          topic,
          track: 'active-solve',
          order,
          title,
          canonicalTitle,
          isReviewOrVariant: canonicalTitle !== title,
          difficulty,
          priority,
        });
      }
    } else if (section === 'approach' && l.startsWith('|') && !l.startsWith('| #') && !l.startsWith('|---')) {
      const cols = l.split('|').map(s => s.trim()).filter(Boolean);
      if (cols.length >= 5) {
        const order = parseInt(cols[0], 10);
        const title = cols[1];
        const difficulty = cols[2];
        const priority = cols[3].replace(/\*\*/g, '').trim();
        const expectedOutput = cols[4];
        const canonicalTitle = getCanonicalTitle(title);
        approachBased.push({
          id: `day-${String(dayNumber).padStart(2, '0')}-approach-${order}`,
          dayNumber,
          dateIso,
          dateDisplay: dayObj.dateDisplay,
          topic,
          track: 'approach-based',
          order,
          title,
          canonicalTitle,
          isReviewOrVariant: canonicalTitle !== title,
          difficulty,
          priority,
          expectedOutput,
        });
      }
    }
    i++;
  }

  if (isCoreJava) {
    dayObj.coreJava = { learnInOrder, codingDrills, exitCriteria };
    dayObj.subtopics = learnInOrder.map(x => x.text);
  } else {
    dayObj.dsa = { conceptsToMaster, activeSolve, approachBased, dailyChecklist };
    dayObj.subtopics = [
      topic,
      `Active Solve (${activeSolve.length})`,
      `Approach-Based (${approachBased.length})`,
    ];
  }

  days.push(dayObj);
}

// Validation
const allProblems = days.flatMap(d => d.dsa ? [...d.dsa.activeSolve, ...d.dsa.approachBased] : []);
const activeSolveCount = days.reduce((acc, d) => acc + (d.dsa ? d.dsa.activeSolve.length : 0), 0);
const approachBasedCount = days.reduce((acc, d) => acc + (d.dsa ? d.dsa.approachBased.length : 0), 0);

const actualDifficulty = { Easy: 0, Medium: 0, Hard: 0, Total: allProblems.length };
const priorityCounts = {
  'Must Solve': 0,
  'Need to Solve': 0,
  'Should Solve': 0,
  'Stretch': 0,
  'Good to Solve': 0,
  'Good to Know': 0,
};

for (const p of allProblems) {
  if (actualDifficulty[p.difficulty] !== undefined) {
    actualDifficulty[p.difficulty]++;
  } else {
    warnings.push(`Unknown difficulty "${p.difficulty}" on ${p.id}`);
  }
  if (priorityCounts[p.priority] !== undefined) {
    priorityCounts[p.priority]++;
  } else {
    warnings.push(`Unknown priority "${p.priority}" on ${p.id}`);
  }
}

const statedDifficulty = { Easy: 250, Medium: 380, Hard: 70, Total: 700 };
if (actualDifficulty.Easy !== statedDifficulty.Easy || actualDifficulty.Medium !== statedDifficulty.Medium || actualDifficulty.Hard !== statedDifficulty.Hard) {
  warnings.push(
    `Difficulty distribution mismatch: Roadmap header table states Easy=${statedDifficulty.Easy}, Medium=${statedDifficulty.Medium}, Hard=${statedDifficulty.Hard} (Total ${statedDifficulty.Total}), whereas the actual problem tables in Days 7–50 contain Easy=${actualDifficulty.Easy}, Medium=${actualDifficulty.Medium}, Hard=${actualDifficulty.Hard} (Total ${actualDifficulty.Total}).`
  );
}

const uniqueCanonicalProblems = new Set(allProblems.map(p => p.canonicalTitle.toLowerCase())).size;

const validationReport = {
  totalDays: days.length,
  coreJavaDays: days.filter(d => d.type === 'core-java').length,
  dsaDays: days.filter(d => d.type === 'dsa').length,
  activeSolveCount,
  approachBasedCount,
  totalAssignments: allProblems.length,
  uniqueCanonicalProblems,
  statedDifficulty,
  actualDifficulty,
  priorityCounts,
  dateMismatches,
  warnings,
  isValidStructure: days.length === 50 && activeSolveCount === 350 && approachBasedCount === 350 && dateMismatches.length === 0,
};

const metadata = {
  title: '50-Day Java Core + DSA Interview Roadmap',
  schedule: '11 December 2026 – 29 January 2027 (50 calendar days)',
  startDateIso: '2026-12-11',
  endDateIso: '2027-01-29',
  target: 'Java Core foundation + sequential DSA preparation for fresher SDE/backend interviews.',
  totalDays: 50,
  coreJavaDays: 6,
  dsaDays: 44,
  dailyExecutionProtocol,
  javaImplementationRules,
  weeklyCheckpoints,
};

const tsContent = `// AUTO-GENERATED FROM src/data/roadmap.md BY scripts/generate-roadmap.mjs
// Do not edit manually; source of truth is src/data/roadmap.md

import type { RoadmapDay, RoadmapMetadata, ValidationReport, ProblemAssignment } from '../types/roadmap';

export const ROADMAP_METADATA: RoadmapMetadata = ${JSON.stringify(metadata, null, 2)};

export const ROADMAP_VALIDATION: ValidationReport = ${JSON.stringify(validationReport, null, 2)};

export const ROADMAP_DAYS: RoadmapDay[] = ${JSON.stringify(days, null, 2)};

export const ALL_PROBLEM_ASSIGNMENTS: ProblemAssignment[] = ROADMAP_DAYS.flatMap(
  (day) => (day.dsa ? [...day.dsa.activeSolve, ...day.dsa.approachBased] : [])
);
`;

fs.writeFileSync(outPath, tsContent, 'utf8');
console.log('Validation Report:', JSON.stringify(validationReport, null, 2));
