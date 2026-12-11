// AUTO-GENERATED FROM src/data/roadmap.md BY scripts/generate-roadmap.mjs
// Do not edit manually; source of truth is src/data/roadmap.md

import type { RoadmapDay, RoadmapMetadata, ValidationReport, ProblemAssignment } from '../types/roadmap';

export const ROADMAP_METADATA: RoadmapMetadata = {
  "title": "50-Day Java Core + DSA Interview Roadmap",
  "schedule": "11 December 2026 – 29 January 2027 (50 calendar days)",
  "startDateIso": "2026-12-11",
  "endDateIso": "2027-01-29",
  "target": "Java Core foundation + sequential DSA preparation for fresher SDE/backend interviews.",
  "totalDays": 50,
  "coreJavaDays": 6,
  "dsaDays": 44,
  "dailyExecutionProtocol": [
    "Learn the day's pattern and write a 5–10 line summary before coding.",
    "For Active Solve, attempt each Must Solve problem without hints first. Set a 25–40 minute cap for Easy/Medium and 45–60 minutes for Hard.",
    "If stuck: identify the brute force, derive the optimized pattern, take one hint, then close the solution and implement from memory.",
    "Test empty input, one element, duplicates, negative values, boundary indices and integer limits where relevant.",
    "Record: first-attempt result, hint usage, time, bug type, complexity and a one-line lesson.",
    "For Approach-Based problems, write the pattern, invariant/state, data structure, complexity and one dry run. Do not silently count reading as solving.",
    "End each day with a 20-minute closed-book recall of the previous day's patterns."
  ],
  "javaImplementationRules": [
    "Prefer `ArrayList`, `HashMap`, `HashSet`, `ArrayDeque` and `PriorityQueue` where appropriate; understand the trade-offs rather than using them blindly.",
    "Use `long` when sums/products can exceed `int` bounds.",
    "For custom sorting, implement `Comparator` clearly; avoid subtraction-based comparators because of overflow.",
    "For BFS use `ArrayDeque`; for Dijkstra use `PriorityQueue` with stale-entry handling.",
    "For graph adjacency lists, use `List<List<Integer>>` or typed edge classes; document whether the graph is directed/weighted.",
    "For recursion/backtracking, identify base cases and undo state changes correctly.",
    "For DP, write the state, transition, base cases, iteration order and answer location before coding."
  ],
  "weeklyCheckpoints": [
    {
      "afterDay": 6,
      "title": "After Day 6",
      "requiredEvidence": "Can write Java classes, use arrays/strings, explain OOP, exceptions, generics and collections; can code simple methods without help."
    },
    {
      "afterDay": 16,
      "title": "After Day 16",
      "requiredEvidence": "Comfortable with arrays, hashing, strings, two pointers, sliding window, prefix sums, sorting and binary search."
    },
    {
      "afterDay": 26,
      "title": "After Day 26",
      "requiredEvidence": "Can implement linked lists, stacks, monotonic stacks, queues, heaps, recursion and standard backtracking."
    },
    {
      "afterDay": 36,
      "title": "After Day 36",
      "requiredEvidence": "Can traverse trees, solve BST/trie patterns, and explain BFS/DFS, topological sort and shortest paths."
    },
    {
      "afterDay": 46,
      "title": "After Day 46",
      "requiredEvidence": "Can recognize greedy and core DP patterns; derive states and transitions rather than memorize code."
    },
    {
      "afterDay": 50,
      "title": "After Day 50",
      "requiredEvidence": "Complete timed mixed practice; maintain a list of weak patterns and schedule second-pass revision after this roadmap."
    }
  ]
};

export const ROADMAP_VALIDATION: ValidationReport = {
  "totalDays": 50,
  "coreJavaDays": 6,
  "dsaDays": 44,
  "activeSolveCount": 350,
  "approachBasedCount": 350,
  "totalAssignments": 700,
  "uniqueCanonicalProblems": 575,
  "statedDifficulty": {
    "Easy": 250,
    "Medium": 380,
    "Hard": 70,
    "Total": 700
  },
  "actualDifficulty": {
    "Easy": 250,
    "Medium": 380,
    "Hard": 70,
    "Total": 700
  },
  "priorityCounts": {
    "Must Solve": 132,
    "Need to Solve": 132,
    "Should Solve": 86,
    "Stretch": 86,
    "Good to Solve": 132,
    "Good to Know": 132
  },
  "dateMismatches": [],
  "warnings": [],
  "isValidStructure": true
};

export const ROADMAP_DAYS: RoadmapDay[] = [
  {
    "dayNumber": 1,
    "dateIso": "2026-12-11",
    "dateDisplay": "11 Dec 2026",
    "weekday": "Friday",
    "fullDateDisplay": "11 December 2026",
    "topic": "Java setup, syntax and execution model",
    "subtopics": [
      "JDK vs JRE vs JVM; compilation and bytecode",
      "Install/configure JDK 21; compile and run from terminal",
      "class structure, main method, packages",
      "primitive types, variables, literals and type conversion",
      "operators, precedence and expressions",
      "Scanner and BufferedReader basics",
      "if/else, switch, loops",
      "break, continue, nested loops",
      "methods, parameters, return values and overloading",
      "scope and stack-frame intuition"
    ],
    "type": "core-java",
    "coreJava": {
      "learnInOrder": [
        {
          "id": "d1-learn-1",
          "text": "JDK vs JRE vs JVM; compilation and bytecode"
        },
        {
          "id": "d1-learn-2",
          "text": "Install/configure JDK 21; compile and run from terminal"
        },
        {
          "id": "d1-learn-3",
          "text": "class structure, main method, packages"
        },
        {
          "id": "d1-learn-4",
          "text": "primitive types, variables, literals and type conversion"
        },
        {
          "id": "d1-learn-5",
          "text": "operators, precedence and expressions"
        },
        {
          "id": "d1-learn-6",
          "text": "Scanner and BufferedReader basics"
        },
        {
          "id": "d1-learn-7",
          "text": "if/else, switch, loops"
        },
        {
          "id": "d1-learn-8",
          "text": "break, continue, nested loops"
        },
        {
          "id": "d1-learn-9",
          "text": "methods, parameters, return values and overloading"
        },
        {
          "id": "d1-learn-10",
          "text": "scope and stack-frame intuition"
        }
      ],
      "codingDrills": [
        {
          "id": "d1-drill-1",
          "text": "Write a temperature converter"
        },
        {
          "id": "d1-drill-2",
          "text": "Build a menu-driven calculator"
        },
        {
          "id": "d1-drill-3",
          "text": "Print number/star patterns without copying"
        },
        {
          "id": "d1-drill-4",
          "text": "Trace integer overflow and narrowing conversions"
        }
      ],
      "exitCriteria": [
        {
          "id": "d1-exit-1",
          "text": "Explain today's concepts without notes."
        },
        {
          "id": "d1-exit-2",
          "text": "Write at least one small program from a blank file."
        },
        {
          "id": "d1-exit-3",
          "text": "Identify the time/space complexity of the day's algorithmic drills."
        },
        {
          "id": "d1-exit-4",
          "text": "Commit the code or save it in a clearly named daily folder."
        }
      ]
    }
  },
  {
    "dayNumber": 2,
    "dateIso": "2026-12-12",
    "dateDisplay": "12 Dec 2026",
    "weekday": "Saturday",
    "fullDateDisplay": "12 December 2026",
    "topic": "Arrays, strings and methods in Java",
    "subtopics": [
      "Array declaration, allocation, initialization and traversal",
      "2D arrays and jagged arrays",
      "String immutability and String pool",
      "StringBuilder vs String concatenation",
      "charAt, substring, equals, compareTo and common APIs",
      "pass-by-value semantics",
      "varargs and method overloading resolution",
      "basic time/space complexity; nested-loop analysis",
      "debugging with IDE and stack traces"
    ],
    "type": "core-java",
    "coreJava": {
      "learnInOrder": [
        {
          "id": "d2-learn-1",
          "text": "Array declaration, allocation, initialization and traversal"
        },
        {
          "id": "d2-learn-2",
          "text": "2D arrays and jagged arrays"
        },
        {
          "id": "d2-learn-3",
          "text": "String immutability and String pool"
        },
        {
          "id": "d2-learn-4",
          "text": "StringBuilder vs String concatenation"
        },
        {
          "id": "d2-learn-5",
          "text": "charAt, substring, equals, compareTo and common APIs"
        },
        {
          "id": "d2-learn-6",
          "text": "pass-by-value semantics"
        },
        {
          "id": "d2-learn-7",
          "text": "varargs and method overloading resolution"
        },
        {
          "id": "d2-learn-8",
          "text": "basic time/space complexity; nested-loop analysis"
        },
        {
          "id": "d2-learn-9",
          "text": "debugging with IDE and stack traces"
        }
      ],
      "codingDrills": [
        {
          "id": "d2-drill-1",
          "text": "Reverse an array in-place"
        },
        {
          "id": "d2-drill-2",
          "text": "Find min/max and second largest"
        },
        {
          "id": "d2-drill-3",
          "text": "Count character frequencies"
        },
        {
          "id": "d2-drill-4",
          "text": "Check palindrome without library shortcuts"
        }
      ],
      "exitCriteria": [
        {
          "id": "d2-exit-1",
          "text": "Explain today's concepts without notes."
        },
        {
          "id": "d2-exit-2",
          "text": "Write at least one small program from a blank file."
        },
        {
          "id": "d2-exit-3",
          "text": "Identify the time/space complexity of the day's algorithmic drills."
        },
        {
          "id": "d2-exit-4",
          "text": "Commit the code or save it in a clearly named daily folder."
        }
      ]
    }
  },
  {
    "dayNumber": 3,
    "dateIso": "2026-12-13",
    "dateDisplay": "13 Dec 2026",
    "weekday": "Sunday",
    "fullDateDisplay": "13 December 2026",
    "topic": "OOP fundamentals",
    "subtopics": [
      "Classes, objects, fields, methods and constructors",
      "this, constructor chaining and initialization order",
      "encapsulation and access modifiers",
      "static members and static initialization",
      "inheritance and super",
      "method overriding and runtime polymorphism",
      "overloading vs overriding",
      "abstract classes and interfaces",
      "final variables, methods and classes",
      "Object methods: equals, hashCode, toString"
    ],
    "type": "core-java",
    "coreJava": {
      "learnInOrder": [
        {
          "id": "d3-learn-1",
          "text": "Classes, objects, fields, methods and constructors"
        },
        {
          "id": "d3-learn-2",
          "text": "this, constructor chaining and initialization order"
        },
        {
          "id": "d3-learn-3",
          "text": "encapsulation and access modifiers"
        },
        {
          "id": "d3-learn-4",
          "text": "static members and static initialization"
        },
        {
          "id": "d3-learn-5",
          "text": "inheritance and super"
        },
        {
          "id": "d3-learn-6",
          "text": "method overriding and runtime polymorphism"
        },
        {
          "id": "d3-learn-7",
          "text": "overloading vs overriding"
        },
        {
          "id": "d3-learn-8",
          "text": "abstract classes and interfaces"
        },
        {
          "id": "d3-learn-9",
          "text": "final variables, methods and classes"
        },
        {
          "id": "d3-learn-10",
          "text": "Object methods: equals, hashCode, toString"
        }
      ],
      "codingDrills": [
        {
          "id": "d3-drill-1",
          "text": "Model BankAccount with validation"
        },
        {
          "id": "d3-drill-2",
          "text": "Build Employee/Manager inheritance model"
        },
        {
          "id": "d3-drill-3",
          "text": "Demonstrate runtime polymorphism"
        },
        {
          "id": "d3-drill-4",
          "text": "Implement equals/hashCode for an immutable value object"
        }
      ],
      "exitCriteria": [
        {
          "id": "d3-exit-1",
          "text": "Explain today's concepts without notes."
        },
        {
          "id": "d3-exit-2",
          "text": "Write at least one small program from a blank file."
        },
        {
          "id": "d3-exit-3",
          "text": "Identify the time/space complexity of the day's algorithmic drills."
        },
        {
          "id": "d3-exit-4",
          "text": "Commit the code or save it in a clearly named daily folder."
        }
      ]
    }
  },
  {
    "dayNumber": 4,
    "dateIso": "2026-12-14",
    "dateDisplay": "14 Dec 2026",
    "weekday": "Monday",
    "fullDateDisplay": "14 December 2026",
    "topic": "OOP design, exceptions and generics",
    "subtopics": [
      "composition vs inheritance",
      "interface default/static methods",
      "nested and inner classes; enum",
      "checked vs unchecked exceptions",
      "try/catch/finally, throw and throws",
      "custom exceptions and exception design",
      "generics: type parameters, bounds and wildcards",
      "Comparable vs Comparator",
      "records and immutable classes",
      "SOLID overview and clean class responsibilities"
    ],
    "type": "core-java",
    "coreJava": {
      "learnInOrder": [
        {
          "id": "d4-learn-1",
          "text": "composition vs inheritance"
        },
        {
          "id": "d4-learn-2",
          "text": "interface default/static methods"
        },
        {
          "id": "d4-learn-3",
          "text": "nested and inner classes; enum"
        },
        {
          "id": "d4-learn-4",
          "text": "checked vs unchecked exceptions"
        },
        {
          "id": "d4-learn-5",
          "text": "try/catch/finally, throw and throws"
        },
        {
          "id": "d4-learn-6",
          "text": "custom exceptions and exception design"
        },
        {
          "id": "d4-learn-7",
          "text": "generics: type parameters, bounds and wildcards"
        },
        {
          "id": "d4-learn-8",
          "text": "Comparable vs Comparator"
        },
        {
          "id": "d4-learn-9",
          "text": "records and immutable classes"
        },
        {
          "id": "d4-learn-10",
          "text": "SOLID overview and clean class responsibilities"
        }
      ],
      "codingDrills": [
        {
          "id": "d4-drill-1",
          "text": "Create a library domain model"
        },
        {
          "id": "d4-drill-2",
          "text": "Sort custom objects by multiple fields"
        },
        {
          "id": "d4-drill-3",
          "text": "Build a generic Pair/Box class"
        },
        {
          "id": "d4-drill-4",
          "text": "Write a custom validation exception"
        }
      ],
      "exitCriteria": [
        {
          "id": "d4-exit-1",
          "text": "Explain today's concepts without notes."
        },
        {
          "id": "d4-exit-2",
          "text": "Write at least one small program from a blank file."
        },
        {
          "id": "d4-exit-3",
          "text": "Identify the time/space complexity of the day's algorithmic drills."
        },
        {
          "id": "d4-exit-4",
          "text": "Commit the code or save it in a clearly named daily folder."
        }
      ]
    }
  },
  {
    "dayNumber": 5,
    "dateIso": "2026-12-15",
    "dateDisplay": "15 Dec 2026",
    "weekday": "Tuesday",
    "fullDateDisplay": "15 December 2026",
    "topic": "Collections Framework",
    "subtopics": [
      "Collection hierarchy and Iterable",
      "ArrayList internals and complexity",
      "LinkedList use cases and trade-offs",
      "HashSet and uniqueness",
      "HashMap hashing, buckets, collisions and resizing",
      "equals/hashCode contract",
      "TreeMap and TreeSet ordering",
      "Queue, Deque, ArrayDeque and PriorityQueue",
      "Iterator, fail-fast behavior and safe removal",
      "Collections utility methods; immutable views"
    ],
    "type": "core-java",
    "coreJava": {
      "learnInOrder": [
        {
          "id": "d5-learn-1",
          "text": "Collection hierarchy and Iterable"
        },
        {
          "id": "d5-learn-2",
          "text": "ArrayList internals and complexity"
        },
        {
          "id": "d5-learn-3",
          "text": "LinkedList use cases and trade-offs"
        },
        {
          "id": "d5-learn-4",
          "text": "HashSet and uniqueness"
        },
        {
          "id": "d5-learn-5",
          "text": "HashMap hashing, buckets, collisions and resizing"
        },
        {
          "id": "d5-learn-6",
          "text": "equals/hashCode contract"
        },
        {
          "id": "d5-learn-7",
          "text": "TreeMap and TreeSet ordering"
        },
        {
          "id": "d5-learn-8",
          "text": "Queue, Deque, ArrayDeque and PriorityQueue"
        },
        {
          "id": "d5-learn-9",
          "text": "Iterator, fail-fast behavior and safe removal"
        },
        {
          "id": "d5-learn-10",
          "text": "Collections utility methods; immutable views"
        }
      ],
      "codingDrills": [
        {
          "id": "d5-drill-1",
          "text": "Frequency map from an array"
        },
        {
          "id": "d5-drill-2",
          "text": "Group values by key"
        },
        {
          "id": "d5-drill-3",
          "text": "Deduplicate while preserving order"
        },
        {
          "id": "d5-drill-4",
          "text": "Use PriorityQueue for top-k elements"
        }
      ],
      "exitCriteria": [
        {
          "id": "d5-exit-1",
          "text": "Explain today's concepts without notes."
        },
        {
          "id": "d5-exit-2",
          "text": "Write at least one small program from a blank file."
        },
        {
          "id": "d5-exit-3",
          "text": "Identify the time/space complexity of the day's algorithmic drills."
        },
        {
          "id": "d5-exit-4",
          "text": "Commit the code or save it in a clearly named daily folder."
        }
      ]
    }
  },
  {
    "dayNumber": 6,
    "dateIso": "2026-12-16",
    "dateDisplay": "16 Dec 2026",
    "weekday": "Wednesday",
    "fullDateDisplay": "16 December 2026",
    "topic": "Java interview readiness and DSA bridge",
    "subtopics": [
      "Big-O, Big-Theta intuition; amortized analysis",
      "recursion and call-stack tracing",
      "primitive vs reference values; heap vs stack conceptual model",
      "String/array/collection API selection",
      "lambdas and functional interfaces",
      "streams basics: map/filter/reduce; avoid overuse",
      "Optional basics",
      "generics and collection complexity revision",
      "input parsing for coding platforms",
      "write test cases: boundaries, null/empty, duplicates, overflow"
    ],
    "type": "core-java",
    "coreJava": {
      "learnInOrder": [
        {
          "id": "d6-learn-1",
          "text": "Big-O, Big-Theta intuition; amortized analysis"
        },
        {
          "id": "d6-learn-2",
          "text": "recursion and call-stack tracing"
        },
        {
          "id": "d6-learn-3",
          "text": "primitive vs reference values; heap vs stack conceptual model"
        },
        {
          "id": "d6-learn-4",
          "text": "String/array/collection API selection"
        },
        {
          "id": "d6-learn-5",
          "text": "lambdas and functional interfaces"
        },
        {
          "id": "d6-learn-6",
          "text": "streams basics: map/filter/reduce; avoid overuse"
        },
        {
          "id": "d6-learn-7",
          "text": "Optional basics"
        },
        {
          "id": "d6-learn-8",
          "text": "generics and collection complexity revision"
        },
        {
          "id": "d6-learn-9",
          "text": "input parsing for coding platforms"
        },
        {
          "id": "d6-learn-10",
          "text": "write test cases: boundaries, null/empty, duplicates, overflow"
        }
      ],
      "codingDrills": [
        {
          "id": "d6-drill-1",
          "text": "Implement binary search iteratively and recursively"
        },
        {
          "id": "d6-drill-2",
          "text": "Implement stack and queue using arrays"
        },
        {
          "id": "d6-drill-3",
          "text": "Implement singly linked list operations"
        },
        {
          "id": "d6-drill-4",
          "text": "Solve 3 easy array problems under time limit"
        }
      ],
      "exitCriteria": [
        {
          "id": "d6-exit-1",
          "text": "Explain today's concepts without notes."
        },
        {
          "id": "d6-exit-2",
          "text": "Write at least one small program from a blank file."
        },
        {
          "id": "d6-exit-3",
          "text": "Identify the time/space complexity of the day's algorithmic drills."
        },
        {
          "id": "d6-exit-4",
          "text": "Commit the code or save it in a clearly named daily folder."
        }
      ]
    }
  },
  {
    "dayNumber": 7,
    "dateIso": "2026-12-17",
    "dateDisplay": "17 Dec 2026",
    "weekday": "Thursday",
    "fullDateDisplay": "17 December 2026",
    "topic": "Array fundamentals and traversal",
    "subtopics": [
      "Array fundamentals and traversal",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for array fundamentals and traversal.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-07-active-1",
          "dayNumber": 7,
          "dateIso": "2026-12-17",
          "dateDisplay": "17 Dec 2026",
          "topic": "Array fundamentals and traversal",
          "track": "active-solve",
          "order": 1,
          "title": "Running Sum of 1d Array",
          "canonicalTitle": "Running Sum of 1d Array",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-07-active-2",
          "dayNumber": 7,
          "dateIso": "2026-12-17",
          "dateDisplay": "17 Dec 2026",
          "topic": "Array fundamentals and traversal",
          "track": "active-solve",
          "order": 2,
          "title": "Find Pivot Index",
          "canonicalTitle": "Find Pivot Index",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-07-active-3",
          "dayNumber": 7,
          "dateIso": "2026-12-17",
          "dateDisplay": "17 Dec 2026",
          "topic": "Array fundamentals and traversal",
          "track": "active-solve",
          "order": 3,
          "title": "Best Time to Buy and Sell Stock",
          "canonicalTitle": "Best Time to Buy and Sell Stock",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-07-active-4",
          "dayNumber": 7,
          "dateIso": "2026-12-17",
          "dateDisplay": "17 Dec 2026",
          "topic": "Array fundamentals and traversal",
          "track": "active-solve",
          "order": 4,
          "title": "Maximum Subarray",
          "canonicalTitle": "Maximum Subarray",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-07-active-5",
          "dayNumber": 7,
          "dateIso": "2026-12-17",
          "dateDisplay": "17 Dec 2026",
          "topic": "Array fundamentals and traversal",
          "track": "active-solve",
          "order": 5,
          "title": "Move Zeroes",
          "canonicalTitle": "Move Zeroes",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-07-active-6",
          "dayNumber": 7,
          "dateIso": "2026-12-17",
          "dateDisplay": "17 Dec 2026",
          "topic": "Array fundamentals and traversal",
          "track": "active-solve",
          "order": 6,
          "title": "Remove Duplicates from Sorted Array",
          "canonicalTitle": "Remove Duplicates from Sorted Array",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-07-active-7",
          "dayNumber": 7,
          "dateIso": "2026-12-17",
          "dateDisplay": "17 Dec 2026",
          "topic": "Array fundamentals and traversal",
          "track": "active-solve",
          "order": 7,
          "title": "Majority Element",
          "canonicalTitle": "Majority Element",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        },
        {
          "id": "day-07-active-8",
          "dayNumber": 7,
          "dateIso": "2026-12-17",
          "dateDisplay": "17 Dec 2026",
          "topic": "Array fundamentals and traversal",
          "track": "active-solve",
          "order": 8,
          "title": "Contains Duplicate",
          "canonicalTitle": "Contains Duplicate",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-07-approach-1",
          "dayNumber": 7,
          "dateIso": "2026-12-17",
          "dateDisplay": "17 Dec 2026",
          "topic": "Array fundamentals and traversal",
          "track": "approach-based",
          "order": 1,
          "title": "Build Array from Permutation",
          "canonicalTitle": "Build Array from Permutation",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-07-approach-2",
          "dayNumber": 7,
          "dateIso": "2026-12-17",
          "dateDisplay": "17 Dec 2026",
          "topic": "Array fundamentals and traversal",
          "track": "approach-based",
          "order": 2,
          "title": "Concatenation of Array",
          "canonicalTitle": "Concatenation of Array",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-07-approach-3",
          "dayNumber": 7,
          "dateIso": "2026-12-17",
          "dateDisplay": "17 Dec 2026",
          "topic": "Array fundamentals and traversal",
          "track": "approach-based",
          "order": 3,
          "title": "Richest Customer Wealth",
          "canonicalTitle": "Richest Customer Wealth",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-07-approach-4",
          "dayNumber": 7,
          "dateIso": "2026-12-17",
          "dateDisplay": "17 Dec 2026",
          "topic": "Array fundamentals and traversal",
          "track": "approach-based",
          "order": 4,
          "title": "Maximum Product of Two Elements in an Array",
          "canonicalTitle": "Maximum Product of Two Elements in an Array",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-07-approach-5",
          "dayNumber": 7,
          "dateIso": "2026-12-17",
          "dateDisplay": "17 Dec 2026",
          "topic": "Array fundamentals and traversal",
          "track": "approach-based",
          "order": 5,
          "title": "Third Maximum Number",
          "canonicalTitle": "Third Maximum Number",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-07-approach-6",
          "dayNumber": 7,
          "dateIso": "2026-12-17",
          "dateDisplay": "17 Dec 2026",
          "topic": "Array fundamentals and traversal",
          "track": "approach-based",
          "order": 6,
          "title": "Find All Numbers Disappeared in an Array",
          "canonicalTitle": "Find All Numbers Disappeared in an Array",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-07-approach-7",
          "dayNumber": 7,
          "dateIso": "2026-12-17",
          "dateDisplay": "17 Dec 2026",
          "topic": "Array fundamentals and traversal",
          "track": "approach-based",
          "order": 7,
          "title": "Missing Number",
          "canonicalTitle": "Missing Number",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-07-approach-8",
          "dayNumber": 7,
          "dateIso": "2026-12-17",
          "dateDisplay": "17 Dec 2026",
          "topic": "Array fundamentals and traversal",
          "track": "approach-based",
          "order": 8,
          "title": "Single Number",
          "canonicalTitle": "Single Number",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d7-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d7-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d7-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d7-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d7-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d7-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 8,
    "dateIso": "2026-12-18",
    "dateDisplay": "18 Dec 2026",
    "weekday": "Friday",
    "fullDateDisplay": "18 December 2026",
    "topic": "Array in-place operations and matrix traversal",
    "subtopics": [
      "Array in-place operations and matrix traversal",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for array in-place operations and matrix traversal.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-08-active-1",
          "dayNumber": 8,
          "dateIso": "2026-12-18",
          "dateDisplay": "18 Dec 2026",
          "topic": "Array in-place operations and matrix traversal",
          "track": "active-solve",
          "order": 1,
          "title": "Merge Sorted Array",
          "canonicalTitle": "Merge Sorted Array",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-08-active-2",
          "dayNumber": 8,
          "dateIso": "2026-12-18",
          "dateDisplay": "18 Dec 2026",
          "topic": "Array in-place operations and matrix traversal",
          "track": "active-solve",
          "order": 2,
          "title": "Rotate Array",
          "canonicalTitle": "Rotate Array",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-08-active-3",
          "dayNumber": 8,
          "dateIso": "2026-12-18",
          "dateDisplay": "18 Dec 2026",
          "topic": "Array in-place operations and matrix traversal",
          "track": "active-solve",
          "order": 3,
          "title": "Sort Colors",
          "canonicalTitle": "Sort Colors",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-08-active-4",
          "dayNumber": 8,
          "dateIso": "2026-12-18",
          "dateDisplay": "18 Dec 2026",
          "topic": "Array in-place operations and matrix traversal",
          "track": "active-solve",
          "order": 4,
          "title": "Squares of a Sorted Array",
          "canonicalTitle": "Squares of a Sorted Array",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-08-active-5",
          "dayNumber": 8,
          "dateIso": "2026-12-18",
          "dateDisplay": "18 Dec 2026",
          "topic": "Array in-place operations and matrix traversal",
          "track": "active-solve",
          "order": 5,
          "title": "Set Matrix Zeroes",
          "canonicalTitle": "Set Matrix Zeroes",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-08-active-6",
          "dayNumber": 8,
          "dateIso": "2026-12-18",
          "dateDisplay": "18 Dec 2026",
          "topic": "Array in-place operations and matrix traversal",
          "track": "active-solve",
          "order": 6,
          "title": "Spiral Matrix",
          "canonicalTitle": "Spiral Matrix",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-08-active-7",
          "dayNumber": 8,
          "dateIso": "2026-12-18",
          "dateDisplay": "18 Dec 2026",
          "topic": "Array in-place operations and matrix traversal",
          "track": "active-solve",
          "order": 7,
          "title": "Reshape the Matrix",
          "canonicalTitle": "Reshape the Matrix",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        },
        {
          "id": "day-08-active-8",
          "dayNumber": 8,
          "dateIso": "2026-12-18",
          "dateDisplay": "18 Dec 2026",
          "topic": "Array in-place operations and matrix traversal",
          "track": "active-solve",
          "order": 8,
          "title": "Transpose Matrix",
          "canonicalTitle": "Transpose Matrix",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-08-approach-1",
          "dayNumber": 8,
          "dateIso": "2026-12-18",
          "dateDisplay": "18 Dec 2026",
          "topic": "Array in-place operations and matrix traversal",
          "track": "approach-based",
          "order": 1,
          "title": "Can Place Flowers",
          "canonicalTitle": "Can Place Flowers",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-08-approach-2",
          "dayNumber": 8,
          "dateIso": "2026-12-18",
          "dateDisplay": "18 Dec 2026",
          "topic": "Array in-place operations and matrix traversal",
          "track": "approach-based",
          "order": 2,
          "title": "Find Numbers with Even Number of Digits",
          "canonicalTitle": "Find Numbers with Even Number of Digits",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-08-approach-3",
          "dayNumber": 8,
          "dateIso": "2026-12-18",
          "dateDisplay": "18 Dec 2026",
          "topic": "Array in-place operations and matrix traversal",
          "track": "approach-based",
          "order": 3,
          "title": "Kids With the Greatest Number of Candies",
          "canonicalTitle": "Kids With the Greatest Number of Candies",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-08-approach-4",
          "dayNumber": 8,
          "dateIso": "2026-12-18",
          "dateDisplay": "18 Dec 2026",
          "topic": "Array in-place operations and matrix traversal",
          "track": "approach-based",
          "order": 4,
          "title": "Flipping an Image",
          "canonicalTitle": "Flipping an Image",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-08-approach-5",
          "dayNumber": 8,
          "dateIso": "2026-12-18",
          "dateDisplay": "18 Dec 2026",
          "topic": "Array in-place operations and matrix traversal",
          "track": "approach-based",
          "order": 5,
          "title": "Toeplitz Matrix",
          "canonicalTitle": "Toeplitz Matrix",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-08-approach-6",
          "dayNumber": 8,
          "dateIso": "2026-12-18",
          "dateDisplay": "18 Dec 2026",
          "topic": "Array in-place operations and matrix traversal",
          "track": "approach-based",
          "order": 6,
          "title": "Diagonal Traverse",
          "canonicalTitle": "Diagonal Traverse",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-08-approach-7",
          "dayNumber": 8,
          "dateIso": "2026-12-18",
          "dateDisplay": "18 Dec 2026",
          "topic": "Array in-place operations and matrix traversal",
          "track": "approach-based",
          "order": 7,
          "title": "Game of Life",
          "canonicalTitle": "Game of Life",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-08-approach-8",
          "dayNumber": 8,
          "dateIso": "2026-12-18",
          "dateDisplay": "18 Dec 2026",
          "topic": "Array in-place operations and matrix traversal",
          "track": "approach-based",
          "order": 8,
          "title": "Rotate Image",
          "canonicalTitle": "Rotate Image",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d8-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d8-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d8-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d8-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d8-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d8-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 9,
    "dateIso": "2026-12-19",
    "dateDisplay": "19 Dec 2026",
    "weekday": "Saturday",
    "fullDateDisplay": "19 December 2026",
    "topic": "Hash maps, sets and frequency counting",
    "subtopics": [
      "Hash maps, sets and frequency counting",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for hash maps, sets and frequency counting.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-09-active-1",
          "dayNumber": 9,
          "dateIso": "2026-12-19",
          "dateDisplay": "19 Dec 2026",
          "topic": "Hash maps, sets and frequency counting",
          "track": "active-solve",
          "order": 1,
          "title": "Two Sum",
          "canonicalTitle": "Two Sum",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-09-active-2",
          "dayNumber": 9,
          "dateIso": "2026-12-19",
          "dateDisplay": "19 Dec 2026",
          "topic": "Hash maps, sets and frequency counting",
          "track": "active-solve",
          "order": 2,
          "title": "Valid Anagram",
          "canonicalTitle": "Valid Anagram",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-09-active-3",
          "dayNumber": 9,
          "dateIso": "2026-12-19",
          "dateDisplay": "19 Dec 2026",
          "topic": "Hash maps, sets and frequency counting",
          "track": "active-solve",
          "order": 3,
          "title": "Group Anagrams",
          "canonicalTitle": "Group Anagrams",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-09-active-4",
          "dayNumber": 9,
          "dateIso": "2026-12-19",
          "dateDisplay": "19 Dec 2026",
          "topic": "Hash maps, sets and frequency counting",
          "track": "active-solve",
          "order": 4,
          "title": "Top K Frequent Elements",
          "canonicalTitle": "Top K Frequent Elements",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-09-active-5",
          "dayNumber": 9,
          "dateIso": "2026-12-19",
          "dateDisplay": "19 Dec 2026",
          "topic": "Hash maps, sets and frequency counting",
          "track": "active-solve",
          "order": 5,
          "title": "Longest Consecutive Sequence",
          "canonicalTitle": "Longest Consecutive Sequence",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-09-active-6",
          "dayNumber": 9,
          "dateIso": "2026-12-19",
          "dateDisplay": "19 Dec 2026",
          "topic": "Hash maps, sets and frequency counting",
          "track": "active-solve",
          "order": 6,
          "title": "Isomorphic Strings",
          "canonicalTitle": "Isomorphic Strings",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-09-active-7",
          "dayNumber": 9,
          "dateIso": "2026-12-19",
          "dateDisplay": "19 Dec 2026",
          "topic": "Hash maps, sets and frequency counting",
          "track": "active-solve",
          "order": 7,
          "title": "Ransom Note",
          "canonicalTitle": "Ransom Note",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        },
        {
          "id": "day-09-active-8",
          "dayNumber": 9,
          "dateIso": "2026-12-19",
          "dateDisplay": "19 Dec 2026",
          "topic": "Hash maps, sets and frequency counting",
          "track": "active-solve",
          "order": 8,
          "title": "Word Pattern",
          "canonicalTitle": "Word Pattern",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-09-approach-1",
          "dayNumber": 9,
          "dateIso": "2026-12-19",
          "dateDisplay": "19 Dec 2026",
          "topic": "Hash maps, sets and frequency counting",
          "track": "approach-based",
          "order": 1,
          "title": "Intersection of Two Arrays",
          "canonicalTitle": "Intersection of Two Arrays",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-09-approach-2",
          "dayNumber": 9,
          "dateIso": "2026-12-19",
          "dateDisplay": "19 Dec 2026",
          "topic": "Hash maps, sets and frequency counting",
          "track": "approach-based",
          "order": 2,
          "title": "Intersection of Two Arrays II",
          "canonicalTitle": "Intersection of Two Arrays II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-09-approach-3",
          "dayNumber": 9,
          "dateIso": "2026-12-19",
          "dateDisplay": "19 Dec 2026",
          "topic": "Hash maps, sets and frequency counting",
          "track": "approach-based",
          "order": 3,
          "title": "Happy Number",
          "canonicalTitle": "Happy Number",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-09-approach-4",
          "dayNumber": 9,
          "dateIso": "2026-12-19",
          "dateDisplay": "19 Dec 2026",
          "topic": "Hash maps, sets and frequency counting",
          "track": "approach-based",
          "order": 4,
          "title": "Find the Difference",
          "canonicalTitle": "Find the Difference",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-09-approach-5",
          "dayNumber": 9,
          "dateIso": "2026-12-19",
          "dateDisplay": "19 Dec 2026",
          "topic": "Hash maps, sets and frequency counting",
          "track": "approach-based",
          "order": 5,
          "title": "First Unique Character in a String",
          "canonicalTitle": "First Unique Character in a String",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-09-approach-6",
          "dayNumber": 9,
          "dateIso": "2026-12-19",
          "dateDisplay": "19 Dec 2026",
          "topic": "Hash maps, sets and frequency counting",
          "track": "approach-based",
          "order": 6,
          "title": "4Sum II",
          "canonicalTitle": "4Sum II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-09-approach-7",
          "dayNumber": 9,
          "dateIso": "2026-12-19",
          "dateDisplay": "19 Dec 2026",
          "topic": "Hash maps, sets and frequency counting",
          "track": "approach-based",
          "order": 7,
          "title": "Design HashSet",
          "canonicalTitle": "Design HashSet",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-09-approach-8",
          "dayNumber": 9,
          "dateIso": "2026-12-19",
          "dateDisplay": "19 Dec 2026",
          "topic": "Hash maps, sets and frequency counting",
          "track": "approach-based",
          "order": 8,
          "title": "Design HashMap",
          "canonicalTitle": "Design HashMap",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d9-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d9-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d9-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d9-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d9-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d9-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 10,
    "dateIso": "2026-12-20",
    "dateDisplay": "20 Dec 2026",
    "weekday": "Sunday",
    "fullDateDisplay": "20 December 2026",
    "topic": "String fundamentals and parsing",
    "subtopics": [
      "String fundamentals and parsing",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for string fundamentals and parsing.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-10-active-1",
          "dayNumber": 10,
          "dateIso": "2026-12-20",
          "dateDisplay": "20 Dec 2026",
          "topic": "String fundamentals and parsing",
          "track": "active-solve",
          "order": 1,
          "title": "Valid Palindrome",
          "canonicalTitle": "Valid Palindrome",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-10-active-2",
          "dayNumber": 10,
          "dateIso": "2026-12-20",
          "dateDisplay": "20 Dec 2026",
          "topic": "String fundamentals and parsing",
          "track": "active-solve",
          "order": 2,
          "title": "Longest Common Prefix",
          "canonicalTitle": "Longest Common Prefix",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-10-active-3",
          "dayNumber": 10,
          "dateIso": "2026-12-20",
          "dateDisplay": "20 Dec 2026",
          "topic": "String fundamentals and parsing",
          "track": "active-solve",
          "order": 3,
          "title": "Reverse Words in a String",
          "canonicalTitle": "Reverse Words in a String",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-10-active-4",
          "dayNumber": 10,
          "dateIso": "2026-12-20",
          "dateDisplay": "20 Dec 2026",
          "topic": "String fundamentals and parsing",
          "track": "active-solve",
          "order": 4,
          "title": "String Compression",
          "canonicalTitle": "String Compression",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-10-active-5",
          "dayNumber": 10,
          "dateIso": "2026-12-20",
          "dateDisplay": "20 Dec 2026",
          "topic": "String fundamentals and parsing",
          "track": "active-solve",
          "order": 5,
          "title": "Find the Index of the First Occurrence in a String",
          "canonicalTitle": "Find the Index of the First Occurrence in a String",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-10-active-6",
          "dayNumber": 10,
          "dateIso": "2026-12-20",
          "dateDisplay": "20 Dec 2026",
          "topic": "String fundamentals and parsing",
          "track": "active-solve",
          "order": 6,
          "title": "Longest Palindromic Substring",
          "canonicalTitle": "Longest Palindromic Substring",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-10-active-7",
          "dayNumber": 10,
          "dateIso": "2026-12-20",
          "dateDisplay": "20 Dec 2026",
          "topic": "String fundamentals and parsing",
          "track": "active-solve",
          "order": 7,
          "title": "Valid Palindrome II",
          "canonicalTitle": "Valid Palindrome II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        },
        {
          "id": "day-10-active-8",
          "dayNumber": 10,
          "dateIso": "2026-12-20",
          "dateDisplay": "20 Dec 2026",
          "topic": "String fundamentals and parsing",
          "track": "active-solve",
          "order": 8,
          "title": "String to Integer (atoi)",
          "canonicalTitle": "String to Integer (atoi)",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-10-approach-1",
          "dayNumber": 10,
          "dateIso": "2026-12-20",
          "dateDisplay": "20 Dec 2026",
          "topic": "String fundamentals and parsing",
          "track": "approach-based",
          "order": 1,
          "title": "Reverse String",
          "canonicalTitle": "Reverse String",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-10-approach-2",
          "dayNumber": 10,
          "dateIso": "2026-12-20",
          "dateDisplay": "20 Dec 2026",
          "topic": "String fundamentals and parsing",
          "track": "approach-based",
          "order": 2,
          "title": "Reverse Vowels of a String",
          "canonicalTitle": "Reverse Vowels of a String",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-10-approach-3",
          "dayNumber": 10,
          "dateIso": "2026-12-20",
          "dateDisplay": "20 Dec 2026",
          "topic": "String fundamentals and parsing",
          "track": "approach-based",
          "order": 3,
          "title": "Roman to Integer",
          "canonicalTitle": "Roman to Integer",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-10-approach-4",
          "dayNumber": 10,
          "dateIso": "2026-12-20",
          "dateDisplay": "20 Dec 2026",
          "topic": "String fundamentals and parsing",
          "track": "approach-based",
          "order": 4,
          "title": "Integer to Roman",
          "canonicalTitle": "Integer to Roman",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-10-approach-5",
          "dayNumber": 10,
          "dateIso": "2026-12-20",
          "dateDisplay": "20 Dec 2026",
          "topic": "String fundamentals and parsing",
          "track": "approach-based",
          "order": 5,
          "title": "Add Strings",
          "canonicalTitle": "Add Strings",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-10-approach-6",
          "dayNumber": 10,
          "dateIso": "2026-12-20",
          "dateDisplay": "20 Dec 2026",
          "topic": "String fundamentals and parsing",
          "track": "approach-based",
          "order": 6,
          "title": "License Key Formatting",
          "canonicalTitle": "License Key Formatting",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-10-approach-7",
          "dayNumber": 10,
          "dateIso": "2026-12-20",
          "dateDisplay": "20 Dec 2026",
          "topic": "String fundamentals and parsing",
          "track": "approach-based",
          "order": 7,
          "title": "Length of Last Word",
          "canonicalTitle": "Length of Last Word",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-10-approach-8",
          "dayNumber": 10,
          "dateIso": "2026-12-20",
          "dateDisplay": "20 Dec 2026",
          "topic": "String fundamentals and parsing",
          "track": "approach-based",
          "order": 8,
          "title": "Determine if Two Strings Are Close",
          "canonicalTitle": "Determine if Two Strings Are Close",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d10-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d10-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d10-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d10-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d10-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d10-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 11,
    "dateIso": "2026-12-21",
    "dateDisplay": "21 Dec 2026",
    "weekday": "Monday",
    "fullDateDisplay": "21 December 2026",
    "topic": "Two pointers",
    "subtopics": [
      "Two pointers",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for two pointers.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-11-active-1",
          "dayNumber": 11,
          "dateIso": "2026-12-21",
          "dateDisplay": "21 Dec 2026",
          "topic": "Two pointers",
          "track": "active-solve",
          "order": 1,
          "title": "Two Sum II - Input Array Is Sorted",
          "canonicalTitle": "Two Sum II - Input Array Is Sorted",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-11-active-2",
          "dayNumber": 11,
          "dateIso": "2026-12-21",
          "dateDisplay": "21 Dec 2026",
          "topic": "Two pointers",
          "track": "active-solve",
          "order": 2,
          "title": "3Sum",
          "canonicalTitle": "3Sum",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-11-active-3",
          "dayNumber": 11,
          "dateIso": "2026-12-21",
          "dateDisplay": "21 Dec 2026",
          "topic": "Two pointers",
          "track": "active-solve",
          "order": 3,
          "title": "Container With Most Water",
          "canonicalTitle": "Container With Most Water",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-11-active-4",
          "dayNumber": 11,
          "dateIso": "2026-12-21",
          "dateDisplay": "21 Dec 2026",
          "topic": "Two pointers",
          "track": "active-solve",
          "order": 4,
          "title": "Remove Duplicates from Sorted Array II",
          "canonicalTitle": "Remove Duplicates from Sorted Array II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-11-active-5",
          "dayNumber": 11,
          "dateIso": "2026-12-21",
          "dateDisplay": "21 Dec 2026",
          "topic": "Two pointers",
          "track": "active-solve",
          "order": 5,
          "title": "4Sum",
          "canonicalTitle": "4Sum",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-11-active-6",
          "dayNumber": 11,
          "dateIso": "2026-12-21",
          "dateDisplay": "21 Dec 2026",
          "topic": "Two pointers",
          "track": "active-solve",
          "order": 6,
          "title": "Trapping Rain Water",
          "canonicalTitle": "Trapping Rain Water",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Need to Solve"
        },
        {
          "id": "day-11-active-7",
          "dayNumber": 11,
          "dateIso": "2026-12-21",
          "dateDisplay": "21 Dec 2026",
          "topic": "Two pointers",
          "track": "active-solve",
          "order": 7,
          "title": "Partition Labels",
          "canonicalTitle": "Partition Labels",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        },
        {
          "id": "day-11-active-8",
          "dayNumber": 11,
          "dateIso": "2026-12-21",
          "dateDisplay": "21 Dec 2026",
          "topic": "Two pointers",
          "track": "active-solve",
          "order": 8,
          "title": "Boats to Save People",
          "canonicalTitle": "Boats to Save People",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-11-approach-1",
          "dayNumber": 11,
          "dateIso": "2026-12-21",
          "dateDisplay": "21 Dec 2026",
          "topic": "Two pointers",
          "track": "approach-based",
          "order": 1,
          "title": "Merge Strings Alternately",
          "canonicalTitle": "Merge Strings Alternately",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-11-approach-2",
          "dayNumber": 11,
          "dateIso": "2026-12-21",
          "dateDisplay": "21 Dec 2026",
          "topic": "Two pointers",
          "track": "approach-based",
          "order": 2,
          "title": "Backspace String Compare",
          "canonicalTitle": "Backspace String Compare",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-11-approach-3",
          "dayNumber": 11,
          "dateIso": "2026-12-21",
          "dateDisplay": "21 Dec 2026",
          "topic": "Two pointers",
          "track": "approach-based",
          "order": 3,
          "title": "3Sum Closest",
          "canonicalTitle": "3Sum Closest",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-11-approach-4",
          "dayNumber": 11,
          "dateIso": "2026-12-21",
          "dateDisplay": "21 Dec 2026",
          "topic": "Two pointers",
          "track": "approach-based",
          "order": 4,
          "title": "Assign Cookies",
          "canonicalTitle": "Assign Cookies",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-11-approach-5",
          "dayNumber": 11,
          "dateIso": "2026-12-21",
          "dateDisplay": "21 Dec 2026",
          "topic": "Two pointers",
          "track": "approach-based",
          "order": 5,
          "title": "Sort Array By Parity",
          "canonicalTitle": "Sort Array By Parity",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-11-approach-6",
          "dayNumber": 11,
          "dateIso": "2026-12-21",
          "dateDisplay": "21 Dec 2026",
          "topic": "Two pointers",
          "track": "approach-based",
          "order": 6,
          "title": "Valid Triangle Number",
          "canonicalTitle": "Valid Triangle Number",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-11-approach-7",
          "dayNumber": 11,
          "dateIso": "2026-12-21",
          "dateDisplay": "21 Dec 2026",
          "topic": "Two pointers",
          "track": "approach-based",
          "order": 7,
          "title": "Shortest Distance to a Character",
          "canonicalTitle": "Shortest Distance to a Character",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-11-approach-8",
          "dayNumber": 11,
          "dateIso": "2026-12-21",
          "dateDisplay": "21 Dec 2026",
          "topic": "Two pointers",
          "track": "approach-based",
          "order": 8,
          "title": "Minimum Length of String After Deleting Similar Ends",
          "canonicalTitle": "Minimum Length of String After Deleting Similar Ends",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d11-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d11-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d11-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d11-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d11-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d11-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 12,
    "dateIso": "2026-12-22",
    "dateDisplay": "22 Dec 2026",
    "weekday": "Tuesday",
    "fullDateDisplay": "22 December 2026",
    "topic": "Sliding window: fixed and variable",
    "subtopics": [
      "Sliding window: fixed and variable",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for sliding window: fixed and variable.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-12-active-1",
          "dayNumber": 12,
          "dateIso": "2026-12-22",
          "dateDisplay": "22 Dec 2026",
          "topic": "Sliding window: fixed and variable",
          "track": "active-solve",
          "order": 1,
          "title": "Longest Substring Without Repeating Characters",
          "canonicalTitle": "Longest Substring Without Repeating Characters",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-12-active-2",
          "dayNumber": 12,
          "dateIso": "2026-12-22",
          "dateDisplay": "22 Dec 2026",
          "topic": "Sliding window: fixed and variable",
          "track": "active-solve",
          "order": 2,
          "title": "Longest Repeating Character Replacement",
          "canonicalTitle": "Longest Repeating Character Replacement",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-12-active-3",
          "dayNumber": 12,
          "dateIso": "2026-12-22",
          "dateDisplay": "22 Dec 2026",
          "topic": "Sliding window: fixed and variable",
          "track": "active-solve",
          "order": 3,
          "title": "Permutation in String",
          "canonicalTitle": "Permutation in String",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-12-active-4",
          "dayNumber": 12,
          "dateIso": "2026-12-22",
          "dateDisplay": "22 Dec 2026",
          "topic": "Sliding window: fixed and variable",
          "track": "active-solve",
          "order": 4,
          "title": "Minimum Size Subarray Sum",
          "canonicalTitle": "Minimum Size Subarray Sum",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-12-active-5",
          "dayNumber": 12,
          "dateIso": "2026-12-22",
          "dateDisplay": "22 Dec 2026",
          "topic": "Sliding window: fixed and variable",
          "track": "active-solve",
          "order": 5,
          "title": "Max Consecutive Ones III",
          "canonicalTitle": "Max Consecutive Ones III",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-12-active-6",
          "dayNumber": 12,
          "dateIso": "2026-12-22",
          "dateDisplay": "22 Dec 2026",
          "topic": "Sliding window: fixed and variable",
          "track": "active-solve",
          "order": 6,
          "title": "Fruit Into Baskets",
          "canonicalTitle": "Fruit Into Baskets",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-12-active-7",
          "dayNumber": 12,
          "dateIso": "2026-12-22",
          "dateDisplay": "22 Dec 2026",
          "topic": "Sliding window: fixed and variable",
          "track": "active-solve",
          "order": 7,
          "title": "Minimum Window Substring",
          "canonicalTitle": "Minimum Window Substring",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        },
        {
          "id": "day-12-active-8",
          "dayNumber": 12,
          "dateIso": "2026-12-22",
          "dateDisplay": "22 Dec 2026",
          "topic": "Sliding window: fixed and variable",
          "track": "active-solve",
          "order": 8,
          "title": "Longest Subarray of 1s After Deleting One Element",
          "canonicalTitle": "Longest Subarray of 1s After Deleting One Element",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-12-approach-1",
          "dayNumber": 12,
          "dateIso": "2026-12-22",
          "dateDisplay": "22 Dec 2026",
          "topic": "Sliding window: fixed and variable",
          "track": "approach-based",
          "order": 1,
          "title": "Maximum Average Subarray I",
          "canonicalTitle": "Maximum Average Subarray I",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-12-approach-2",
          "dayNumber": 12,
          "dateIso": "2026-12-22",
          "dateDisplay": "22 Dec 2026",
          "topic": "Sliding window: fixed and variable",
          "track": "approach-based",
          "order": 2,
          "title": "Contains Duplicate II",
          "canonicalTitle": "Contains Duplicate II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-12-approach-3",
          "dayNumber": 12,
          "dateIso": "2026-12-22",
          "dateDisplay": "22 Dec 2026",
          "topic": "Sliding window: fixed and variable",
          "track": "approach-based",
          "order": 3,
          "title": "Maximum Number of Vowels in a Substring of Given Length",
          "canonicalTitle": "Maximum Number of Vowels in a Substring of Given Length",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-12-approach-4",
          "dayNumber": 12,
          "dateIso": "2026-12-22",
          "dateDisplay": "22 Dec 2026",
          "topic": "Sliding window: fixed and variable",
          "track": "approach-based",
          "order": 4,
          "title": "Find All Anagrams in a String",
          "canonicalTitle": "Find All Anagrams in a String",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-12-approach-5",
          "dayNumber": 12,
          "dateIso": "2026-12-22",
          "dateDisplay": "22 Dec 2026",
          "topic": "Sliding window: fixed and variable",
          "track": "approach-based",
          "order": 5,
          "title": "Subarray Product Less Than K",
          "canonicalTitle": "Subarray Product Less Than K",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-12-approach-6",
          "dayNumber": 12,
          "dateIso": "2026-12-22",
          "dateDisplay": "22 Dec 2026",
          "topic": "Sliding window: fixed and variable",
          "track": "approach-based",
          "order": 6,
          "title": "Sliding Window Maximum",
          "canonicalTitle": "Sliding Window Maximum",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-12-approach-7",
          "dayNumber": 12,
          "dateIso": "2026-12-22",
          "dateDisplay": "22 Dec 2026",
          "topic": "Sliding window: fixed and variable",
          "track": "approach-based",
          "order": 7,
          "title": "Substring with Concatenation of All Words",
          "canonicalTitle": "Substring with Concatenation of All Words",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-12-approach-8",
          "dayNumber": 12,
          "dateIso": "2026-12-22",
          "dateDisplay": "22 Dec 2026",
          "topic": "Sliding window: fixed and variable",
          "track": "approach-based",
          "order": 8,
          "title": "Frequency of the Most Frequent Element",
          "canonicalTitle": "Frequency of the Most Frequent Element",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d12-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d12-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d12-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d12-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d12-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d12-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 13,
    "dateIso": "2026-12-23",
    "dateDisplay": "23 Dec 2026",
    "weekday": "Wednesday",
    "fullDateDisplay": "23 December 2026",
    "topic": "Prefix sums and difference arrays",
    "subtopics": [
      "Prefix sums and difference arrays",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for prefix sums and difference arrays.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-13-active-1",
          "dayNumber": 13,
          "dateIso": "2026-12-23",
          "dateDisplay": "23 Dec 2026",
          "topic": "Prefix sums and difference arrays",
          "track": "active-solve",
          "order": 1,
          "title": "Range Sum Query - Immutable",
          "canonicalTitle": "Range Sum Query - Immutable",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-13-active-2",
          "dayNumber": 13,
          "dateIso": "2026-12-23",
          "dateDisplay": "23 Dec 2026",
          "topic": "Prefix sums and difference arrays",
          "track": "active-solve",
          "order": 2,
          "title": "Contiguous Array",
          "canonicalTitle": "Contiguous Array",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-13-active-3",
          "dayNumber": 13,
          "dateIso": "2026-12-23",
          "dateDisplay": "23 Dec 2026",
          "topic": "Prefix sums and difference arrays",
          "track": "active-solve",
          "order": 3,
          "title": "Subarray Sum Equals K",
          "canonicalTitle": "Subarray Sum Equals K",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-13-active-4",
          "dayNumber": 13,
          "dateIso": "2026-12-23",
          "dateDisplay": "23 Dec 2026",
          "topic": "Prefix sums and difference arrays",
          "track": "active-solve",
          "order": 4,
          "title": "Continuous Subarray Sum",
          "canonicalTitle": "Continuous Subarray Sum",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-13-active-5",
          "dayNumber": 13,
          "dateIso": "2026-12-23",
          "dateDisplay": "23 Dec 2026",
          "topic": "Prefix sums and difference arrays",
          "track": "active-solve",
          "order": 5,
          "title": "Corporate Flight Bookings",
          "canonicalTitle": "Corporate Flight Bookings",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-13-active-6",
          "dayNumber": 13,
          "dateIso": "2026-12-23",
          "dateDisplay": "23 Dec 2026",
          "topic": "Prefix sums and difference arrays",
          "track": "active-solve",
          "order": 6,
          "title": "Range Addition",
          "canonicalTitle": "Range Addition",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-13-active-7",
          "dayNumber": 13,
          "dateIso": "2026-12-23",
          "dateDisplay": "23 Dec 2026",
          "topic": "Prefix sums and difference arrays",
          "track": "active-solve",
          "order": 7,
          "title": "Maximum Size Subarray Sum Equals K",
          "canonicalTitle": "Maximum Size Subarray Sum Equals K",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        },
        {
          "id": "day-13-active-8",
          "dayNumber": 13,
          "dateIso": "2026-12-23",
          "dateDisplay": "23 Dec 2026",
          "topic": "Prefix sums and difference arrays",
          "track": "active-solve",
          "order": 8,
          "title": "Count Number of Nice Subarrays",
          "canonicalTitle": "Count Number of Nice Subarrays",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-13-approach-1",
          "dayNumber": 13,
          "dateIso": "2026-12-23",
          "dateDisplay": "23 Dec 2026",
          "topic": "Prefix sums and difference arrays",
          "track": "approach-based",
          "order": 1,
          "title": "Minimum Value to Get Positive Step by Step Sum",
          "canonicalTitle": "Minimum Value to Get Positive Step by Step Sum",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-13-approach-2",
          "dayNumber": 13,
          "dateIso": "2026-12-23",
          "dateDisplay": "23 Dec 2026",
          "topic": "Prefix sums and difference arrays",
          "track": "approach-based",
          "order": 2,
          "title": "Product of Array Except Self",
          "canonicalTitle": "Product of Array Except Self",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-13-approach-3",
          "dayNumber": 13,
          "dateIso": "2026-12-23",
          "dateDisplay": "23 Dec 2026",
          "topic": "Prefix sums and difference arrays",
          "track": "approach-based",
          "order": 3,
          "title": "Subarray Sums Divisible by K",
          "canonicalTitle": "Subarray Sums Divisible by K",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-13-approach-4",
          "dayNumber": 13,
          "dateIso": "2026-12-23",
          "dateDisplay": "23 Dec 2026",
          "topic": "Prefix sums and difference arrays",
          "track": "approach-based",
          "order": 4,
          "title": "Count of Range Sum",
          "canonicalTitle": "Count of Range Sum",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-13-approach-5",
          "dayNumber": 13,
          "dateIso": "2026-12-23",
          "dateDisplay": "23 Dec 2026",
          "topic": "Prefix sums and difference arrays",
          "track": "approach-based",
          "order": 5,
          "title": "Range Sum Query - Mutable",
          "canonicalTitle": "Range Sum Query - Mutable",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-13-approach-6",
          "dayNumber": 13,
          "dateIso": "2026-12-23",
          "dateDisplay": "23 Dec 2026",
          "topic": "Prefix sums and difference arrays",
          "track": "approach-based",
          "order": 6,
          "title": "Find the Middle Index in Array",
          "canonicalTitle": "Find the Middle Index in Array",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-13-approach-7",
          "dayNumber": 13,
          "dateIso": "2026-12-23",
          "dateDisplay": "23 Dec 2026",
          "topic": "Prefix sums and difference arrays",
          "track": "approach-based",
          "order": 7,
          "title": "Make Sum Divisible by P",
          "canonicalTitle": "Make Sum Divisible by P",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-13-approach-8",
          "dayNumber": 13,
          "dateIso": "2026-12-23",
          "dateDisplay": "23 Dec 2026",
          "topic": "Prefix sums and difference arrays",
          "track": "approach-based",
          "order": 8,
          "title": "Number of Sub-arrays with Odd Sum",
          "canonicalTitle": "Number of Sub-arrays with Odd Sum",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d13-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d13-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d13-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d13-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d13-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d13-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 14,
    "dateIso": "2026-12-24",
    "dateDisplay": "24 Dec 2026",
    "weekday": "Thursday",
    "fullDateDisplay": "24 December 2026",
    "topic": "Sorting, custom comparators and intervals",
    "subtopics": [
      "Sorting, custom comparators and intervals",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for sorting, custom comparators and intervals.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-14-active-1",
          "dayNumber": 14,
          "dateIso": "2026-12-24",
          "dateDisplay": "24 Dec 2026",
          "topic": "Sorting, custom comparators and intervals",
          "track": "active-solve",
          "order": 1,
          "title": "Sort an Array",
          "canonicalTitle": "Sort an Array",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-14-active-2",
          "dayNumber": 14,
          "dateIso": "2026-12-24",
          "dateDisplay": "24 Dec 2026",
          "topic": "Sorting, custom comparators and intervals",
          "track": "active-solve",
          "order": 2,
          "title": "Merge Intervals",
          "canonicalTitle": "Merge Intervals",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-14-active-3",
          "dayNumber": 14,
          "dateIso": "2026-12-24",
          "dateDisplay": "24 Dec 2026",
          "topic": "Sorting, custom comparators and intervals",
          "track": "active-solve",
          "order": 3,
          "title": "Insert Interval",
          "canonicalTitle": "Insert Interval",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-14-active-4",
          "dayNumber": 14,
          "dateIso": "2026-12-24",
          "dateDisplay": "24 Dec 2026",
          "topic": "Sorting, custom comparators and intervals",
          "track": "active-solve",
          "order": 4,
          "title": "Non-overlapping Intervals",
          "canonicalTitle": "Non-overlapping Intervals",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-14-active-5",
          "dayNumber": 14,
          "dateIso": "2026-12-24",
          "dateDisplay": "24 Dec 2026",
          "topic": "Sorting, custom comparators and intervals",
          "track": "active-solve",
          "order": 5,
          "title": "Meeting Rooms",
          "canonicalTitle": "Meeting Rooms",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-14-active-6",
          "dayNumber": 14,
          "dateIso": "2026-12-24",
          "dateDisplay": "24 Dec 2026",
          "topic": "Sorting, custom comparators and intervals",
          "track": "active-solve",
          "order": 6,
          "title": "Meeting Rooms II",
          "canonicalTitle": "Meeting Rooms II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-14-active-7",
          "dayNumber": 14,
          "dateIso": "2026-12-24",
          "dateDisplay": "24 Dec 2026",
          "topic": "Sorting, custom comparators and intervals",
          "track": "active-solve",
          "order": 7,
          "title": "Largest Number",
          "canonicalTitle": "Largest Number",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        },
        {
          "id": "day-14-active-8",
          "dayNumber": 14,
          "dateIso": "2026-12-24",
          "dateDisplay": "24 Dec 2026",
          "topic": "Sorting, custom comparators and intervals",
          "track": "active-solve",
          "order": 8,
          "title": "Sort Characters By Frequency",
          "canonicalTitle": "Sort Characters By Frequency",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-14-approach-1",
          "dayNumber": 14,
          "dateIso": "2026-12-24",
          "dateDisplay": "24 Dec 2026",
          "topic": "Sorting, custom comparators and intervals",
          "track": "approach-based",
          "order": 1,
          "title": "Relative Sort Array",
          "canonicalTitle": "Relative Sort Array",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-14-approach-2",
          "dayNumber": 14,
          "dateIso": "2026-12-24",
          "dateDisplay": "24 Dec 2026",
          "topic": "Sorting, custom comparators and intervals",
          "track": "approach-based",
          "order": 2,
          "title": "Sort Array By Parity II",
          "canonicalTitle": "Sort Array By Parity II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-14-approach-3",
          "dayNumber": 14,
          "dateIso": "2026-12-24",
          "dateDisplay": "24 Dec 2026",
          "topic": "Sorting, custom comparators and intervals",
          "track": "approach-based",
          "order": 3,
          "title": "Minimum Number of Arrows to Burst Balloons",
          "canonicalTitle": "Minimum Number of Arrows to Burst Balloons",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-14-approach-4",
          "dayNumber": 14,
          "dateIso": "2026-12-24",
          "dateDisplay": "24 Dec 2026",
          "topic": "Sorting, custom comparators and intervals",
          "track": "approach-based",
          "order": 4,
          "title": "Minimum Number of Platforms",
          "canonicalTitle": "Minimum Number of Platforms",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-14-approach-5",
          "dayNumber": 14,
          "dateIso": "2026-12-24",
          "dateDisplay": "24 Dec 2026",
          "topic": "Sorting, custom comparators and intervals",
          "track": "approach-based",
          "order": 5,
          "title": "Car Pooling",
          "canonicalTitle": "Car Pooling",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-14-approach-6",
          "dayNumber": 14,
          "dateIso": "2026-12-24",
          "dateDisplay": "24 Dec 2026",
          "topic": "Sorting, custom comparators and intervals",
          "track": "approach-based",
          "order": 6,
          "title": "Queue Reconstruction by Height",
          "canonicalTitle": "Queue Reconstruction by Height",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-14-approach-7",
          "dayNumber": 14,
          "dateIso": "2026-12-24",
          "dateDisplay": "24 Dec 2026",
          "topic": "Sorting, custom comparators and intervals",
          "track": "approach-based",
          "order": 7,
          "title": "K Closest Points to Origin",
          "canonicalTitle": "K Closest Points to Origin",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-14-approach-8",
          "dayNumber": 14,
          "dateIso": "2026-12-24",
          "dateDisplay": "24 Dec 2026",
          "topic": "Sorting, custom comparators and intervals",
          "track": "approach-based",
          "order": 8,
          "title": "Custom Sort String",
          "canonicalTitle": "Custom Sort String",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d14-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d14-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d14-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d14-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d14-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d14-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 15,
    "dateIso": "2026-12-25",
    "dateDisplay": "25 Dec 2026",
    "weekday": "Friday",
    "fullDateDisplay": "25 December 2026",
    "topic": "Binary search foundations",
    "subtopics": [
      "Binary search foundations",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for binary search foundations.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-15-active-1",
          "dayNumber": 15,
          "dateIso": "2026-12-25",
          "dateDisplay": "25 Dec 2026",
          "topic": "Binary search foundations",
          "track": "active-solve",
          "order": 1,
          "title": "Binary Search",
          "canonicalTitle": "Binary Search",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-15-active-2",
          "dayNumber": 15,
          "dateIso": "2026-12-25",
          "dateDisplay": "25 Dec 2026",
          "topic": "Binary search foundations",
          "track": "active-solve",
          "order": 2,
          "title": "Search Insert Position",
          "canonicalTitle": "Search Insert Position",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-15-active-3",
          "dayNumber": 15,
          "dateIso": "2026-12-25",
          "dateDisplay": "25 Dec 2026",
          "topic": "Binary search foundations",
          "track": "active-solve",
          "order": 3,
          "title": "First Bad Version",
          "canonicalTitle": "First Bad Version",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-15-active-4",
          "dayNumber": 15,
          "dateIso": "2026-12-25",
          "dateDisplay": "25 Dec 2026",
          "topic": "Binary search foundations",
          "track": "active-solve",
          "order": 4,
          "title": "Find First and Last Position of Element in Sorted Array",
          "canonicalTitle": "Find First and Last Position of Element in Sorted Array",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-15-active-5",
          "dayNumber": 15,
          "dateIso": "2026-12-25",
          "dateDisplay": "25 Dec 2026",
          "topic": "Binary search foundations",
          "track": "active-solve",
          "order": 5,
          "title": "Search in Rotated Sorted Array",
          "canonicalTitle": "Search in Rotated Sorted Array",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-15-active-6",
          "dayNumber": 15,
          "dateIso": "2026-12-25",
          "dateDisplay": "25 Dec 2026",
          "topic": "Binary search foundations",
          "track": "active-solve",
          "order": 6,
          "title": "Find Minimum in Rotated Sorted Array",
          "canonicalTitle": "Find Minimum in Rotated Sorted Array",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-15-active-7",
          "dayNumber": 15,
          "dateIso": "2026-12-25",
          "dateDisplay": "25 Dec 2026",
          "topic": "Binary search foundations",
          "track": "active-solve",
          "order": 7,
          "title": "Peak Index in a Mountain Array",
          "canonicalTitle": "Peak Index in a Mountain Array",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        },
        {
          "id": "day-15-active-8",
          "dayNumber": 15,
          "dateIso": "2026-12-25",
          "dateDisplay": "25 Dec 2026",
          "topic": "Binary search foundations",
          "track": "active-solve",
          "order": 8,
          "title": "Valid Perfect Square",
          "canonicalTitle": "Valid Perfect Square",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-15-approach-1",
          "dayNumber": 15,
          "dateIso": "2026-12-25",
          "dateDisplay": "25 Dec 2026",
          "topic": "Binary search foundations",
          "track": "approach-based",
          "order": 1,
          "title": "Sqrt(x)",
          "canonicalTitle": "Sqrt(x)",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-15-approach-2",
          "dayNumber": 15,
          "dateIso": "2026-12-25",
          "dateDisplay": "25 Dec 2026",
          "topic": "Binary search foundations",
          "track": "approach-based",
          "order": 2,
          "title": "Guess Number Higher or Lower",
          "canonicalTitle": "Guess Number Higher or Lower",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-15-approach-3",
          "dayNumber": 15,
          "dateIso": "2026-12-25",
          "dateDisplay": "25 Dec 2026",
          "topic": "Binary search foundations",
          "track": "approach-based",
          "order": 3,
          "title": "Arranging Coins",
          "canonicalTitle": "Arranging Coins",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-15-approach-4",
          "dayNumber": 15,
          "dateIso": "2026-12-25",
          "dateDisplay": "25 Dec 2026",
          "topic": "Binary search foundations",
          "track": "approach-based",
          "order": 4,
          "title": "Find Smallest Letter Greater Than Target",
          "canonicalTitle": "Find Smallest Letter Greater Than Target",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-15-approach-5",
          "dayNumber": 15,
          "dateIso": "2026-12-25",
          "dateDisplay": "25 Dec 2026",
          "topic": "Binary search foundations",
          "track": "approach-based",
          "order": 5,
          "title": "Search a 2D Matrix",
          "canonicalTitle": "Search a 2D Matrix",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-15-approach-6",
          "dayNumber": 15,
          "dateIso": "2026-12-25",
          "dateDisplay": "25 Dec 2026",
          "topic": "Binary search foundations",
          "track": "approach-based",
          "order": 6,
          "title": "Find Peak Element",
          "canonicalTitle": "Find Peak Element",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-15-approach-7",
          "dayNumber": 15,
          "dateIso": "2026-12-25",
          "dateDisplay": "25 Dec 2026",
          "topic": "Binary search foundations",
          "track": "approach-based",
          "order": 7,
          "title": "Count Negative Numbers in a Sorted Matrix",
          "canonicalTitle": "Count Negative Numbers in a Sorted Matrix",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-15-approach-8",
          "dayNumber": 15,
          "dateIso": "2026-12-25",
          "dateDisplay": "25 Dec 2026",
          "topic": "Binary search foundations",
          "track": "approach-based",
          "order": 8,
          "title": "Intersection of Two Arrays",
          "canonicalTitle": "Intersection of Two Arrays",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d15-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d15-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d15-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d15-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d15-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d15-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 16,
    "dateIso": "2026-12-26",
    "dateDisplay": "26 Dec 2026",
    "weekday": "Saturday",
    "fullDateDisplay": "26 December 2026",
    "topic": "Binary search on answer and advanced search",
    "subtopics": [
      "Binary search on answer and advanced search",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for binary search on answer and advanced search.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-16-active-1",
          "dayNumber": 16,
          "dateIso": "2026-12-26",
          "dateDisplay": "26 Dec 2026",
          "topic": "Binary search on answer and advanced search",
          "track": "active-solve",
          "order": 1,
          "title": "Koko Eating Bananas",
          "canonicalTitle": "Koko Eating Bananas",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-16-active-2",
          "dayNumber": 16,
          "dateIso": "2026-12-26",
          "dateDisplay": "26 Dec 2026",
          "topic": "Binary search on answer and advanced search",
          "track": "active-solve",
          "order": 2,
          "title": "Capacity To Ship Packages Within D Days",
          "canonicalTitle": "Capacity To Ship Packages Within D Days",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-16-active-3",
          "dayNumber": 16,
          "dateIso": "2026-12-26",
          "dateDisplay": "26 Dec 2026",
          "topic": "Binary search on answer and advanced search",
          "track": "active-solve",
          "order": 3,
          "title": "Minimum Number of Days to Make m Bouquets",
          "canonicalTitle": "Minimum Number of Days to Make m Bouquets",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-16-active-4",
          "dayNumber": 16,
          "dateIso": "2026-12-26",
          "dateDisplay": "26 Dec 2026",
          "topic": "Binary search on answer and advanced search",
          "track": "active-solve",
          "order": 4,
          "title": "Split Array Largest Sum",
          "canonicalTitle": "Split Array Largest Sum",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-16-active-5",
          "dayNumber": 16,
          "dateIso": "2026-12-26",
          "dateDisplay": "26 Dec 2026",
          "topic": "Binary search on answer and advanced search",
          "track": "active-solve",
          "order": 5,
          "title": "Median of Two Sorted Arrays",
          "canonicalTitle": "Median of Two Sorted Arrays",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Must Solve"
        },
        {
          "id": "day-16-active-6",
          "dayNumber": 16,
          "dateIso": "2026-12-26",
          "dateDisplay": "26 Dec 2026",
          "topic": "Binary search on answer and advanced search",
          "track": "active-solve",
          "order": 6,
          "title": "Time Based Key-Value Store",
          "canonicalTitle": "Time Based Key-Value Store",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-16-active-7",
          "dayNumber": 16,
          "dateIso": "2026-12-26",
          "dateDisplay": "26 Dec 2026",
          "topic": "Binary search on answer and advanced search",
          "track": "active-solve",
          "order": 7,
          "title": "Search a 2D Matrix II",
          "canonicalTitle": "Search a 2D Matrix II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        },
        {
          "id": "day-16-active-8",
          "dayNumber": 16,
          "dateIso": "2026-12-26",
          "dateDisplay": "26 Dec 2026",
          "topic": "Binary search on answer and advanced search",
          "track": "active-solve",
          "order": 8,
          "title": "Find K-th Smallest Pair Distance",
          "canonicalTitle": "Find K-th Smallest Pair Distance",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-16-approach-1",
          "dayNumber": 16,
          "dateIso": "2026-12-26",
          "dateDisplay": "26 Dec 2026",
          "topic": "Binary search on answer and advanced search",
          "track": "approach-based",
          "order": 1,
          "title": "Koko Eating Bananas - alternate binary-search bounds",
          "canonicalTitle": "Koko Eating Bananas",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-16-approach-2",
          "dayNumber": 16,
          "dateIso": "2026-12-26",
          "dateDisplay": "26 Dec 2026",
          "topic": "Binary search on answer and advanced search",
          "track": "approach-based",
          "order": 2,
          "title": "Aggressive Cows",
          "canonicalTitle": "Aggressive Cows",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-16-approach-3",
          "dayNumber": 16,
          "dateIso": "2026-12-26",
          "dateDisplay": "26 Dec 2026",
          "topic": "Binary search on answer and advanced search",
          "track": "approach-based",
          "order": 3,
          "title": "Allocate Books",
          "canonicalTitle": "Allocate Books",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-16-approach-4",
          "dayNumber": 16,
          "dateIso": "2026-12-26",
          "dateDisplay": "26 Dec 2026",
          "topic": "Binary search on answer and advanced search",
          "track": "approach-based",
          "order": 4,
          "title": "Magnetic Force Between Two Balls",
          "canonicalTitle": "Magnetic Force Between Two Balls",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-16-approach-5",
          "dayNumber": 16,
          "dateIso": "2026-12-26",
          "dateDisplay": "26 Dec 2026",
          "topic": "Binary search on answer and advanced search",
          "track": "approach-based",
          "order": 5,
          "title": "Minimum Limit of Balls in a Bag",
          "canonicalTitle": "Minimum Limit of Balls in a Bag",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-16-approach-6",
          "dayNumber": 16,
          "dateIso": "2026-12-26",
          "dateDisplay": "26 Dec 2026",
          "topic": "Binary search on answer and advanced search",
          "track": "approach-based",
          "order": 6,
          "title": "Nth Root of an Integer",
          "canonicalTitle": "Nth Root of an Integer",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-16-approach-7",
          "dayNumber": 16,
          "dateIso": "2026-12-26",
          "dateDisplay": "26 Dec 2026",
          "topic": "Binary search on answer and advanced search",
          "track": "approach-based",
          "order": 7,
          "title": "Find the Duplicate Number",
          "canonicalTitle": "Find the Duplicate Number",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-16-approach-8",
          "dayNumber": 16,
          "dateIso": "2026-12-26",
          "dateDisplay": "26 Dec 2026",
          "topic": "Binary search on answer and advanced search",
          "track": "approach-based",
          "order": 8,
          "title": "Find in Mountain Array",
          "canonicalTitle": "Find in Mountain Array",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d16-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d16-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d16-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d16-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d16-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d16-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 17,
    "dateIso": "2026-12-27",
    "dateDisplay": "27 Dec 2026",
    "weekday": "Sunday",
    "fullDateDisplay": "27 December 2026",
    "topic": "Linked lists: fundamentals",
    "subtopics": [
      "Linked lists: fundamentals",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for linked lists: fundamentals.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-17-active-1",
          "dayNumber": 17,
          "dateIso": "2026-12-27",
          "dateDisplay": "27 Dec 2026",
          "topic": "Linked lists: fundamentals",
          "track": "active-solve",
          "order": 1,
          "title": "Reverse Linked List",
          "canonicalTitle": "Reverse Linked List",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-17-active-2",
          "dayNumber": 17,
          "dateIso": "2026-12-27",
          "dateDisplay": "27 Dec 2026",
          "topic": "Linked lists: fundamentals",
          "track": "active-solve",
          "order": 2,
          "title": "Middle of the Linked List",
          "canonicalTitle": "Middle of the Linked List",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-17-active-3",
          "dayNumber": 17,
          "dateIso": "2026-12-27",
          "dateDisplay": "27 Dec 2026",
          "topic": "Linked lists: fundamentals",
          "track": "active-solve",
          "order": 3,
          "title": "Linked List Cycle",
          "canonicalTitle": "Linked List Cycle",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-17-active-4",
          "dayNumber": 17,
          "dateIso": "2026-12-27",
          "dateDisplay": "27 Dec 2026",
          "topic": "Linked lists: fundamentals",
          "track": "active-solve",
          "order": 4,
          "title": "Merge Two Sorted Lists",
          "canonicalTitle": "Merge Two Sorted Lists",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-17-active-5",
          "dayNumber": 17,
          "dateIso": "2026-12-27",
          "dateDisplay": "27 Dec 2026",
          "topic": "Linked lists: fundamentals",
          "track": "active-solve",
          "order": 5,
          "title": "Remove Duplicates from Sorted List",
          "canonicalTitle": "Remove Duplicates from Sorted List",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-17-active-6",
          "dayNumber": 17,
          "dateIso": "2026-12-27",
          "dateDisplay": "27 Dec 2026",
          "topic": "Linked lists: fundamentals",
          "track": "active-solve",
          "order": 6,
          "title": "Remove Linked List Elements",
          "canonicalTitle": "Remove Linked List Elements",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-17-active-7",
          "dayNumber": 17,
          "dateIso": "2026-12-27",
          "dateDisplay": "27 Dec 2026",
          "topic": "Linked lists: fundamentals",
          "track": "active-solve",
          "order": 7,
          "title": "Palindrome Linked List",
          "canonicalTitle": "Palindrome Linked List",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        },
        {
          "id": "day-17-active-8",
          "dayNumber": 17,
          "dateIso": "2026-12-27",
          "dateDisplay": "27 Dec 2026",
          "topic": "Linked lists: fundamentals",
          "track": "active-solve",
          "order": 8,
          "title": "Intersection of Two Linked Lists",
          "canonicalTitle": "Intersection of Two Linked Lists",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-17-approach-1",
          "dayNumber": 17,
          "dateIso": "2026-12-27",
          "dateDisplay": "27 Dec 2026",
          "topic": "Linked lists: fundamentals",
          "track": "approach-based",
          "order": 1,
          "title": "Design Linked List",
          "canonicalTitle": "Design Linked List",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-17-approach-2",
          "dayNumber": 17,
          "dateIso": "2026-12-27",
          "dateDisplay": "27 Dec 2026",
          "topic": "Linked lists: fundamentals",
          "track": "approach-based",
          "order": 2,
          "title": "Convert Binary Number in a Linked List to Integer",
          "canonicalTitle": "Convert Binary Number in a Linked List to Integer",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-17-approach-3",
          "dayNumber": 17,
          "dateIso": "2026-12-27",
          "dateDisplay": "27 Dec 2026",
          "topic": "Linked lists: fundamentals",
          "track": "approach-based",
          "order": 3,
          "title": "Delete Node in a Linked List",
          "canonicalTitle": "Delete Node in a Linked List",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-17-approach-4",
          "dayNumber": 17,
          "dateIso": "2026-12-27",
          "dateDisplay": "27 Dec 2026",
          "topic": "Linked lists: fundamentals",
          "track": "approach-based",
          "order": 4,
          "title": "Delete the Middle Node of a Linked List",
          "canonicalTitle": "Delete the Middle Node of a Linked List",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-17-approach-5",
          "dayNumber": 17,
          "dateIso": "2026-12-27",
          "dateDisplay": "27 Dec 2026",
          "topic": "Linked lists: fundamentals",
          "track": "approach-based",
          "order": 5,
          "title": "Remove Duplicates from Sorted List II",
          "canonicalTitle": "Remove Duplicates from Sorted List II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-17-approach-6",
          "dayNumber": 17,
          "dateIso": "2026-12-27",
          "dateDisplay": "27 Dec 2026",
          "topic": "Linked lists: fundamentals",
          "track": "approach-based",
          "order": 6,
          "title": "Odd Even Linked List",
          "canonicalTitle": "Odd Even Linked List",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-17-approach-7",
          "dayNumber": 17,
          "dateIso": "2026-12-27",
          "dateDisplay": "27 Dec 2026",
          "topic": "Linked lists: fundamentals",
          "track": "approach-based",
          "order": 7,
          "title": "Rotate List",
          "canonicalTitle": "Rotate List",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-17-approach-8",
          "dayNumber": 17,
          "dateIso": "2026-12-27",
          "dateDisplay": "27 Dec 2026",
          "topic": "Linked lists: fundamentals",
          "track": "approach-based",
          "order": 8,
          "title": "Swap Nodes in Pairs",
          "canonicalTitle": "Swap Nodes in Pairs",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d17-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d17-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d17-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d17-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d17-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d17-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 18,
    "dateIso": "2026-12-28",
    "dateDisplay": "28 Dec 2026",
    "weekday": "Monday",
    "fullDateDisplay": "28 December 2026",
    "topic": "Linked lists: pointer manipulation",
    "subtopics": [
      "Linked lists: pointer manipulation",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for linked lists: pointer manipulation.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-18-active-1",
          "dayNumber": 18,
          "dateIso": "2026-12-28",
          "dateDisplay": "28 Dec 2026",
          "topic": "Linked lists: pointer manipulation",
          "track": "active-solve",
          "order": 1,
          "title": "Add Two Numbers",
          "canonicalTitle": "Add Two Numbers",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-18-active-2",
          "dayNumber": 18,
          "dateIso": "2026-12-28",
          "dateDisplay": "28 Dec 2026",
          "topic": "Linked lists: pointer manipulation",
          "track": "active-solve",
          "order": 2,
          "title": "Remove Nth Node From End of List",
          "canonicalTitle": "Remove Nth Node From End of List",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-18-active-3",
          "dayNumber": 18,
          "dateIso": "2026-12-28",
          "dateDisplay": "28 Dec 2026",
          "topic": "Linked lists: pointer manipulation",
          "track": "active-solve",
          "order": 3,
          "title": "Reorder List",
          "canonicalTitle": "Reorder List",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-18-active-4",
          "dayNumber": 18,
          "dateIso": "2026-12-28",
          "dateDisplay": "28 Dec 2026",
          "topic": "Linked lists: pointer manipulation",
          "track": "active-solve",
          "order": 4,
          "title": "Copy List with Random Pointer",
          "canonicalTitle": "Copy List with Random Pointer",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-18-active-5",
          "dayNumber": 18,
          "dateIso": "2026-12-28",
          "dateDisplay": "28 Dec 2026",
          "topic": "Linked lists: pointer manipulation",
          "track": "active-solve",
          "order": 5,
          "title": "Reverse Linked List II",
          "canonicalTitle": "Reverse Linked List II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-18-active-6",
          "dayNumber": 18,
          "dateIso": "2026-12-28",
          "dateDisplay": "28 Dec 2026",
          "topic": "Linked lists: pointer manipulation",
          "track": "active-solve",
          "order": 6,
          "title": "Partition List",
          "canonicalTitle": "Partition List",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-18-active-7",
          "dayNumber": 18,
          "dateIso": "2026-12-28",
          "dateDisplay": "28 Dec 2026",
          "topic": "Linked lists: pointer manipulation",
          "track": "active-solve",
          "order": 7,
          "title": "Sort List",
          "canonicalTitle": "Sort List",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        },
        {
          "id": "day-18-active-8",
          "dayNumber": 18,
          "dateIso": "2026-12-28",
          "dateDisplay": "28 Dec 2026",
          "topic": "Linked lists: pointer manipulation",
          "track": "active-solve",
          "order": 8,
          "title": "Merge k Sorted Lists",
          "canonicalTitle": "Merge k Sorted Lists",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-18-approach-1",
          "dayNumber": 18,
          "dateIso": "2026-12-28",
          "dateDisplay": "28 Dec 2026",
          "topic": "Linked lists: pointer manipulation",
          "track": "approach-based",
          "order": 1,
          "title": "Flatten a Multilevel Doubly Linked List",
          "canonicalTitle": "Flatten a Multilevel Doubly Linked List",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-18-approach-2",
          "dayNumber": 18,
          "dateIso": "2026-12-28",
          "dateDisplay": "28 Dec 2026",
          "topic": "Linked lists: pointer manipulation",
          "track": "approach-based",
          "order": 2,
          "title": "Rotate List",
          "canonicalTitle": "Rotate List",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-18-approach-3",
          "dayNumber": 18,
          "dateIso": "2026-12-28",
          "dateDisplay": "28 Dec 2026",
          "topic": "Linked lists: pointer manipulation",
          "track": "approach-based",
          "order": 3,
          "title": "Swap Nodes in Pairs",
          "canonicalTitle": "Swap Nodes in Pairs",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-18-approach-4",
          "dayNumber": 18,
          "dateIso": "2026-12-28",
          "dateDisplay": "28 Dec 2026",
          "topic": "Linked lists: pointer manipulation",
          "track": "approach-based",
          "order": 4,
          "title": "Reverse Nodes in k-Group",
          "canonicalTitle": "Reverse Nodes in k-Group",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-18-approach-5",
          "dayNumber": 18,
          "dateIso": "2026-12-28",
          "dateDisplay": "28 Dec 2026",
          "topic": "Linked lists: pointer manipulation",
          "track": "approach-based",
          "order": 5,
          "title": "Split Linked List in Parts",
          "canonicalTitle": "Split Linked List in Parts",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-18-approach-6",
          "dayNumber": 18,
          "dateIso": "2026-12-28",
          "dateDisplay": "28 Dec 2026",
          "topic": "Linked lists: pointer manipulation",
          "track": "approach-based",
          "order": 6,
          "title": "Add Two Numbers II",
          "canonicalTitle": "Add Two Numbers II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-18-approach-7",
          "dayNumber": 18,
          "dateIso": "2026-12-28",
          "dateDisplay": "28 Dec 2026",
          "topic": "Linked lists: pointer manipulation",
          "track": "approach-based",
          "order": 7,
          "title": "Linked List Cycle II",
          "canonicalTitle": "Linked List Cycle II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-18-approach-8",
          "dayNumber": 18,
          "dateIso": "2026-12-28",
          "dateDisplay": "28 Dec 2026",
          "topic": "Linked lists: pointer manipulation",
          "track": "approach-based",
          "order": 8,
          "title": "Find the Duplicate Number",
          "canonicalTitle": "Find the Duplicate Number",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d18-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d18-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d18-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d18-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d18-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d18-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 19,
    "dateIso": "2026-12-29",
    "dateDisplay": "29 Dec 2026",
    "weekday": "Tuesday",
    "fullDateDisplay": "29 December 2026",
    "topic": "Stacks and expression processing",
    "subtopics": [
      "Stacks and expression processing",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for stacks and expression processing.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-19-active-1",
          "dayNumber": 19,
          "dateIso": "2026-12-29",
          "dateDisplay": "29 Dec 2026",
          "topic": "Stacks and expression processing",
          "track": "active-solve",
          "order": 1,
          "title": "Valid Parentheses",
          "canonicalTitle": "Valid Parentheses",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-19-active-2",
          "dayNumber": 19,
          "dateIso": "2026-12-29",
          "dateDisplay": "29 Dec 2026",
          "topic": "Stacks and expression processing",
          "track": "active-solve",
          "order": 2,
          "title": "Min Stack",
          "canonicalTitle": "Min Stack",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-19-active-3",
          "dayNumber": 19,
          "dateIso": "2026-12-29",
          "dateDisplay": "29 Dec 2026",
          "topic": "Stacks and expression processing",
          "track": "active-solve",
          "order": 3,
          "title": "Evaluate Reverse Polish Notation",
          "canonicalTitle": "Evaluate Reverse Polish Notation",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-19-active-4",
          "dayNumber": 19,
          "dateIso": "2026-12-29",
          "dateDisplay": "29 Dec 2026",
          "topic": "Stacks and expression processing",
          "track": "active-solve",
          "order": 4,
          "title": "Daily Temperatures",
          "canonicalTitle": "Daily Temperatures",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-19-active-5",
          "dayNumber": 19,
          "dateIso": "2026-12-29",
          "dateDisplay": "29 Dec 2026",
          "topic": "Stacks and expression processing",
          "track": "active-solve",
          "order": 5,
          "title": "Next Greater Element I",
          "canonicalTitle": "Next Greater Element I",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-19-active-6",
          "dayNumber": 19,
          "dateIso": "2026-12-29",
          "dateDisplay": "29 Dec 2026",
          "topic": "Stacks and expression processing",
          "track": "active-solve",
          "order": 6,
          "title": "Asteroid Collision",
          "canonicalTitle": "Asteroid Collision",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-19-active-7",
          "dayNumber": 19,
          "dateIso": "2026-12-29",
          "dateDisplay": "29 Dec 2026",
          "topic": "Stacks and expression processing",
          "track": "active-solve",
          "order": 7,
          "title": "Decode String",
          "canonicalTitle": "Decode String",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        },
        {
          "id": "day-19-active-8",
          "dayNumber": 19,
          "dateIso": "2026-12-29",
          "dateDisplay": "29 Dec 2026",
          "topic": "Stacks and expression processing",
          "track": "active-solve",
          "order": 8,
          "title": "Simplify Path",
          "canonicalTitle": "Simplify Path",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-19-approach-1",
          "dayNumber": 19,
          "dateIso": "2026-12-29",
          "dateDisplay": "29 Dec 2026",
          "topic": "Stacks and expression processing",
          "track": "approach-based",
          "order": 1,
          "title": "Baseball Game",
          "canonicalTitle": "Baseball Game",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-19-approach-2",
          "dayNumber": 19,
          "dateIso": "2026-12-29",
          "dateDisplay": "29 Dec 2026",
          "topic": "Stacks and expression processing",
          "track": "approach-based",
          "order": 2,
          "title": "Backspace String Compare",
          "canonicalTitle": "Backspace String Compare",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-19-approach-3",
          "dayNumber": 19,
          "dateIso": "2026-12-29",
          "dateDisplay": "29 Dec 2026",
          "topic": "Stacks and expression processing",
          "track": "approach-based",
          "order": 3,
          "title": "Remove All Adjacent Duplicates In String",
          "canonicalTitle": "Remove All Adjacent Duplicates In String",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-19-approach-4",
          "dayNumber": 19,
          "dateIso": "2026-12-29",
          "dateDisplay": "29 Dec 2026",
          "topic": "Stacks and expression processing",
          "track": "approach-based",
          "order": 4,
          "title": "Make The String Great",
          "canonicalTitle": "Make The String Great",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-19-approach-5",
          "dayNumber": 19,
          "dateIso": "2026-12-29",
          "dateDisplay": "29 Dec 2026",
          "topic": "Stacks and expression processing",
          "track": "approach-based",
          "order": 5,
          "title": "Implement Queue using Stacks",
          "canonicalTitle": "Implement Queue using Stacks",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-19-approach-6",
          "dayNumber": 19,
          "dateIso": "2026-12-29",
          "dateDisplay": "29 Dec 2026",
          "topic": "Stacks and expression processing",
          "track": "approach-based",
          "order": 6,
          "title": "Implement Stack using Queues",
          "canonicalTitle": "Implement Stack using Queues",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-19-approach-7",
          "dayNumber": 19,
          "dateIso": "2026-12-29",
          "dateDisplay": "29 Dec 2026",
          "topic": "Stacks and expression processing",
          "track": "approach-based",
          "order": 7,
          "title": "Evaluate Boolean Binary Tree",
          "canonicalTitle": "Evaluate Boolean Binary Tree",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-19-approach-8",
          "dayNumber": 19,
          "dateIso": "2026-12-29",
          "dateDisplay": "29 Dec 2026",
          "topic": "Stacks and expression processing",
          "track": "approach-based",
          "order": 8,
          "title": "Score of Parentheses",
          "canonicalTitle": "Score of Parentheses",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d19-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d19-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d19-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d19-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d19-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d19-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 20,
    "dateIso": "2026-12-30",
    "dateDisplay": "30 Dec 2026",
    "weekday": "Wednesday",
    "fullDateDisplay": "30 December 2026",
    "topic": "Monotonic stacks",
    "subtopics": [
      "Monotonic stacks",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for monotonic stacks.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-20-active-1",
          "dayNumber": 20,
          "dateIso": "2026-12-30",
          "dateDisplay": "30 Dec 2026",
          "topic": "Monotonic stacks",
          "track": "active-solve",
          "order": 1,
          "title": "Largest Rectangle in Histogram",
          "canonicalTitle": "Largest Rectangle in Histogram",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Need to Solve"
        },
        {
          "id": "day-20-active-2",
          "dayNumber": 20,
          "dateIso": "2026-12-30",
          "dateDisplay": "30 Dec 2026",
          "topic": "Monotonic stacks",
          "track": "active-solve",
          "order": 2,
          "title": "Maximal Rectangle",
          "canonicalTitle": "Maximal Rectangle",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Need to Solve"
        },
        {
          "id": "day-20-active-3",
          "dayNumber": 20,
          "dateIso": "2026-12-30",
          "dateDisplay": "30 Dec 2026",
          "topic": "Monotonic stacks",
          "track": "active-solve",
          "order": 3,
          "title": "Next Greater Element II",
          "canonicalTitle": "Next Greater Element II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-20-active-4",
          "dayNumber": 20,
          "dateIso": "2026-12-30",
          "dateDisplay": "30 Dec 2026",
          "topic": "Monotonic stacks",
          "track": "active-solve",
          "order": 4,
          "title": "Online Stock Span",
          "canonicalTitle": "Online Stock Span",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-20-active-5",
          "dayNumber": 20,
          "dateIso": "2026-12-30",
          "dateDisplay": "30 Dec 2026",
          "topic": "Monotonic stacks",
          "track": "active-solve",
          "order": 5,
          "title": "132 Pattern",
          "canonicalTitle": "132 Pattern",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-20-active-6",
          "dayNumber": 20,
          "dateIso": "2026-12-30",
          "dateDisplay": "30 Dec 2026",
          "topic": "Monotonic stacks",
          "track": "active-solve",
          "order": 6,
          "title": "Sum of Subarray Minimums",
          "canonicalTitle": "Sum of Subarray Minimums",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-20-active-7",
          "dayNumber": 20,
          "dateIso": "2026-12-30",
          "dateDisplay": "30 Dec 2026",
          "topic": "Monotonic stacks",
          "track": "active-solve",
          "order": 7,
          "title": "Remove K Digits",
          "canonicalTitle": "Remove K Digits",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        },
        {
          "id": "day-20-active-8",
          "dayNumber": 20,
          "dateIso": "2026-12-30",
          "dateDisplay": "30 Dec 2026",
          "topic": "Monotonic stacks",
          "track": "active-solve",
          "order": 8,
          "title": "Trapping Rain Water - stack method",
          "canonicalTitle": "Trapping Rain Water",
          "isReviewOrVariant": true,
          "difficulty": "Hard",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-20-approach-1",
          "dayNumber": 20,
          "dateIso": "2026-12-30",
          "dateDisplay": "30 Dec 2026",
          "topic": "Monotonic stacks",
          "track": "approach-based",
          "order": 1,
          "title": "Final Prices With a Special Discount in a Shop",
          "canonicalTitle": "Final Prices With a Special Discount in a Shop",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-20-approach-2",
          "dayNumber": 20,
          "dateIso": "2026-12-30",
          "dateDisplay": "30 Dec 2026",
          "topic": "Monotonic stacks",
          "track": "approach-based",
          "order": 2,
          "title": "Find the Most Competitive Subsequence",
          "canonicalTitle": "Find the Most Competitive Subsequence",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-20-approach-3",
          "dayNumber": 20,
          "dateIso": "2026-12-30",
          "dateDisplay": "30 Dec 2026",
          "topic": "Monotonic stacks",
          "track": "approach-based",
          "order": 3,
          "title": "Steps to Make Array Non-decreasing",
          "canonicalTitle": "Steps to Make Array Non-decreasing",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-20-approach-4",
          "dayNumber": 20,
          "dateIso": "2026-12-30",
          "dateDisplay": "30 Dec 2026",
          "topic": "Monotonic stacks",
          "track": "approach-based",
          "order": 4,
          "title": "Maximum Width Ramp",
          "canonicalTitle": "Maximum Width Ramp",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-20-approach-5",
          "dayNumber": 20,
          "dateIso": "2026-12-30",
          "dateDisplay": "30 Dec 2026",
          "topic": "Monotonic stacks",
          "track": "approach-based",
          "order": 5,
          "title": "Sum of Subarray Ranges",
          "canonicalTitle": "Sum of Subarray Ranges",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-20-approach-6",
          "dayNumber": 20,
          "dateIso": "2026-12-30",
          "dateDisplay": "30 Dec 2026",
          "topic": "Monotonic stacks",
          "track": "approach-based",
          "order": 6,
          "title": "Number of Visible People in a Queue",
          "canonicalTitle": "Number of Visible People in a Queue",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-20-approach-7",
          "dayNumber": 20,
          "dateIso": "2026-12-30",
          "dateDisplay": "30 Dec 2026",
          "topic": "Monotonic stacks",
          "track": "approach-based",
          "order": 7,
          "title": "Car Fleet",
          "canonicalTitle": "Car Fleet",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-20-approach-8",
          "dayNumber": 20,
          "dateIso": "2026-12-30",
          "dateDisplay": "30 Dec 2026",
          "topic": "Monotonic stacks",
          "track": "approach-based",
          "order": 8,
          "title": "Maximum Subarray Min-Product",
          "canonicalTitle": "Maximum Subarray Min-Product",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d20-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d20-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d20-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d20-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d20-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d20-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 21,
    "dateIso": "2026-12-31",
    "dateDisplay": "31 Dec 2026",
    "weekday": "Thursday",
    "fullDateDisplay": "31 December 2026",
    "topic": "Queues, deques and design",
    "subtopics": [
      "Queues, deques and design",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for queues, deques and design.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-21-active-1",
          "dayNumber": 21,
          "dateIso": "2026-12-31",
          "dateDisplay": "31 Dec 2026",
          "topic": "Queues, deques and design",
          "track": "active-solve",
          "order": 1,
          "title": "Implement Queue using Stacks",
          "canonicalTitle": "Implement Queue using Stacks",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-21-active-2",
          "dayNumber": 21,
          "dateIso": "2026-12-31",
          "dateDisplay": "31 Dec 2026",
          "topic": "Queues, deques and design",
          "track": "active-solve",
          "order": 2,
          "title": "Implement Stack using Queues",
          "canonicalTitle": "Implement Stack using Queues",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-21-active-3",
          "dayNumber": 21,
          "dateIso": "2026-12-31",
          "dateDisplay": "31 Dec 2026",
          "topic": "Queues, deques and design",
          "track": "active-solve",
          "order": 3,
          "title": "Design Circular Queue",
          "canonicalTitle": "Design Circular Queue",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-21-active-4",
          "dayNumber": 21,
          "dateIso": "2026-12-31",
          "dateDisplay": "31 Dec 2026",
          "topic": "Queues, deques and design",
          "track": "active-solve",
          "order": 4,
          "title": "Design Circular Deque",
          "canonicalTitle": "Design Circular Deque",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-21-active-5",
          "dayNumber": 21,
          "dateIso": "2026-12-31",
          "dateDisplay": "31 Dec 2026",
          "topic": "Queues, deques and design",
          "track": "active-solve",
          "order": 5,
          "title": "Number of Recent Calls",
          "canonicalTitle": "Number of Recent Calls",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-21-active-6",
          "dayNumber": 21,
          "dateIso": "2026-12-31",
          "dateDisplay": "31 Dec 2026",
          "topic": "Queues, deques and design",
          "track": "active-solve",
          "order": 6,
          "title": "Moving Average from Data Stream",
          "canonicalTitle": "Moving Average from Data Stream",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-21-active-7",
          "dayNumber": 21,
          "dateIso": "2026-12-31",
          "dateDisplay": "31 Dec 2026",
          "topic": "Queues, deques and design",
          "track": "active-solve",
          "order": 7,
          "title": "Dota2 Senate",
          "canonicalTitle": "Dota2 Senate",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        },
        {
          "id": "day-21-active-8",
          "dayNumber": 21,
          "dateIso": "2026-12-31",
          "dateDisplay": "31 Dec 2026",
          "topic": "Queues, deques and design",
          "track": "active-solve",
          "order": 8,
          "title": "Reveal Cards In Increasing Order",
          "canonicalTitle": "Reveal Cards In Increasing Order",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-21-approach-1",
          "dayNumber": 21,
          "dateIso": "2026-12-31",
          "dateDisplay": "31 Dec 2026",
          "topic": "Queues, deques and design",
          "track": "approach-based",
          "order": 1,
          "title": "Sliding Window Maximum - deque method",
          "canonicalTitle": "Sliding Window Maximum",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-21-approach-2",
          "dayNumber": 21,
          "dateIso": "2026-12-31",
          "dateDisplay": "31 Dec 2026",
          "topic": "Queues, deques and design",
          "track": "approach-based",
          "order": 2,
          "title": "First Unique Number",
          "canonicalTitle": "First Unique Number",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-21-approach-3",
          "dayNumber": 21,
          "dateIso": "2026-12-31",
          "dateDisplay": "31 Dec 2026",
          "topic": "Queues, deques and design",
          "track": "approach-based",
          "order": 3,
          "title": "Design Front Middle Back Queue",
          "canonicalTitle": "Design Front Middle Back Queue",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-21-approach-4",
          "dayNumber": 21,
          "dateIso": "2026-12-31",
          "dateDisplay": "31 Dec 2026",
          "topic": "Queues, deques and design",
          "track": "approach-based",
          "order": 4,
          "title": "Rotting Oranges",
          "canonicalTitle": "Rotting Oranges",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-21-approach-5",
          "dayNumber": 21,
          "dateIso": "2026-12-31",
          "dateDisplay": "31 Dec 2026",
          "topic": "Queues, deques and design",
          "track": "approach-based",
          "order": 5,
          "title": "Open the Lock",
          "canonicalTitle": "Open the Lock",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-21-approach-6",
          "dayNumber": 21,
          "dateIso": "2026-12-31",
          "dateDisplay": "31 Dec 2026",
          "topic": "Queues, deques and design",
          "track": "approach-based",
          "order": 6,
          "title": "Shortest Subarray with Sum at Least K",
          "canonicalTitle": "Shortest Subarray with Sum at Least K",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-21-approach-7",
          "dayNumber": 21,
          "dateIso": "2026-12-31",
          "dateDisplay": "31 Dec 2026",
          "topic": "Queues, deques and design",
          "track": "approach-based",
          "order": 7,
          "title": "Recent Counter",
          "canonicalTitle": "Recent Counter",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-21-approach-8",
          "dayNumber": 21,
          "dateIso": "2026-12-31",
          "dateDisplay": "31 Dec 2026",
          "topic": "Queues, deques and design",
          "track": "approach-based",
          "order": 8,
          "title": "Design Hit Counter",
          "canonicalTitle": "Design Hit Counter",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d21-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d21-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d21-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d21-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d21-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d21-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 22,
    "dateIso": "2027-01-01",
    "dateDisplay": "01 Jan 2027",
    "weekday": "Friday",
    "fullDateDisplay": "01 January 2027",
    "topic": "Heaps and priority queues",
    "subtopics": [
      "Heaps and priority queues",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for heaps and priority queues.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-22-active-1",
          "dayNumber": 22,
          "dateIso": "2027-01-01",
          "dateDisplay": "01 Jan 2027",
          "topic": "Heaps and priority queues",
          "track": "active-solve",
          "order": 1,
          "title": "Kth Largest Element in an Array",
          "canonicalTitle": "Kth Largest Element in an Array",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-22-active-2",
          "dayNumber": 22,
          "dateIso": "2027-01-01",
          "dateDisplay": "01 Jan 2027",
          "topic": "Heaps and priority queues",
          "track": "active-solve",
          "order": 2,
          "title": "K Closest Points to Origin",
          "canonicalTitle": "K Closest Points to Origin",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-22-active-3",
          "dayNumber": 22,
          "dateIso": "2027-01-01",
          "dateDisplay": "01 Jan 2027",
          "topic": "Heaps and priority queues",
          "track": "active-solve",
          "order": 3,
          "title": "Top K Frequent Elements - heap method",
          "canonicalTitle": "Top K Frequent Elements",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-22-active-4",
          "dayNumber": 22,
          "dateIso": "2027-01-01",
          "dateDisplay": "01 Jan 2027",
          "topic": "Heaps and priority queues",
          "track": "active-solve",
          "order": 4,
          "title": "Find Median from Data Stream",
          "canonicalTitle": "Find Median from Data Stream",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-22-active-5",
          "dayNumber": 22,
          "dateIso": "2027-01-01",
          "dateDisplay": "01 Jan 2027",
          "topic": "Heaps and priority queues",
          "track": "active-solve",
          "order": 5,
          "title": "Task Scheduler",
          "canonicalTitle": "Task Scheduler",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-22-active-6",
          "dayNumber": 22,
          "dateIso": "2027-01-01",
          "dateDisplay": "01 Jan 2027",
          "topic": "Heaps and priority queues",
          "track": "active-solve",
          "order": 6,
          "title": "Reorganize String",
          "canonicalTitle": "Reorganize String",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-22-active-7",
          "dayNumber": 22,
          "dateIso": "2027-01-01",
          "dateDisplay": "01 Jan 2027",
          "topic": "Heaps and priority queues",
          "track": "active-solve",
          "order": 7,
          "title": "Last Stone Weight",
          "canonicalTitle": "Last Stone Weight",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        },
        {
          "id": "day-22-active-8",
          "dayNumber": 22,
          "dateIso": "2027-01-01",
          "dateDisplay": "01 Jan 2027",
          "topic": "Heaps and priority queues",
          "track": "active-solve",
          "order": 8,
          "title": "Smallest Number in Infinite Set",
          "canonicalTitle": "Smallest Number in Infinite Set",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-22-approach-1",
          "dayNumber": 22,
          "dateIso": "2027-01-01",
          "dateDisplay": "01 Jan 2027",
          "topic": "Heaps and priority queues",
          "track": "approach-based",
          "order": 1,
          "title": "Meeting Rooms II - heap method",
          "canonicalTitle": "Meeting Rooms II",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-22-approach-2",
          "dayNumber": 22,
          "dateIso": "2027-01-01",
          "dateDisplay": "01 Jan 2027",
          "topic": "Heaps and priority queues",
          "track": "approach-based",
          "order": 2,
          "title": "IPO",
          "canonicalTitle": "IPO",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-22-approach-3",
          "dayNumber": 22,
          "dateIso": "2027-01-01",
          "dateDisplay": "01 Jan 2027",
          "topic": "Heaps and priority queues",
          "track": "approach-based",
          "order": 3,
          "title": "Kth Smallest Element in a Sorted Matrix",
          "canonicalTitle": "Kth Smallest Element in a Sorted Matrix",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-22-approach-4",
          "dayNumber": 22,
          "dateIso": "2027-01-01",
          "dateDisplay": "01 Jan 2027",
          "topic": "Heaps and priority queues",
          "track": "approach-based",
          "order": 4,
          "title": "Find K Pairs with Smallest Sums",
          "canonicalTitle": "Find K Pairs with Smallest Sums",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-22-approach-5",
          "dayNumber": 22,
          "dateIso": "2027-01-01",
          "dateDisplay": "01 Jan 2027",
          "topic": "Heaps and priority queues",
          "track": "approach-based",
          "order": 5,
          "title": "Minimum Cost to Connect Sticks",
          "canonicalTitle": "Minimum Cost to Connect Sticks",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-22-approach-6",
          "dayNumber": 22,
          "dateIso": "2027-01-01",
          "dateDisplay": "01 Jan 2027",
          "topic": "Heaps and priority queues",
          "track": "approach-based",
          "order": 6,
          "title": "Seat Reservation Manager",
          "canonicalTitle": "Seat Reservation Manager",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-22-approach-7",
          "dayNumber": 22,
          "dateIso": "2027-01-01",
          "dateDisplay": "01 Jan 2027",
          "topic": "Heaps and priority queues",
          "track": "approach-based",
          "order": 7,
          "title": "Furthest Building You Can Reach",
          "canonicalTitle": "Furthest Building You Can Reach",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-22-approach-8",
          "dayNumber": 22,
          "dateIso": "2027-01-01",
          "dateDisplay": "01 Jan 2027",
          "topic": "Heaps and priority queues",
          "track": "approach-based",
          "order": 8,
          "title": "Process Tasks Using Servers",
          "canonicalTitle": "Process Tasks Using Servers",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d22-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d22-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d22-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d22-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d22-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d22-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 23,
    "dateIso": "2027-01-02",
    "dateDisplay": "02 Jan 2027",
    "weekday": "Saturday",
    "fullDateDisplay": "02 January 2027",
    "topic": "Recursion and divide-and-conquer",
    "subtopics": [
      "Recursion and divide-and-conquer",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for recursion and divide-and-conquer.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-23-active-1",
          "dayNumber": 23,
          "dateIso": "2027-01-02",
          "dateDisplay": "02 Jan 2027",
          "topic": "Recursion and divide-and-conquer",
          "track": "active-solve",
          "order": 1,
          "title": "Pow(x, n)",
          "canonicalTitle": "Pow(x, n)",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-23-active-2",
          "dayNumber": 23,
          "dateIso": "2027-01-02",
          "dateDisplay": "02 Jan 2027",
          "topic": "Recursion and divide-and-conquer",
          "track": "active-solve",
          "order": 2,
          "title": "Maximum Depth of Binary Tree - recursive",
          "canonicalTitle": "Maximum Depth of Binary Tree",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-23-active-3",
          "dayNumber": 23,
          "dateIso": "2027-01-02",
          "dateDisplay": "02 Jan 2027",
          "topic": "Recursion and divide-and-conquer",
          "track": "active-solve",
          "order": 3,
          "title": "Merge Two Sorted Lists - recursive",
          "canonicalTitle": "Merge Two Sorted Lists",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-23-active-4",
          "dayNumber": 23,
          "dateIso": "2027-01-02",
          "dateDisplay": "02 Jan 2027",
          "topic": "Recursion and divide-and-conquer",
          "track": "active-solve",
          "order": 4,
          "title": "Reverse Linked List - recursive",
          "canonicalTitle": "Reverse Linked List",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-23-active-5",
          "dayNumber": 23,
          "dateIso": "2027-01-02",
          "dateDisplay": "02 Jan 2027",
          "topic": "Recursion and divide-and-conquer",
          "track": "active-solve",
          "order": 5,
          "title": "K-th Symbol in Grammar",
          "canonicalTitle": "K-th Symbol in Grammar",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-23-active-6",
          "dayNumber": 23,
          "dateIso": "2027-01-02",
          "dateDisplay": "02 Jan 2027",
          "topic": "Recursion and divide-and-conquer",
          "track": "active-solve",
          "order": 6,
          "title": "Different Ways to Add Parentheses",
          "canonicalTitle": "Different Ways to Add Parentheses",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-23-active-7",
          "dayNumber": 23,
          "dateIso": "2027-01-02",
          "dateDisplay": "02 Jan 2027",
          "topic": "Recursion and divide-and-conquer",
          "track": "active-solve",
          "order": 7,
          "title": "Sort an Array - merge sort",
          "canonicalTitle": "Sort an Array",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Should Solve"
        },
        {
          "id": "day-23-active-8",
          "dayNumber": 23,
          "dateIso": "2027-01-02",
          "dateDisplay": "02 Jan 2027",
          "topic": "Recursion and divide-and-conquer",
          "track": "active-solve",
          "order": 8,
          "title": "Sort an Array - quicksort",
          "canonicalTitle": "Sort an Array",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-23-approach-1",
          "dayNumber": 23,
          "dateIso": "2027-01-02",
          "dateDisplay": "02 Jan 2027",
          "topic": "Recursion and divide-and-conquer",
          "track": "approach-based",
          "order": 1,
          "title": "Fibonacci Number",
          "canonicalTitle": "Fibonacci Number",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-23-approach-2",
          "dayNumber": 23,
          "dateIso": "2027-01-02",
          "dateDisplay": "02 Jan 2027",
          "topic": "Recursion and divide-and-conquer",
          "track": "approach-based",
          "order": 2,
          "title": "Climbing Stairs - recursive baseline",
          "canonicalTitle": "Climbing Stairs",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-23-approach-3",
          "dayNumber": 23,
          "dateIso": "2027-01-02",
          "dateDisplay": "02 Jan 2027",
          "topic": "Recursion and divide-and-conquer",
          "track": "approach-based",
          "order": 3,
          "title": "Tower of Hanoi",
          "canonicalTitle": "Tower of Hanoi",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-23-approach-4",
          "dayNumber": 23,
          "dateIso": "2027-01-02",
          "dateDisplay": "02 Jan 2027",
          "topic": "Recursion and divide-and-conquer",
          "track": "approach-based",
          "order": 4,
          "title": "Generate Parentheses - recursive tree",
          "canonicalTitle": "Generate Parentheses",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-23-approach-5",
          "dayNumber": 23,
          "dateIso": "2027-01-02",
          "dateDisplay": "02 Jan 2027",
          "topic": "Recursion and divide-and-conquer",
          "track": "approach-based",
          "order": 5,
          "title": "Subset generation",
          "canonicalTitle": "Subset generation",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-23-approach-6",
          "dayNumber": 23,
          "dateIso": "2027-01-02",
          "dateDisplay": "02 Jan 2027",
          "topic": "Recursion and divide-and-conquer",
          "track": "approach-based",
          "order": 6,
          "title": "Binary Search - recursive",
          "canonicalTitle": "Binary Search",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-23-approach-7",
          "dayNumber": 23,
          "dateIso": "2027-01-02",
          "dateDisplay": "02 Jan 2027",
          "topic": "Recursion and divide-and-conquer",
          "track": "approach-based",
          "order": 7,
          "title": "Count Good Numbers",
          "canonicalTitle": "Count Good Numbers",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-23-approach-8",
          "dayNumber": 23,
          "dateIso": "2027-01-02",
          "dateDisplay": "02 Jan 2027",
          "topic": "Recursion and divide-and-conquer",
          "track": "approach-based",
          "order": 8,
          "title": "Beautiful Array",
          "canonicalTitle": "Beautiful Array",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d23-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d23-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d23-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d23-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d23-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d23-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 24,
    "dateIso": "2027-01-03",
    "dateDisplay": "03 Jan 2027",
    "weekday": "Sunday",
    "fullDateDisplay": "03 January 2027",
    "topic": "Backtracking: subsets and combinations",
    "subtopics": [
      "Backtracking: subsets and combinations",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for backtracking: subsets and combinations.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-24-active-1",
          "dayNumber": 24,
          "dateIso": "2027-01-03",
          "dateDisplay": "03 Jan 2027",
          "topic": "Backtracking: subsets and combinations",
          "track": "active-solve",
          "order": 1,
          "title": "Subsets",
          "canonicalTitle": "Subsets",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-24-active-2",
          "dayNumber": 24,
          "dateIso": "2027-01-03",
          "dateDisplay": "03 Jan 2027",
          "topic": "Backtracking: subsets and combinations",
          "track": "active-solve",
          "order": 2,
          "title": "Subsets II",
          "canonicalTitle": "Subsets II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-24-active-3",
          "dayNumber": 24,
          "dateIso": "2027-01-03",
          "dateDisplay": "03 Jan 2027",
          "topic": "Backtracking: subsets and combinations",
          "track": "active-solve",
          "order": 3,
          "title": "Combination Sum",
          "canonicalTitle": "Combination Sum",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-24-active-4",
          "dayNumber": 24,
          "dateIso": "2027-01-03",
          "dateDisplay": "03 Jan 2027",
          "topic": "Backtracking: subsets and combinations",
          "track": "active-solve",
          "order": 4,
          "title": "Combination Sum II",
          "canonicalTitle": "Combination Sum II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-24-active-5",
          "dayNumber": 24,
          "dateIso": "2027-01-03",
          "dateDisplay": "03 Jan 2027",
          "topic": "Backtracking: subsets and combinations",
          "track": "active-solve",
          "order": 5,
          "title": "Combinations",
          "canonicalTitle": "Combinations",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-24-active-6",
          "dayNumber": 24,
          "dateIso": "2027-01-03",
          "dateDisplay": "03 Jan 2027",
          "topic": "Backtracking: subsets and combinations",
          "track": "active-solve",
          "order": 6,
          "title": "Letter Combinations of a Phone Number",
          "canonicalTitle": "Letter Combinations of a Phone Number",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-24-active-7",
          "dayNumber": 24,
          "dateIso": "2027-01-03",
          "dateDisplay": "03 Jan 2027",
          "topic": "Backtracking: subsets and combinations",
          "track": "active-solve",
          "order": 7,
          "title": "Permutations",
          "canonicalTitle": "Permutations",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        },
        {
          "id": "day-24-active-8",
          "dayNumber": 24,
          "dateIso": "2027-01-03",
          "dateDisplay": "03 Jan 2027",
          "topic": "Backtracking: subsets and combinations",
          "track": "active-solve",
          "order": 8,
          "title": "Permutations II",
          "canonicalTitle": "Permutations II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-24-approach-1",
          "dayNumber": 24,
          "dateIso": "2027-01-03",
          "dateDisplay": "03 Jan 2027",
          "topic": "Backtracking: subsets and combinations",
          "track": "approach-based",
          "order": 1,
          "title": "Combination Sum III",
          "canonicalTitle": "Combination Sum III",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-24-approach-2",
          "dayNumber": 24,
          "dateIso": "2027-01-03",
          "dateDisplay": "03 Jan 2027",
          "topic": "Backtracking: subsets and combinations",
          "track": "approach-based",
          "order": 2,
          "title": "Generate Parentheses",
          "canonicalTitle": "Generate Parentheses",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-24-approach-3",
          "dayNumber": 24,
          "dateIso": "2027-01-03",
          "dateDisplay": "03 Jan 2027",
          "topic": "Backtracking: subsets and combinations",
          "track": "approach-based",
          "order": 3,
          "title": "Palindrome Partitioning",
          "canonicalTitle": "Palindrome Partitioning",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-24-approach-4",
          "dayNumber": 24,
          "dateIso": "2027-01-03",
          "dateDisplay": "03 Jan 2027",
          "topic": "Backtracking: subsets and combinations",
          "track": "approach-based",
          "order": 4,
          "title": "Restore IP Addresses",
          "canonicalTitle": "Restore IP Addresses",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-24-approach-5",
          "dayNumber": 24,
          "dateIso": "2027-01-03",
          "dateDisplay": "03 Jan 2027",
          "topic": "Backtracking: subsets and combinations",
          "track": "approach-based",
          "order": 5,
          "title": "Find the K-th Lexicographical String of All Happy Strings",
          "canonicalTitle": "Find the K-th Lexicographical String of All Happy Strings",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-24-approach-6",
          "dayNumber": 24,
          "dateIso": "2027-01-03",
          "dateDisplay": "03 Jan 2027",
          "topic": "Backtracking: subsets and combinations",
          "track": "approach-based",
          "order": 6,
          "title": "Beautiful Arrangement",
          "canonicalTitle": "Beautiful Arrangement",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-24-approach-7",
          "dayNumber": 24,
          "dateIso": "2027-01-03",
          "dateDisplay": "03 Jan 2027",
          "topic": "Backtracking: subsets and combinations",
          "track": "approach-based",
          "order": 7,
          "title": "Matchsticks to Square",
          "canonicalTitle": "Matchsticks to Square",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-24-approach-8",
          "dayNumber": 24,
          "dateIso": "2027-01-03",
          "dateDisplay": "03 Jan 2027",
          "topic": "Backtracking: subsets and combinations",
          "track": "approach-based",
          "order": 8,
          "title": "Non-decreasing Subsequences",
          "canonicalTitle": "Non-decreasing Subsequences",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d24-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d24-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d24-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d24-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d24-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d24-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 25,
    "dateIso": "2027-01-04",
    "dateDisplay": "04 Jan 2027",
    "weekday": "Monday",
    "fullDateDisplay": "04 January 2027",
    "topic": "Backtracking: grids and constraints",
    "subtopics": [
      "Backtracking: grids and constraints",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for backtracking: grids and constraints.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-25-active-1",
          "dayNumber": 25,
          "dateIso": "2027-01-04",
          "dateDisplay": "04 Jan 2027",
          "topic": "Backtracking: grids and constraints",
          "track": "active-solve",
          "order": 1,
          "title": "Word Search",
          "canonicalTitle": "Word Search",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-25-active-2",
          "dayNumber": 25,
          "dateIso": "2027-01-04",
          "dateDisplay": "04 Jan 2027",
          "topic": "Backtracking: grids and constraints",
          "track": "active-solve",
          "order": 2,
          "title": "N-Queens",
          "canonicalTitle": "N-Queens",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Need to Solve"
        },
        {
          "id": "day-25-active-3",
          "dayNumber": 25,
          "dateIso": "2027-01-04",
          "dateDisplay": "04 Jan 2027",
          "topic": "Backtracking: grids and constraints",
          "track": "active-solve",
          "order": 3,
          "title": "N-Queens II",
          "canonicalTitle": "N-Queens II",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Must Solve"
        },
        {
          "id": "day-25-active-4",
          "dayNumber": 25,
          "dateIso": "2027-01-04",
          "dateDisplay": "04 Jan 2027",
          "topic": "Backtracking: grids and constraints",
          "track": "active-solve",
          "order": 4,
          "title": "Sudoku Solver",
          "canonicalTitle": "Sudoku Solver",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Must Solve"
        },
        {
          "id": "day-25-active-5",
          "dayNumber": 25,
          "dateIso": "2027-01-04",
          "dateDisplay": "04 Jan 2027",
          "topic": "Backtracking: grids and constraints",
          "track": "active-solve",
          "order": 5,
          "title": "Path with Maximum Gold",
          "canonicalTitle": "Path with Maximum Gold",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-25-active-6",
          "dayNumber": 25,
          "dateIso": "2027-01-04",
          "dateDisplay": "04 Jan 2027",
          "topic": "Backtracking: grids and constraints",
          "track": "active-solve",
          "order": 6,
          "title": "Unique Paths III",
          "canonicalTitle": "Unique Paths III",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-25-active-7",
          "dayNumber": 25,
          "dateIso": "2027-01-04",
          "dateDisplay": "04 Jan 2027",
          "topic": "Backtracking: grids and constraints",
          "track": "active-solve",
          "order": 7,
          "title": "Word Search II",
          "canonicalTitle": "Word Search II",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Should Solve"
        },
        {
          "id": "day-25-active-8",
          "dayNumber": 25,
          "dateIso": "2027-01-04",
          "dateDisplay": "04 Jan 2027",
          "topic": "Backtracking: grids and constraints",
          "track": "active-solve",
          "order": 8,
          "title": "Expression Add Operators",
          "canonicalTitle": "Expression Add Operators",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-25-approach-1",
          "dayNumber": 25,
          "dateIso": "2027-01-04",
          "dateDisplay": "04 Jan 2027",
          "topic": "Backtracking: grids and constraints",
          "track": "approach-based",
          "order": 1,
          "title": "Rat in a Maze",
          "canonicalTitle": "Rat in a Maze",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-25-approach-2",
          "dayNumber": 25,
          "dateIso": "2027-01-04",
          "dateDisplay": "04 Jan 2027",
          "topic": "Backtracking: grids and constraints",
          "track": "approach-based",
          "order": 2,
          "title": "Knight's Tour",
          "canonicalTitle": "Knight's Tour",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-25-approach-3",
          "dayNumber": 25,
          "dateIso": "2027-01-04",
          "dateDisplay": "04 Jan 2027",
          "topic": "Backtracking: grids and constraints",
          "track": "approach-based",
          "order": 3,
          "title": "M Coloring Problem",
          "canonicalTitle": "M Coloring Problem",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-25-approach-4",
          "dayNumber": 25,
          "dateIso": "2027-01-04",
          "dateDisplay": "04 Jan 2027",
          "topic": "Backtracking: grids and constraints",
          "track": "approach-based",
          "order": 4,
          "title": "Remove Invalid Parentheses",
          "canonicalTitle": "Remove Invalid Parentheses",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-25-approach-5",
          "dayNumber": 25,
          "dateIso": "2027-01-04",
          "dateDisplay": "04 Jan 2027",
          "topic": "Backtracking: grids and constraints",
          "track": "approach-based",
          "order": 5,
          "title": "Partition to K Equal Sum Subsets",
          "canonicalTitle": "Partition to K Equal Sum Subsets",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-25-approach-6",
          "dayNumber": 25,
          "dateIso": "2027-01-04",
          "dateDisplay": "04 Jan 2027",
          "topic": "Backtracking: grids and constraints",
          "track": "approach-based",
          "order": 6,
          "title": "Android Unlock Patterns",
          "canonicalTitle": "Android Unlock Patterns",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-25-approach-7",
          "dayNumber": 25,
          "dateIso": "2027-01-04",
          "dateDisplay": "04 Jan 2027",
          "topic": "Backtracking: grids and constraints",
          "track": "approach-based",
          "order": 7,
          "title": "Splitting a String Into Descending Consecutive Values",
          "canonicalTitle": "Splitting a String Into Descending Consecutive Values",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-25-approach-8",
          "dayNumber": 25,
          "dateIso": "2027-01-04",
          "dateDisplay": "04 Jan 2027",
          "topic": "Backtracking: grids and constraints",
          "track": "approach-based",
          "order": 8,
          "title": "Verbal Arithmetic Puzzle",
          "canonicalTitle": "Verbal Arithmetic Puzzle",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d25-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d25-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d25-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d25-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d25-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d25-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 26,
    "dateIso": "2027-01-05",
    "dateDisplay": "05 Jan 2027",
    "weekday": "Tuesday",
    "fullDateDisplay": "05 January 2027",
    "topic": "Binary trees: traversals and structure",
    "subtopics": [
      "Binary trees: traversals and structure",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for binary trees: traversals and structure.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-26-active-1",
          "dayNumber": 26,
          "dateIso": "2027-01-05",
          "dateDisplay": "05 Jan 2027",
          "topic": "Binary trees: traversals and structure",
          "track": "active-solve",
          "order": 1,
          "title": "Binary Tree Inorder Traversal",
          "canonicalTitle": "Binary Tree Inorder Traversal",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-26-active-2",
          "dayNumber": 26,
          "dateIso": "2027-01-05",
          "dateDisplay": "05 Jan 2027",
          "topic": "Binary trees: traversals and structure",
          "track": "active-solve",
          "order": 2,
          "title": "Binary Tree Preorder Traversal",
          "canonicalTitle": "Binary Tree Preorder Traversal",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-26-active-3",
          "dayNumber": 26,
          "dateIso": "2027-01-05",
          "dateDisplay": "05 Jan 2027",
          "topic": "Binary trees: traversals and structure",
          "track": "active-solve",
          "order": 3,
          "title": "Binary Tree Postorder Traversal",
          "canonicalTitle": "Binary Tree Postorder Traversal",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-26-active-4",
          "dayNumber": 26,
          "dateIso": "2027-01-05",
          "dateDisplay": "05 Jan 2027",
          "topic": "Binary trees: traversals and structure",
          "track": "active-solve",
          "order": 4,
          "title": "Binary Tree Level Order Traversal",
          "canonicalTitle": "Binary Tree Level Order Traversal",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-26-active-5",
          "dayNumber": 26,
          "dateIso": "2027-01-05",
          "dateDisplay": "05 Jan 2027",
          "topic": "Binary trees: traversals and structure",
          "track": "active-solve",
          "order": 5,
          "title": "Maximum Depth of Binary Tree",
          "canonicalTitle": "Maximum Depth of Binary Tree",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-26-active-6",
          "dayNumber": 26,
          "dateIso": "2027-01-05",
          "dateDisplay": "05 Jan 2027",
          "topic": "Binary trees: traversals and structure",
          "track": "active-solve",
          "order": 6,
          "title": "Same Tree",
          "canonicalTitle": "Same Tree",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-26-active-7",
          "dayNumber": 26,
          "dateIso": "2027-01-05",
          "dateDisplay": "05 Jan 2027",
          "topic": "Binary trees: traversals and structure",
          "track": "active-solve",
          "order": 7,
          "title": "Invert Binary Tree",
          "canonicalTitle": "Invert Binary Tree",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        },
        {
          "id": "day-26-active-8",
          "dayNumber": 26,
          "dateIso": "2027-01-05",
          "dateDisplay": "05 Jan 2027",
          "topic": "Binary trees: traversals and structure",
          "track": "active-solve",
          "order": 8,
          "title": "Symmetric Tree",
          "canonicalTitle": "Symmetric Tree",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-26-approach-1",
          "dayNumber": 26,
          "dateIso": "2027-01-05",
          "dateDisplay": "05 Jan 2027",
          "topic": "Binary trees: traversals and structure",
          "track": "approach-based",
          "order": 1,
          "title": "Binary Tree Zigzag Level Order Traversal",
          "canonicalTitle": "Binary Tree Zigzag Level Order Traversal",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-26-approach-2",
          "dayNumber": 26,
          "dateIso": "2027-01-05",
          "dateDisplay": "05 Jan 2027",
          "topic": "Binary trees: traversals and structure",
          "track": "approach-based",
          "order": 2,
          "title": "Average of Levels in Binary Tree",
          "canonicalTitle": "Average of Levels in Binary Tree",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-26-approach-3",
          "dayNumber": 26,
          "dateIso": "2027-01-05",
          "dateDisplay": "05 Jan 2027",
          "topic": "Binary trees: traversals and structure",
          "track": "approach-based",
          "order": 3,
          "title": "Minimum Depth of Binary Tree",
          "canonicalTitle": "Minimum Depth of Binary Tree",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-26-approach-4",
          "dayNumber": 26,
          "dateIso": "2027-01-05",
          "dateDisplay": "05 Jan 2027",
          "topic": "Binary trees: traversals and structure",
          "track": "approach-based",
          "order": 4,
          "title": "N-ary Tree Level Order Traversal",
          "canonicalTitle": "N-ary Tree Level Order Traversal",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-26-approach-5",
          "dayNumber": 26,
          "dateIso": "2027-01-05",
          "dateDisplay": "05 Jan 2027",
          "topic": "Binary trees: traversals and structure",
          "track": "approach-based",
          "order": 5,
          "title": "Binary Tree Right Side View",
          "canonicalTitle": "Binary Tree Right Side View",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-26-approach-6",
          "dayNumber": 26,
          "dateIso": "2027-01-05",
          "dateDisplay": "05 Jan 2027",
          "topic": "Binary trees: traversals and structure",
          "track": "approach-based",
          "order": 6,
          "title": "Count Complete Tree Nodes",
          "canonicalTitle": "Count Complete Tree Nodes",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-26-approach-7",
          "dayNumber": 26,
          "dateIso": "2027-01-05",
          "dateDisplay": "05 Jan 2027",
          "topic": "Binary trees: traversals and structure",
          "track": "approach-based",
          "order": 7,
          "title": "Find Bottom Left Tree Value",
          "canonicalTitle": "Find Bottom Left Tree Value",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-26-approach-8",
          "dayNumber": 26,
          "dateIso": "2027-01-05",
          "dateDisplay": "05 Jan 2027",
          "topic": "Binary trees: traversals and structure",
          "track": "approach-based",
          "order": 8,
          "title": "Construct String from Binary Tree",
          "canonicalTitle": "Construct String from Binary Tree",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d26-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d26-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d26-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d26-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d26-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d26-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 27,
    "dateIso": "2027-01-06",
    "dateDisplay": "06 Jan 2027",
    "weekday": "Wednesday",
    "fullDateDisplay": "06 January 2027",
    "topic": "Binary trees: path and construction patterns",
    "subtopics": [
      "Binary trees: path and construction patterns",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for binary trees: path and construction patterns.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-27-active-1",
          "dayNumber": 27,
          "dateIso": "2027-01-06",
          "dateDisplay": "06 Jan 2027",
          "topic": "Binary trees: path and construction patterns",
          "track": "active-solve",
          "order": 1,
          "title": "Diameter of Binary Tree",
          "canonicalTitle": "Diameter of Binary Tree",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-27-active-2",
          "dayNumber": 27,
          "dateIso": "2027-01-06",
          "dateDisplay": "06 Jan 2027",
          "topic": "Binary trees: path and construction patterns",
          "track": "active-solve",
          "order": 2,
          "title": "Balanced Binary Tree",
          "canonicalTitle": "Balanced Binary Tree",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-27-active-3",
          "dayNumber": 27,
          "dateIso": "2027-01-06",
          "dateDisplay": "06 Jan 2027",
          "topic": "Binary trees: path and construction patterns",
          "track": "active-solve",
          "order": 3,
          "title": "Path Sum",
          "canonicalTitle": "Path Sum",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-27-active-4",
          "dayNumber": 27,
          "dateIso": "2027-01-06",
          "dateDisplay": "06 Jan 2027",
          "topic": "Binary trees: path and construction patterns",
          "track": "active-solve",
          "order": 4,
          "title": "Path Sum II",
          "canonicalTitle": "Path Sum II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-27-active-5",
          "dayNumber": 27,
          "dateIso": "2027-01-06",
          "dateDisplay": "06 Jan 2027",
          "topic": "Binary trees: path and construction patterns",
          "track": "active-solve",
          "order": 5,
          "title": "Binary Tree Maximum Path Sum",
          "canonicalTitle": "Binary Tree Maximum Path Sum",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Must Solve"
        },
        {
          "id": "day-27-active-6",
          "dayNumber": 27,
          "dateIso": "2027-01-06",
          "dateDisplay": "06 Jan 2027",
          "topic": "Binary trees: path and construction patterns",
          "track": "active-solve",
          "order": 6,
          "title": "Lowest Common Ancestor of a Binary Tree",
          "canonicalTitle": "Lowest Common Ancestor of a Binary Tree",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-27-active-7",
          "dayNumber": 27,
          "dateIso": "2027-01-06",
          "dateDisplay": "06 Jan 2027",
          "topic": "Binary trees: path and construction patterns",
          "track": "active-solve",
          "order": 7,
          "title": "Construct Binary Tree from Preorder and Inorder Traversal",
          "canonicalTitle": "Construct Binary Tree from Preorder and Inorder Traversal",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        },
        {
          "id": "day-27-active-8",
          "dayNumber": 27,
          "dateIso": "2027-01-06",
          "dateDisplay": "06 Jan 2027",
          "topic": "Binary trees: path and construction patterns",
          "track": "active-solve",
          "order": 8,
          "title": "Serialize and Deserialize Binary Tree",
          "canonicalTitle": "Serialize and Deserialize Binary Tree",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-27-approach-1",
          "dayNumber": 27,
          "dateIso": "2027-01-06",
          "dateDisplay": "06 Jan 2027",
          "topic": "Binary trees: path and construction patterns",
          "track": "approach-based",
          "order": 1,
          "title": "Sum Root to Leaf Numbers",
          "canonicalTitle": "Sum Root to Leaf Numbers",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-27-approach-2",
          "dayNumber": 27,
          "dateIso": "2027-01-06",
          "dateDisplay": "06 Jan 2027",
          "topic": "Binary trees: path and construction patterns",
          "track": "approach-based",
          "order": 2,
          "title": "Path Sum III",
          "canonicalTitle": "Path Sum III",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-27-approach-3",
          "dayNumber": 27,
          "dateIso": "2027-01-06",
          "dateDisplay": "06 Jan 2027",
          "topic": "Binary trees: path and construction patterns",
          "track": "approach-based",
          "order": 3,
          "title": "Flatten Binary Tree to Linked List",
          "canonicalTitle": "Flatten Binary Tree to Linked List",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-27-approach-4",
          "dayNumber": 27,
          "dateIso": "2027-01-06",
          "dateDisplay": "06 Jan 2027",
          "topic": "Binary trees: path and construction patterns",
          "track": "approach-based",
          "order": 4,
          "title": "Populating Next Right Pointers in Each Node",
          "canonicalTitle": "Populating Next Right Pointers in Each Node",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-27-approach-5",
          "dayNumber": 27,
          "dateIso": "2027-01-06",
          "dateDisplay": "06 Jan 2027",
          "topic": "Binary trees: path and construction patterns",
          "track": "approach-based",
          "order": 5,
          "title": "All Nodes Distance K in Binary Tree",
          "canonicalTitle": "All Nodes Distance K in Binary Tree",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-27-approach-6",
          "dayNumber": 27,
          "dateIso": "2027-01-06",
          "dateDisplay": "06 Jan 2027",
          "topic": "Binary trees: path and construction patterns",
          "track": "approach-based",
          "order": 6,
          "title": "Maximum Width of Binary Tree",
          "canonicalTitle": "Maximum Width of Binary Tree",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-27-approach-7",
          "dayNumber": 27,
          "dateIso": "2027-01-06",
          "dateDisplay": "06 Jan 2027",
          "topic": "Binary trees: path and construction patterns",
          "track": "approach-based",
          "order": 7,
          "title": "Delete Leaves With a Given Value",
          "canonicalTitle": "Delete Leaves With a Given Value",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-27-approach-8",
          "dayNumber": 27,
          "dateIso": "2027-01-06",
          "dateDisplay": "06 Jan 2027",
          "topic": "Binary trees: path and construction patterns",
          "track": "approach-based",
          "order": 8,
          "title": "House Robber III",
          "canonicalTitle": "House Robber III",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d27-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d27-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d27-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d27-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d27-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d27-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 28,
    "dateIso": "2027-01-07",
    "dateDisplay": "07 Jan 2027",
    "weekday": "Thursday",
    "fullDateDisplay": "07 January 2027",
    "topic": "Binary search trees",
    "subtopics": [
      "Binary search trees",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for binary search trees.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-28-active-1",
          "dayNumber": 28,
          "dateIso": "2027-01-07",
          "dateDisplay": "07 Jan 2027",
          "topic": "Binary search trees",
          "track": "active-solve",
          "order": 1,
          "title": "Search in a Binary Search Tree",
          "canonicalTitle": "Search in a Binary Search Tree",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-28-active-2",
          "dayNumber": 28,
          "dateIso": "2027-01-07",
          "dateDisplay": "07 Jan 2027",
          "topic": "Binary search trees",
          "track": "active-solve",
          "order": 2,
          "title": "Insert into a Binary Search Tree",
          "canonicalTitle": "Insert into a Binary Search Tree",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-28-active-3",
          "dayNumber": 28,
          "dateIso": "2027-01-07",
          "dateDisplay": "07 Jan 2027",
          "topic": "Binary search trees",
          "track": "active-solve",
          "order": 3,
          "title": "Delete Node in a BST",
          "canonicalTitle": "Delete Node in a BST",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-28-active-4",
          "dayNumber": 28,
          "dateIso": "2027-01-07",
          "dateDisplay": "07 Jan 2027",
          "topic": "Binary search trees",
          "track": "active-solve",
          "order": 4,
          "title": "Validate Binary Search Tree",
          "canonicalTitle": "Validate Binary Search Tree",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-28-active-5",
          "dayNumber": 28,
          "dateIso": "2027-01-07",
          "dateDisplay": "07 Jan 2027",
          "topic": "Binary search trees",
          "track": "active-solve",
          "order": 5,
          "title": "Kth Smallest Element in a BST",
          "canonicalTitle": "Kth Smallest Element in a BST",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-28-active-6",
          "dayNumber": 28,
          "dateIso": "2027-01-07",
          "dateDisplay": "07 Jan 2027",
          "topic": "Binary search trees",
          "track": "active-solve",
          "order": 6,
          "title": "Lowest Common Ancestor of a BST",
          "canonicalTitle": "Lowest Common Ancestor of a BST",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-28-active-7",
          "dayNumber": 28,
          "dateIso": "2027-01-07",
          "dateDisplay": "07 Jan 2027",
          "topic": "Binary search trees",
          "track": "active-solve",
          "order": 7,
          "title": "Convert Sorted Array to Binary Search Tree",
          "canonicalTitle": "Convert Sorted Array to Binary Search Tree",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        },
        {
          "id": "day-28-active-8",
          "dayNumber": 28,
          "dateIso": "2027-01-07",
          "dateDisplay": "07 Jan 2027",
          "topic": "Binary search trees",
          "track": "active-solve",
          "order": 8,
          "title": "Recover Binary Search Tree",
          "canonicalTitle": "Recover Binary Search Tree",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-28-approach-1",
          "dayNumber": 28,
          "dateIso": "2027-01-07",
          "dateDisplay": "07 Jan 2027",
          "topic": "Binary search trees",
          "track": "approach-based",
          "order": 1,
          "title": "Minimum Absolute Difference in BST",
          "canonicalTitle": "Minimum Absolute Difference in BST",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-28-approach-2",
          "dayNumber": 28,
          "dateIso": "2027-01-07",
          "dateDisplay": "07 Jan 2027",
          "topic": "Binary search trees",
          "track": "approach-based",
          "order": 2,
          "title": "Range Sum of BST",
          "canonicalTitle": "Range Sum of BST",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-28-approach-3",
          "dayNumber": 28,
          "dateIso": "2027-01-07",
          "dateDisplay": "07 Jan 2027",
          "topic": "Binary search trees",
          "track": "approach-based",
          "order": 3,
          "title": "Two Sum IV - Input is a BST",
          "canonicalTitle": "Two Sum IV - Input is a BST",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-28-approach-4",
          "dayNumber": 28,
          "dateIso": "2027-01-07",
          "dateDisplay": "07 Jan 2027",
          "topic": "Binary search trees",
          "track": "approach-based",
          "order": 4,
          "title": "Trim a Binary Search Tree",
          "canonicalTitle": "Trim a Binary Search Tree",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-28-approach-5",
          "dayNumber": 28,
          "dateIso": "2027-01-07",
          "dateDisplay": "07 Jan 2027",
          "topic": "Binary search trees",
          "track": "approach-based",
          "order": 5,
          "title": "Balance a Binary Search Tree",
          "canonicalTitle": "Balance a Binary Search Tree",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-28-approach-6",
          "dayNumber": 28,
          "dateIso": "2027-01-07",
          "dateDisplay": "07 Jan 2027",
          "topic": "Binary search trees",
          "track": "approach-based",
          "order": 6,
          "title": "Inorder Successor in BST",
          "canonicalTitle": "Inorder Successor in BST",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-28-approach-7",
          "dayNumber": 28,
          "dateIso": "2027-01-07",
          "dateDisplay": "07 Jan 2027",
          "topic": "Binary search trees",
          "track": "approach-based",
          "order": 7,
          "title": "Binary Search Tree Iterator",
          "canonicalTitle": "Binary Search Tree Iterator",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-28-approach-8",
          "dayNumber": 28,
          "dateIso": "2027-01-07",
          "dateDisplay": "07 Jan 2027",
          "topic": "Binary search trees",
          "track": "approach-based",
          "order": 8,
          "title": "Unique Binary Search Trees",
          "canonicalTitle": "Unique Binary Search Trees",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d28-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d28-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d28-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d28-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d28-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d28-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 29,
    "dateIso": "2027-01-08",
    "dateDisplay": "08 Jan 2027",
    "weekday": "Friday",
    "fullDateDisplay": "08 January 2027",
    "topic": "Tries and prefix trees",
    "subtopics": [
      "Tries and prefix trees",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for tries and prefix trees.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-29-active-1",
          "dayNumber": 29,
          "dateIso": "2027-01-08",
          "dateDisplay": "08 Jan 2027",
          "topic": "Tries and prefix trees",
          "track": "active-solve",
          "order": 1,
          "title": "Implement Trie (Prefix Tree)",
          "canonicalTitle": "Implement Trie (Prefix Tree)",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-29-active-2",
          "dayNumber": 29,
          "dateIso": "2027-01-08",
          "dateDisplay": "08 Jan 2027",
          "topic": "Tries and prefix trees",
          "track": "active-solve",
          "order": 2,
          "title": "Design Add and Search Words Data Structure",
          "canonicalTitle": "Design Add and Search Words Data Structure",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-29-active-3",
          "dayNumber": 29,
          "dateIso": "2027-01-08",
          "dateDisplay": "08 Jan 2027",
          "topic": "Tries and prefix trees",
          "track": "active-solve",
          "order": 3,
          "title": "Replace Words",
          "canonicalTitle": "Replace Words",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-29-active-4",
          "dayNumber": 29,
          "dateIso": "2027-01-08",
          "dateDisplay": "08 Jan 2027",
          "topic": "Tries and prefix trees",
          "track": "active-solve",
          "order": 4,
          "title": "Map Sum Pairs",
          "canonicalTitle": "Map Sum Pairs",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-29-active-5",
          "dayNumber": 29,
          "dateIso": "2027-01-08",
          "dateDisplay": "08 Jan 2027",
          "topic": "Tries and prefix trees",
          "track": "active-solve",
          "order": 5,
          "title": "Longest Word in Dictionary",
          "canonicalTitle": "Longest Word in Dictionary",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-29-active-6",
          "dayNumber": 29,
          "dateIso": "2027-01-08",
          "dateDisplay": "08 Jan 2027",
          "topic": "Tries and prefix trees",
          "track": "active-solve",
          "order": 6,
          "title": "Search Suggestions System",
          "canonicalTitle": "Search Suggestions System",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-29-active-7",
          "dayNumber": 29,
          "dateIso": "2027-01-08",
          "dateDisplay": "08 Jan 2027",
          "topic": "Tries and prefix trees",
          "track": "active-solve",
          "order": 7,
          "title": "Word Search II - trie approach",
          "canonicalTitle": "Word Search II",
          "isReviewOrVariant": true,
          "difficulty": "Hard",
          "priority": "Should Solve"
        },
        {
          "id": "day-29-active-8",
          "dayNumber": 29,
          "dateIso": "2027-01-08",
          "dateDisplay": "08 Jan 2027",
          "topic": "Tries and prefix trees",
          "track": "active-solve",
          "order": 8,
          "title": "Maximum XOR of Two Numbers in an Array",
          "canonicalTitle": "Maximum XOR of Two Numbers in an Array",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-29-approach-1",
          "dayNumber": 29,
          "dateIso": "2027-01-08",
          "dateDisplay": "08 Jan 2027",
          "topic": "Tries and prefix trees",
          "track": "approach-based",
          "order": 1,
          "title": "Implement Trie II",
          "canonicalTitle": "Implement Trie II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-29-approach-2",
          "dayNumber": 29,
          "dateIso": "2027-01-08",
          "dateDisplay": "08 Jan 2027",
          "topic": "Tries and prefix trees",
          "track": "approach-based",
          "order": 2,
          "title": "Prefix and Suffix Search",
          "canonicalTitle": "Prefix and Suffix Search",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-29-approach-3",
          "dayNumber": 29,
          "dateIso": "2027-01-08",
          "dateDisplay": "08 Jan 2027",
          "topic": "Tries and prefix trees",
          "track": "approach-based",
          "order": 3,
          "title": "Stream of Characters",
          "canonicalTitle": "Stream of Characters",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-29-approach-4",
          "dayNumber": 29,
          "dateIso": "2027-01-08",
          "dateDisplay": "08 Jan 2027",
          "topic": "Tries and prefix trees",
          "track": "approach-based",
          "order": 4,
          "title": "Concatenated Words",
          "canonicalTitle": "Concatenated Words",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-29-approach-5",
          "dayNumber": 29,
          "dateIso": "2027-01-08",
          "dateDisplay": "08 Jan 2027",
          "topic": "Tries and prefix trees",
          "track": "approach-based",
          "order": 5,
          "title": "Word Squares",
          "canonicalTitle": "Word Squares",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-29-approach-6",
          "dayNumber": 29,
          "dateIso": "2027-01-08",
          "dateDisplay": "08 Jan 2027",
          "topic": "Tries and prefix trees",
          "track": "approach-based",
          "order": 6,
          "title": "Palindrome Pairs",
          "canonicalTitle": "Palindrome Pairs",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-29-approach-7",
          "dayNumber": 29,
          "dateIso": "2027-01-08",
          "dateDisplay": "08 Jan 2027",
          "topic": "Tries and prefix trees",
          "track": "approach-based",
          "order": 7,
          "title": "Distinct Echo Substrings",
          "canonicalTitle": "Distinct Echo Substrings",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-29-approach-8",
          "dayNumber": 29,
          "dateIso": "2027-01-08",
          "dateDisplay": "08 Jan 2027",
          "topic": "Tries and prefix trees",
          "track": "approach-based",
          "order": 8,
          "title": "Maximum XOR With an Element From Array",
          "canonicalTitle": "Maximum XOR With an Element From Array",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d29-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d29-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d29-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d29-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d29-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d29-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 30,
    "dateIso": "2027-01-09",
    "dateDisplay": "09 Jan 2027",
    "weekday": "Saturday",
    "fullDateDisplay": "09 January 2027",
    "topic": "Graph fundamentals: BFS and DFS",
    "subtopics": [
      "Graph fundamentals: BFS and DFS",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for graph fundamentals: bfs and dfs.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-30-active-1",
          "dayNumber": 30,
          "dateIso": "2027-01-09",
          "dateDisplay": "09 Jan 2027",
          "topic": "Graph fundamentals: BFS and DFS",
          "track": "active-solve",
          "order": 1,
          "title": "Number of Islands",
          "canonicalTitle": "Number of Islands",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-30-active-2",
          "dayNumber": 30,
          "dateIso": "2027-01-09",
          "dateDisplay": "09 Jan 2027",
          "topic": "Graph fundamentals: BFS and DFS",
          "track": "active-solve",
          "order": 2,
          "title": "Max Area of Island",
          "canonicalTitle": "Max Area of Island",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-30-active-3",
          "dayNumber": 30,
          "dateIso": "2027-01-09",
          "dateDisplay": "09 Jan 2027",
          "topic": "Graph fundamentals: BFS and DFS",
          "track": "active-solve",
          "order": 3,
          "title": "Clone Graph",
          "canonicalTitle": "Clone Graph",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-30-active-4",
          "dayNumber": 30,
          "dateIso": "2027-01-09",
          "dateDisplay": "09 Jan 2027",
          "topic": "Graph fundamentals: BFS and DFS",
          "track": "active-solve",
          "order": 4,
          "title": "Keys and Rooms",
          "canonicalTitle": "Keys and Rooms",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-30-active-5",
          "dayNumber": 30,
          "dateIso": "2027-01-09",
          "dateDisplay": "09 Jan 2027",
          "topic": "Graph fundamentals: BFS and DFS",
          "track": "active-solve",
          "order": 5,
          "title": "Find if Path Exists in Graph",
          "canonicalTitle": "Find if Path Exists in Graph",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-30-active-6",
          "dayNumber": 30,
          "dateIso": "2027-01-09",
          "dateDisplay": "09 Jan 2027",
          "topic": "Graph fundamentals: BFS and DFS",
          "track": "active-solve",
          "order": 6,
          "title": "Flood Fill",
          "canonicalTitle": "Flood Fill",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-30-active-7",
          "dayNumber": 30,
          "dateIso": "2027-01-09",
          "dateDisplay": "09 Jan 2027",
          "topic": "Graph fundamentals: BFS and DFS",
          "track": "active-solve",
          "order": 7,
          "title": "01 Matrix",
          "canonicalTitle": "01 Matrix",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        },
        {
          "id": "day-30-active-8",
          "dayNumber": 30,
          "dateIso": "2027-01-09",
          "dateDisplay": "09 Jan 2027",
          "topic": "Graph fundamentals: BFS and DFS",
          "track": "active-solve",
          "order": 8,
          "title": "Shortest Path in Binary Matrix",
          "canonicalTitle": "Shortest Path in Binary Matrix",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-30-approach-1",
          "dayNumber": 30,
          "dateIso": "2027-01-09",
          "dateDisplay": "09 Jan 2027",
          "topic": "Graph fundamentals: BFS and DFS",
          "track": "approach-based",
          "order": 1,
          "title": "Number of Provinces",
          "canonicalTitle": "Number of Provinces",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-30-approach-2",
          "dayNumber": 30,
          "dateIso": "2027-01-09",
          "dateDisplay": "09 Jan 2027",
          "topic": "Graph fundamentals: BFS and DFS",
          "track": "approach-based",
          "order": 2,
          "title": "Islands and Treasure",
          "canonicalTitle": "Islands and Treasure",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-30-approach-3",
          "dayNumber": 30,
          "dateIso": "2027-01-09",
          "dateDisplay": "09 Jan 2027",
          "topic": "Graph fundamentals: BFS and DFS",
          "track": "approach-based",
          "order": 3,
          "title": "Reorder Routes to Make All Paths Lead to the City Zero",
          "canonicalTitle": "Reorder Routes to Make All Paths Lead to the City Zero",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-30-approach-4",
          "dayNumber": 30,
          "dateIso": "2027-01-09",
          "dateDisplay": "09 Jan 2027",
          "topic": "Graph fundamentals: BFS and DFS",
          "track": "approach-based",
          "order": 4,
          "title": "Open the Lock",
          "canonicalTitle": "Open the Lock",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-30-approach-5",
          "dayNumber": 30,
          "dateIso": "2027-01-09",
          "dateDisplay": "09 Jan 2027",
          "topic": "Graph fundamentals: BFS and DFS",
          "track": "approach-based",
          "order": 5,
          "title": "Shortest Bridge",
          "canonicalTitle": "Shortest Bridge",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-30-approach-6",
          "dayNumber": 30,
          "dateIso": "2027-01-09",
          "dateDisplay": "09 Jan 2027",
          "topic": "Graph fundamentals: BFS and DFS",
          "track": "approach-based",
          "order": 6,
          "title": "As Far from Land as Possible",
          "canonicalTitle": "As Far from Land as Possible",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-30-approach-7",
          "dayNumber": 30,
          "dateIso": "2027-01-09",
          "dateDisplay": "09 Jan 2027",
          "topic": "Graph fundamentals: BFS and DFS",
          "track": "approach-based",
          "order": 7,
          "title": "Nearest Exit from Entrance in Maze",
          "canonicalTitle": "Nearest Exit from Entrance in Maze",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-30-approach-8",
          "dayNumber": 30,
          "dateIso": "2027-01-09",
          "dateDisplay": "09 Jan 2027",
          "topic": "Graph fundamentals: BFS and DFS",
          "track": "approach-based",
          "order": 8,
          "title": "Snakes and Ladders",
          "canonicalTitle": "Snakes and Ladders",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d30-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d30-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d30-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d30-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d30-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d30-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 31,
    "dateIso": "2027-01-10",
    "dateDisplay": "10 Jan 2027",
    "weekday": "Sunday",
    "fullDateDisplay": "10 January 2027",
    "topic": "Grid graph traversal and multi-source BFS",
    "subtopics": [
      "Grid graph traversal and multi-source BFS",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for grid graph traversal and multi-source bfs.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-31-active-1",
          "dayNumber": 31,
          "dateIso": "2027-01-10",
          "dateDisplay": "10 Jan 2027",
          "topic": "Grid graph traversal and multi-source BFS",
          "track": "active-solve",
          "order": 1,
          "title": "Rotting Oranges",
          "canonicalTitle": "Rotting Oranges",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-31-active-2",
          "dayNumber": 31,
          "dateIso": "2027-01-10",
          "dateDisplay": "10 Jan 2027",
          "topic": "Grid graph traversal and multi-source BFS",
          "track": "active-solve",
          "order": 2,
          "title": "Walls and Gates",
          "canonicalTitle": "Walls and Gates",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-31-active-3",
          "dayNumber": 31,
          "dateIso": "2027-01-10",
          "dateDisplay": "10 Jan 2027",
          "topic": "Grid graph traversal and multi-source BFS",
          "track": "active-solve",
          "order": 3,
          "title": "Pacific Atlantic Water Flow",
          "canonicalTitle": "Pacific Atlantic Water Flow",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-31-active-4",
          "dayNumber": 31,
          "dateIso": "2027-01-10",
          "dateDisplay": "10 Jan 2027",
          "topic": "Grid graph traversal and multi-source BFS",
          "track": "active-solve",
          "order": 4,
          "title": "Surrounded Regions",
          "canonicalTitle": "Surrounded Regions",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-31-active-5",
          "dayNumber": 31,
          "dateIso": "2027-01-10",
          "dateDisplay": "10 Jan 2027",
          "topic": "Grid graph traversal and multi-source BFS",
          "track": "active-solve",
          "order": 5,
          "title": "Word Ladder",
          "canonicalTitle": "Word Ladder",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-31-active-6",
          "dayNumber": 31,
          "dateIso": "2027-01-10",
          "dateDisplay": "10 Jan 2027",
          "topic": "Grid graph traversal and multi-source BFS",
          "track": "active-solve",
          "order": 6,
          "title": "As Far from Land as Possible",
          "canonicalTitle": "As Far from Land as Possible",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-31-active-7",
          "dayNumber": 31,
          "dateIso": "2027-01-10",
          "dateDisplay": "10 Jan 2027",
          "topic": "Grid graph traversal and multi-source BFS",
          "track": "active-solve",
          "order": 7,
          "title": "Shortest Path to Get Food",
          "canonicalTitle": "Shortest Path to Get Food",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        },
        {
          "id": "day-31-active-8",
          "dayNumber": 31,
          "dateIso": "2027-01-10",
          "dateDisplay": "10 Jan 2027",
          "topic": "Grid graph traversal and multi-source BFS",
          "track": "active-solve",
          "order": 8,
          "title": "01 Matrix - multi-source BFS",
          "canonicalTitle": "01 Matrix",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-31-approach-1",
          "dayNumber": 31,
          "dateIso": "2027-01-10",
          "dateDisplay": "10 Jan 2027",
          "topic": "Grid graph traversal and multi-source BFS",
          "track": "approach-based",
          "order": 1,
          "title": "Map of Highest Peak",
          "canonicalTitle": "Map of Highest Peak",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-31-approach-2",
          "dayNumber": 31,
          "dateIso": "2027-01-10",
          "dateDisplay": "10 Jan 2027",
          "topic": "Grid graph traversal and multi-source BFS",
          "track": "approach-based",
          "order": 2,
          "title": "Minimum Knight Moves",
          "canonicalTitle": "Minimum Knight Moves",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-31-approach-3",
          "dayNumber": 31,
          "dateIso": "2027-01-10",
          "dateDisplay": "10 Jan 2027",
          "topic": "Grid graph traversal and multi-source BFS",
          "track": "approach-based",
          "order": 3,
          "title": "Escape the Spreading Fire",
          "canonicalTitle": "Escape the Spreading Fire",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-31-approach-4",
          "dayNumber": 31,
          "dateIso": "2027-01-10",
          "dateDisplay": "10 Jan 2027",
          "topic": "Grid graph traversal and multi-source BFS",
          "track": "approach-based",
          "order": 4,
          "title": "Shortest Path in a Grid with Obstacles Elimination",
          "canonicalTitle": "Shortest Path in a Grid with Obstacles Elimination",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-31-approach-5",
          "dayNumber": 31,
          "dateIso": "2027-01-10",
          "dateDisplay": "10 Jan 2027",
          "topic": "Grid graph traversal and multi-source BFS",
          "track": "approach-based",
          "order": 5,
          "title": "Shortest Path Visiting All Nodes",
          "canonicalTitle": "Shortest Path Visiting All Nodes",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-31-approach-6",
          "dayNumber": 31,
          "dateIso": "2027-01-10",
          "dateDisplay": "10 Jan 2027",
          "topic": "Grid graph traversal and multi-source BFS",
          "track": "approach-based",
          "order": 6,
          "title": "Bus Routes",
          "canonicalTitle": "Bus Routes",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-31-approach-7",
          "dayNumber": 31,
          "dateIso": "2027-01-10",
          "dateDisplay": "10 Jan 2027",
          "topic": "Grid graph traversal and multi-source BFS",
          "track": "approach-based",
          "order": 7,
          "title": "Minimum Genetic Mutation",
          "canonicalTitle": "Minimum Genetic Mutation",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-31-approach-8",
          "dayNumber": 31,
          "dateIso": "2027-01-10",
          "dateDisplay": "10 Jan 2027",
          "topic": "Grid graph traversal and multi-source BFS",
          "track": "approach-based",
          "order": 8,
          "title": "Jump Game IV",
          "canonicalTitle": "Jump Game IV",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d31-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d31-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d31-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d31-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d31-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d31-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 32,
    "dateIso": "2027-01-11",
    "dateDisplay": "11 Jan 2027",
    "weekday": "Monday",
    "fullDateDisplay": "11 January 2027",
    "topic": "Graph cycles, bipartite and topological sort",
    "subtopics": [
      "Graph cycles, bipartite and topological sort",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for graph cycles, bipartite and topological sort.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-32-active-1",
          "dayNumber": 32,
          "dateIso": "2027-01-11",
          "dateDisplay": "11 Jan 2027",
          "topic": "Graph cycles, bipartite and topological sort",
          "track": "active-solve",
          "order": 1,
          "title": "Course Schedule",
          "canonicalTitle": "Course Schedule",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-32-active-2",
          "dayNumber": 32,
          "dateIso": "2027-01-11",
          "dateDisplay": "11 Jan 2027",
          "topic": "Graph cycles, bipartite and topological sort",
          "track": "active-solve",
          "order": 2,
          "title": "Course Schedule II",
          "canonicalTitle": "Course Schedule II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-32-active-3",
          "dayNumber": 32,
          "dateIso": "2027-01-11",
          "dateDisplay": "11 Jan 2027",
          "topic": "Graph cycles, bipartite and topological sort",
          "track": "active-solve",
          "order": 3,
          "title": "Graph Valid Tree",
          "canonicalTitle": "Graph Valid Tree",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-32-active-4",
          "dayNumber": 32,
          "dateIso": "2027-01-11",
          "dateDisplay": "11 Jan 2027",
          "topic": "Graph cycles, bipartite and topological sort",
          "track": "active-solve",
          "order": 4,
          "title": "Is Graph Bipartite?",
          "canonicalTitle": "Is Graph Bipartite?",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-32-active-5",
          "dayNumber": 32,
          "dateIso": "2027-01-11",
          "dateDisplay": "11 Jan 2027",
          "topic": "Graph cycles, bipartite and topological sort",
          "track": "active-solve",
          "order": 5,
          "title": "Find Eventual Safe States",
          "canonicalTitle": "Find Eventual Safe States",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-32-active-6",
          "dayNumber": 32,
          "dateIso": "2027-01-11",
          "dateDisplay": "11 Jan 2027",
          "topic": "Graph cycles, bipartite and topological sort",
          "track": "active-solve",
          "order": 6,
          "title": "Alien Dictionary",
          "canonicalTitle": "Alien Dictionary",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-32-active-7",
          "dayNumber": 32,
          "dateIso": "2027-01-11",
          "dateDisplay": "11 Jan 2027",
          "topic": "Graph cycles, bipartite and topological sort",
          "track": "active-solve",
          "order": 7,
          "title": "Minimum Height Trees",
          "canonicalTitle": "Minimum Height Trees",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        },
        {
          "id": "day-32-active-8",
          "dayNumber": 32,
          "dateIso": "2027-01-11",
          "dateDisplay": "11 Jan 2027",
          "topic": "Graph cycles, bipartite and topological sort",
          "track": "active-solve",
          "order": 8,
          "title": "Parallel Courses",
          "canonicalTitle": "Parallel Courses",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-32-approach-1",
          "dayNumber": 32,
          "dateIso": "2027-01-11",
          "dateDisplay": "11 Jan 2027",
          "topic": "Graph cycles, bipartite and topological sort",
          "track": "approach-based",
          "order": 1,
          "title": "Redundant Connection",
          "canonicalTitle": "Redundant Connection",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-32-approach-2",
          "dayNumber": 32,
          "dateIso": "2027-01-11",
          "dateDisplay": "11 Jan 2027",
          "topic": "Graph cycles, bipartite and topological sort",
          "track": "approach-based",
          "order": 2,
          "title": "Detect Cycle in an Undirected Graph",
          "canonicalTitle": "Detect Cycle in an Undirected Graph",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-32-approach-3",
          "dayNumber": 32,
          "dateIso": "2027-01-11",
          "dateDisplay": "11 Jan 2027",
          "topic": "Graph cycles, bipartite and topological sort",
          "track": "approach-based",
          "order": 3,
          "title": "Detect Cycle in a Directed Graph",
          "canonicalTitle": "Detect Cycle in a Directed Graph",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-32-approach-4",
          "dayNumber": 32,
          "dateIso": "2027-01-11",
          "dateDisplay": "11 Jan 2027",
          "topic": "Graph cycles, bipartite and topological sort",
          "track": "approach-based",
          "order": 4,
          "title": "Possible Bipartition",
          "canonicalTitle": "Possible Bipartition",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-32-approach-5",
          "dayNumber": 32,
          "dateIso": "2027-01-11",
          "dateDisplay": "11 Jan 2027",
          "topic": "Graph cycles, bipartite and topological sort",
          "track": "approach-based",
          "order": 5,
          "title": "Sequence Reconstruction",
          "canonicalTitle": "Sequence Reconstruction",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-32-approach-6",
          "dayNumber": 32,
          "dateIso": "2027-01-11",
          "dateDisplay": "11 Jan 2027",
          "topic": "Graph cycles, bipartite and topological sort",
          "track": "approach-based",
          "order": 6,
          "title": "Find All Possible Recipes from Given Supplies",
          "canonicalTitle": "Find All Possible Recipes from Given Supplies",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-32-approach-7",
          "dayNumber": 32,
          "dateIso": "2027-01-11",
          "dateDisplay": "11 Jan 2027",
          "topic": "Graph cycles, bipartite and topological sort",
          "track": "approach-based",
          "order": 7,
          "title": "Sort Items by Groups Respecting Dependencies",
          "canonicalTitle": "Sort Items by Groups Respecting Dependencies",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-32-approach-8",
          "dayNumber": 32,
          "dateIso": "2027-01-11",
          "dateDisplay": "11 Jan 2027",
          "topic": "Graph cycles, bipartite and topological sort",
          "track": "approach-based",
          "order": 8,
          "title": "Longest Increasing Path in a Matrix",
          "canonicalTitle": "Longest Increasing Path in a Matrix",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d32-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d32-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d32-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d32-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d32-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d32-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 33,
    "dateIso": "2027-01-12",
    "dateDisplay": "12 Jan 2027",
    "weekday": "Tuesday",
    "fullDateDisplay": "12 January 2027",
    "topic": "Shortest paths: Dijkstra and variants",
    "subtopics": [
      "Shortest paths: Dijkstra and variants",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for shortest paths: dijkstra and variants.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-33-active-1",
          "dayNumber": 33,
          "dateIso": "2027-01-12",
          "dateDisplay": "12 Jan 2027",
          "topic": "Shortest paths: Dijkstra and variants",
          "track": "active-solve",
          "order": 1,
          "title": "Network Delay Time",
          "canonicalTitle": "Network Delay Time",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Need to Solve"
        },
        {
          "id": "day-33-active-2",
          "dayNumber": 33,
          "dateIso": "2027-01-12",
          "dateDisplay": "12 Jan 2027",
          "topic": "Shortest paths: Dijkstra and variants",
          "track": "active-solve",
          "order": 2,
          "title": "Path With Minimum Effort",
          "canonicalTitle": "Path With Minimum Effort",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-33-active-3",
          "dayNumber": 33,
          "dateIso": "2027-01-12",
          "dateDisplay": "12 Jan 2027",
          "topic": "Shortest paths: Dijkstra and variants",
          "track": "active-solve",
          "order": 3,
          "title": "Cheapest Flights Within K Stops",
          "canonicalTitle": "Cheapest Flights Within K Stops",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-33-active-4",
          "dayNumber": 33,
          "dateIso": "2027-01-12",
          "dateDisplay": "12 Jan 2027",
          "topic": "Shortest paths: Dijkstra and variants",
          "track": "active-solve",
          "order": 4,
          "title": "Find the City With the Smallest Number of Neighbors at a Threshold Distance",
          "canonicalTitle": "Find the City With the Smallest Number of Neighbors at a Threshold Distance",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-33-active-5",
          "dayNumber": 33,
          "dateIso": "2027-01-12",
          "dateDisplay": "12 Jan 2027",
          "topic": "Shortest paths: Dijkstra and variants",
          "track": "active-solve",
          "order": 5,
          "title": "Minimum Cost to Make at Least One Valid Path in a Grid",
          "canonicalTitle": "Minimum Cost to Make at Least One Valid Path in a Grid",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-33-active-6",
          "dayNumber": 33,
          "dateIso": "2027-01-12",
          "dateDisplay": "12 Jan 2027",
          "topic": "Shortest paths: Dijkstra and variants",
          "track": "active-solve",
          "order": 6,
          "title": "Swim in Rising Water",
          "canonicalTitle": "Swim in Rising Water",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-33-active-7",
          "dayNumber": 33,
          "dateIso": "2027-01-12",
          "dateDisplay": "12 Jan 2027",
          "topic": "Shortest paths: Dijkstra and variants",
          "track": "active-solve",
          "order": 7,
          "title": "Number of Ways to Arrive at Destination",
          "canonicalTitle": "Number of Ways to Arrive at Destination",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        },
        {
          "id": "day-33-active-8",
          "dayNumber": 33,
          "dateIso": "2027-01-12",
          "dateDisplay": "12 Jan 2027",
          "topic": "Shortest paths: Dijkstra and variants",
          "track": "active-solve",
          "order": 8,
          "title": "Path with Maximum Probability",
          "canonicalTitle": "Path with Maximum Probability",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-33-approach-1",
          "dayNumber": 33,
          "dateIso": "2027-01-12",
          "dateDisplay": "12 Jan 2027",
          "topic": "Shortest paths: Dijkstra and variants",
          "track": "approach-based",
          "order": 1,
          "title": "The Maze II",
          "canonicalTitle": "The Maze II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-33-approach-2",
          "dayNumber": 33,
          "dateIso": "2027-01-12",
          "dateDisplay": "12 Jan 2027",
          "topic": "Shortest paths: Dijkstra and variants",
          "track": "approach-based",
          "order": 2,
          "title": "Reachable Nodes In Subdivided Graph",
          "canonicalTitle": "Reachable Nodes In Subdivided Graph",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-33-approach-3",
          "dayNumber": 33,
          "dateIso": "2027-01-12",
          "dateDisplay": "12 Jan 2027",
          "topic": "Shortest paths: Dijkstra and variants",
          "track": "approach-based",
          "order": 3,
          "title": "Minimum Cost to Reach Destination in Time",
          "canonicalTitle": "Minimum Cost to Reach Destination in Time",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-33-approach-4",
          "dayNumber": 33,
          "dateIso": "2027-01-12",
          "dateDisplay": "12 Jan 2027",
          "topic": "Shortest paths: Dijkstra and variants",
          "track": "approach-based",
          "order": 4,
          "title": "Modify Graph Edge Weights",
          "canonicalTitle": "Modify Graph Edge Weights",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-33-approach-5",
          "dayNumber": 33,
          "dateIso": "2027-01-12",
          "dateDisplay": "12 Jan 2027",
          "topic": "Shortest paths: Dijkstra and variants",
          "track": "approach-based",
          "order": 5,
          "title": "Minimum Weighted Subgraph With the Required Paths",
          "canonicalTitle": "Minimum Weighted Subgraph With the Required Paths",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-33-approach-6",
          "dayNumber": 33,
          "dateIso": "2027-01-12",
          "dateDisplay": "12 Jan 2027",
          "topic": "Shortest paths: Dijkstra and variants",
          "track": "approach-based",
          "order": 6,
          "title": "Shortest Path in a Weighted Undirected Graph",
          "canonicalTitle": "Shortest Path in a Weighted Undirected Graph",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-33-approach-7",
          "dayNumber": 33,
          "dateIso": "2027-01-12",
          "dateDisplay": "12 Jan 2027",
          "topic": "Shortest paths: Dijkstra and variants",
          "track": "approach-based",
          "order": 7,
          "title": "Bellman-Ford algorithm practice",
          "canonicalTitle": "Bellman-Ford algorithm practice",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-33-approach-8",
          "dayNumber": 33,
          "dateIso": "2027-01-12",
          "dateDisplay": "12 Jan 2027",
          "topic": "Shortest paths: Dijkstra and variants",
          "track": "approach-based",
          "order": 8,
          "title": "Floyd-Warshall algorithm practice",
          "canonicalTitle": "Floyd-Warshall algorithm practice",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d33-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d33-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d33-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d33-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d33-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d33-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 34,
    "dateIso": "2027-01-13",
    "dateDisplay": "13 Jan 2027",
    "weekday": "Wednesday",
    "fullDateDisplay": "13 January 2027",
    "topic": "Disjoint set union and minimum spanning tree",
    "subtopics": [
      "Disjoint set union and minimum spanning tree",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for disjoint set union and minimum spanning tree.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-34-active-1",
          "dayNumber": 34,
          "dateIso": "2027-01-13",
          "dateDisplay": "13 Jan 2027",
          "topic": "Disjoint set union and minimum spanning tree",
          "track": "active-solve",
          "order": 1,
          "title": "Redundant Connection",
          "canonicalTitle": "Redundant Connection",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-34-active-2",
          "dayNumber": 34,
          "dateIso": "2027-01-13",
          "dateDisplay": "13 Jan 2027",
          "topic": "Disjoint set union and minimum spanning tree",
          "track": "active-solve",
          "order": 2,
          "title": "Accounts Merge",
          "canonicalTitle": "Accounts Merge",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-34-active-3",
          "dayNumber": 34,
          "dateIso": "2027-01-13",
          "dateDisplay": "13 Jan 2027",
          "topic": "Disjoint set union and minimum spanning tree",
          "track": "active-solve",
          "order": 3,
          "title": "Number of Provinces - DSU",
          "canonicalTitle": "Number of Provinces",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-34-active-4",
          "dayNumber": 34,
          "dateIso": "2027-01-13",
          "dateDisplay": "13 Jan 2027",
          "topic": "Disjoint set union and minimum spanning tree",
          "track": "active-solve",
          "order": 4,
          "title": "Satisfiability of Equality Equations",
          "canonicalTitle": "Satisfiability of Equality Equations",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-34-active-5",
          "dayNumber": 34,
          "dateIso": "2027-01-13",
          "dateDisplay": "13 Jan 2027",
          "topic": "Disjoint set union and minimum spanning tree",
          "track": "active-solve",
          "order": 5,
          "title": "Min Cost to Connect All Points",
          "canonicalTitle": "Min Cost to Connect All Points",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-34-active-6",
          "dayNumber": 34,
          "dateIso": "2027-01-13",
          "dateDisplay": "13 Jan 2027",
          "topic": "Disjoint set union and minimum spanning tree",
          "track": "active-solve",
          "order": 6,
          "title": "Connecting Cities With Minimum Cost",
          "canonicalTitle": "Connecting Cities With Minimum Cost",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-34-active-7",
          "dayNumber": 34,
          "dateIso": "2027-01-13",
          "dateDisplay": "13 Jan 2027",
          "topic": "Disjoint set union and minimum spanning tree",
          "track": "active-solve",
          "order": 7,
          "title": "Most Stones Removed with Same Row or Column",
          "canonicalTitle": "Most Stones Removed with Same Row or Column",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        },
        {
          "id": "day-34-active-8",
          "dayNumber": 34,
          "dateIso": "2027-01-13",
          "dateDisplay": "13 Jan 2027",
          "topic": "Disjoint set union and minimum spanning tree",
          "track": "active-solve",
          "order": 8,
          "title": "Number of Operations to Make Network Connected",
          "canonicalTitle": "Number of Operations to Make Network Connected",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-34-approach-1",
          "dayNumber": 34,
          "dateIso": "2027-01-13",
          "dateDisplay": "13 Jan 2027",
          "topic": "Disjoint set union and minimum spanning tree",
          "track": "approach-based",
          "order": 1,
          "title": "Regions Cut By Slashes",
          "canonicalTitle": "Regions Cut By Slashes",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-34-approach-2",
          "dayNumber": 34,
          "dateIso": "2027-01-13",
          "dateDisplay": "13 Jan 2027",
          "topic": "Disjoint set union and minimum spanning tree",
          "track": "approach-based",
          "order": 2,
          "title": "Smallest String With Swaps",
          "canonicalTitle": "Smallest String With Swaps",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-34-approach-3",
          "dayNumber": 34,
          "dateIso": "2027-01-13",
          "dateDisplay": "13 Jan 2027",
          "topic": "Disjoint set union and minimum spanning tree",
          "track": "approach-based",
          "order": 3,
          "title": "Optimize Water Distribution in a Village",
          "canonicalTitle": "Optimize Water Distribution in a Village",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-34-approach-4",
          "dayNumber": 34,
          "dateIso": "2027-01-13",
          "dateDisplay": "13 Jan 2027",
          "topic": "Disjoint set union and minimum spanning tree",
          "track": "approach-based",
          "order": 4,
          "title": "Checking Existence of Edge Length Limited Paths",
          "canonicalTitle": "Checking Existence of Edge Length Limited Paths",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-34-approach-5",
          "dayNumber": 34,
          "dateIso": "2027-01-13",
          "dateDisplay": "13 Jan 2027",
          "topic": "Disjoint set union and minimum spanning tree",
          "track": "approach-based",
          "order": 5,
          "title": "Graph Connectivity With Threshold",
          "canonicalTitle": "Graph Connectivity With Threshold",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-34-approach-6",
          "dayNumber": 34,
          "dateIso": "2027-01-13",
          "dateDisplay": "13 Jan 2027",
          "topic": "Disjoint set union and minimum spanning tree",
          "track": "approach-based",
          "order": 6,
          "title": "Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree",
          "canonicalTitle": "Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-34-approach-7",
          "dayNumber": 34,
          "dateIso": "2027-01-13",
          "dateDisplay": "13 Jan 2027",
          "topic": "Disjoint set union and minimum spanning tree",
          "track": "approach-based",
          "order": 7,
          "title": "Kruskal MST implementation",
          "canonicalTitle": "Kruskal MST implementation",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-34-approach-8",
          "dayNumber": 34,
          "dateIso": "2027-01-13",
          "dateDisplay": "13 Jan 2027",
          "topic": "Disjoint set union and minimum spanning tree",
          "track": "approach-based",
          "order": 8,
          "title": "Prim MST implementation",
          "canonicalTitle": "Prim MST implementation",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d34-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d34-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d34-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d34-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d34-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d34-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 35,
    "dateIso": "2027-01-14",
    "dateDisplay": "14 Jan 2027",
    "weekday": "Thursday",
    "fullDateDisplay": "14 January 2027",
    "topic": "Greedy foundations",
    "subtopics": [
      "Greedy foundations",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for greedy foundations.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-35-active-1",
          "dayNumber": 35,
          "dateIso": "2027-01-14",
          "dateDisplay": "14 Jan 2027",
          "topic": "Greedy foundations",
          "track": "active-solve",
          "order": 1,
          "title": "Assign Cookies",
          "canonicalTitle": "Assign Cookies",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-35-active-2",
          "dayNumber": 35,
          "dateIso": "2027-01-14",
          "dateDisplay": "14 Jan 2027",
          "topic": "Greedy foundations",
          "track": "active-solve",
          "order": 2,
          "title": "Lemonade Change",
          "canonicalTitle": "Lemonade Change",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-35-active-3",
          "dayNumber": 35,
          "dateIso": "2027-01-14",
          "dateDisplay": "14 Jan 2027",
          "topic": "Greedy foundations",
          "track": "active-solve",
          "order": 3,
          "title": "Jump Game",
          "canonicalTitle": "Jump Game",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-35-active-4",
          "dayNumber": 35,
          "dateIso": "2027-01-14",
          "dateDisplay": "14 Jan 2027",
          "topic": "Greedy foundations",
          "track": "active-solve",
          "order": 4,
          "title": "Jump Game II",
          "canonicalTitle": "Jump Game II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-35-active-5",
          "dayNumber": 35,
          "dateIso": "2027-01-14",
          "dateDisplay": "14 Jan 2027",
          "topic": "Greedy foundations",
          "track": "active-solve",
          "order": 5,
          "title": "Gas Station",
          "canonicalTitle": "Gas Station",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-35-active-6",
          "dayNumber": 35,
          "dateIso": "2027-01-14",
          "dateDisplay": "14 Jan 2027",
          "topic": "Greedy foundations",
          "track": "active-solve",
          "order": 6,
          "title": "Candy",
          "canonicalTitle": "Candy",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-35-active-7",
          "dayNumber": 35,
          "dateIso": "2027-01-14",
          "dateDisplay": "14 Jan 2027",
          "topic": "Greedy foundations",
          "track": "active-solve",
          "order": 7,
          "title": "Wiggle Subsequence",
          "canonicalTitle": "Wiggle Subsequence",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        },
        {
          "id": "day-35-active-8",
          "dayNumber": 35,
          "dateIso": "2027-01-14",
          "dateDisplay": "14 Jan 2027",
          "topic": "Greedy foundations",
          "track": "active-solve",
          "order": 8,
          "title": "Partition Labels - greedy proof",
          "canonicalTitle": "Partition Labels",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-35-approach-1",
          "dayNumber": 35,
          "dateIso": "2027-01-14",
          "dateDisplay": "14 Jan 2027",
          "topic": "Greedy foundations",
          "track": "approach-based",
          "order": 1,
          "title": "Maximum Units on a Truck",
          "canonicalTitle": "Maximum Units on a Truck",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-35-approach-2",
          "dayNumber": 35,
          "dateIso": "2027-01-14",
          "dateDisplay": "14 Jan 2027",
          "topic": "Greedy foundations",
          "track": "approach-based",
          "order": 2,
          "title": "Can Make Arithmetic Progression From Sequence",
          "canonicalTitle": "Can Make Arithmetic Progression From Sequence",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-35-approach-3",
          "dayNumber": 35,
          "dateIso": "2027-01-14",
          "dateDisplay": "14 Jan 2027",
          "topic": "Greedy foundations",
          "track": "approach-based",
          "order": 3,
          "title": "Minimum Moves to Equal Array Elements",
          "canonicalTitle": "Minimum Moves to Equal Array Elements",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-35-approach-4",
          "dayNumber": 35,
          "dateIso": "2027-01-14",
          "dateDisplay": "14 Jan 2027",
          "topic": "Greedy foundations",
          "track": "approach-based",
          "order": 4,
          "title": "Broken Calculator",
          "canonicalTitle": "Broken Calculator",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-35-approach-5",
          "dayNumber": 35,
          "dateIso": "2027-01-14",
          "dateDisplay": "14 Jan 2027",
          "topic": "Greedy foundations",
          "track": "approach-based",
          "order": 5,
          "title": "Bag of Tokens",
          "canonicalTitle": "Bag of Tokens",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-35-approach-6",
          "dayNumber": 35,
          "dateIso": "2027-01-14",
          "dateDisplay": "14 Jan 2027",
          "topic": "Greedy foundations",
          "track": "approach-based",
          "order": 6,
          "title": "Boats to Save People - greedy proof",
          "canonicalTitle": "Boats to Save People",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-35-approach-7",
          "dayNumber": 35,
          "dateIso": "2027-01-14",
          "dateDisplay": "14 Jan 2027",
          "topic": "Greedy foundations",
          "track": "approach-based",
          "order": 7,
          "title": "Valid Parenthesis String",
          "canonicalTitle": "Valid Parenthesis String",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-35-approach-8",
          "dayNumber": 35,
          "dateIso": "2027-01-14",
          "dateDisplay": "14 Jan 2027",
          "topic": "Greedy foundations",
          "track": "approach-based",
          "order": 8,
          "title": "Maximum Subsequence Score",
          "canonicalTitle": "Maximum Subsequence Score",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d35-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d35-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d35-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d35-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d35-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d35-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 36,
    "dateIso": "2027-01-15",
    "dateDisplay": "15 Jan 2027",
    "weekday": "Friday",
    "fullDateDisplay": "15 January 2027",
    "topic": "Greedy intervals and scheduling",
    "subtopics": [
      "Greedy intervals and scheduling",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for greedy intervals and scheduling.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-36-active-1",
          "dayNumber": 36,
          "dateIso": "2027-01-15",
          "dateDisplay": "15 Jan 2027",
          "topic": "Greedy intervals and scheduling",
          "track": "active-solve",
          "order": 1,
          "title": "Non-overlapping Intervals",
          "canonicalTitle": "Non-overlapping Intervals",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-36-active-2",
          "dayNumber": 36,
          "dateIso": "2027-01-15",
          "dateDisplay": "15 Jan 2027",
          "topic": "Greedy intervals and scheduling",
          "track": "active-solve",
          "order": 2,
          "title": "Minimum Number of Arrows to Burst Balloons",
          "canonicalTitle": "Minimum Number of Arrows to Burst Balloons",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Need to Solve"
        },
        {
          "id": "day-36-active-3",
          "dayNumber": 36,
          "dateIso": "2027-01-15",
          "dateDisplay": "15 Jan 2027",
          "topic": "Greedy intervals and scheduling",
          "track": "active-solve",
          "order": 3,
          "title": "Meeting Rooms",
          "canonicalTitle": "Meeting Rooms",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-36-active-4",
          "dayNumber": 36,
          "dateIso": "2027-01-15",
          "dateDisplay": "15 Jan 2027",
          "topic": "Greedy intervals and scheduling",
          "track": "active-solve",
          "order": 4,
          "title": "Meeting Rooms II",
          "canonicalTitle": "Meeting Rooms II",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-36-active-5",
          "dayNumber": 36,
          "dateIso": "2027-01-15",
          "dateDisplay": "15 Jan 2027",
          "topic": "Greedy intervals and scheduling",
          "track": "active-solve",
          "order": 5,
          "title": "Task Scheduler - greedy",
          "canonicalTitle": "Task Scheduler",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-36-active-6",
          "dayNumber": 36,
          "dateIso": "2027-01-15",
          "dateDisplay": "15 Jan 2027",
          "topic": "Greedy intervals and scheduling",
          "track": "active-solve",
          "order": 6,
          "title": "Queue Reconstruction by Height",
          "canonicalTitle": "Queue Reconstruction by Height",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-36-active-7",
          "dayNumber": 36,
          "dateIso": "2027-01-15",
          "dateDisplay": "15 Jan 2027",
          "topic": "Greedy intervals and scheduling",
          "track": "active-solve",
          "order": 7,
          "title": "Remove Covered Intervals",
          "canonicalTitle": "Remove Covered Intervals",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        },
        {
          "id": "day-36-active-8",
          "dayNumber": 36,
          "dateIso": "2027-01-15",
          "dateDisplay": "15 Jan 2027",
          "topic": "Greedy intervals and scheduling",
          "track": "active-solve",
          "order": 8,
          "title": "Minimum Number of Taps to Open to Water a Garden",
          "canonicalTitle": "Minimum Number of Taps to Open to Water a Garden",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-36-approach-1",
          "dayNumber": 36,
          "dateIso": "2027-01-15",
          "dateDisplay": "15 Jan 2027",
          "topic": "Greedy intervals and scheduling",
          "track": "approach-based",
          "order": 1,
          "title": "Video Stitching",
          "canonicalTitle": "Video Stitching",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-36-approach-2",
          "dayNumber": 36,
          "dateIso": "2027-01-15",
          "dateDisplay": "15 Jan 2027",
          "topic": "Greedy intervals and scheduling",
          "track": "approach-based",
          "order": 2,
          "title": "Course Schedule III",
          "canonicalTitle": "Course Schedule III",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-36-approach-3",
          "dayNumber": 36,
          "dateIso": "2027-01-15",
          "dateDisplay": "15 Jan 2027",
          "topic": "Greedy intervals and scheduling",
          "track": "approach-based",
          "order": 3,
          "title": "Two City Scheduling",
          "canonicalTitle": "Two City Scheduling",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-36-approach-4",
          "dayNumber": 36,
          "dateIso": "2027-01-15",
          "dateDisplay": "15 Jan 2027",
          "topic": "Greedy intervals and scheduling",
          "track": "approach-based",
          "order": 4,
          "title": "IPO - greedy heap",
          "canonicalTitle": "IPO",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-36-approach-5",
          "dayNumber": 36,
          "dateIso": "2027-01-15",
          "dateDisplay": "15 Jan 2027",
          "topic": "Greedy intervals and scheduling",
          "track": "approach-based",
          "order": 5,
          "title": "Maximum Length of Pair Chain",
          "canonicalTitle": "Maximum Length of Pair Chain",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-36-approach-6",
          "dayNumber": 36,
          "dateIso": "2027-01-15",
          "dateDisplay": "15 Jan 2027",
          "topic": "Greedy intervals and scheduling",
          "track": "approach-based",
          "order": 6,
          "title": "Minimum Platforms",
          "canonicalTitle": "Minimum Platforms",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-36-approach-7",
          "dayNumber": 36,
          "dateIso": "2027-01-15",
          "dateDisplay": "15 Jan 2027",
          "topic": "Greedy intervals and scheduling",
          "track": "approach-based",
          "order": 7,
          "title": "Job Sequencing Problem",
          "canonicalTitle": "Job Sequencing Problem",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-36-approach-8",
          "dayNumber": 36,
          "dateIso": "2027-01-15",
          "dateDisplay": "15 Jan 2027",
          "topic": "Greedy intervals and scheduling",
          "track": "approach-based",
          "order": 8,
          "title": "Maximum Profit in Job Scheduling",
          "canonicalTitle": "Maximum Profit in Job Scheduling",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d36-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d36-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d36-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d36-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d36-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d36-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 37,
    "dateIso": "2027-01-16",
    "dateDisplay": "16 Jan 2027",
    "weekday": "Saturday",
    "fullDateDisplay": "16 January 2027",
    "topic": "Dynamic programming foundations",
    "subtopics": [
      "Dynamic programming foundations",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for dynamic programming foundations.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-37-active-1",
          "dayNumber": 37,
          "dateIso": "2027-01-16",
          "dateDisplay": "16 Jan 2027",
          "topic": "Dynamic programming foundations",
          "track": "active-solve",
          "order": 1,
          "title": "Climbing Stairs",
          "canonicalTitle": "Climbing Stairs",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-37-active-2",
          "dayNumber": 37,
          "dateIso": "2027-01-16",
          "dateDisplay": "16 Jan 2027",
          "topic": "Dynamic programming foundations",
          "track": "active-solve",
          "order": 2,
          "title": "Min Cost Climbing Stairs",
          "canonicalTitle": "Min Cost Climbing Stairs",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-37-active-3",
          "dayNumber": 37,
          "dateIso": "2027-01-16",
          "dateDisplay": "16 Jan 2027",
          "topic": "Dynamic programming foundations",
          "track": "active-solve",
          "order": 3,
          "title": "House Robber",
          "canonicalTitle": "House Robber",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-37-active-4",
          "dayNumber": 37,
          "dateIso": "2027-01-16",
          "dateDisplay": "16 Jan 2027",
          "topic": "Dynamic programming foundations",
          "track": "active-solve",
          "order": 4,
          "title": "House Robber II",
          "canonicalTitle": "House Robber II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-37-active-5",
          "dayNumber": 37,
          "dateIso": "2027-01-16",
          "dateDisplay": "16 Jan 2027",
          "topic": "Dynamic programming foundations",
          "track": "active-solve",
          "order": 5,
          "title": "Fibonacci Number - tabulation",
          "canonicalTitle": "Fibonacci Number",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-37-active-6",
          "dayNumber": 37,
          "dateIso": "2027-01-16",
          "dateDisplay": "16 Jan 2027",
          "topic": "Dynamic programming foundations",
          "track": "active-solve",
          "order": 6,
          "title": "N-th Tribonacci Number",
          "canonicalTitle": "N-th Tribonacci Number",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-37-active-7",
          "dayNumber": 37,
          "dateIso": "2027-01-16",
          "dateDisplay": "16 Jan 2027",
          "topic": "Dynamic programming foundations",
          "track": "active-solve",
          "order": 7,
          "title": "Delete and Earn",
          "canonicalTitle": "Delete and Earn",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        },
        {
          "id": "day-37-active-8",
          "dayNumber": 37,
          "dateIso": "2027-01-16",
          "dateDisplay": "16 Jan 2027",
          "topic": "Dynamic programming foundations",
          "track": "active-solve",
          "order": 8,
          "title": "Maximum Sum of Non-Adjacent Elements",
          "canonicalTitle": "Maximum Sum of Non-Adjacent Elements",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-37-approach-1",
          "dayNumber": 37,
          "dateIso": "2027-01-16",
          "dateDisplay": "16 Jan 2027",
          "topic": "Dynamic programming foundations",
          "track": "approach-based",
          "order": 1,
          "title": "Decode Ways",
          "canonicalTitle": "Decode Ways",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-37-approach-2",
          "dayNumber": 37,
          "dateIso": "2027-01-16",
          "dateDisplay": "16 Jan 2027",
          "topic": "Dynamic programming foundations",
          "track": "approach-based",
          "order": 2,
          "title": "Integer Break",
          "canonicalTitle": "Integer Break",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-37-approach-3",
          "dayNumber": 37,
          "dateIso": "2027-01-16",
          "dateDisplay": "16 Jan 2027",
          "topic": "Dynamic programming foundations",
          "track": "approach-based",
          "order": 3,
          "title": "Perfect Squares",
          "canonicalTitle": "Perfect Squares",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-37-approach-4",
          "dayNumber": 37,
          "dateIso": "2027-01-16",
          "dateDisplay": "16 Jan 2027",
          "topic": "Dynamic programming foundations",
          "track": "approach-based",
          "order": 4,
          "title": "Combination Sum IV",
          "canonicalTitle": "Combination Sum IV",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-37-approach-5",
          "dayNumber": 37,
          "dateIso": "2027-01-16",
          "dateDisplay": "16 Jan 2027",
          "topic": "Dynamic programming foundations",
          "track": "approach-based",
          "order": 5,
          "title": "Domino and Tromino Tiling",
          "canonicalTitle": "Domino and Tromino Tiling",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-37-approach-6",
          "dayNumber": 37,
          "dateIso": "2027-01-16",
          "dateDisplay": "16 Jan 2027",
          "topic": "Dynamic programming foundations",
          "track": "approach-based",
          "order": 6,
          "title": "Count Ways To Build Good Strings",
          "canonicalTitle": "Count Ways To Build Good Strings",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-37-approach-7",
          "dayNumber": 37,
          "dateIso": "2027-01-16",
          "dateDisplay": "16 Jan 2027",
          "topic": "Dynamic programming foundations",
          "track": "approach-based",
          "order": 7,
          "title": "New 21 Game",
          "canonicalTitle": "New 21 Game",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-37-approach-8",
          "dayNumber": 37,
          "dateIso": "2027-01-16",
          "dateDisplay": "16 Jan 2027",
          "topic": "Dynamic programming foundations",
          "track": "approach-based",
          "order": 8,
          "title": "Solving Questions With Brainpower",
          "canonicalTitle": "Solving Questions With Brainpower",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d37-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d37-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d37-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d37-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d37-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d37-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 38,
    "dateIso": "2027-01-17",
    "dateDisplay": "17 Jan 2027",
    "weekday": "Sunday",
    "fullDateDisplay": "17 January 2027",
    "topic": "1D DP and state transitions",
    "subtopics": [
      "1D DP and state transitions",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for 1d dp and state transitions.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-38-active-1",
          "dayNumber": 38,
          "dateIso": "2027-01-17",
          "dateDisplay": "17 Jan 2027",
          "topic": "1D DP and state transitions",
          "track": "active-solve",
          "order": 1,
          "title": "Coin Change",
          "canonicalTitle": "Coin Change",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-38-active-2",
          "dayNumber": 38,
          "dateIso": "2027-01-17",
          "dateDisplay": "17 Jan 2027",
          "topic": "1D DP and state transitions",
          "track": "active-solve",
          "order": 2,
          "title": "Coin Change II",
          "canonicalTitle": "Coin Change II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-38-active-3",
          "dayNumber": 38,
          "dateIso": "2027-01-17",
          "dateDisplay": "17 Jan 2027",
          "topic": "1D DP and state transitions",
          "track": "active-solve",
          "order": 3,
          "title": "Maximum Product Subarray - DP",
          "canonicalTitle": "Maximum Product Subarray",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-38-active-4",
          "dayNumber": 38,
          "dateIso": "2027-01-17",
          "dateDisplay": "17 Jan 2027",
          "topic": "1D DP and state transitions",
          "track": "active-solve",
          "order": 4,
          "title": "Word Break",
          "canonicalTitle": "Word Break",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-38-active-5",
          "dayNumber": 38,
          "dateIso": "2027-01-17",
          "dateDisplay": "17 Jan 2027",
          "topic": "1D DP and state transitions",
          "track": "active-solve",
          "order": 5,
          "title": "Longest Increasing Subsequence",
          "canonicalTitle": "Longest Increasing Subsequence",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-38-active-6",
          "dayNumber": 38,
          "dateIso": "2027-01-17",
          "dateDisplay": "17 Jan 2027",
          "topic": "1D DP and state transitions",
          "track": "active-solve",
          "order": 6,
          "title": "Partition Equal Subset Sum",
          "canonicalTitle": "Partition Equal Subset Sum",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-38-active-7",
          "dayNumber": 38,
          "dateIso": "2027-01-17",
          "dateDisplay": "17 Jan 2027",
          "topic": "1D DP and state transitions",
          "track": "active-solve",
          "order": 7,
          "title": "Target Sum",
          "canonicalTitle": "Target Sum",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        },
        {
          "id": "day-38-active-8",
          "dayNumber": 38,
          "dateIso": "2027-01-17",
          "dateDisplay": "17 Jan 2027",
          "topic": "1D DP and state transitions",
          "track": "active-solve",
          "order": 8,
          "title": "Maximum Alternating Subsequence Sum",
          "canonicalTitle": "Maximum Alternating Subsequence Sum",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-38-approach-1",
          "dayNumber": 38,
          "dateIso": "2027-01-17",
          "dateDisplay": "17 Jan 2027",
          "topic": "1D DP and state transitions",
          "track": "approach-based",
          "order": 1,
          "title": "Minimum Cost For Tickets",
          "canonicalTitle": "Minimum Cost For Tickets",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-38-approach-2",
          "dayNumber": 38,
          "dateIso": "2027-01-17",
          "dateDisplay": "17 Jan 2027",
          "topic": "1D DP and state transitions",
          "track": "approach-based",
          "order": 2,
          "title": "Arithmetic Slices",
          "canonicalTitle": "Arithmetic Slices",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-38-approach-3",
          "dayNumber": 38,
          "dateIso": "2027-01-17",
          "dateDisplay": "17 Jan 2027",
          "topic": "1D DP and state transitions",
          "track": "approach-based",
          "order": 3,
          "title": "Paint House",
          "canonicalTitle": "Paint House",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-38-approach-4",
          "dayNumber": 38,
          "dateIso": "2027-01-17",
          "dateDisplay": "17 Jan 2027",
          "topic": "1D DP and state transitions",
          "track": "approach-based",
          "order": 4,
          "title": "Paint Fence",
          "canonicalTitle": "Paint Fence",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-38-approach-5",
          "dayNumber": 38,
          "dateIso": "2027-01-17",
          "dateDisplay": "17 Jan 2027",
          "topic": "1D DP and state transitions",
          "track": "approach-based",
          "order": 5,
          "title": "Delete and Earn - DP formulation",
          "canonicalTitle": "Delete and Earn",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-38-approach-6",
          "dayNumber": 38,
          "dateIso": "2027-01-17",
          "dateDisplay": "17 Jan 2027",
          "topic": "1D DP and state transitions",
          "track": "approach-based",
          "order": 6,
          "title": "Number of Dice Rolls With Target Sum",
          "canonicalTitle": "Number of Dice Rolls With Target Sum",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-38-approach-7",
          "dayNumber": 38,
          "dateIso": "2027-01-17",
          "dateDisplay": "17 Jan 2027",
          "topic": "1D DP and state transitions",
          "track": "approach-based",
          "order": 7,
          "title": "Rod Cutting",
          "canonicalTitle": "Rod Cutting",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-38-approach-8",
          "dayNumber": 38,
          "dateIso": "2027-01-17",
          "dateDisplay": "17 Jan 2027",
          "topic": "1D DP and state transitions",
          "track": "approach-based",
          "order": 8,
          "title": "Minimum Jumps to Reach End",
          "canonicalTitle": "Minimum Jumps to Reach End",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d38-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d38-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d38-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d38-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d38-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d38-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 39,
    "dateIso": "2027-01-18",
    "dateDisplay": "18 Jan 2027",
    "weekday": "Monday",
    "fullDateDisplay": "18 January 2027",
    "topic": "2D and grid dynamic programming",
    "subtopics": [
      "2D and grid dynamic programming",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for 2d and grid dynamic programming.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-39-active-1",
          "dayNumber": 39,
          "dateIso": "2027-01-18",
          "dateDisplay": "18 Jan 2027",
          "topic": "2D and grid dynamic programming",
          "track": "active-solve",
          "order": 1,
          "title": "Unique Paths",
          "canonicalTitle": "Unique Paths",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-39-active-2",
          "dayNumber": 39,
          "dateIso": "2027-01-18",
          "dateDisplay": "18 Jan 2027",
          "topic": "2D and grid dynamic programming",
          "track": "active-solve",
          "order": 2,
          "title": "Unique Paths II",
          "canonicalTitle": "Unique Paths II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-39-active-3",
          "dayNumber": 39,
          "dateIso": "2027-01-18",
          "dateDisplay": "18 Jan 2027",
          "topic": "2D and grid dynamic programming",
          "track": "active-solve",
          "order": 3,
          "title": "Minimum Path Sum",
          "canonicalTitle": "Minimum Path Sum",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-39-active-4",
          "dayNumber": 39,
          "dateIso": "2027-01-18",
          "dateDisplay": "18 Jan 2027",
          "topic": "2D and grid dynamic programming",
          "track": "active-solve",
          "order": 4,
          "title": "Triangle",
          "canonicalTitle": "Triangle",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-39-active-5",
          "dayNumber": 39,
          "dateIso": "2027-01-18",
          "dateDisplay": "18 Jan 2027",
          "topic": "2D and grid dynamic programming",
          "track": "active-solve",
          "order": 5,
          "title": "Dungeon Game",
          "canonicalTitle": "Dungeon Game",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-39-active-6",
          "dayNumber": 39,
          "dateIso": "2027-01-18",
          "dateDisplay": "18 Jan 2027",
          "topic": "2D and grid dynamic programming",
          "track": "active-solve",
          "order": 6,
          "title": "Maximal Square",
          "canonicalTitle": "Maximal Square",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-39-active-7",
          "dayNumber": 39,
          "dateIso": "2027-01-18",
          "dateDisplay": "18 Jan 2027",
          "topic": "2D and grid dynamic programming",
          "track": "active-solve",
          "order": 7,
          "title": "Cherry Pickup II",
          "canonicalTitle": "Cherry Pickup II",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        },
        {
          "id": "day-39-active-8",
          "dayNumber": 39,
          "dateIso": "2027-01-18",
          "dateDisplay": "18 Jan 2027",
          "topic": "2D and grid dynamic programming",
          "track": "active-solve",
          "order": 8,
          "title": "Out of Boundary Paths",
          "canonicalTitle": "Out of Boundary Paths",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-39-approach-1",
          "dayNumber": 39,
          "dateIso": "2027-01-18",
          "dateDisplay": "18 Jan 2027",
          "topic": "2D and grid dynamic programming",
          "track": "approach-based",
          "order": 1,
          "title": "Minimum Falling Path Sum",
          "canonicalTitle": "Minimum Falling Path Sum",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-39-approach-2",
          "dayNumber": 39,
          "dateIso": "2027-01-18",
          "dateDisplay": "18 Jan 2027",
          "topic": "2D and grid dynamic programming",
          "track": "approach-based",
          "order": 2,
          "title": "Count Square Submatrices with All Ones",
          "canonicalTitle": "Count Square Submatrices with All Ones",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-39-approach-3",
          "dayNumber": 39,
          "dateIso": "2027-01-18",
          "dateDisplay": "18 Jan 2027",
          "topic": "2D and grid dynamic programming",
          "track": "approach-based",
          "order": 3,
          "title": "Number of Paths with Maximum Score",
          "canonicalTitle": "Number of Paths with Maximum Score",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-39-approach-4",
          "dayNumber": 39,
          "dateIso": "2027-01-18",
          "dateDisplay": "18 Jan 2027",
          "topic": "2D and grid dynamic programming",
          "track": "approach-based",
          "order": 4,
          "title": "Gold Mine Problem",
          "canonicalTitle": "Gold Mine Problem",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-39-approach-5",
          "dayNumber": 39,
          "dateIso": "2027-01-18",
          "dateDisplay": "18 Jan 2027",
          "topic": "2D and grid dynamic programming",
          "track": "approach-based",
          "order": 5,
          "title": "Paths in Matrix Whose Sum Is Divisible by K",
          "canonicalTitle": "Paths in Matrix Whose Sum Is Divisible by K",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-39-approach-6",
          "dayNumber": 39,
          "dateIso": "2027-01-18",
          "dateDisplay": "18 Jan 2027",
          "topic": "2D and grid dynamic programming",
          "track": "approach-based",
          "order": 6,
          "title": "Maximum Number of Points with Cost",
          "canonicalTitle": "Maximum Number of Points with Cost",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-39-approach-7",
          "dayNumber": 39,
          "dateIso": "2027-01-18",
          "dateDisplay": "18 Jan 2027",
          "topic": "2D and grid dynamic programming",
          "track": "approach-based",
          "order": 7,
          "title": "Knight Probability in Chessboard",
          "canonicalTitle": "Knight Probability in Chessboard",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-39-approach-8",
          "dayNumber": 39,
          "dateIso": "2027-01-18",
          "dateDisplay": "18 Jan 2027",
          "topic": "2D and grid dynamic programming",
          "track": "approach-based",
          "order": 8,
          "title": "Minimum Swaps To Make Sequences Increasing",
          "canonicalTitle": "Minimum Swaps To Make Sequences Increasing",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d39-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d39-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d39-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d39-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d39-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d39-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 40,
    "dateIso": "2027-01-19",
    "dateDisplay": "19 Jan 2027",
    "weekday": "Tuesday",
    "fullDateDisplay": "19 January 2027",
    "topic": "Knapsack, subset and partition DP",
    "subtopics": [
      "Knapsack, subset and partition DP",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for knapsack, subset and partition dp.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-40-active-1",
          "dayNumber": 40,
          "dateIso": "2027-01-19",
          "dateDisplay": "19 Jan 2027",
          "topic": "Knapsack, subset and partition DP",
          "track": "active-solve",
          "order": 1,
          "title": "0/1 Knapsack",
          "canonicalTitle": "0/1 Knapsack",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-40-active-2",
          "dayNumber": 40,
          "dateIso": "2027-01-19",
          "dateDisplay": "19 Jan 2027",
          "topic": "Knapsack, subset and partition DP",
          "track": "active-solve",
          "order": 2,
          "title": "Partition Equal Subset Sum - 2D",
          "canonicalTitle": "Partition Equal Subset Sum",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-40-active-3",
          "dayNumber": 40,
          "dateIso": "2027-01-19",
          "dateDisplay": "19 Jan 2027",
          "topic": "Knapsack, subset and partition DP",
          "track": "active-solve",
          "order": 3,
          "title": "Target Sum - subset transform",
          "canonicalTitle": "Target Sum",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-40-active-4",
          "dayNumber": 40,
          "dateIso": "2027-01-19",
          "dateDisplay": "19 Jan 2027",
          "topic": "Knapsack, subset and partition DP",
          "track": "active-solve",
          "order": 4,
          "title": "Last Stone Weight II",
          "canonicalTitle": "Last Stone Weight II",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-40-active-5",
          "dayNumber": 40,
          "dateIso": "2027-01-19",
          "dateDisplay": "19 Jan 2027",
          "topic": "Knapsack, subset and partition DP",
          "track": "active-solve",
          "order": 5,
          "title": "Ones and Zeroes",
          "canonicalTitle": "Ones and Zeroes",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-40-active-6",
          "dayNumber": 40,
          "dateIso": "2027-01-19",
          "dateDisplay": "19 Jan 2027",
          "topic": "Knapsack, subset and partition DP",
          "track": "active-solve",
          "order": 6,
          "title": "Profitable Schemes",
          "canonicalTitle": "Profitable Schemes",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-40-active-7",
          "dayNumber": 40,
          "dateIso": "2027-01-19",
          "dateDisplay": "19 Jan 2027",
          "topic": "Knapsack, subset and partition DP",
          "track": "active-solve",
          "order": 7,
          "title": "Unbounded Knapsack",
          "canonicalTitle": "Unbounded Knapsack",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        },
        {
          "id": "day-40-active-8",
          "dayNumber": 40,
          "dateIso": "2027-01-19",
          "dateDisplay": "19 Jan 2027",
          "topic": "Knapsack, subset and partition DP",
          "track": "active-solve",
          "order": 8,
          "title": "Coin Change - minimum coins",
          "canonicalTitle": "Coin Change",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-40-approach-1",
          "dayNumber": 40,
          "dateIso": "2027-01-19",
          "dateDisplay": "19 Jan 2027",
          "topic": "Knapsack, subset and partition DP",
          "track": "approach-based",
          "order": 1,
          "title": "Tallest Billboard",
          "canonicalTitle": "Tallest Billboard",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-40-approach-2",
          "dayNumber": 40,
          "dateIso": "2027-01-19",
          "dateDisplay": "19 Jan 2027",
          "topic": "Knapsack, subset and partition DP",
          "track": "approach-based",
          "order": 2,
          "title": "Minimum Subset Sum Difference",
          "canonicalTitle": "Minimum Subset Sum Difference",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-40-approach-3",
          "dayNumber": 40,
          "dateIso": "2027-01-19",
          "dateDisplay": "19 Jan 2027",
          "topic": "Knapsack, subset and partition DP",
          "track": "approach-based",
          "order": 3,
          "title": "Count of Subsets with Sum K",
          "canonicalTitle": "Count of Subsets with Sum K",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-40-approach-4",
          "dayNumber": 40,
          "dateIso": "2027-01-19",
          "dateDisplay": "19 Jan 2027",
          "topic": "Knapsack, subset and partition DP",
          "track": "approach-based",
          "order": 4,
          "title": "Perfect Sum Problem",
          "canonicalTitle": "Perfect Sum Problem",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-40-approach-5",
          "dayNumber": 40,
          "dateIso": "2027-01-19",
          "dateDisplay": "19 Jan 2027",
          "topic": "Knapsack, subset and partition DP",
          "track": "approach-based",
          "order": 5,
          "title": "Rod Cutting - unbounded knapsack",
          "canonicalTitle": "Rod Cutting",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-40-approach-6",
          "dayNumber": 40,
          "dateIso": "2027-01-19",
          "dateDisplay": "19 Jan 2027",
          "topic": "Knapsack, subset and partition DP",
          "track": "approach-based",
          "order": 6,
          "title": "Combination Sum IV - order matters",
          "canonicalTitle": "Combination Sum IV",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-40-approach-7",
          "dayNumber": 40,
          "dateIso": "2027-01-19",
          "dateDisplay": "19 Jan 2027",
          "topic": "Knapsack, subset and partition DP",
          "track": "approach-based",
          "order": 7,
          "title": "Shopping Offers",
          "canonicalTitle": "Shopping Offers",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-40-approach-8",
          "dayNumber": 40,
          "dateIso": "2027-01-19",
          "dateDisplay": "19 Jan 2027",
          "topic": "Knapsack, subset and partition DP",
          "track": "approach-based",
          "order": 8,
          "title": "Number of Ways to Earn Points",
          "canonicalTitle": "Number of Ways to Earn Points",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d40-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d40-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d40-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d40-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d40-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d40-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 41,
    "dateIso": "2027-01-20",
    "dateDisplay": "20 Jan 2027",
    "weekday": "Wednesday",
    "fullDateDisplay": "20 January 2027",
    "topic": "String and subsequence DP",
    "subtopics": [
      "String and subsequence DP",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for string and subsequence dp.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-41-active-1",
          "dayNumber": 41,
          "dateIso": "2027-01-20",
          "dateDisplay": "20 Jan 2027",
          "topic": "String and subsequence DP",
          "track": "active-solve",
          "order": 1,
          "title": "Longest Common Subsequence",
          "canonicalTitle": "Longest Common Subsequence",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-41-active-2",
          "dayNumber": 41,
          "dateIso": "2027-01-20",
          "dateDisplay": "20 Jan 2027",
          "topic": "String and subsequence DP",
          "track": "active-solve",
          "order": 2,
          "title": "Longest Palindromic Subsequence",
          "canonicalTitle": "Longest Palindromic Subsequence",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-41-active-3",
          "dayNumber": 41,
          "dateIso": "2027-01-20",
          "dateDisplay": "20 Jan 2027",
          "topic": "String and subsequence DP",
          "track": "active-solve",
          "order": 3,
          "title": "Edit Distance",
          "canonicalTitle": "Edit Distance",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Must Solve"
        },
        {
          "id": "day-41-active-4",
          "dayNumber": 41,
          "dateIso": "2027-01-20",
          "dateDisplay": "20 Jan 2027",
          "topic": "String and subsequence DP",
          "track": "active-solve",
          "order": 4,
          "title": "Distinct Subsequences",
          "canonicalTitle": "Distinct Subsequences",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-41-active-5",
          "dayNumber": 41,
          "dateIso": "2027-01-20",
          "dateDisplay": "20 Jan 2027",
          "topic": "String and subsequence DP",
          "track": "active-solve",
          "order": 5,
          "title": "Longest Palindromic Substring - DP",
          "canonicalTitle": "Longest Palindromic Substring",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-41-active-6",
          "dayNumber": 41,
          "dateIso": "2027-01-20",
          "dateDisplay": "20 Jan 2027",
          "topic": "String and subsequence DP",
          "track": "active-solve",
          "order": 6,
          "title": "Interleaving String",
          "canonicalTitle": "Interleaving String",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-41-active-7",
          "dayNumber": 41,
          "dateIso": "2027-01-20",
          "dateDisplay": "20 Jan 2027",
          "topic": "String and subsequence DP",
          "track": "active-solve",
          "order": 7,
          "title": "Shortest Common Supersequence",
          "canonicalTitle": "Shortest Common Supersequence",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        },
        {
          "id": "day-41-active-8",
          "dayNumber": 41,
          "dateIso": "2027-01-20",
          "dateDisplay": "20 Jan 2027",
          "topic": "String and subsequence DP",
          "track": "active-solve",
          "order": 8,
          "title": "Delete Operation for Two Strings",
          "canonicalTitle": "Delete Operation for Two Strings",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-41-approach-1",
          "dayNumber": 41,
          "dateIso": "2027-01-20",
          "dateDisplay": "20 Jan 2027",
          "topic": "String and subsequence DP",
          "track": "approach-based",
          "order": 1,
          "title": "Minimum ASCII Delete Sum for Two Strings",
          "canonicalTitle": "Minimum ASCII Delete Sum for Two Strings",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-41-approach-2",
          "dayNumber": 41,
          "dateIso": "2027-01-20",
          "dateDisplay": "20 Jan 2027",
          "topic": "String and subsequence DP",
          "track": "approach-based",
          "order": 2,
          "title": "Regular Expression Matching",
          "canonicalTitle": "Regular Expression Matching",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-41-approach-3",
          "dayNumber": 41,
          "dateIso": "2027-01-20",
          "dateDisplay": "20 Jan 2027",
          "topic": "String and subsequence DP",
          "track": "approach-based",
          "order": 3,
          "title": "Wildcard Matching",
          "canonicalTitle": "Wildcard Matching",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-41-approach-4",
          "dayNumber": 41,
          "dateIso": "2027-01-20",
          "dateDisplay": "20 Jan 2027",
          "topic": "String and subsequence DP",
          "track": "approach-based",
          "order": 4,
          "title": "Count Different Palindromic Subsequences",
          "canonicalTitle": "Count Different Palindromic Subsequences",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-41-approach-5",
          "dayNumber": 41,
          "dateIso": "2027-01-20",
          "dateDisplay": "20 Jan 2027",
          "topic": "String and subsequence DP",
          "track": "approach-based",
          "order": 5,
          "title": "Longest Repeating Subsequence",
          "canonicalTitle": "Longest Repeating Subsequence",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-41-approach-6",
          "dayNumber": 41,
          "dateIso": "2027-01-20",
          "dateDisplay": "20 Jan 2027",
          "topic": "String and subsequence DP",
          "track": "approach-based",
          "order": 6,
          "title": "Uncrossed Lines",
          "canonicalTitle": "Uncrossed Lines",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-41-approach-7",
          "dayNumber": 41,
          "dateIso": "2027-01-20",
          "dateDisplay": "20 Jan 2027",
          "topic": "String and subsequence DP",
          "track": "approach-based",
          "order": 7,
          "title": "Minimum Insertion Steps to Make a String Palindrome",
          "canonicalTitle": "Minimum Insertion Steps to Make a String Palindrome",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-41-approach-8",
          "dayNumber": 41,
          "dateIso": "2027-01-20",
          "dateDisplay": "20 Jan 2027",
          "topic": "String and subsequence DP",
          "track": "approach-based",
          "order": 8,
          "title": "Palindrome Partitioning II",
          "canonicalTitle": "Palindrome Partitioning II",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d41-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d41-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d41-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d41-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d41-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d41-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 42,
    "dateIso": "2027-01-21",
    "dateDisplay": "21 Jan 2027",
    "weekday": "Thursday",
    "fullDateDisplay": "21 January 2027",
    "topic": "Advanced DP: intervals, trees and state compression",
    "subtopics": [
      "Advanced DP: intervals, trees and state compression",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for advanced dp: intervals, trees and state compression.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-42-active-1",
          "dayNumber": 42,
          "dateIso": "2027-01-21",
          "dateDisplay": "21 Jan 2027",
          "topic": "Advanced DP: intervals, trees and state compression",
          "track": "active-solve",
          "order": 1,
          "title": "Burst Balloons",
          "canonicalTitle": "Burst Balloons",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Need to Solve"
        },
        {
          "id": "day-42-active-2",
          "dayNumber": 42,
          "dateIso": "2027-01-21",
          "dateDisplay": "21 Jan 2027",
          "topic": "Advanced DP: intervals, trees and state compression",
          "track": "active-solve",
          "order": 2,
          "title": "Matrix Chain Multiplication",
          "canonicalTitle": "Matrix Chain Multiplication",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-42-active-3",
          "dayNumber": 42,
          "dateIso": "2027-01-21",
          "dateDisplay": "21 Jan 2027",
          "topic": "Advanced DP: intervals, trees and state compression",
          "track": "active-solve",
          "order": 3,
          "title": "Minimum Cost to Cut a Stick",
          "canonicalTitle": "Minimum Cost to Cut a Stick",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-42-active-4",
          "dayNumber": 42,
          "dateIso": "2027-01-21",
          "dateDisplay": "21 Jan 2027",
          "topic": "Advanced DP: intervals, trees and state compression",
          "track": "active-solve",
          "order": 4,
          "title": "Scramble String",
          "canonicalTitle": "Scramble String",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-42-active-5",
          "dayNumber": 42,
          "dateIso": "2027-01-21",
          "dateDisplay": "21 Jan 2027",
          "topic": "Advanced DP: intervals, trees and state compression",
          "track": "active-solve",
          "order": 5,
          "title": "Stone Game",
          "canonicalTitle": "Stone Game",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-42-active-6",
          "dayNumber": 42,
          "dateIso": "2027-01-21",
          "dateDisplay": "21 Jan 2027",
          "topic": "Advanced DP: intervals, trees and state compression",
          "track": "active-solve",
          "order": 6,
          "title": "Stone Game II",
          "canonicalTitle": "Stone Game II",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-42-active-7",
          "dayNumber": 42,
          "dateIso": "2027-01-21",
          "dateDisplay": "21 Jan 2027",
          "topic": "Advanced DP: intervals, trees and state compression",
          "track": "active-solve",
          "order": 7,
          "title": "Best Time to Buy and Sell Stock III",
          "canonicalTitle": "Best Time to Buy and Sell Stock III",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        },
        {
          "id": "day-42-active-8",
          "dayNumber": 42,
          "dateIso": "2027-01-21",
          "dateDisplay": "21 Jan 2027",
          "topic": "Advanced DP: intervals, trees and state compression",
          "track": "active-solve",
          "order": 8,
          "title": "Best Time to Buy and Sell Stock IV",
          "canonicalTitle": "Best Time to Buy and Sell Stock IV",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-42-approach-1",
          "dayNumber": 42,
          "dateIso": "2027-01-21",
          "dateDisplay": "21 Jan 2027",
          "topic": "Advanced DP: intervals, trees and state compression",
          "track": "approach-based",
          "order": 1,
          "title": "Minimum Cost to Merge Stones",
          "canonicalTitle": "Minimum Cost to Merge Stones",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-42-approach-2",
          "dayNumber": 42,
          "dateIso": "2027-01-21",
          "dateDisplay": "21 Jan 2027",
          "topic": "Advanced DP: intervals, trees and state compression",
          "track": "approach-based",
          "order": 2,
          "title": "Strange Printer",
          "canonicalTitle": "Strange Printer",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-42-approach-3",
          "dayNumber": 42,
          "dateIso": "2027-01-21",
          "dateDisplay": "21 Jan 2027",
          "topic": "Advanced DP: intervals, trees and state compression",
          "track": "approach-based",
          "order": 3,
          "title": "Super Egg Drop",
          "canonicalTitle": "Super Egg Drop",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-42-approach-4",
          "dayNumber": 42,
          "dateIso": "2027-01-21",
          "dateDisplay": "21 Jan 2027",
          "topic": "Advanced DP: intervals, trees and state compression",
          "track": "approach-based",
          "order": 4,
          "title": "Freedom Trail",
          "canonicalTitle": "Freedom Trail",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-42-approach-5",
          "dayNumber": 42,
          "dateIso": "2027-01-21",
          "dateDisplay": "21 Jan 2027",
          "topic": "Advanced DP: intervals, trees and state compression",
          "track": "approach-based",
          "order": 5,
          "title": "Shortest Path Visiting All Nodes - bitmask DP",
          "canonicalTitle": "Shortest Path Visiting All Nodes",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-42-approach-6",
          "dayNumber": 42,
          "dateIso": "2027-01-21",
          "dateDisplay": "21 Jan 2027",
          "topic": "Advanced DP: intervals, trees and state compression",
          "track": "approach-based",
          "order": 6,
          "title": "Can I Win",
          "canonicalTitle": "Can I Win",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-42-approach-7",
          "dayNumber": 42,
          "dateIso": "2027-01-21",
          "dateDisplay": "21 Jan 2027",
          "topic": "Advanced DP: intervals, trees and state compression",
          "track": "approach-based",
          "order": 7,
          "title": "Partition to K Equal Sum Subsets - bitmask DP",
          "canonicalTitle": "Partition to K Equal Sum Subsets",
          "isReviewOrVariant": true,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-42-approach-8",
          "dayNumber": 42,
          "dateIso": "2027-01-21",
          "dateDisplay": "21 Jan 2027",
          "topic": "Advanced DP: intervals, trees and state compression",
          "track": "approach-based",
          "order": 8,
          "title": "Number of Ways to Wear Different Hats",
          "canonicalTitle": "Number of Ways to Wear Different Hats",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d42-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d42-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d42-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d42-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d42-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d42-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 43,
    "dateIso": "2027-01-22",
    "dateDisplay": "22 Jan 2027",
    "weekday": "Friday",
    "fullDateDisplay": "22 January 2027",
    "topic": "Bit manipulation fundamentals",
    "subtopics": [
      "Bit manipulation fundamentals",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for bit manipulation fundamentals.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-43-active-1",
          "dayNumber": 43,
          "dateIso": "2027-01-22",
          "dateDisplay": "22 Jan 2027",
          "topic": "Bit manipulation fundamentals",
          "track": "active-solve",
          "order": 1,
          "title": "Single Number",
          "canonicalTitle": "Single Number",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-43-active-2",
          "dayNumber": 43,
          "dateIso": "2027-01-22",
          "dateDisplay": "22 Jan 2027",
          "topic": "Bit manipulation fundamentals",
          "track": "active-solve",
          "order": 2,
          "title": "Number of 1 Bits",
          "canonicalTitle": "Number of 1 Bits",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-43-active-3",
          "dayNumber": 43,
          "dateIso": "2027-01-22",
          "dateDisplay": "22 Jan 2027",
          "topic": "Bit manipulation fundamentals",
          "track": "active-solve",
          "order": 3,
          "title": "Counting Bits",
          "canonicalTitle": "Counting Bits",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-43-active-4",
          "dayNumber": 43,
          "dateIso": "2027-01-22",
          "dateDisplay": "22 Jan 2027",
          "topic": "Bit manipulation fundamentals",
          "track": "active-solve",
          "order": 4,
          "title": "Reverse Bits",
          "canonicalTitle": "Reverse Bits",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-43-active-5",
          "dayNumber": 43,
          "dateIso": "2027-01-22",
          "dateDisplay": "22 Jan 2027",
          "topic": "Bit manipulation fundamentals",
          "track": "active-solve",
          "order": 5,
          "title": "Missing Number - XOR",
          "canonicalTitle": "Missing Number",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-43-active-6",
          "dayNumber": 43,
          "dateIso": "2027-01-22",
          "dateDisplay": "22 Jan 2027",
          "topic": "Bit manipulation fundamentals",
          "track": "active-solve",
          "order": 6,
          "title": "Sum of Two Integers",
          "canonicalTitle": "Sum of Two Integers",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-43-active-7",
          "dayNumber": 43,
          "dateIso": "2027-01-22",
          "dateDisplay": "22 Jan 2027",
          "topic": "Bit manipulation fundamentals",
          "track": "active-solve",
          "order": 7,
          "title": "Power of Two",
          "canonicalTitle": "Power of Two",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        },
        {
          "id": "day-43-active-8",
          "dayNumber": 43,
          "dateIso": "2027-01-22",
          "dateDisplay": "22 Jan 2027",
          "topic": "Bit manipulation fundamentals",
          "track": "active-solve",
          "order": 8,
          "title": "Bitwise AND of Numbers Range",
          "canonicalTitle": "Bitwise AND of Numbers Range",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-43-approach-1",
          "dayNumber": 43,
          "dateIso": "2027-01-22",
          "dateDisplay": "22 Jan 2027",
          "topic": "Bit manipulation fundamentals",
          "track": "approach-based",
          "order": 1,
          "title": "Single Number II",
          "canonicalTitle": "Single Number II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-43-approach-2",
          "dayNumber": 43,
          "dateIso": "2027-01-22",
          "dateDisplay": "22 Jan 2027",
          "topic": "Bit manipulation fundamentals",
          "track": "approach-based",
          "order": 2,
          "title": "Single Number III",
          "canonicalTitle": "Single Number III",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-43-approach-3",
          "dayNumber": 43,
          "dateIso": "2027-01-22",
          "dateDisplay": "22 Jan 2027",
          "topic": "Bit manipulation fundamentals",
          "track": "approach-based",
          "order": 3,
          "title": "Subsets - bitmask",
          "canonicalTitle": "Subsets",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-43-approach-4",
          "dayNumber": 43,
          "dateIso": "2027-01-22",
          "dateDisplay": "22 Jan 2027",
          "topic": "Bit manipulation fundamentals",
          "track": "approach-based",
          "order": 4,
          "title": "Maximum XOR of Two Numbers in an Array",
          "canonicalTitle": "Maximum XOR of Two Numbers in an Array",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-43-approach-5",
          "dayNumber": 43,
          "dateIso": "2027-01-22",
          "dateDisplay": "22 Jan 2027",
          "topic": "Bit manipulation fundamentals",
          "track": "approach-based",
          "order": 5,
          "title": "Hamming Distance",
          "canonicalTitle": "Hamming Distance",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-43-approach-6",
          "dayNumber": 43,
          "dateIso": "2027-01-22",
          "dateDisplay": "22 Jan 2027",
          "topic": "Bit manipulation fundamentals",
          "track": "approach-based",
          "order": 6,
          "title": "Complement of Base 10 Integer",
          "canonicalTitle": "Complement of Base 10 Integer",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-43-approach-7",
          "dayNumber": 43,
          "dateIso": "2027-01-22",
          "dateDisplay": "22 Jan 2027",
          "topic": "Bit manipulation fundamentals",
          "track": "approach-based",
          "order": 7,
          "title": "UTF-8 Validation",
          "canonicalTitle": "UTF-8 Validation",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-43-approach-8",
          "dayNumber": 43,
          "dateIso": "2027-01-22",
          "dateDisplay": "22 Jan 2027",
          "topic": "Bit manipulation fundamentals",
          "track": "approach-based",
          "order": 8,
          "title": "Minimum Flips to Make a OR b Equal to c",
          "canonicalTitle": "Minimum Flips to Make a OR b Equal to c",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d43-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d43-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d43-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d43-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d43-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d43-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 44,
    "dateIso": "2027-01-23",
    "dateDisplay": "23 Jan 2027",
    "weekday": "Saturday",
    "fullDateDisplay": "23 January 2027",
    "topic": "Advanced bit tricks, math and number theory",
    "subtopics": [
      "Advanced bit tricks, math and number theory",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for advanced bit tricks, math and number theory.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-44-active-1",
          "dayNumber": 44,
          "dateIso": "2027-01-23",
          "dateDisplay": "23 Jan 2027",
          "topic": "Advanced bit tricks, math and number theory",
          "track": "active-solve",
          "order": 1,
          "title": "Count Primes - Sieve of Eratosthenes",
          "canonicalTitle": "Count Primes",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-44-active-2",
          "dayNumber": 44,
          "dateIso": "2027-01-23",
          "dateDisplay": "23 Jan 2027",
          "topic": "Advanced bit tricks, math and number theory",
          "track": "active-solve",
          "order": 2,
          "title": "Count Primes",
          "canonicalTitle": "Count Primes",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-44-active-3",
          "dayNumber": 44,
          "dateIso": "2027-01-23",
          "dateDisplay": "23 Jan 2027",
          "topic": "Advanced bit tricks, math and number theory",
          "track": "active-solve",
          "order": 3,
          "title": "Pow(x, n) - binary exponentiation",
          "canonicalTitle": "Pow(x, n)",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-44-active-4",
          "dayNumber": 44,
          "dateIso": "2027-01-23",
          "dateDisplay": "23 Jan 2027",
          "topic": "Advanced bit tricks, math and number theory",
          "track": "active-solve",
          "order": 4,
          "title": "Happy Number - cycle detection",
          "canonicalTitle": "Happy Number",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-44-active-5",
          "dayNumber": 44,
          "dateIso": "2027-01-23",
          "dateDisplay": "23 Jan 2027",
          "topic": "Advanced bit tricks, math and number theory",
          "track": "active-solve",
          "order": 5,
          "title": "GCD and LCM implementation",
          "canonicalTitle": "GCD and LCM implementation",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-44-active-6",
          "dayNumber": 44,
          "dateIso": "2027-01-23",
          "dateDisplay": "23 Jan 2027",
          "topic": "Advanced bit tricks, math and number theory",
          "track": "active-solve",
          "order": 6,
          "title": "Factorial Trailing Zeroes",
          "canonicalTitle": "Factorial Trailing Zeroes",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-44-active-7",
          "dayNumber": 44,
          "dateIso": "2027-01-23",
          "dateDisplay": "23 Jan 2027",
          "topic": "Advanced bit tricks, math and number theory",
          "track": "active-solve",
          "order": 7,
          "title": "Fraction to Recurring Decimal",
          "canonicalTitle": "Fraction to Recurring Decimal",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        },
        {
          "id": "day-44-active-8",
          "dayNumber": 44,
          "dateIso": "2027-01-23",
          "dateDisplay": "23 Jan 2027",
          "topic": "Advanced bit tricks, math and number theory",
          "track": "active-solve",
          "order": 8,
          "title": "Multiply Strings",
          "canonicalTitle": "Multiply Strings",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-44-approach-1",
          "dayNumber": 44,
          "dateIso": "2027-01-23",
          "dateDisplay": "23 Jan 2027",
          "topic": "Advanced bit tricks, math and number theory",
          "track": "approach-based",
          "order": 1,
          "title": "Excel Sheet Column Number",
          "canonicalTitle": "Excel Sheet Column Number",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-44-approach-2",
          "dayNumber": 44,
          "dateIso": "2027-01-23",
          "dateDisplay": "23 Jan 2027",
          "topic": "Advanced bit tricks, math and number theory",
          "track": "approach-based",
          "order": 2,
          "title": "Excel Sheet Column Title",
          "canonicalTitle": "Excel Sheet Column Title",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-44-approach-3",
          "dayNumber": 44,
          "dateIso": "2027-01-23",
          "dateDisplay": "23 Jan 2027",
          "topic": "Advanced bit tricks, math and number theory",
          "track": "approach-based",
          "order": 3,
          "title": "Basic Calculator",
          "canonicalTitle": "Basic Calculator",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-44-approach-4",
          "dayNumber": 44,
          "dateIso": "2027-01-23",
          "dateDisplay": "23 Jan 2027",
          "topic": "Advanced bit tricks, math and number theory",
          "track": "approach-based",
          "order": 4,
          "title": "Basic Calculator II",
          "canonicalTitle": "Basic Calculator II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-44-approach-5",
          "dayNumber": 44,
          "dateIso": "2027-01-23",
          "dateDisplay": "23 Jan 2027",
          "topic": "Advanced bit tricks, math and number theory",
          "track": "approach-based",
          "order": 5,
          "title": "Integer to English Words",
          "canonicalTitle": "Integer to English Words",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-44-approach-6",
          "dayNumber": 44,
          "dateIso": "2027-01-23",
          "dateDisplay": "23 Jan 2027",
          "topic": "Advanced bit tricks, math and number theory",
          "track": "approach-based",
          "order": 6,
          "title": "Reverse Integer",
          "canonicalTitle": "Reverse Integer",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-44-approach-7",
          "dayNumber": 44,
          "dateIso": "2027-01-23",
          "dateDisplay": "23 Jan 2027",
          "topic": "Advanced bit tricks, math and number theory",
          "track": "approach-based",
          "order": 7,
          "title": "Palindrome Number",
          "canonicalTitle": "Palindrome Number",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-44-approach-8",
          "dayNumber": 44,
          "dateIso": "2027-01-23",
          "dateDisplay": "23 Jan 2027",
          "topic": "Advanced bit tricks, math and number theory",
          "track": "approach-based",
          "order": 8,
          "title": "The kth Factor of n",
          "canonicalTitle": "The kth Factor of n",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d44-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d44-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d44-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d44-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d44-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d44-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 45,
    "dateIso": "2027-01-24",
    "dateDisplay": "24 Jan 2027",
    "weekday": "Sunday",
    "fullDateDisplay": "24 January 2027",
    "topic": "Mixed interview patterns: design and data structures",
    "subtopics": [
      "Mixed interview patterns: design and data structures",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for mixed interview patterns: design and data structures.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-45-active-1",
          "dayNumber": 45,
          "dateIso": "2027-01-24",
          "dateDisplay": "24 Jan 2027",
          "topic": "Mixed interview patterns: design and data structures",
          "track": "active-solve",
          "order": 1,
          "title": "LRU Cache",
          "canonicalTitle": "LRU Cache",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Need to Solve"
        },
        {
          "id": "day-45-active-2",
          "dayNumber": 45,
          "dateIso": "2027-01-24",
          "dateDisplay": "24 Jan 2027",
          "topic": "Mixed interview patterns: design and data structures",
          "track": "active-solve",
          "order": 2,
          "title": "LFU Cache",
          "canonicalTitle": "LFU Cache",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Need to Solve"
        },
        {
          "id": "day-45-active-3",
          "dayNumber": 45,
          "dateIso": "2027-01-24",
          "dateDisplay": "24 Jan 2027",
          "topic": "Mixed interview patterns: design and data structures",
          "track": "active-solve",
          "order": 3,
          "title": "Insert Delete GetRandom O(1)",
          "canonicalTitle": "Insert Delete GetRandom O(1)",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-45-active-4",
          "dayNumber": 45,
          "dateIso": "2027-01-24",
          "dateDisplay": "24 Jan 2027",
          "topic": "Mixed interview patterns: design and data structures",
          "track": "active-solve",
          "order": 4,
          "title": "RandomizedSet",
          "canonicalTitle": "RandomizedSet",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-45-active-5",
          "dayNumber": 45,
          "dateIso": "2027-01-24",
          "dateDisplay": "24 Jan 2027",
          "topic": "Mixed interview patterns: design and data structures",
          "track": "active-solve",
          "order": 5,
          "title": "Design Twitter",
          "canonicalTitle": "Design Twitter",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-45-active-6",
          "dayNumber": 45,
          "dateIso": "2027-01-24",
          "dateDisplay": "24 Jan 2027",
          "topic": "Mixed interview patterns: design and data structures",
          "track": "active-solve",
          "order": 6,
          "title": "Time Based Key-Value Store",
          "canonicalTitle": "Time Based Key-Value Store",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-45-active-7",
          "dayNumber": 45,
          "dateIso": "2027-01-24",
          "dateDisplay": "24 Jan 2027",
          "topic": "Mixed interview patterns: design and data structures",
          "track": "active-solve",
          "order": 7,
          "title": "Snapshot Array",
          "canonicalTitle": "Snapshot Array",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        },
        {
          "id": "day-45-active-8",
          "dayNumber": 45,
          "dateIso": "2027-01-24",
          "dateDisplay": "24 Jan 2027",
          "topic": "Mixed interview patterns: design and data structures",
          "track": "active-solve",
          "order": 8,
          "title": "Design Underground System",
          "canonicalTitle": "Design Underground System",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-45-approach-1",
          "dayNumber": 45,
          "dateIso": "2027-01-24",
          "dateDisplay": "24 Jan 2027",
          "topic": "Mixed interview patterns: design and data structures",
          "track": "approach-based",
          "order": 1,
          "title": "Minimize Malware Spread",
          "canonicalTitle": "Minimize Malware Spread",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-45-approach-2",
          "dayNumber": 45,
          "dateIso": "2027-01-24",
          "dateDisplay": "24 Jan 2027",
          "topic": "Mixed interview patterns: design and data structures",
          "track": "approach-based",
          "order": 2,
          "title": "Design Browser History",
          "canonicalTitle": "Design Browser History",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-45-approach-3",
          "dayNumber": 45,
          "dateIso": "2027-01-24",
          "dateDisplay": "24 Jan 2027",
          "topic": "Mixed interview patterns: design and data structures",
          "track": "approach-based",
          "order": 3,
          "title": "Design Authentication Manager",
          "canonicalTitle": "Design Authentication Manager",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-45-approach-4",
          "dayNumber": 45,
          "dateIso": "2027-01-24",
          "dateDisplay": "24 Jan 2027",
          "topic": "Mixed interview patterns: design and data structures",
          "track": "approach-based",
          "order": 4,
          "title": "Design File System",
          "canonicalTitle": "Design File System",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-45-approach-5",
          "dayNumber": 45,
          "dateIso": "2027-01-24",
          "dateDisplay": "24 Jan 2027",
          "topic": "Mixed interview patterns: design and data structures",
          "track": "approach-based",
          "order": 5,
          "title": "Design Food Rating System",
          "canonicalTitle": "Design Food Rating System",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-45-approach-6",
          "dayNumber": 45,
          "dateIso": "2027-01-24",
          "dateDisplay": "24 Jan 2027",
          "topic": "Mixed interview patterns: design and data structures",
          "track": "approach-based",
          "order": 6,
          "title": "Design a Number Container System",
          "canonicalTitle": "Design a Number Container System",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-45-approach-7",
          "dayNumber": 45,
          "dateIso": "2027-01-24",
          "dateDisplay": "24 Jan 2027",
          "topic": "Mixed interview patterns: design and data structures",
          "track": "approach-based",
          "order": 7,
          "title": "All Oone Data Structure",
          "canonicalTitle": "All Oone Data Structure",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-45-approach-8",
          "dayNumber": 45,
          "dateIso": "2027-01-24",
          "dateDisplay": "24 Jan 2027",
          "topic": "Mixed interview patterns: design and data structures",
          "track": "approach-based",
          "order": 8,
          "title": "Find Median from Data Stream - design review",
          "canonicalTitle": "Find Median from Data Stream",
          "isReviewOrVariant": true,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d45-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d45-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d45-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d45-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d45-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d45-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 46,
    "dateIso": "2027-01-25",
    "dateDisplay": "25 Jan 2027",
    "weekday": "Monday",
    "fullDateDisplay": "25 January 2027",
    "topic": "Mixed interview patterns: advanced arrays and search",
    "subtopics": [
      "Mixed interview patterns: advanced arrays and search",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for mixed interview patterns: advanced arrays and search.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-46-active-1",
          "dayNumber": 46,
          "dateIso": "2027-01-25",
          "dateDisplay": "25 Jan 2027",
          "topic": "Mixed interview patterns: advanced arrays and search",
          "track": "active-solve",
          "order": 1,
          "title": "First Missing Positive",
          "canonicalTitle": "First Missing Positive",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Need to Solve"
        },
        {
          "id": "day-46-active-2",
          "dayNumber": 46,
          "dateIso": "2027-01-25",
          "dateDisplay": "25 Jan 2027",
          "topic": "Mixed interview patterns: advanced arrays and search",
          "track": "active-solve",
          "order": 2,
          "title": "Trapping Rain Water - two-pointer review",
          "canonicalTitle": "Trapping Rain Water",
          "isReviewOrVariant": true,
          "difficulty": "Hard",
          "priority": "Need to Solve"
        },
        {
          "id": "day-46-active-3",
          "dayNumber": 46,
          "dateIso": "2027-01-25",
          "dateDisplay": "25 Jan 2027",
          "topic": "Mixed interview patterns: advanced arrays and search",
          "track": "active-solve",
          "order": 3,
          "title": "Median of Two Sorted Arrays - partition review",
          "canonicalTitle": "Median of Two Sorted Arrays",
          "isReviewOrVariant": true,
          "difficulty": "Hard",
          "priority": "Must Solve"
        },
        {
          "id": "day-46-active-4",
          "dayNumber": 46,
          "dateIso": "2027-01-25",
          "dateDisplay": "25 Jan 2027",
          "topic": "Mixed interview patterns: advanced arrays and search",
          "track": "active-solve",
          "order": 4,
          "title": "Maximum Sum Circular Subarray",
          "canonicalTitle": "Maximum Sum Circular Subarray",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-46-active-5",
          "dayNumber": 46,
          "dateIso": "2027-01-25",
          "dateDisplay": "25 Jan 2027",
          "topic": "Mixed interview patterns: advanced arrays and search",
          "track": "active-solve",
          "order": 5,
          "title": "Subarray Sum Equals K - prefix/hash review",
          "canonicalTitle": "Subarray Sum Equals K",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-46-active-6",
          "dayNumber": 46,
          "dateIso": "2027-01-25",
          "dateDisplay": "25 Jan 2027",
          "topic": "Mixed interview patterns: advanced arrays and search",
          "track": "active-solve",
          "order": 6,
          "title": "Minimum Window Substring - window review",
          "canonicalTitle": "Minimum Window Substring",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-46-active-7",
          "dayNumber": 46,
          "dateIso": "2027-01-25",
          "dateDisplay": "25 Jan 2027",
          "topic": "Mixed interview patterns: advanced arrays and search",
          "track": "active-solve",
          "order": 7,
          "title": "Find the Duplicate Number",
          "canonicalTitle": "Find the Duplicate Number",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Should Solve"
        },
        {
          "id": "day-46-active-8",
          "dayNumber": 46,
          "dateIso": "2027-01-25",
          "dateDisplay": "25 Jan 2027",
          "topic": "Mixed interview patterns: advanced arrays and search",
          "track": "active-solve",
          "order": 8,
          "title": "Reverse Pairs",
          "canonicalTitle": "Reverse Pairs",
          "isReviewOrVariant": false,
          "difficulty": "Hard",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-46-approach-1",
          "dayNumber": 46,
          "dateIso": "2027-01-25",
          "dateDisplay": "25 Jan 2027",
          "topic": "Mixed interview patterns: advanced arrays and search",
          "track": "approach-based",
          "order": 1,
          "title": "Count of Smaller Numbers After Self",
          "canonicalTitle": "Count of Smaller Numbers After Self",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-46-approach-2",
          "dayNumber": 46,
          "dateIso": "2027-01-25",
          "dateDisplay": "25 Jan 2027",
          "topic": "Mixed interview patterns: advanced arrays and search",
          "track": "approach-based",
          "order": 2,
          "title": "The Skyline Problem",
          "canonicalTitle": "The Skyline Problem",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-46-approach-3",
          "dayNumber": 46,
          "dateIso": "2027-01-25",
          "dateDisplay": "25 Jan 2027",
          "topic": "Mixed interview patterns: advanced arrays and search",
          "track": "approach-based",
          "order": 3,
          "title": "Maximum Gap",
          "canonicalTitle": "Maximum Gap",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-46-approach-4",
          "dayNumber": 46,
          "dateIso": "2027-01-25",
          "dateDisplay": "25 Jan 2027",
          "topic": "Mixed interview patterns: advanced arrays and search",
          "track": "approach-based",
          "order": 4,
          "title": "Wiggle Sort II",
          "canonicalTitle": "Wiggle Sort II",
          "isReviewOrVariant": false,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-46-approach-5",
          "dayNumber": 46,
          "dateIso": "2027-01-25",
          "dateDisplay": "25 Jan 2027",
          "topic": "Mixed interview patterns: advanced arrays and search",
          "track": "approach-based",
          "order": 5,
          "title": "Shortest Unsorted Continuous Subarray",
          "canonicalTitle": "Shortest Unsorted Continuous Subarray",
          "isReviewOrVariant": false,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-46-approach-6",
          "dayNumber": 46,
          "dateIso": "2027-01-25",
          "dateDisplay": "25 Jan 2027",
          "topic": "Mixed interview patterns: advanced arrays and search",
          "track": "approach-based",
          "order": 6,
          "title": "Find K-th Smallest Pair Distance - review",
          "canonicalTitle": "Find K-th Smallest Pair Distance",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-46-approach-7",
          "dayNumber": 46,
          "dateIso": "2027-01-25",
          "dateDisplay": "25 Jan 2027",
          "topic": "Mixed interview patterns: advanced arrays and search",
          "track": "approach-based",
          "order": 7,
          "title": "Split Array Largest Sum - review",
          "canonicalTitle": "Split Array Largest Sum",
          "isReviewOrVariant": true,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-46-approach-8",
          "dayNumber": 46,
          "dateIso": "2027-01-25",
          "dateDisplay": "25 Jan 2027",
          "topic": "Mixed interview patterns: advanced arrays and search",
          "track": "approach-based",
          "order": 8,
          "title": "Median of Two Sorted Arrays - proof review",
          "canonicalTitle": "Median of Two Sorted Arrays",
          "isReviewOrVariant": true,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d46-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d46-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d46-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d46-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d46-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d46-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 47,
    "dateIso": "2027-01-26",
    "dateDisplay": "26 Jan 2027",
    "weekday": "Tuesday",
    "fullDateDisplay": "26 January 2027",
    "topic": "Mixed interview patterns: graph, tree and DP review",
    "subtopics": [
      "Mixed interview patterns: graph, tree and DP review",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for mixed interview patterns: graph, tree and dp review.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-47-active-1",
          "dayNumber": 47,
          "dateIso": "2027-01-26",
          "dateDisplay": "26 Jan 2027",
          "topic": "Mixed interview patterns: graph, tree and DP review",
          "track": "active-solve",
          "order": 1,
          "title": "Binary Tree Maximum Path Sum - review",
          "canonicalTitle": "Binary Tree Maximum Path Sum",
          "isReviewOrVariant": true,
          "difficulty": "Hard",
          "priority": "Need to Solve"
        },
        {
          "id": "day-47-active-2",
          "dayNumber": 47,
          "dateIso": "2027-01-26",
          "dateDisplay": "26 Jan 2027",
          "topic": "Mixed interview patterns: graph, tree and DP review",
          "track": "active-solve",
          "order": 2,
          "title": "Serialize and Deserialize Binary Tree - review",
          "canonicalTitle": "Serialize and Deserialize Binary Tree",
          "isReviewOrVariant": true,
          "difficulty": "Hard",
          "priority": "Need to Solve"
        },
        {
          "id": "day-47-active-3",
          "dayNumber": 47,
          "dateIso": "2027-01-26",
          "dateDisplay": "26 Jan 2027",
          "topic": "Mixed interview patterns: graph, tree and DP review",
          "track": "active-solve",
          "order": 3,
          "title": "Word Ladder - review",
          "canonicalTitle": "Word Ladder",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-47-active-4",
          "dayNumber": 47,
          "dateIso": "2027-01-26",
          "dateDisplay": "26 Jan 2027",
          "topic": "Mixed interview patterns: graph, tree and DP review",
          "track": "active-solve",
          "order": 4,
          "title": "Course Schedule II - review",
          "canonicalTitle": "Course Schedule II",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-47-active-5",
          "dayNumber": 47,
          "dateIso": "2027-01-26",
          "dateDisplay": "26 Jan 2027",
          "topic": "Mixed interview patterns: graph, tree and DP review",
          "track": "active-solve",
          "order": 5,
          "title": "Network Delay Time - review",
          "canonicalTitle": "Network Delay Time",
          "isReviewOrVariant": true,
          "difficulty": "Hard",
          "priority": "Must Solve"
        },
        {
          "id": "day-47-active-6",
          "dayNumber": 47,
          "dateIso": "2027-01-26",
          "dateDisplay": "26 Jan 2027",
          "topic": "Mixed interview patterns: graph, tree and DP review",
          "track": "active-solve",
          "order": 6,
          "title": "Coin Change - review",
          "canonicalTitle": "Coin Change",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-47-active-7",
          "dayNumber": 47,
          "dateIso": "2027-01-26",
          "dateDisplay": "26 Jan 2027",
          "topic": "Mixed interview patterns: graph, tree and DP review",
          "track": "active-solve",
          "order": 7,
          "title": "Longest Increasing Subsequence - review",
          "canonicalTitle": "Longest Increasing Subsequence",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Should Solve"
        },
        {
          "id": "day-47-active-8",
          "dayNumber": 47,
          "dateIso": "2027-01-26",
          "dateDisplay": "26 Jan 2027",
          "topic": "Mixed interview patterns: graph, tree and DP review",
          "track": "active-solve",
          "order": 8,
          "title": "Edit Distance - review",
          "canonicalTitle": "Edit Distance",
          "isReviewOrVariant": true,
          "difficulty": "Hard",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-47-approach-1",
          "dayNumber": 47,
          "dateIso": "2027-01-26",
          "dateDisplay": "26 Jan 2027",
          "topic": "Mixed interview patterns: graph, tree and DP review",
          "track": "approach-based",
          "order": 1,
          "title": "All Nodes Distance K in Binary Tree - review",
          "canonicalTitle": "All Nodes Distance K in Binary Tree",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-47-approach-2",
          "dayNumber": 47,
          "dateIso": "2027-01-26",
          "dateDisplay": "26 Jan 2027",
          "topic": "Mixed interview patterns: graph, tree and DP review",
          "track": "approach-based",
          "order": 2,
          "title": "Minimum Height Trees - review",
          "canonicalTitle": "Minimum Height Trees",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-47-approach-3",
          "dayNumber": 47,
          "dateIso": "2027-01-26",
          "dateDisplay": "26 Jan 2027",
          "topic": "Mixed interview patterns: graph, tree and DP review",
          "track": "approach-based",
          "order": 3,
          "title": "Accounts Merge - review",
          "canonicalTitle": "Accounts Merge",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-47-approach-4",
          "dayNumber": 47,
          "dateIso": "2027-01-26",
          "dateDisplay": "26 Jan 2027",
          "topic": "Mixed interview patterns: graph, tree and DP review",
          "track": "approach-based",
          "order": 4,
          "title": "Cheapest Flights Within K Stops - review",
          "canonicalTitle": "Cheapest Flights Within K Stops",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-47-approach-5",
          "dayNumber": 47,
          "dateIso": "2027-01-26",
          "dateDisplay": "26 Jan 2027",
          "topic": "Mixed interview patterns: graph, tree and DP review",
          "track": "approach-based",
          "order": 5,
          "title": "Burst Balloons - review",
          "canonicalTitle": "Burst Balloons",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-47-approach-6",
          "dayNumber": 47,
          "dateIso": "2027-01-26",
          "dateDisplay": "26 Jan 2027",
          "topic": "Mixed interview patterns: graph, tree and DP review",
          "track": "approach-based",
          "order": 6,
          "title": "Regular Expression Matching - review",
          "canonicalTitle": "Regular Expression Matching",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-47-approach-7",
          "dayNumber": 47,
          "dateIso": "2027-01-26",
          "dateDisplay": "26 Jan 2027",
          "topic": "Mixed interview patterns: graph, tree and DP review",
          "track": "approach-based",
          "order": 7,
          "title": "N-Queens - review",
          "canonicalTitle": "N-Queens",
          "isReviewOrVariant": true,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-47-approach-8",
          "dayNumber": 47,
          "dateIso": "2027-01-26",
          "dateDisplay": "26 Jan 2027",
          "topic": "Mixed interview patterns: graph, tree and DP review",
          "track": "approach-based",
          "order": 8,
          "title": "Word Search II - review",
          "canonicalTitle": "Word Search II",
          "isReviewOrVariant": true,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d47-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d47-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d47-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d47-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d47-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d47-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 48,
    "dateIso": "2027-01-27",
    "dateDisplay": "27 Jan 2027",
    "weekday": "Wednesday",
    "fullDateDisplay": "27 January 2027",
    "topic": "Timed assessment and weak-area repair",
    "subtopics": [
      "Timed assessment and weak-area repair",
      "Active Solve (8)",
      "Approach-Based (8)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for timed assessment and weak-area repair.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-48-active-1",
          "dayNumber": 48,
          "dateIso": "2027-01-27",
          "dateDisplay": "27 Jan 2027",
          "topic": "Timed assessment and weak-area repair",
          "track": "active-solve",
          "order": 1,
          "title": "Two Sum - timed redo",
          "canonicalTitle": "Two Sum",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-48-active-2",
          "dayNumber": 48,
          "dateIso": "2027-01-27",
          "dateDisplay": "27 Jan 2027",
          "topic": "Timed assessment and weak-area repair",
          "track": "active-solve",
          "order": 2,
          "title": "3Sum - timed redo",
          "canonicalTitle": "3Sum",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-48-active-3",
          "dayNumber": 48,
          "dateIso": "2027-01-27",
          "dateDisplay": "27 Jan 2027",
          "topic": "Timed assessment and weak-area repair",
          "track": "active-solve",
          "order": 3,
          "title": "Longest Substring Without Repeating Characters - timed redo",
          "canonicalTitle": "Longest Substring Without Repeating Characters",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-48-active-4",
          "dayNumber": 48,
          "dateIso": "2027-01-27",
          "dateDisplay": "27 Jan 2027",
          "topic": "Timed assessment and weak-area repair",
          "track": "active-solve",
          "order": 4,
          "title": "Search in Rotated Sorted Array - timed redo",
          "canonicalTitle": "Search in Rotated Sorted Array",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-48-active-5",
          "dayNumber": 48,
          "dateIso": "2027-01-27",
          "dateDisplay": "27 Jan 2027",
          "topic": "Timed assessment and weak-area repair",
          "track": "active-solve",
          "order": 5,
          "title": "Reverse Linked List - timed redo",
          "canonicalTitle": "Reverse Linked List",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-48-active-6",
          "dayNumber": 48,
          "dateIso": "2027-01-27",
          "dateDisplay": "27 Jan 2027",
          "topic": "Timed assessment and weak-area repair",
          "track": "active-solve",
          "order": 6,
          "title": "Daily Temperatures - timed redo",
          "canonicalTitle": "Daily Temperatures",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-48-active-7",
          "dayNumber": 48,
          "dateIso": "2027-01-27",
          "dateDisplay": "27 Jan 2027",
          "topic": "Timed assessment and weak-area repair",
          "track": "active-solve",
          "order": 7,
          "title": "Number of Islands - timed redo",
          "canonicalTitle": "Number of Islands",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Should Solve"
        },
        {
          "id": "day-48-active-8",
          "dayNumber": 48,
          "dateIso": "2027-01-27",
          "dateDisplay": "27 Jan 2027",
          "topic": "Timed assessment and weak-area repair",
          "track": "active-solve",
          "order": 8,
          "title": "House Robber - timed redo",
          "canonicalTitle": "House Robber",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-48-approach-1",
          "dayNumber": 48,
          "dateIso": "2027-01-27",
          "dateDisplay": "27 Jan 2027",
          "topic": "Timed assessment and weak-area repair",
          "track": "approach-based",
          "order": 1,
          "title": "Product of Array Except Self - explain without code",
          "canonicalTitle": "Product of Array Except Self",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-48-approach-2",
          "dayNumber": 48,
          "dateIso": "2027-01-27",
          "dateDisplay": "27 Jan 2027",
          "topic": "Timed assessment and weak-area repair",
          "track": "approach-based",
          "order": 2,
          "title": "Merge Intervals - explain invariant",
          "canonicalTitle": "Merge Intervals",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-48-approach-3",
          "dayNumber": 48,
          "dateIso": "2027-01-27",
          "dateDisplay": "27 Jan 2027",
          "topic": "Timed assessment and weak-area repair",
          "track": "approach-based",
          "order": 3,
          "title": "Kth Largest Element in an Array - compare heap/quickselect",
          "canonicalTitle": "Kth Largest Element in an Array",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-48-approach-4",
          "dayNumber": 48,
          "dateIso": "2027-01-27",
          "dateDisplay": "27 Jan 2027",
          "topic": "Timed assessment and weak-area repair",
          "track": "approach-based",
          "order": 4,
          "title": "Lowest Common Ancestor of a Binary Tree - explain recursion",
          "canonicalTitle": "Lowest Common Ancestor of a Binary Tree",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-48-approach-5",
          "dayNumber": 48,
          "dateIso": "2027-01-27",
          "dateDisplay": "27 Jan 2027",
          "topic": "Timed assessment and weak-area repair",
          "track": "approach-based",
          "order": 5,
          "title": "Course Schedule - explain cycle detection",
          "canonicalTitle": "Course Schedule",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-48-approach-6",
          "dayNumber": 48,
          "dateIso": "2027-01-27",
          "dateDisplay": "27 Jan 2027",
          "topic": "Timed assessment and weak-area repair",
          "track": "approach-based",
          "order": 6,
          "title": "Coin Change - explain state and transition",
          "canonicalTitle": "Coin Change",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-48-approach-7",
          "dayNumber": 48,
          "dateIso": "2027-01-27",
          "dateDisplay": "27 Jan 2027",
          "topic": "Timed assessment and weak-area repair",
          "track": "approach-based",
          "order": 7,
          "title": "Longest Common Subsequence - derive recurrence",
          "canonicalTitle": "Longest Common Subsequence",
          "isReviewOrVariant": true,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        },
        {
          "id": "day-48-approach-8",
          "dayNumber": 48,
          "dateIso": "2027-01-27",
          "dateDisplay": "27 Jan 2027",
          "topic": "Timed assessment and weak-area repair",
          "track": "approach-based",
          "order": 8,
          "title": "LRU Cache - explain O(1) design",
          "canonicalTitle": "LRU Cache",
          "isReviewOrVariant": true,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d48-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d48-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d48-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d48-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d48-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d48-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 49,
    "dateIso": "2027-01-28",
    "dateDisplay": "28 Jan 2027",
    "weekday": "Thursday",
    "fullDateDisplay": "28 January 2027",
    "topic": "Final consolidation: interview simulation",
    "subtopics": [
      "Final consolidation: interview simulation",
      "Active Solve (7)",
      "Approach-Based (7)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for final consolidation: interview simulation.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-49-active-1",
          "dayNumber": 49,
          "dateIso": "2027-01-28",
          "dateDisplay": "28 Jan 2027",
          "topic": "Final consolidation: interview simulation",
          "track": "active-solve",
          "order": 1,
          "title": "Product of Array Except Self - timed redo",
          "canonicalTitle": "Product of Array Except Self",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-49-active-2",
          "dayNumber": 49,
          "dateIso": "2027-01-28",
          "dateDisplay": "28 Jan 2027",
          "topic": "Final consolidation: interview simulation",
          "track": "active-solve",
          "order": 2,
          "title": "Group Anagrams - timed redo",
          "canonicalTitle": "Group Anagrams",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-49-active-3",
          "dayNumber": 49,
          "dateIso": "2027-01-28",
          "dateDisplay": "28 Jan 2027",
          "topic": "Final consolidation: interview simulation",
          "track": "active-solve",
          "order": 3,
          "title": "Find First and Last Position of Element in Sorted Array - timed redo",
          "canonicalTitle": "Find First and Last Position of Element in Sorted Array",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-49-active-4",
          "dayNumber": 49,
          "dateIso": "2027-01-28",
          "dateDisplay": "28 Jan 2027",
          "topic": "Final consolidation: interview simulation",
          "track": "active-solve",
          "order": 4,
          "title": "Remove Nth Node From End of List - timed redo",
          "canonicalTitle": "Remove Nth Node From End of List",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-49-active-5",
          "dayNumber": 49,
          "dateIso": "2027-01-28",
          "dateDisplay": "28 Jan 2027",
          "topic": "Final consolidation: interview simulation",
          "track": "active-solve",
          "order": 5,
          "title": "Diameter of Binary Tree - timed redo",
          "canonicalTitle": "Diameter of Binary Tree",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-49-active-6",
          "dayNumber": 49,
          "dateIso": "2027-01-28",
          "dateDisplay": "28 Jan 2027",
          "topic": "Final consolidation: interview simulation",
          "track": "active-solve",
          "order": 6,
          "title": "Number of Islands - timed redo",
          "canonicalTitle": "Number of Islands",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-49-active-7",
          "dayNumber": 49,
          "dateIso": "2027-01-28",
          "dateDisplay": "28 Jan 2027",
          "topic": "Final consolidation: interview simulation",
          "track": "active-solve",
          "order": 7,
          "title": "Longest Increasing Subsequence - timed redo",
          "canonicalTitle": "Longest Increasing Subsequence",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-49-approach-1",
          "dayNumber": 49,
          "dateIso": "2027-01-28",
          "dateDisplay": "28 Jan 2027",
          "topic": "Final consolidation: interview simulation",
          "track": "approach-based",
          "order": 1,
          "title": "First Missing Positive - derive and dry-run",
          "canonicalTitle": "First Missing Positive",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-49-approach-2",
          "dayNumber": 49,
          "dateIso": "2027-01-28",
          "dateDisplay": "28 Jan 2027",
          "topic": "Final consolidation: interview simulation",
          "track": "approach-based",
          "order": 2,
          "title": "Kth Largest Element in an Array - compare heap and quickselect",
          "canonicalTitle": "Kth Largest Element in an Array",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-49-approach-3",
          "dayNumber": 49,
          "dateIso": "2027-01-28",
          "dateDisplay": "28 Jan 2027",
          "topic": "Final consolidation: interview simulation",
          "track": "approach-based",
          "order": 3,
          "title": "Lowest Common Ancestor of a Binary Tree - derive recursion",
          "canonicalTitle": "Lowest Common Ancestor of a Binary Tree",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-49-approach-4",
          "dayNumber": 49,
          "dateIso": "2027-01-28",
          "dateDisplay": "28 Jan 2027",
          "topic": "Final consolidation: interview simulation",
          "track": "approach-based",
          "order": 4,
          "title": "Course Schedule - derive cycle detection",
          "canonicalTitle": "Course Schedule",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-49-approach-5",
          "dayNumber": 49,
          "dateIso": "2027-01-28",
          "dateDisplay": "28 Jan 2027",
          "topic": "Final consolidation: interview simulation",
          "track": "approach-based",
          "order": 5,
          "title": "Coin Change - derive state and transition",
          "canonicalTitle": "Coin Change",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-49-approach-6",
          "dayNumber": 49,
          "dateIso": "2027-01-28",
          "dateDisplay": "28 Jan 2027",
          "topic": "Final consolidation: interview simulation",
          "track": "approach-based",
          "order": 6,
          "title": "Longest Common Subsequence - derive recurrence",
          "canonicalTitle": "Longest Common Subsequence",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-49-approach-7",
          "dayNumber": 49,
          "dateIso": "2027-01-28",
          "dateDisplay": "28 Jan 2027",
          "topic": "Final consolidation: interview simulation",
          "track": "approach-based",
          "order": 7,
          "title": "LRU Cache - explain O(1) design",
          "canonicalTitle": "LRU Cache",
          "isReviewOrVariant": true,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d49-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d49-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d49-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d49-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d49-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d49-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  },
  {
    "dayNumber": 50,
    "dateIso": "2027-01-29",
    "dateDisplay": "29 Jan 2027",
    "weekday": "Friday",
    "fullDateDisplay": "29 January 2027",
    "topic": "Final mock interviews and correction day",
    "subtopics": [
      "Final mock interviews and correction day",
      "Active Solve (7)",
      "Approach-Based (7)"
    ],
    "type": "dsa",
    "dsa": {
      "conceptsToMaster": [
        "Understand the brute-force baseline and why it is inefficient for final mock interviews and correction day.",
        "Identify the key invariant/state and explain why the optimized approach is correct.",
        "Know the Java implementation choices, including arrays/collections and their operation costs.",
        "State time and auxiliary-space complexity; test boundary cases before submission."
      ],
      "activeSolve": [
        {
          "id": "day-50-active-1",
          "dayNumber": 50,
          "dateIso": "2027-01-29",
          "dateDisplay": "29 Jan 2027",
          "topic": "Final mock interviews and correction day",
          "track": "active-solve",
          "order": 1,
          "title": "Two Sum - timed redo",
          "canonicalTitle": "Two Sum",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Need to Solve"
        },
        {
          "id": "day-50-active-2",
          "dayNumber": 50,
          "dateIso": "2027-01-29",
          "dateDisplay": "29 Jan 2027",
          "topic": "Final mock interviews and correction day",
          "track": "active-solve",
          "order": 2,
          "title": "Merge Intervals - timed redo",
          "canonicalTitle": "Merge Intervals",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-50-active-3",
          "dayNumber": 50,
          "dateIso": "2027-01-29",
          "dateDisplay": "29 Jan 2027",
          "topic": "Final mock interviews and correction day",
          "track": "active-solve",
          "order": 3,
          "title": "Kth Largest Element in an Array - timed redo",
          "canonicalTitle": "Kth Largest Element in an Array",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-50-active-4",
          "dayNumber": 50,
          "dateIso": "2027-01-29",
          "dateDisplay": "29 Jan 2027",
          "topic": "Final mock interviews and correction day",
          "track": "active-solve",
          "order": 4,
          "title": "Lowest Common Ancestor of a Binary Tree - timed redo",
          "canonicalTitle": "Lowest Common Ancestor of a Binary Tree",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Must Solve"
        },
        {
          "id": "day-50-active-5",
          "dayNumber": 50,
          "dateIso": "2027-01-29",
          "dateDisplay": "29 Jan 2027",
          "topic": "Final mock interviews and correction day",
          "track": "active-solve",
          "order": 5,
          "title": "Course Schedule - timed redo",
          "canonicalTitle": "Course Schedule",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Must Solve"
        },
        {
          "id": "day-50-active-6",
          "dayNumber": 50,
          "dateIso": "2027-01-29",
          "dateDisplay": "29 Jan 2027",
          "topic": "Final mock interviews and correction day",
          "track": "active-solve",
          "order": 6,
          "title": "Coin Change - timed redo",
          "canonicalTitle": "Coin Change",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Need to Solve"
        },
        {
          "id": "day-50-active-7",
          "dayNumber": 50,
          "dateIso": "2027-01-29",
          "dateDisplay": "29 Jan 2027",
          "topic": "Final mock interviews and correction day",
          "track": "active-solve",
          "order": 7,
          "title": "Longest Common Subsequence - timed redo",
          "canonicalTitle": "Longest Common Subsequence",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Should Solve"
        }
      ],
      "approachBased": [
        {
          "id": "day-50-approach-1",
          "dayNumber": 50,
          "dateIso": "2027-01-29",
          "dateDisplay": "29 Jan 2027",
          "topic": "Final mock interviews and correction day",
          "track": "approach-based",
          "order": 1,
          "title": "Minimum Window Substring - explain invariant",
          "canonicalTitle": "Minimum Window Substring",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-50-approach-2",
          "dayNumber": 50,
          "dateIso": "2027-01-29",
          "dateDisplay": "29 Jan 2027",
          "topic": "Final mock interviews and correction day",
          "track": "approach-based",
          "order": 2,
          "title": "Find Median from Data Stream - explain two heaps",
          "canonicalTitle": "Find Median from Data Stream",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-50-approach-3",
          "dayNumber": 50,
          "dateIso": "2027-01-29",
          "dateDisplay": "29 Jan 2027",
          "topic": "Final mock interviews and correction day",
          "track": "approach-based",
          "order": 3,
          "title": "Word Ladder - explain BFS shortest path",
          "canonicalTitle": "Word Ladder",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Know",
          "expectedOutput": "Recognize the pattern and explain the key idea."
        },
        {
          "id": "day-50-approach-4",
          "dayNumber": 50,
          "dateIso": "2027-01-29",
          "dateDisplay": "29 Jan 2027",
          "topic": "Final mock interviews and correction day",
          "track": "approach-based",
          "order": 4,
          "title": "Edit Distance - derive 2D DP",
          "canonicalTitle": "Edit Distance",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-50-approach-5",
          "dayNumber": 50,
          "dateIso": "2027-01-29",
          "dateDisplay": "29 Jan 2027",
          "topic": "Final mock interviews and correction day",
          "track": "approach-based",
          "order": 5,
          "title": "Trapping Rain Water - compare two pointers and stack",
          "canonicalTitle": "Trapping Rain Water",
          "isReviewOrVariant": true,
          "difficulty": "Easy",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-50-approach-6",
          "dayNumber": 50,
          "dateIso": "2027-01-29",
          "dateDisplay": "29 Jan 2027",
          "topic": "Final mock interviews and correction day",
          "track": "approach-based",
          "order": 6,
          "title": "Search in Rotated Sorted Array - explain binary-search invariant",
          "canonicalTitle": "Search in Rotated Sorted Array",
          "isReviewOrVariant": true,
          "difficulty": "Medium",
          "priority": "Good to Solve",
          "expectedOutput": "Write pseudocode, dry-run one case and state complexity."
        },
        {
          "id": "day-50-approach-7",
          "dayNumber": 50,
          "dateIso": "2027-01-29",
          "dateDisplay": "29 Jan 2027",
          "topic": "Final mock interviews and correction day",
          "track": "approach-based",
          "order": 7,
          "title": "Serialize and Deserialize Binary Tree - explain encoding",
          "canonicalTitle": "Serialize and Deserialize Binary Tree",
          "isReviewOrVariant": true,
          "difficulty": "Hard",
          "priority": "Stretch",
          "expectedOutput": "Derive optimized approach, correctness argument, complexity and edge cases."
        }
      ],
      "dailyChecklist": [
        {
          "id": "d50-chk-1",
          "text": "Read/derive the pattern before looking at solutions."
        },
        {
          "id": "d50-chk-2",
          "text": "Complete all Must Solve problems independently or redo them after a hint."
        },
        {
          "id": "d50-chk-3",
          "text": "Attempt Need to Solve problems; record unresolved ones for the next revision block."
        },
        {
          "id": "d50-chk-4",
          "text": "Complete Should Solve only after the core problems are secure."
        },
        {
          "id": "d50-chk-5",
          "text": "For every Approach-Based item, write the pattern, invariant/state, complexity and one dry run."
        },
        {
          "id": "d50-chk-6",
          "text": "Add mistakes to the error log and revisit them the next morning."
        }
      ]
    }
  }
];

export const ALL_PROBLEM_ASSIGNMENTS: ProblemAssignment[] = ROADMAP_DAYS.flatMap(
  (day) => (day.dsa ? [...day.dsa.activeSolve, ...day.dsa.approachBased] : [])
);
