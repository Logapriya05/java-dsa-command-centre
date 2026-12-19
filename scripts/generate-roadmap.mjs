import fs from 'node:fs';
import path from 'node:path';

const projectRoot = path.resolve(import.meta.dirname, '..');
const csvPath = path.join(projectRoot, 'src', 'data', 'Walmart_SDE1_650_DSA_Assignments.csv');
const outPath = path.join(projectRoot, 'src', 'data', 'roadmapData.ts');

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

function formatDateParts(dateIso) {
  const [yStr, mStr, dStr] = dateIso.split('-');
  const y = Number(yStr);
  const m = Number(mStr) - 1;
  const d = Number(dStr);
  const dt = new Date(Date.UTC(y, m, d));
  const dd = String(d).padStart(2, '0');
  return {
    dateIso,
    dateDisplay: `${dd} ${MONTHS_SHORT[m]} ${y}`,
    fullDateDisplay: `${dd} ${MONTHS_FULL[m]} ${y}`,
    weekday: WEEKDAYS[dt.getUTCDay()],
  };
}

function addDaysIso(startIso, offset) {
  const [y, m, d] = startIso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + offset));
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(dt.getUTCDate()).padStart(2, '0')}`;
}

function parseCsvLine(line) {
  const out = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      out.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

function getCanonicalTitle(title) {
  return title
    .replace(/\s*\(recursive\)$/i, '')
    .replace(/\s*\(alternative approach\)$/i, '')
    .replace(/\s*\(two-pointer approach\)$/i, '')
    .replace(/\s*\(space optimisation\)$/i, '')
    .replace(/\s*\(optimised variant\)$/i, '')
    .replace(/\s*\(heap approach\)$/i, '')
    .replace(/\s*\(optimised\)$/i, '')
    .replace(/\s*\(greedy contrast exercise\)$/i, '')
    .replace(/\s*\(Fenwick\/segment tree\)$/i, '')
    .replace(/\s*\(Fenwick\/tree\)$/i, '')
    .trim();
}

const rawCsv = fs.readFileSync(csvPath, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').trim();
const csvLines = rawCsv.split('\n');
const header = parseCsvLine(csvLines[0]);
if (header[0] !== 'Assignment #' || header.length < 15) {
  throw new Error(`Unexpected CSV header: ${header.join(',')}`);
}

const ROADMAP_VERSION = 'v2-walmart-54d-650';
const warnings = [];
const allAssignments = [];

for (let i = 1; i < csvLines.length; i++) {
  const cols = parseCsvLine(csvLines[i]);
  if (cols.length < 10) continue;
  const assignmentNumber = Number(cols[0]);
  const dateIso = cols[1].trim();
  const dsaDay = Number(cols[2]);
  const dailySlot = Number(cols[3]);
  const mode = cols[4].trim();
  const priority = cols[5].trim();
  const title = cols[6].trim();
  const difficulty = cols[7].trim();
  const topic = cols[8].trim();
  const leetcodeSearchLink = cols[9].trim();

  const expectedDsaDate = addDaysIso('2026-12-23', dsaDay - 1);
  if (dateIso !== expectedDsaDate) {
    warnings.push(
      `CSV Assignment #${assignmentNumber} (DSA Day ${dsaDay}, Slot ${dailySlot}, "${title}") has Date ${dateIso} instead of expected ${expectedDsaDate} (preserved as-is from CSV).`
    );
  }

  const dateParts = formatDateParts(dateIso);
  allAssignments.push({
    id: `${ROADMAP_VERSION}-a-${assignmentNumber}`,
    assignmentNumber,
    dateIso,
    dateDisplay: dateParts.dateDisplay,
    prepDay: dsaDay + 4,
    dsaDay,
    dailySlot,
    mode,
    priority,
    title,
    canonicalTitle: getCanonicalTitle(title),
    difficulty,
    topic,
    leetcodeSearchLink,
  });
}

// 4 Core Java Foundation Days (19–22 Dec 2026)
const CORE_JAVA_SPECS = [
  {
    prepDay: 1,
    dateIso: '2026-12-19',
    topic: 'Java Fundamentals, Syntax & Control Flow',
    focus: 'Java fundamentals, syntax, variables, primitive/reference types, operators, input/output, conditionals, switch, loops and nested loops',
    requiredOutcomes: 'Write small Java programs independently; trace control flow; use methods and parameters; understand arrays at a basic level.',
    subtopics: [
      'Java fundamentals, JDK/JRE/JVM & execution flow',
      'Variables, primitive vs reference types & type casting',
      'Operators, precedence & expressions',
      'Input/output (Scanner & BufferedReader)',
      'Conditionals (if/else, switch expressions)',
      'Loops, nested loops, break & continue',
    ],
    exercises: [
      'Write a menu-driven CLI calculator with switch and loops',
      'Print numeric/star patterns using nested loops without copying',
      'Trace integer overflow and narrowing conversions on sample inputs',
    ],
  },
  {
    prepDay: 2,
    dateIso: '2026-12-20',
    topic: 'Methods, Arrays, Strings & Core OOP',
    focus: 'Methods, arrays, Strings, StringBuilder, OOP: classes, objects, constructors, encapsulation, inheritance, polymorphism, abstraction and interfaces',
    requiredOutcomes: 'Explain and implement core OOP concepts; manipulate arrays and strings; distinguish String immutability and StringBuilder use.',
    subtopics: [
      'Methods, pass-by-value & overloading',
      '1D/2D arrays & in-place traversal',
      'String immutability, String pool & StringBuilder',
      'Classes, objects, constructors & encapsulation',
      'Inheritance, super & runtime polymorphism',
      'Abstract classes & interfaces',
    ],
    exercises: [
      'Reverse an array in-place and find the second largest element',
      'Build a StringBuilder palindrome and character-frequency utility',
      'Model BankAccount / Employee hierarchy demonstrating overriding and interfaces',
    ],
  },
  {
    prepDay: 3,
    dateIso: '2026-12-21',
    topic: 'Exceptions, Generics & Collections Framework',
    focus: 'Exception handling, generics, Collections: List, Set, Map, Queue, Deque, ArrayList, HashSet, HashMap, PriorityQueue, sorting, Comparable, Comparator, equals/hashCode, basic lambdas',
    requiredOutcomes: 'Choose suitable collections; perform common operations; explain hashing contracts and comparison; write basic collection-based Java code.',
    subtopics: [
      'Exception handling (checked vs unchecked, try/catch/finally, custom exceptions)',
      'Generics (type parameters, bounds, wildcards)',
      'List, Set, Map, Queue & Deque interfaces',
      'ArrayList, HashSet, HashMap & PriorityQueue internals',
      'equals/hashCode contract, Comparable & Comparator',
      'Basic lambdas & functional interfaces',
    ],
    exercises: [
      'Build a frequency counter using HashMap and sort entries with Comparator',
      'Implement equals/hashCode for a custom value class and test in HashSet',
      'Use PriorityQueue to find top-k elements from an array',
    ],
  },
  {
    prepDay: 4,
    dateIso: '2026-12-22',
    topic: 'DSA Overview, Complexity & Problem-Solving Bridge',
    focus: 'DSA overview; arrays, strings, linked lists, stacks, queues, heaps, trees and graphs; brute force vs optimisation; Big-O; best/average/worst; time/space; recursion/call stack; constraints, edge cases, test cases',
    requiredOutcomes: 'Identify constraints, outline brute force, recognise a plausible pattern/data structure, estimate complexity and test boundary cases.',
    subtopics: [
      'DSA overview: arrays, strings, linked lists, stacks, queues, heaps, trees & graphs',
      'Brute force vs optimisation & pattern recognition',
      'Big-O notation, best/average/worst cases & time/space complexity',
      'Recursion & call-stack tracing',
      'Constraints analysis, integer overflow & edge/test cases',
    ],
    exercises: [
      'Implement iterative & recursive binary search from a blank file',
      'Implement a stack and queue backed by ArrayDeque/arrays',
      'Write boundary test cases (empty, single element, duplicates, negatives)',
    ],
  },
];

const days = [];

for (const spec of CORE_JAVA_SPECS) {
  const dp = formatDateParts(spec.dateIso);
  days.push({
    id: `${ROADMAP_VERSION}-day-${spec.prepDay}`,
    prepDay: spec.prepDay,
    dateIso: dp.dateIso,
    dateDisplay: dp.dateDisplay,
    weekday: dp.weekday,
    fullDateDisplay: dp.fullDateDisplay,
    topic: spec.topic,
    type: 'core-java',
    coreJava: {
      focus: spec.focus,
      requiredOutcomes: spec.requiredOutcomes,
      subtopics: spec.subtopics.map((title, idx) => ({
        id: `${ROADMAP_VERSION}-cj-${spec.prepDay}-sub-${idx + 1}`,
        title,
      })),
      exercises: spec.exercises.map((text, idx) => ({
        id: `${ROADMAP_VERSION}-cj-${spec.prepDay}-ex-${idx + 1}`,
        text,
      })),
      checklist: [
        { id: `${ROADMAP_VERSION}-cj-${spec.prepDay}-chk-1`, text: 'Review all core concepts and take closed-book notes' },
        { id: `${ROADMAP_VERSION}-cj-${spec.prepDay}-chk-2`, text: 'Complete all Java coding exercises from a blank file' },
        { id: `${ROADMAP_VERSION}-cj-${spec.prepDay}-chk-3`, text: 'Verify time/space complexity and edge cases' },
        { id: `${ROADMAP_VERSION}-cj-${spec.prepDay}-chk-4`, text: 'Complete day-end self-assessment' },
      ],
      assessmentPrompt: spec.requiredOutcomes,
    },
  });
}

// 50 DSA Days (23 Dec 2026 – 10 Feb 2027)
for (let dsaDay = 1; dsaDay <= 50; dsaDay++) {
  const prepDay = dsaDay + 4;
  const officialDateIso = addDaysIso('2026-12-23', dsaDay - 1);
  const dp = formatDateParts(officialDateIso);
  const dayAssignments = allAssignments.filter((a) => a.dsaDay === dsaDay);
  const activeSolve = dayAssignments.filter((a) => a.mode === 'Active solve');
  const approachBased = dayAssignments.filter((a) => a.mode === 'Approach-based');

  const uniqueTopics = [];
  for (const a of dayAssignments) {
    if (!uniqueTopics.includes(a.topic)) uniqueTopics.push(a.topic);
  }
  const topicSequence = uniqueTopics.join(' → ');

  days.push({
    id: `${ROADMAP_VERSION}-day-${prepDay}`,
    prepDay,
    dsaDay,
    dateIso: dp.dateIso,
    dateDisplay: dp.dateDisplay,
    weekday: dp.weekday,
    fullDateDisplay: dp.fullDateDisplay,
    topic: topicSequence,
    type: 'dsa',
    dsa: {
      dsaDay,
      topicSequence,
      topics: uniqueTopics,
      assignments: dayAssignments,
      activeSolve,
      approachBased,
      dailyChecklist: [
        { id: `${ROADMAP_VERSION}-dsa-${dsaDay}-chk-1`, text: 'Complete Must solve problems (slots 1–3) independently' },
        { id: `${ROADMAP_VERSION}-dsa-${dsaDay}-chk-2`, text: 'Complete Need to solve problems (slots 4–6) with edge-case tests' },
        { id: `${ROADMAP_VERSION}-dsa-${dsaDay}-chk-3`, text: 'Complete Should solve problems (slots 7–8) if core set is secure' },
        { id: `${ROADMAP_VERSION}-dsa-${dsaDay}-chk-4`, text: 'Derive & dry-run Approach-based slots (slots 9–13)' },
        { id: `${ROADMAP_VERSION}-dsa-${dsaDay}-chk-5`, text: 'Record complexity, mistakes, and revisit dates' },
      ],
    },
  });
}

// Validation
const difficultyCounts = { Easy: 0, Medium: 0, Hard: 0 };
const priorityCounts = {
  'Must solve': 0,
  'Need to solve': 0,
  'Should solve': 0,
  'Must see approach': 0,
  'Should see approach': 0,
  Stretch: 0,
};
const topicSet = new Set();

for (const a of allAssignments) {
  difficultyCounts[a.difficulty] = (difficultyCounts[a.difficulty] ?? 0) + 1;
  priorityCounts[a.priority] = (priorityCounts[a.priority] ?? 0) + 1;
  topicSet.add(a.topic);
}

const activeSolveCount = allAssignments.filter((a) => a.mode === 'Active solve').length;
const approachBasedCount = allAssignments.filter((a) => a.mode === 'Approach-based').length;

const isValidStructure =
  days.length === 54 &&
  days.filter((d) => d.type === 'core-java').length === 4 &&
  days.filter((d) => d.type === 'dsa').length === 50 &&
  allAssignments.length === 650 &&
  activeSolveCount === 400 &&
  approachBasedCount === 250 &&
  difficultyCounts.Easy === 150 &&
  difficultyCounts.Medium === 420 &&
  difficultyCounts.Hard === 80;

const metadata = {
  roadmapVersion: ROADMAP_VERSION,
  title: '54-Day Java Core + DSA Command Centre',
  schedule: '19 December 2026 – 10 February 2027 (54 calendar days)',
  startDateIso: '2026-12-19',
  endDateIso: '2027-02-10',
  coreJavaStartIso: '2026-12-19',
  coreJavaEndIso: '2026-12-22',
  dsaStartIso: '2026-12-23',
  dsaEndIso: '2027-02-10',
  totalDays: 54,
  coreJavaDays: 4,
  dsaDays: 50,
  totalAssignments: allAssignments.length,
  activeSolveCount,
  approachBasedCount,
};

const validationReport = {
  roadmapVersion: ROADMAP_VERSION,
  totalDays: days.length,
  coreJavaDays: days.filter((d) => d.type === 'core-java').length,
  dsaDays: days.filter((d) => d.type === 'dsa').length,
  totalAssignments: allAssignments.length,
  activeSolveCount,
  approachBasedCount,
  difficultyCounts,
  priorityCounts,
  uniqueTopics: Array.from(topicSet),
  warnings,
  isValidStructure,
};

const tsOutput = `// AUTO-GENERATED FROM src/data/Walmart_SDE1_650_DSA_Assignments.csv BY scripts/generate-roadmap.mjs
// Do not edit manually.

import type { ProblemAssignment, RoadmapDay, RoadmapMetadata, ValidationReport } from '../types/roadmap';

export const ROADMAP_METADATA: RoadmapMetadata = ${JSON.stringify(metadata, null, 2)};

export const ROADMAP_VALIDATION: ValidationReport = ${JSON.stringify(validationReport, null, 2)};

export const ROADMAP_DAYS: RoadmapDay[] = ${JSON.stringify(days, null, 2)};

export const ALL_PROBLEM_ASSIGNMENTS: ProblemAssignment[] = ROADMAP_DAYS.flatMap(
  (day) => (day.dsa ? day.dsa.assignments : [])
);
`;

fs.writeFileSync(outPath, tsOutput, 'utf8');
console.log('Validation Report:', JSON.stringify(validationReport, null, 2));
