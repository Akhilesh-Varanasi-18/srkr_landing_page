// =========================================================================
// ToriiMinds x SRKR — Programs & Course Syllabus Data
// Structured curriculum with concise, high-impact statements for optimal UI readability.
// =========================================================================

// Shared "Roadmap" pipeline — used by the Bamboo Coder and SkillUp Coder tracks.
// Each node is an achievement badge that keeps its own brand colours; our palette
// lives in the frame / connectors / tags around it. Ordered as a learning arc —
// certify → practice platforms → compete → collaborate → interview — so it reads
// as "start the course → finish placement-ready". `tags` float beside each node;
// the final node is flagged as the destination.
//
// The first two nodes differ per track by language: Bamboo Coder (1st year) works
// in C, SkillUp Coder (2nd year) in C++, so each gets its own CISCO certificate
// and its own HackerRank 5-star badge. Everything from CodeChef onward is shared,
// so `buildRoadmap(cert, hackerRank)` stamps the right pair on the front.
//
// Most badges are square (1254x1254) and fill the figure with `cover`. The
// HackerRank ones are portrait (~385x418), so they carry `fit: 'contain'` — the
// figure letterboxes them on white instead of cropping the badge edges off. See
// `.srkr-journey-figure.is-contain`.
//
// `github_logo_square.png` is derived from the supplied GitHub-logo.png, which is
// a 3840x2160 (16:9) export whose artwork is only 2335x2095 of that canvas — the
// rest is transparent padding. Dropped in as-is it rendered at roughly half the
// visual weight of its neighbours, so it was trimmed and re-centred on a 1254x1254
// white square to match the rest of the set. Regenerate with `trim()` + `extend`
// if the source logo is ever replaced.
//
// `codechef_logo_square.png` / `leetcode_logo_square.png` replace the earlier
// codechef.jpeg / leetcode.jpeg screenshots with the real brand marks. Their
// sources ("codechef logo.png" / "leetcode logo.png", kept beside them) were
// exported with the transparency checkerboard flattened into the pixels — the
// alpha channel is opaque everywhere and the background is a 20px tile grid of
// #FFF / #F0F0F0, so dropping them in would have shown a grey chequer behind
// each logo. They were rebuilt by flood-filling that grid to white inwards from
// the border (border-connected only, so the cream chef hat and its highlights
// survive), trimming to the ink, then centring it at the same ~83% occupancy
// github_logo_square.png uses. Being square, they need no `fit: 'contain'`.
const JOURNEY_DIR = '/assets/images/srkr/project-images/course_journey_roadmap';

const CISCO_C_CERT = {
    image: `${JOURNEY_DIR}/Cisco_C_Essentials.png`,
    label: 'CISCO — C Essentials 1',
    caption: 'Verified certification',
    tags: ['Course Completion from CISCO']
};

const CISCO_CPP_CERT = {
    image: `${JOURNEY_DIR}/cisco_cpp_image.png`,
    label: 'CISCO — C++ Essentials 1',
    caption: 'Verified certification',
    tags: ['Course Completion from CISCO']
};

const HACKERRANK_C_BADGE = {
    image: `${JOURNEY_DIR}/HR_C_5star_badge.jpeg`,
    fit: 'contain',
    label: 'HackerRank — C (5 Star)',
    caption: 'Topic-wise mastery',
    tags: ['5-Star C Badge', 'Problem-Solving Practice', 'Topic-Wise Problem Solving', 'Mixed-Concept Problem Solving']
};

const HACKERRANK_CPP_BADGE = {
    image: `${JOURNEY_DIR}/HR_Cpp_5star_Badge.jpeg`,
    fit: 'contain',
    label: 'HackerRank — C++ (5 Star)',
    caption: 'Topic-wise mastery',
    tags: ['5-Star C++ Badge', 'Problem-Solving Practice', 'Topic-Wise Problem Solving', 'Mixed-Concept Problem Solving']
};

const SHARED_ROADMAP = [
    {
        image: `${JOURNEY_DIR}/codechef_logo_square.png`,
        label: 'CodeChef',
        caption: 'Contest problem solving',
        tags: ['CodeChef Problem Solving', 'CodeChef Contest Participation']
    },
    {
        image: `${JOURNEY_DIR}/leetcode_logo_square.png`,
        label: 'LeetCode',
        caption: 'Core problem solving',
        tags: ['LeetCode Problem Solving', 'LeetCode Contest Participation']
    },
    {
        image: `${JOURNEY_DIR}/monthly_coding_contest.jpeg`,
        label: 'Monthly Coding Contest',
        caption: 'Compete & win',
        tags: ['Monthly Coding Contest', 'Post-Contest Upsolving', 'Prizes for Winners']
    },
    {
        image: `${JOURNEY_DIR}/github_logo_square.png`,
        label: 'GitHub',
        caption: 'Store & manage your projects',
        tags: ['Git Version Control']
    },
    {
        image: `${JOURNEY_DIR}/Course_Completion_From_ToriiMinds.png`,
        label: 'ToriiMinds — Course Completion',
        caption: 'Program certificate',
        tags: ['Course Completion from ToriiMinds']
    },
    {
        image: `${JOURNEY_DIR}/Interivew_Prep.png`,
        label: 'Interview Preparation',
        caption: 'Job-ready',
        tags: ['Company Interview Questions', 'Pattern Breakdown'],
        destination: true
    }
];

const buildRoadmap = (cert, hackerRank) => [cert, hackerRank, ...SHARED_ROADMAP];

const BAMBOO_ROADMAP = buildRoadmap(CISCO_C_CERT, HACKERRANK_C_BADGE);
const SKILLUP_ROADMAP = buildRoadmap(CISCO_CPP_CERT, HACKERRANK_CPP_BADGE);

// Moon Coder's specialty — "Contest Upsolving". Instead of the certificate
// pipeline above, this track runs a standing weekly contest timeline: CodeChef
// on Monday and Wednesday, LeetCode's Biweekly on Saturday (every other week)
// and its Weekly on Sunday, with the days between kept for upsolving the
// problems that got away. Four such weeks lead into the month-end ToriiMinds
// Monthly Coding Contest. Rendered by ContestRoadmap in program-detail-modal.jsx:
// a seven-column strip on desktop, a vertical timeline on narrow screens.
//
//   day       Mon … Sun label; `upsolve: true` marks a quiet (practice) day
//   cadence   'weekly' | 'biweekly' — the finale is 'monthly'
//   platform  key into `logos`; the brand marks are the same square PNGs the
//             roadmap uses, plus the Torii mark for the house contest.
const MOON_CONTEST = {
    logos: {
        codechef: `${JOURNEY_DIR}/codechef_logo_square.png`,
        leetcode: `${JOURNEY_DIR}/leetcode_logo_square.png`,
        torii: '/assets/images/srkr/project-images/torii-mark.svg'
    },
    week: [
        { day: 'Mon', dayName: 'Monday', platform: 'codechef', brand: 'CodeChef', title: 'CodeChef Coding Contest', cadence: 'weekly' },
        { day: 'Tue', dayName: 'Tuesday', upsolve: true },
        { day: 'Wed', dayName: 'Wednesday', platform: 'codechef', brand: 'CodeChef', title: 'CodeChef Coding Contest', cadence: 'weekly' },
        { day: 'Thu', dayName: 'Thursday', upsolve: true },
        { day: 'Fri', dayName: 'Friday', upsolve: true },
        { day: 'Sat', dayName: 'Saturday', platform: 'leetcode', brand: 'LeetCode', title: 'LeetCode Biweekly Contest', cadence: 'biweekly' },
        { day: 'Sun', dayName: 'Sunday', platform: 'leetcode', brand: 'LeetCode', title: 'LeetCode Weekly Contest', cadence: 'weekly' }
    ],
    finale: {
        platform: 'torii',
        brand: 'ToriiMinds',
        title: 'Monthly Coding Contest',
        cadence: 'monthly',
        note: 'Four weeks of contests build up to one full-length contest set by ToriiMinds — the month’s scoreboard, upsolved together afterwards.',
        tags: ['Monthly Coding Contest', 'Post-Contest Upsolving', 'Prizes for Winners']
    }
};

export const programsData = [
    {
        id: 'bamboo',
        icon: '🎋',
        name: 'Bamboo Coder',
        year: '1st Year',
        banner: '/assets/images/srkr/project-images/Torii_Program_banners/Bamboo_Coder.png',
        tagline: 'Coding Foundation from Scratch',
        description: 'Build your programming foundation with core computer science principles, problem-solving mindset, and hands-on coding in C.',
        badge: 'Foundation Track',
        themeColor: 'var(--srkr-primary)',
        accentBg: 'var(--srkr-bg-coral-tint)',
        // Batch 2 of the 1st-year (2030) intake ran 2026-11-28 → 2026-12-03 and is
        // now closed — the card carries the red badge and loses its Register CTA.
        // Flip back to `registrationsOpen: true` to reopen (restoring the label
        // line below, renamed to the new intake), together with the matching
        // `open` flag in lib/registration-schema.js, which is what the form and
        // the API actually enforce. `registrationKey` is the REGISTRATION_PROGRAMS
        // key the form opens on.
        registrationsClosed: true,
        // registrationsOpenLabel: 'Batch 2 registrations are open now',
        registrationKey: 'bamboo',
        courses: [
            {
                id: 'bamboo-c',
                title: 'C Programming & Logic Building',
                level: 'Beginner to Intermediate',
                // prerequisites: 'None — Designed for B.Tech 1st Year Students', // hidden: no real prerequisite to show for this course
                overview: 'Master foundational computer science concepts, memory layout, pointer arithmetic, structures, arrays, strings and pointer-driven C programs.',
                outcomes: [
                    'Write, debug, and compile clean, modular C programs independently',
                    'Apply control structures, loops, and functions to solve logical and aptitude problems',
                    'Work confidently with 1D/2D arrays, strings, pointer arithmetic, and dynamic memory',
                    'Use structures and arrays of structures to model real-world data',
                    'Solve arithmetic, digit, array, string and pointer problems with confidence'
                ],
                modules: [
                    {
                        moduleNumber: 'Module 1',
                        title: 'Programming Fundamentals',
                        topics: [
                            'Installing C Compiler & IDE Setup',
                            'Basic Structure of a C Program',
                            'Variables & Data Types',
                            'Input & Output',
                            'Operators',
                            'Problem Solving on Arithmetic'
                        ]
                    },
                    {
                        moduleNumber: 'Module 2',
                        title: 'Conditional Statements',
                        topics: [
                            'If Statement',
                            'If-Else & Else-If Ladder',
                            'Nested If',
                            'Switch Case',
                            'Problem Solving on Conditional Statements'
                        ]
                    },
                    {
                        moduleNumber: 'Module 3',
                        title: 'Loops & Number Problems',
                        topics: [
                            'For Loop',
                            'While & Do-While Loop',
                            'Nested Loops',
                            'Digit Problems',
                            'Prime Numbers',
                            'Factors, GCD & LCM',
                            'Problem Solving on Digits & Numbers'
                        ]
                    },
                    {
                        moduleNumber: 'Module 4',
                        title: 'Functions & Recursion',
                        topics: [
                            'Introduction to Functions',
                            'Writing Basic Functions',
                            'Parameters & Return Values',
                            'Recursion',
                            'Problem Solving on Functions & Recursion'
                        ]
                    },
                    {
                        moduleNumber: 'Module 5',
                        title: 'Arrays',
                        topics: [
                            'Introduction to Arrays',
                            'Array Input, Output & Traversal',
                            'Searching & Sorting',
                            'Problem Solving on Arrays'
                        ]
                    },
                    {
                        moduleNumber: 'Module 6',
                        title: '2D Arrays',
                        topics: [
                            'Introduction to 2D Arrays',
                            'Matrix Input & Output',
                            'Matrix Operations',
                            'Problem Solving on 2D Arrays'
                        ]
                    },
                    {
                        moduleNumber: 'Module 7',
                        title: 'Strings',
                        topics: [
                            'Introduction to Strings',
                            'String Input & Output',
                            'String Functions',
                            'Problem Solving on Strings'
                        ]
                    },
                    {
                        moduleNumber: 'Module 8',
                        title: 'Pointers',
                        topics: [
                            'Introduction to Pointers',
                            'Call by Value & Call by Reference',
                            'Pointers with Arrays & Strings',
                            'Dynamic Memory Allocation',
                            'Problem Solving on Pointers'
                        ]
                    },
                    {
                        moduleNumber: 'Module 9',
                        title: 'Structures',
                        topics: [
                            'Introduction to Structures',
                            'Array of Structures',
                            'Pointers to Structures',
                            'Problem Solving on Structures'
                        ]
                    }
                ],
                journey: BAMBOO_ROADMAP
            }
        ]
    },
    {
        id: 'skillup',
        icon: '📈',
        name: 'SkillUp Coder',
        year: '2nd Year',
        banner: '/assets/images/srkr/project-images/Torii_Program_banners/Skill_up_coder.png',
        tagline: 'Core Data Structures & Applied Algorithms',
        description: 'Level up with fundamental data structures, algorithm optimization, and interview-standard problem solving.',
        badge: 'Core Engineering Track',
        themeColor: 'var(--srkr-secondary)',
        accentBg: 'var(--srkr-bg-warm-tint)',
        registrationsClosed: true, // 2nd-year (2029) registrations closed — shows a badge on the card
        courses: [
            /* ==================================================================
               ARCHIVED — previous SkillUp 'DSA' & 'Problem Solving' syllabus.
               Preserved for rollback. If the new syllabus is not a good fit,
               revert by replacing the single merged skillup course below with these
               two archived course objects (and remove this comment wrapper).
               ================================================================== */
            /*
            {
                id: 'skillup-dsa',
                title: 'Data Structures & Algorithms (DSA)',
                code: 'SKL-201',
                duration: '80 Hours (11 Core Modules)',
                level: '',
                prerequisites: 'C / C++ or Java Fundamentals',
                overview: 'Comprehensive core DSA curriculum covering Big-O analysis, linear structures, trees, heaps, graphs, greedy methods, and foundational dynamic programming.',
                outcomes: [
                    'Analyze time and space complexity with Big-O notation',
                    'Implement Linked Lists, Stacks, Queues, Trees, and Graphs from scratch',
                    'Solve standard problems using Two Pointers, Sliding Window, and Hashing',
                    'Master Tree traversals, BST operations, BFS/DFS Graph traversals',
                    'Apply Greedy strategies, Recursion, and 1D Dynamic Programming',
                    'Crack product company technical online assessments (OA)'
                ],
                modules: [
                    {
                        moduleNumber: 'Module 1',
                        title: 'Complexity Analysis & Asymptotic Basics',
                        duration: '6 Hours',
                        topics: [
                            'Big-O, Big-Theta & Big-Omega Notations',
                            'Analyzing Linear & Nested Loop Complexities',
                            'Auxiliary Space vs Space Complexity Analysis'
                        ]
                    },
                    {
                        moduleNumber: 'Module 2',
                        title: 'Arrays & Matrix Foundations',
                        duration: '8 Hours',
                        topics: [
                            '1D Arrays & Memory Layout',
                            '2D Arrays & Matrix Traversals',
                            'Prefix Sum Arrays & Subarray Sum Problems'
                        ]
                    },
                    {
                        moduleNumber: 'Module 3',
                        title: 'Sorting & Searching Algorithms',
                        duration: '8 Hours',
                        topics: [
                            'Linear Search & Binary Search Fundamentals',
                            'Bubble Sort, Selection Sort & Insertion Sort',
                            'Merge Sort & Quick Sort Algorithmic Foundations'
                        ]
                    },
                    {
                        moduleNumber: 'Module 4',
                        title: 'Strings & Hashing Techniques',
                        duration: '8 Hours',
                        topics: [
                            'String Manipulation, Substrings & Palindrome Checking',
                            'HashMap & HashSet Architecture',
                            'Frequency Counting & Target Pair Lookup Problems'
                        ]
                    },
                    {
                        moduleNumber: 'Module 5',
                        title: 'Linked Lists (Singly, Doubly & Circular)',
                        duration: '8 Hours',
                        topics: [
                            'Singly Linked List: Insertion, Deletion & Traversal',
                            'Doubly & Circular Linked List Operations',
                            'Floyd\'s Cycle Detection & In-Place List Reversal'
                        ]
                    },
                    {
                        moduleNumber: 'Module 6',
                        title: 'Stacks & Queues',
                        duration: '6 Hours',
                        topics: [
                            'Stack Implementation & Balanced Parentheses Problem',
                            'Queue & Circular Queue Implementation',
                            'Deque & Introduction to Monotonic Stack Concepts'
                        ]
                    },
                    {
                        moduleNumber: 'Module 7',
                        title: 'Two Pointers & Sliding Window',
                        duration: '6 Hours',
                        topics: [
                            'Two Pointers Technique (Opposite Ends & Same Direction)',
                            'Fixed-Size vs Variable-Size Sliding Window',
                            'Maximum Subarray & Substring Problem Solving'
                        ]
                    },
                    {
                        moduleNumber: 'Module 8',
                        title: 'Recursion & Basic Backtracking',
                        duration: '8 Hours',
                        topics: [
                            'Recursion State Trees & Call Stack Principles',
                            'Subsets & Permutations Generation',
                            'Introduction to Grid & Board Backtracking'
                        ]
                    },
                    {
                        moduleNumber: 'Module 9',
                        title: 'Trees & Binary Search Trees (BST)',
                        duration: '8 Hours',
                        topics: [
                            'Binary Tree Traversals (In-order, Pre-order, Post-order, Level-order)',
                            'Binary Search Trees: Search, Insert & Delete Operations',
                            'Tree Height, Diameter & Lowest Common Ancestor (LCA)'
                        ]
                    },
                    {
                        moduleNumber: 'Module 10',
                        title: 'Heaps & Graphs Fundamentals',
                        duration: '8 Hours',
                        topics: [
                            'Min-Heap & Max-Heap Basics & Priority Queues',
                            'Graph Representations (Adjacency Matrix & List)',
                            'Breadth-First Search (BFS) & Depth-First Search (DFS)'
                        ]
                    },
                    {
                        moduleNumber: 'Module 11',
                        title: 'Greedy Strategy & DP (Intro)',
                        duration: '6 Hours',
                        topics: [
                            'Greedy Choice Property & Classic Activity Selection',
                            'Memoization (Top-Down) vs Tabulation (Bottom-Up)',
                            '1D Dynamic Programming: Climbing Stairs & 0/1 Knapsack Intro'
                        ]
                    }
                ]
            },
            {
                id: 'skillup-problem-solving',
                title: 'Applied Problem Solving & Contest Training',
                code: 'SKL-202',
                duration: '50 Hours (4 Modules)',
                level: '',
                prerequisites: 'Core DSA Knowledge',
                overview: 'Targeted problem-solving bootcamp focused on pattern recognition, edge-case analysis, and speed on online coding platforms.',
                outcomes: [
                    'Recognize algorithmic patterns within 2 minutes of reading problem statements',
                    'Avoid Time Limit Exceeded (TLE) & Memory Limit Exceeded (MLE) traps',
                    'Implement space-optimized solutions in competitive contests',
                    'Compete in weekly coding contests with top percentile rankings'
                ],
                modules: [
                    {
                        moduleNumber: 'Module 1',
                        title: 'Arrays, Strings, Math & Hashing Patterns',
                        duration: '15 Hours',
                        topics: [
                            'Array Math & Frequency Counting with HashMaps',
                            'String Manipulations & Anagram Checking',
                            'Number Theory: GCD, Prime Sieve & Divisibility',
                            'Prefix Sum & Difference Array Optimizations'
                        ]
                    },
                    {
                        moduleNumber: 'Module 2',
                        title: 'Two Pointers & Sliding Window Mastery',
                        duration: '12 Hours',
                        topics: [
                            'Two Pointers (Opposite Ends & Fast-Slow)',
                            'Fixed-Size vs Variable-Size Sliding Window',
                            'Subarray Sum Problems & Target Sum Optimization',
                            'Merge Intervals & Meeting Rooms Pattern'
                        ]
                    },
                    {
                        moduleNumber: 'Module 3',
                        title: 'Binary Search, Sorting & Bitwise Tricks',
                        duration: '10 Hours',
                        topics: [
                            'Binary Search on Rotated & Infinite Arrays',
                            'Binary Search on Answer Space (Predicate Functions)',
                            'Custom Sorting & Comparator Logic',
                            'Bitmasking & Bitwise Operations for Quick Subsets'
                        ]
                    },
                    {
                        moduleNumber: 'Module 4',
                        title: 'Recursion, Backtracking & Contest Mock OAs',
                        duration: '13 Hours',
                        topics: [
                            'Subset & Permutation Generation',
                            'Matrix Path Finding & Board Backtracking',
                            'Timed 90-Minute Mock Online Assessments',
                            'Editorial Walkthroughs & Benchmark Analysis'
                        ]
                    }
                ]
            }
            */

            /* Single merged track — the former 'DSA' and 'Problem Solving'
               courses were combined into one 10-module curriculum (was 21
               modules across two courses) by pairing sibling topics and
               dropping duplicated ones. */
            {
                id: 'skillup-problem-solving-dsa',
                title: 'Problem Solving & DSA',
                level: '',
                prerequisites: 'Beginner Friendly — Basic Programming Syntax',
                overview: 'A single end-to-end track that starts from programming fundamentals and problem-solving basics and builds up to core data structures and algorithms — arrays, strings, searching, sorting, hashing, sets, two pointers, sliding window, recursion, stacks, queues, linked lists and binary trees.',
                outcomes: [
                    'Write clean programs using variables, operators, conditionals, loops & functions',
                    'Analyze time and space complexity with Big-O notation',
                    'Solve number system, digit, prime, factor, GCD & LCM problems',
                    'Manipulate arrays, matrices and strings with confidence',
                    'Apply searching, sorting, hashing, sets, two pointers and sliding window techniques',
                    'Implement stacks, queues and linked lists from scratch',
                    'Master recursion, backtracking and binary tree traversals'
                ],
                modules: [
                    {
                        moduleNumber: 'Module 1',
                        title: 'Programming Fundamentals & Basic Mathematics',
                        topics: [
                            'Variables & Data Types',
                            'Input & Output',
                            'Operators',
                            'Conditional Statements',
                            'Loops',
                            'Number System & Digit Problems',
                            'Factors, GCD & LCM'
                        ]
                    },
                    {
                        moduleNumber: 'Module 2',
                        title: 'Arrays & Matrices',
                        topics: [
                            'Array Basics & Traversal',
                            'Array Manipulation',
                            'Basic Mathematics with Arrays',
                            'Dynamic Arrays & Operations',
                            '2D Arrays & Matrices',
                            'Array-Based Problem Solving',
                            'Prime Numbers & Sieve of Eratosthenes'
                        ]
                    },
                    {
                        moduleNumber: 'Module 3',
                        title: 'Strings & Character Processing',
                        topics: [
                            'String Basics & Traversal',
                            'Character Operations',
                            'Character Frequency Problems',
                            'Palindrome & Anagram Problems',
                            'String-Based Problem Solving'
                        ]
                    },
                    {
                        moduleNumber: 'Module 4',
                        title: 'Functions & Complexity Analysis',
                        topics: [
                            'Writing Functions',
                            'Built-in Functions',
                            'Time & Space Complexity',
                            'Big-O Notation & Analysis of Solutions'
                        ]
                    },
                    {
                        moduleNumber: 'Module 5',
                        title: 'Searching & Sorting',
                        topics: [
                            'Linear Search',
                            'Binary Search',
                            'lower_bound & upper_bound',
                            'Search-Based Problems',
                            'Sorting-Based Problem Solving',
                            'Custom Sorting & Comparators'
                        ]
                    },
                    {
                        moduleNumber: 'Module 6',
                        title: 'Hashing, Maps & Sets',
                        topics: [
                            'Hashing Fundamentals',
                            'Hash Tables & Hash Maps',
                            'Key-Value Operations',
                            'Frequency & Counting Problems',
                            'Ordered & Unordered Sets',
                            'Set Operations',
                            'Hash & Set Based Problem Solving'
                        ]
                    },
                    {
                        moduleNumber: 'Module 7',
                        title: 'Two Pointers & Sliding Window',
                        topics: [
                            'Two Pointer Technique',
                            'Opposite & Same Direction Pointers',
                            'Fixed-Size Window',
                            'Variable-Size Window',
                            'Two Pointer & Sliding Window Problem Solving'
                        ]
                    },
                    {
                        moduleNumber: 'Module 8',
                        title: 'Recursion & Backtracking',
                        topics: [
                            'Recursion Fundamentals',
                            'Recursive Problem Solving',
                            'Recursion with Arrays & Strings',
                            'Backtracking Fundamentals',
                            'Backtracking Problem Solving'
                        ]
                    },
                    {
                        moduleNumber: 'Module 9',
                        title: 'Stacks & Queues',
                        topics: [
                            'Stack Fundamentals & Operations',
                            'Valid Parentheses & Expression Evaluation',
                            'Stack-Based Problem Solving',
                            'Queue Fundamentals & Operations',
                            'Circular Queue',
                            'Queue-Based Problem Solving'
                        ]
                    },
                    {
                        moduleNumber: 'Module 10',
                        title: 'Linked Lists & Binary Trees',
                        topics: [
                            'Linked List Fundamentals & Singly Linked List',
                            'Insertion, Deletion & Traversal',
                            'Linked List Problem Solving',
                            'Binary Tree Fundamentals & Terminology',
                            'Tree Representation',
                            'Preorder, Inorder & Postorder Traversals',
                            'Level Order Traversal',
                            'Binary Tree Problem Solving'
                        ]
                    }
                ],
                skillBuilding: {
                    title: 'Problem Solving & Skill Building',
                    items: [
                        'Monthly Coding Contest',
                        'OwlCoder Platform Access',
                        'LeetCode Problem Solving',
                        'LeetCode Contest Participation',
                        'CodeChef Problem Solving',
                        'CodeChef Contest Participation',
                        'Post-Contest Problem Solving (Upsolving)',
                        'HackerRank Programming Badge Completion',
                        'HackerRank Problem Solving Badge Completion',
                        'Topic-Wise Problem Solving',
                        'Mixed Concept Problem Solving'
                    ]
                },
                journey: SKILLUP_ROADMAP
            }
        ]
    },
    // =====================================================================
    // AI READY PROGRAM — PARKED 2026-12-28. DO NOT DELETE.
    //
    // Commented out, not removed: this track is coming back. It is the
    // AI-specialisation 3rd-year program (MERN + Generative AI, Flutter + AI,
    // AWS + Bedrock/GenAI, ServiceNow + Now Assist) and its card slot has been
    // handed to the Drive Ready Program below.
    //
    // Parked in three places, all three must be un-parked together:
    //   1. here (the program card + all four syllabi)
    //   2. components/srkr/courses.jsx  (its four "Courses We Offer" cards)
    //   3. components/srkr/who-we-are.jsx  (its slide in the story gallery)
    //
    // Deliberately NOT parked: lib/registration-schema.js still carries the
    // AIR-300 / 'AI Ready Engineers' intake (closed). It is stamped on the
    // records already in the database and the admin analytics tab, the Excel
    // export and PASSOUT_YEAR_PROGRAM_MAP all read it back — removing it would
    // break historical reporting, not just the landing page.
    //
    // To restore: delete the /* and */ fences below and the three lines of
    // `aiready` entries in the two components named above.
    // =====================================================================
    /*
    {
        id: 'aiready',
        icon: '🤖',
        name: 'AI Ready Program',
        year: '3rd Year',
        banner: '/assets/images/srkr/project-images/Torii_Program_banners/AI_ready_eng.png',
        tagline: 'Industry-Ready Technologies & AI Engineering',
        description: 'Comprehensive industry preparation featuring Full Stack Development, Flutter, Cloud, ServiceNow, and modern AI skills.',
        badge: 'Career & Industry Track',
        themeColor: 'var(--srkr-tertiary)',
        accentBg: 'var(--srkr-bg-warm-offwhite)',
        courses: [
            {
                id: 'aiready-fullstack',
                title: 'Full Stack Development + AI Integration',
                level: 'Beginner to Advanced',
                prerequisites: 'Basic Programming Fundamentals',
                overview: 'Master HTML5, CSS3, JavaScript, React.js, Node.js, Express, MongoDB, Generative AI API integrations, and cloud deployment.',
                outcomes: [
                    'Build responsive, accessible frontend user interfaces with HTML5, CSS3, and React.js',
                    'Develop secure RESTful backend APIs with Node.js, Express.js, and JWT authentication',
                    'Model and query scalable NoSQL databases with MongoDB Atlas and Mongoose',
                    'Integrate Generative AI APIs (Gemini, OpenAI, Claude) with streaming chat capabilities',
                    'Containerize applications with Docker and deploy to Vercel and AWS cloud infrastructure',
                    'Deliver an end-to-end production-ready AI-powered SaaS full-stack capstone project'
                ],
                modules: [
                    {
                        moduleNumber: 'Module 1',
                        title: 'Web Fundamentals: HTML5 & Modern CSS',
                        topics: [
                            'HTML5 Semantic Elements, Forms & Input Validations',
                            'CSS3 Box Model, Flexbox & CSS Grid Layouts',
                            'Responsive Web Design: Media Queries & Mobile-First Design',
                            'Mini-Project: Responsive Developer Portfolio Landing Page'
                        ]
                    },
                    {
                        moduleNumber: 'Module 2',
                        title: 'JavaScript Mastery & Async Programming',
                        topics: [
                            'JavaScript Core: Variables, Data Types, Operators, Control Flow & Loops',
                            'Functions, Arrow Functions & Array/Object Methods',
                            'DOM Manipulation, Events, Browser Storage & Debugging',
                            'Scope, Hoisting & Closures',
                            'Async JavaScript: Callbacks, Promises, Async/Await & Error Handling',
                            'Modern ES6+ Features, Modules & JSON',
                            'Consuming REST APIs with Fetch API, Axios & NPM Basics'
                        ]
                    },
                    {
                        moduleNumber: 'Module 3',
                        title: 'Frontend with React',
                        topics: [
                            'React Basics & JSX',
                            'Components, Props & State',
                            'React Hooks: useState & useEffect',
                            'Forms Handling & Client-Side Routing',
                            'REST API Integration in React',
                            'Styling Approaches in React'
                        ]
                    },
                    {
                        moduleNumber: 'Module 4',
                        title: 'Backend with Node & Express',
                        topics: [
                            'Node.js Architecture & Runtime',
                            'Express.js Framework Fundamentals',
                            'Routing & Middleware',
                            'Building REST APIs & CRUD Operations',
                            'JWT Authentication Basics',
                            'API Testing with Postman'
                        ]
                    },
                    {
                        moduleNumber: 'Module 5',
                        title: 'MongoDB & Full MERN Stack',
                        topics: [
                            'MongoDB Basics & Documents',
                            'Mongoose Schemas & Models',
                            'Database Integration',
                            'Full MERN Stack Flow',
                            'Authentication Flow',
                            'Deployment Basics'
                        ]
                    },
                    {
                        moduleNumber: 'Module 6',
                        title: 'Authentication, Authorization & Security',
                        topics: [
                            'Password Hashing & Salt Generation with bcrypt',
                            'JSON Web Tokens (JWT): Authentication & Token Verification',
                            'Role-Based Access Control (RBAC): Admin vs User Routes',
                            'Web Security: CORS'
                        ]
                    },
                    {
                        moduleNumber: 'Module 7',
                        title: 'AI API Integration & Generative AI Features',
                        topics: [
                            'Generative AI APIs: Google Gemini, OpenAI & Anthropic Claude',
                            'Connecting Backend APIs to LLMs using SDKs & Axios',
                            'Streaming Real-Time AI Responses with Server-Sent Events',
                            'Building an AI Chatbot UI with Message History',
                            'API Key Security, Rate Limiting & Prompt Engineering'
                        ]
                    },
                    {
                        moduleNumber: 'Module 8',
                        title: 'Cloud Deployment, DevOps & Production Capstone',
                        topics: [
                            'Environment Configurations & Production Secrets (.env)',
                            'Cloud Deployment: Frontend on Vercel & Backend on AWS / Render',
                            'Automated CI/CD Workflows with GitHub Actions',
                            'Full-Stack Capstone Project: AI-Powered SaaS Web Application'
                        ]
                    }
                ]
            },
            {
                id: 'aiready-flutter',
                title: 'Google Flutter + AI Integration',
                level: 'Beginner to Advanced',
                prerequisites: 'Basic Programming Fundamentals',
                overview: 'Build cross-platform mobile apps from Dart basics to Firebase backends, AI Chatbots, and Play Store / App Store publishing.',
                outcomes: [
                    'Build complete Android & iOS apps from a single codebase with Flutter',
                    'Master Material Design UI, theming, and state management with Provider',
                    'Integrate live REST APIs, Firebase Auth & Cloud Storage',
                    'Integrate Generative AI APIs (Gemini, Claude) and build AI Chatbots',
                    'Generate signed builds and publish to Google Play Store & Apple App Store',
                    'Master prompt engineering and structured AI outputs with Claude AI'
                ],
                modules: [
                    {
                        moduleNumber: 'Module 1',
                        title: 'Introduction to Dart Programming',
                        topics: [
                            'Basics of Dart: Variables, Data Types, Operators & Keywords',
                            'Control Flow: if / else if / else, switch-case statements',
                            'Loops & Control Statements: for, while, do-while, break, continue',
                            'Functions, Methods, Optional Parameters & Lambda Expressions',
                            'Collections Framework: List, Set, Map & Collection Methods'
                        ]
                    },
                    {
                        moduleNumber: 'Module 2',
                        title: 'Object-Oriented Programming in Dart',
                        topics: [
                            'Classes, objects, constructors & named parameters',
                            'Inheritance, encapsulation, polymorphism & abstract classes',
                            'Static variables, methods & factory constructors',
                            'Enums, mixins & generic types'
                        ]
                    },
                    {
                        moduleNumber: 'Module 3',
                        title: 'Introduction to the Flutter Framework',
                        topics: [
                            'Flutter SDK installation, CLI setup & emulator config',
                            'Flutter project creation & folder structure walkthrough',
                            'Widget Tree concepts: Stateless vs Stateful Widgets',
                            'Core Layout Widgets: Container, Row, Column, Stack, ListView'
                        ]
                    },
                    {
                        moduleNumber: 'Module 4',
                        title: 'Material Design, Navigation & State Management',
                        topics: [
                            'Material Design: Scaffold, AppBar, Bottom Navigation Bar',
                            'UI Components: Buttons, Forms, Input Fields, Dialogs, Bottom Sheets',
                            'Theming & Styling: Colors, typography, dark/light mode',
                            'State Management: setState fundamentals & Provider architecture'
                        ]
                    },
                    {
                        moduleNumber: 'Module 5',
                        title: 'REST API Integration & Firebase Services',
                        topics: [
                            'HTTP package, REST API calls & JSON model serialization',
                            'Error handling, network timeouts & async loading states',
                            'Firebase Setup: Authentication (Email/Password & Google Sign-In)',
                            'Firebase Cloud Storage: File uploads & cloud image rendering'
                        ]
                    },
                    {
                        moduleNumber: 'Module 6',
                        title: 'AI API Integration & AI Chatbot',
                        topics: [
                            'Connecting OpenAI & Google Gemini APIs using http/dio',
                            'Streaming AI responses for real-time token output',
                            'AI Chatbot UI: Message bubbles, typing indicators, chat history',
                            'State management for chat sessions with Provider',
                            'Voice AI: Speech-to-Text & Text-to-Speech integration'
                        ]
                    },
                    {
                        moduleNumber: 'Module 7',
                        title: 'App Deployment & Publishing',
                        topics: [
                            'Generating signed Android APK & Android App Bundle (AAB)',
                            'Keystore generation & release build configuration',
                            'Publishing to Google Play Store: Store listing & release tracks',
                            'Apple App Store preparation: Provisioning profiles & TestFlight',
                            'App versioning, OTA updates & staged rollouts'
                        ]
                    },
                    {
                        moduleNumber: 'Module 8',
                        title: 'Claude AI Training & Prompt Mastery',
                        topics: [
                            'Introduction to Claude & Anthropic API models',
                            'Setting up API keys, authentication & claude.ai interface',
                            'Claude API request/response architecture',
                            'Prompt Engineering: System prompts, role prompting, few-shot examples',
                            'Requesting structured JSON outputs & streamed responses',
                            'Practical use cases: Summarization, data extraction, coding help',
                            'Responsible AI: Safety guidelines, content moderation & cost control'
                        ]
                    }
                ]
            },
            {
                id: 'aiready-cloud-devops',
                title: 'AWS Cloud and Devops + AI Integration',
                level: 'Intermediate to Advanced',
                prerequisites: 'Basic Computer Networking & Operating System Fundamentals',
                overview: 'Master AWS cloud architecture, Linux, Docker, Kubernetes, Terraform CI/CD, and Amazon Bedrock GenAI with capstone project.',
                outcomes: [
                    'Master computer networking fundamentals, TCP/IP, VPC subnetting, and Linux Bash automation',
                    'Architect scalable AWS cloud infrastructure (EC2, S3, RDS, VPC, IAM, Serverless Lambda)',
                    'Containerize applications with Docker and orchestrate microservices using Kubernetes & Amazon EKS',
                    'Automate infrastructure as code with Terraform and build CI/CD pipelines with GitHub Actions / Jenkins',
                    'Integrate GenAI on AWS using Amazon Bedrock, Knowledge Bases for RAG, AgentCore, and Amazon Q Developer',
                    'Build a production 3-tier capstone application with CI/CD and prepare for AWS Certifications (CLF-C02, AIF-C01)'
                ],
                modules: [
                    {
                        moduleNumber: 'Module 1',
                        title: 'Networking Essentials',
                        topics: [
                            'OSI 7-Layer & TCP/IP Network Models, Ports & Protocols',
                            'IPv4 / IPv6 Addressing, Subnetting & CIDR Notation',
                            'Routing, Switching, DNS & DHCP Name Resolution',
                            'Network Security: Firewalls, VPNs, NAT Gateways & Proxies',
                            'Hands-on Lab: Subnet Design Exercise & Wireshark Packet Capture'
                        ]
                    },
                    {
                        moduleNumber: 'Module 2',
                        title: 'Linux Fundamentals & Shell Scripting',
                        topics: [
                            'Linux Architecture & Major Distributions (Amazon Linux, Ubuntu)',
                            'Filesystem Hierarchy, Users, Groups & Sudo Permissions',
                            'Package Management (yum/dnf, apt) & Systemd Service Controls',
                            'Bash Scripting: Variables, Loops, Conditionals & Functions',
                            'Remote Access (SSH Key-Auth), Cron Jobs & Journald System Logs',
                            'Hands-on Lab: Provision, Harden & Automate an EC2 Linux Server'
                        ]
                    },
                    {
                        moduleNumber: 'Module 3',
                        title: 'AWS Cloud Core Services',
                        topics: [
                            'AWS Global Infrastructure: Regions, Availability Zones & Edge Locations',
                            'Identity & Access Management (IAM): Users, Roles, Policies & MFA',
                            'Virtual Private Cloud (VPC): Subnets, Route Tables, NAT & Security Groups',
                            'Compute: Amazon EC2 Instances, AMIs, Auto Scaling & Elastic Load Balancing',
                            'Storage & Databases: S3 Lifecycle Policies, EFS, RDS & DynamoDB',
                            'Observability & Serverless: CloudWatch, CloudTrail, AWS Lambda & API Gateway',
                            'Cloud Security: Security Hub, GuardDuty, WAF & Well-Architected Framework',
                            'Mini-Project: Deploy a Highly Available 3-Tier Web App on AWS'
                        ]
                    },
                    {
                        moduleNumber: 'Module 4',
                        title: 'DevOps',
                        topics: [
                            'DevOps Culture, Branching Strategies & Git / GitHub Workflows',
                            'Automated CI/CD Pipelines with Jenkins, AWS CodePipeline & CodeBuild',
                            'Docker: Containerization, Multi-Stage Dockerfiles & Docker Compose',
                            'Kubernetes & Amazon EKS: Pods, Deployments, Services & Helm Charts',
                            'Infrastructure as Code (IaC) with Terraform & CloudFormation',
                            'Configuration Management with Ansible & DevSecOps Security Scanning',
                            'Hands-on Project: End-to-End CI/CD Pipeline Deploying App to EKS'
                        ]
                    },
                    // {
                    //     moduleNumber: 'Module 5',
                    //     title: 'AI on AWS (GenAI & MLOps)',
                    //     duration: '18 Hours',
                    //     topics: [
                    //         'AWS AI/ML Ecosystem & Foundation Models Overview',
                    //         'Amazon Bedrock: Unified Claude, Llama & Nova Model Access',
                    //         'Knowledge Bases for Retrieval-Augmented Generation (RAG)',
                    //         'Bedrock AgentCore: Autonomous Multi-Tool AI Agents',
                    //         'Amazon Q Developer: AI Pair-Programming (/dev, /transform, /test)',
                    //         'Amazon SageMaker Fundamentals & Responsible AI Guardrails',
                    //         'Hands-on Lab: Build a RAG Chatbot with Bedrock Knowledge Bases'
                    //     ]
                    // },
                    {
                        moduleNumber: 'Module 5',
                        title: 'Capstone Project & AWS Certification Prep',
                        topics: [
                            'Capstone Project: 3-Tier App with Full CI/CD, EKS & Bedrock AI Integration',
                            'Live Project Demonstration, Architecture Review & Defense',
                            'AWS Certified Cloud Practitioner (CLF-C02) Prep & Mock Questions',
                            'AWS Certified AI Practitioner (AIF-C01) & Solutions Architect Roadmap',
                            'Final Practical Assessment & Technical Interview Prep'
                        ]
                    }
                ]
            },
            {
                id: 'aiready-servicenow',
                title: 'ServiceNow Platform Engineering',
                level: 'Intermediate to Advanced',
                prerequisites: 'JavaScript Fundamentals & Relational Data Basics',
                overview: 'Master ServiceNow administration, GlideRecord scripting, Flow Designer, IntegrationHub, Now Assist AI, and CSA / CAD certification prep.',
                outcomes: [
                    'Configure ServiceNow tables, forms, lists, UI policies, and business rules',
                    'Implement Access Control Lists (ACLs), Security Rules, and delegated administration',
                    'Develop server-side & client-side scripts using GlideRecord, GlideAjax, and Script Includes',
                    'Automate enterprise workflows with Flow Designer and build integrations via IntegrationHub',
                    'Integrate Now Assist generative AI skills, predictive intelligence, and AI Agents',
                    'Prepare for Certified System Administrator (CSA) & Certified Application Developer (CAD) exams'
                ],
                modules: [
                    {
                        moduleNumber: 'Module 1',
                        title: 'Platform Orientation & Core Concepts',
                        duration: 'CSA Track',
                        topics: [
                            'Now Platform Architecture, Instance Model & PDI Setup',
                            'Platform Navigation: UI16, Lists, Filters, Forms & Related Lists',
                            'Tables & Data Model: Fields, Field Types, Dictionary & References'
                        ]
                    },
                    {
                        moduleNumber: 'Module 2',
                        title: 'Users, Groups, Roles & Security Basics',
                        duration: 'CSA Track',
                        topics: [
                            'Users, Groups, Roles & Company/Department Records',
                            'Introduction to Access Control Lists (ACLs)',
                            'Delegated Administration & Role Hierarchy'
                        ]
                    },
                    {
                        moduleNumber: 'Module 3',
                        title: 'Forms, Lists & Client-Side Configuration',
                        duration: 'CSA Track',
                        topics: [
                            'Form & List Layout Customization & List Control',
                            'UI Policies vs Client Scripts Best Practices',
                            'Business Rules (Before, After, Async, Display)'
                        ]
                    },
                    {
                        moduleNumber: 'Module 4',
                        title: 'Notifications, SLAs & Data Management',
                        duration: 'CSA Track',
                        topics: [
                            'Email Notifications, Templates & SLA / OLA Configuration',
                            'Update Sets: Creation, Capturing & Instance Migration',
                            'Import Sets & Transform Maps: Coalescing & Field Mapping'
                        ]
                    },
                    {
                        moduleNumber: 'Module 5',
                        title: 'ITSM Core Applications & CMDB',
                        duration: 'CSA Track',
                        topics: [
                            'Incident Management Lifecycle, States & Assignment',
                            'Problem & Change Management (CAB & Risk Assessment)',
                            'Service Catalog, Catalog Items, Variables & Record Producers',
                            'Configuration Management Database (CMDB) & Discovery Overview'
                        ]
                    },
                    {
                        moduleNumber: 'Module 6',
                        title: 'Advanced Administration & Security',
                        duration: 'CSA Track',
                        topics: [
                            'Access Control Lists (ACL) Deep-Dive: Roles, Conditions & Scripting',
                            'Data Policies, System Properties & Scheduled Jobs',
                            'System Logs, Troubleshooting & Script Debugger Basics'
                        ]
                    },
                    {
                        moduleNumber: 'Module 7',
                        title: 'Reporting, Dashboards & AI Administration',
                        duration: 'CSA Track',
                        topics: [
                            'Reports, Dashboards, Gauges & Performance Analytics',
                            'Predictive Intelligence: ML-Based Auto-Categorization & Assignment',
                            'Now Assist AI Architecture & GenAI Platform Overview'
                        ]
                    },
                    {
                        moduleNumber: 'Module 8',
                        title: 'CSA Exam Prep & Certification Checkpoint',
                        duration: 'CSA Track',
                        topics: [
                            'Full CSA Domain Review: Interface, UI, Users & Security',
                            'Automated Test Framework (ATF) Introduction',
                            'Timed Full-Length Mock Exams & Gap Analysis',
                            'Checkpoint: Certified System Administrator (CSA) Prep'
                        ]
                    },
                    {
                        moduleNumber: 'Module 9',
                        title: 'Scripting Foundations (Server & Client)',
                        duration: 'CAD Track',
                        topics: [
                            'JavaScript Refresher for ServiceNow (ES5 / ES6 Focus)',
                            'Server-Side: GlideRecord, GlideAggregate & Script Includes',
                            'Client-Side: GlideForm (g_form), GlideUser (g_user) & GlideAjax',
                            'Debugging: Background Scripts & gs.info Best Practices'
                        ]
                    },
                    {
                        moduleNumber: 'Module 10',
                        title: 'Scoped Application Development',
                        duration: 'CAD Track',
                        topics: [
                            'ServiceNow Studio IDE & Scoped Application Architecture',
                            'Custom Tables, Application Menus & Cross-Scope Access',
                            'Scoped Business Rules, Script Includes & Client Scripts'
                        ]
                    },
                    {
                        moduleNumber: 'Module 11',
                        title: 'Custom UI & Access Control',
                        duration: 'CAD Track',
                        topics: [
                            'UI Actions, UI Pages & UI Macros Customization',
                            'Scoped Access Control Lists (ACLs) & Custom Role Design'
                        ]
                    },
                    {
                        moduleNumber: 'Module 12',
                        title: 'Flow Designer & Process Automation',
                        duration: 'CAD Track',
                        topics: [
                            'Flow Designer: Triggers, Actions, Flows vs Subflows',
                            'Advanced Flow Automation: Approvals, Error Handling & Custom Actions'
                        ]
                    },
                    {
                        moduleNumber: 'Module 13',
                        title: 'IntegrationHub & Web Services',
                        duration: 'CAD Track',
                        topics: [
                            'Scripted REST APIs, Inbound REST Messages & SOAP Basics',
                            'IntegrationHub Spokes, Connections & Credential Aliases',
                            'Building Custom IntegrationHub Actions & Data Pipelines'
                        ]
                    },
                    {
                        moduleNumber: 'Module 14',
                        title: 'AI Agents & Generative AI Development',
                        duration: 'CAD Track',
                        topics: [
                            'Now Assist: GenAI Controller, LLM Connections & Now Assist Skills',
                            'Embedding Generative AI Summarization into Custom Scoped Apps',
                            'AI Agents on Now Platform: AI Agent Studio & Multi-Agent Orchestration',
                            'Responsible AI: Data Governance, PII Guardrails & Security Policies'
                        ]
                    },
                    {
                        moduleNumber: 'Module 15',
                        title: 'Testing, Capstone & CAD Exam Prep',
                        duration: 'CAD Track',
                        topics: [
                            'Automated Test Framework (ATF) Test Suites for Scoped Apps',
                            'Performance Optimization & GlideRecord Anti-Patterns Review',
                            'Capstone Project: Custom Scoped App with Flow Automation & Now Assist AI',
                            'Full CAD Domain Review, Mock Exams & Exam Checkpoint'
                        ]
                    }
                ]
            }
        ]
    },
    */

    // =====================================================================
    // DRIVE READY PROGRAM
    //
    // One semester, one chosen industry technology, taken to interview depth
    // so the student walks into campus placement drives ready. It occupies the
    // carousel slot the parked AI Ready Program used to hold.
    //
    // This is deliberately NOT an AI track. The syllabi below were derived from
    // the AI Ready ones with every AI-specific module, outcome and title suffix
    // stripped out. The rule: AI that is simply part of a technology's own
    // toolchain is fine, a dedicated "AI Integration" module is not — that
    // belongs in AI Ready, which exists precisely to carry it.
    //
    // Showcase only. No `registrationsOpen` / `registrationsClosed` /
    // `registrationKey`, so the card renders with no intake badge and no
    // Register CTA (same shape as Owl Coder). Opening an intake here is the
    // usual two-flag operation: a flag on this card AND a matching program in
    // lib/registration-schema.js, which is what the form and API enforce.
    //
    // All five technologies now carry a syllabus (Salesforce and ServiceNow
    // landed 2026-12-29). They are ordered Full Stack, Flutter, AWS, Salesforce,
    // ServiceNow — NOT the marketing order — because the "Courses We Offer"
    // cards address a syllabus by its position in this array (`courseIndex` in
    // components/srkr/courses.jsx). Reordering silently makes a card open the
    // wrong syllabus, so add to the end rather than inserting.
    // =====================================================================
    {
        id: 'driveready',
        icon: '🎯',
        name: 'Drive Ready Program',
        year: '3rd Year',
        // Supplied artwork, 1600x900 — exactly the 16:9 the card frame expects, so
        // `object-fit: cover` crops nothing. Note the extension: this one is .jpeg
        // while every other program banner in that folder is .png.
        banner: '/assets/images/srkr/project-images/Torii_Program_banners/Drive_Ready.jpeg',
        // INTAKE OPEN. This is the CARD half of the two-flag rule: it drives the
        // green badge on the banner and the Register CTA. The half that actually
        // gates the form and the /api/register write is `open: true` on the
        // 'driveready' program in lib/registration-schema.js — flip both together
        // or the UI will advertise an intake the server refuses.
        registrationsOpen: true,
        registrationsOpenLabel: 'Registrations are open now',
        registrationKey: 'driveready',
        tagline: 'Placement-Focused Technology Specialization',
        description: 'Pick one industry technology and go deep on it for a semester — built end to end with hands-on projects and interview preparation, so you walk into campus drives ready.',
        badge: 'Placement Readiness Track',
        themeColor: 'var(--srkr-tertiary)',
        accentBg: 'var(--srkr-bg-warm-offwhite)',
        courses: [
            {
                id: 'driveready-fullstack-react',
                title: 'Full Stack Development Using React',
                level: 'Beginner to Advanced',
                prerequisites: 'HTML5, CSS3, and JavaScript Fundamentals',
                overview: 'Learn advanced JavaScript, React.js, Node.js, Express.js, REST API development, MongoDB, Mongoose, and JWT authentication to develop full-stack web applications.',
                outcomes: [
                    'Apply advanced JavaScript concepts, DOM manipulation, and asynchronous programming',
                    'Build reusable frontend applications using React.js, components, props, state, and hooks',
                    'Develop interactive React applications with routing, state management, and REST API integration',
                    'Build backend applications and RESTful APIs using Node.js and Express.js',
                    'Perform database operations using MongoDB, Mongoose, schemas, and models',
                    'Implement authentication and authorization using JWT',
                    'Develop a full-stack web application integrating React, Node.js, Express.js, and MongoDB'
                ],
                modules: [
                    {
                        moduleNumber: 'Module 1',
                        title: 'JavaScript in the Browser',
                        topics: [
                            'JavaScript',
                            'DOM Selection and Manipulation',
                            'ES6+ Features (Destructuring, Spread/Rest, Modules)',
                            // 'Scope, Closures and the this Keyword',
                            'Promises, Async/Await and Error Handling',
                            'Fetch API and Axios',
                            'JSON, Local Storage and Session Storage',
                            'NPM Basics'
                        ]
                    },
                    {
                        moduleNumber: 'Module 2',
                        title: 'React Fundamentals',
                        topics: [
                            'Introduction, JSX and Project Setup (Vite)',
                            'Functional Components and Reusability',
                            'Props and State',
                            'Conditional Rendering and Lists (Keys)',
                            'Hooks (useState, useEffect)',
                            'Advanced Hooks (useContext, useRef, useMemo)',
                            // 'Custom Hooks',
                            'Forms and Controlled Components'
                        ]
                    },
                    {
                        moduleNumber: 'Module 3',
                        title: 'React Applications',
                        topics: [
                            'Event Handling',
                            'React Router (Routes and Path Parameters)',
                            'State Management (Context API)',
                            'Consuming REST APIs with Axios',
                            'Component Styling (CSS Modules)',
                            'Deployment (Vercel / Netlify)'
                        ]
                    },
                    {
                        moduleNumber: 'Module 4',
                        title: 'Node.js & Express.js',
                        topics: [
                            'Introduction and Architecture (Event Loop)',
                            'Project Setup and Fundamentals',
                            'Modules and NPM Ecosystem',
                            // 'Core Modules (fs, path, http, events)',
                            'Asynchronous Programming',
                            'Express Framework Setup',
                            'MVC Architecture',
                            'Routing and Route Parameters',
                            'Middleware',
                            'Request and Response Handling',
                            'Error Handling Middleware',
                            'Environment Variables (dotenv)'
                        ]
                    },
                    {
                        // Merged: this was 'Module 5 — REST APIs & MongoDB' and
                        // 'Module 6 — Mongoose & Authentication'. Folded into one so the
                        // syllabus reads as six modules rather than seven; the topics are
                        // unchanged and still in their original teaching order (API layer
                        // → database → ODM → auth). Splitting them again means cutting
                        // this list after 'Databases, Collections and Documents'.
                        moduleNumber: 'Module 5',
                        title: 'REST APIs, MongoDB & Authentication',
                        topics: [
                            'RESTful Principles and Conventions',
                            'CRUD Operations',
                            'HTTP Status Codes and Response Structure',
                            'Input Validation (express-validator)',
                            'Postman and API Testing',
                            'Introduction to NoSQL and MongoDB',
                            'Installation and MongoDB Atlas (Cloud)',
                            'Databases, Collections and Documents',
                            'Mongoose (ODM)',
                            'Connecting Node.js to MongoDB',
                            'Schemas and Models',
                            'Schema Validation',
                            'Authentication vs Authorization',
                            'JWT (JSON Web Tokens)',
                            // Parked — uncomment to restore. The trailing comma above is
                            // kept deliberately so restoring these is a pure uncomment.
                            // 'Relationships and Population (refs)',
                            // 'Queries, Filters and Indexing',
                            // 'Password Hashing (bcrypt)',
                            // 'Protected Routes and Auth Middleware'
                        ]
                    },
                    {
                        // Renumbered from 'Module 7' when 5 and 6 merged above. The
                        // syllabus modal prints `moduleNumber` verbatim while numbering
                        // the rail by array position, so a stale 'Module 7' here would
                        // render as "06 — Module 7".
                        moduleNumber: 'Module 6',
                        title: 'Hands-on Project',
                        // One line on purpose. The supplied syllabus left this module's
                        // `topics` empty, which the modal renders as a "0 topics" row
                        // opening onto a blank panel — this keeps the row reading
                        // correctly without pre-committing to a project brief.
                        topics: [
                            'Build a complete full-stack web application using the MERN Stack'
                        ]
                    }
                ]
            },
            {
                id: 'driveready-flutter',
                title: 'Google Flutter',
                level: 'Beginner to Advanced',
                prerequisites: 'Basic Programming Fundamentals',
                overview: 'Build cross-platform Android and iOS applications from Dart fundamentals through Flutter widgets, Material Design, Provider state management, and live REST API integration.',
                // Rewritten against the five modules below. The AI Ready version of this
                // course promised Generative AI APIs, AI chatbots, Claude prompt mastery,
                // Firebase Auth/Storage and Play/App Store publishing — the AI three are
                // out by design, and the other two went with the modules that taught them,
                // so every outcome left here is backed by a module actually taught.
                outcomes: [
                    'Write clean, modular Dart programs using collections, functions and control flow',
                    'Apply object-oriented design in Dart — classes, inheritance, mixins and generics',
                    'Build complete Android & iOS apps from a single Flutter codebase',
                    'Compose interfaces with core layout widgets, Material Design components and theming',
                    'Manage application state with setState fundamentals and the Provider architecture',
                    'Integrate live REST APIs with JSON serialization, async loading states and error handling'
                ],
                modules: [
                    {
                        moduleNumber: 'Module 1',
                        title: 'Introduction to Dart Programming',
                        topics: [
                            'Basics of Dart: Variables, Data Types, Operators & Keywords',
                            'Control Flow: if / else if / else, switch-case statements',
                            'Loops & Control Statements: for, while, do-while, break, continue',
                            'Functions, Methods, Optional Parameters & Lambda Expressions',
                            'Collections Framework: List, Set, Map & Collection Methods'
                        ]
                    },
                    {
                        moduleNumber: 'Module 2',
                        title: 'Object-Oriented Programming in Dart',
                        topics: [
                            'Classes, objects, constructors & named parameters',
                            'Inheritance, encapsulation, polymorphism & abstract classes',
                            'Static variables, methods & factory constructors',
                            'Enums, mixins & generic types'
                        ]
                    },
                    {
                        moduleNumber: 'Module 3',
                        title: 'Introduction to the Flutter Framework',
                        topics: [
                            'Flutter SDK installation, CLI setup & emulator config',
                            'Flutter project creation & folder structure walkthrough',
                            'Widget Tree concepts: Stateless vs Stateful Widgets',
                            'Core Layout Widgets: Container, Row, Column, Stack, ListView'
                        ]
                    },
                    {
                        moduleNumber: 'Module 4',
                        title: 'Material Design, Navigation & State Management',
                        topics: [
                            'Material Design: Scaffold, AppBar, Bottom Navigation Bar',
                            'UI Components: Buttons, Forms, Input Fields, Dialogs, Bottom Sheets',
                            'Theming & Styling: Colors, typography, dark/light mode',
                            'State Management: setState fundamentals & Provider architecture'
                        ]
                    },
                    {
                        moduleNumber: 'Module 5',
                        title: 'REST API Integration',
                        topics: [
                            'HTTP package, REST API calls & JSON model serialization',
                            'Error handling, network timeouts & async loading states'
                        ]
                    },
                    {
                        // Added back on request 2026-12-29, having been stripped out when
                        // this syllabus was derived from the AI Ready one. It is the one
                        // place Drive Ready teaches a model API directly rather than a
                        // platform's own built-in AI, so if the "no exclusive AI" rule is
                        // ever re-tightened, this module is what it applies to.
                        moduleNumber: 'Module 6',
                        title: 'AI API Integration & AI Chatbot',
                        topics: [
                            'Connecting OpenAI & Google Gemini APIs using http/dio',
                            'AI Chatbot UI: Message bubbles, typing indicators, chat history'
                        ]
                    }
                    // Still parked from the AI Ready version: 'Claude AI Training & Prompt
                    // Mastery'. 'App Deployment & Publishing' (Play Store / App Store
                    // signing and release) was dropped from the supplied Drive Ready
                    // syllabus — restore it as Module 7, with the matching outcome, if
                    // the track is ever lengthened.
                ]
            },
            {
                id: 'driveready-cloud-devops',
                title: 'AWS Cloud and DevOps',
                level: 'Intermediate to Advanced',
                prerequisites: 'Basic Computer Networking & Operating System Fundamentals',
                overview: 'Hands-on AWS cloud architecture and DevOps practice — IAM, VPC, EC2, S3, RDS and Lambda, then Git workflows, Docker, Jenkins / GitHub Actions pipelines and Terraform, closing on a 3-tier capstone and certification prep.',
                // Rewritten against the three modules below. The AI Ready version promised
                // Bedrock / Knowledge Bases / AgentCore / Amazon Q (AI, out by design) plus
                // networking fundamentals, Linux Bash, Kubernetes/EKS and the AWS Certified
                // AI Practitioner (AIF-C01) — all of which belong to modules that are
                // commented out below, so they are not claimed here either.
                outcomes: [
                    'Architect scalable AWS cloud infrastructure (EC2, S3, RDS, VPC, IAM, Serverless Lambda)',
                    'Design secure AWS networks with VPCs, subnets, route tables, NAT and security groups',
                    'Containerize applications with Docker and Docker Compose',
                    'Automate infrastructure as code with Terraform and build CI/CD pipelines with GitHub Actions / Jenkins',
                    'Monitor and audit workloads with CloudWatch, CloudTrail and AWS Lambda',
                    'Build a production 3-tier capstone application with full CI/CD and prepare for the AWS Certified Cloud Practitioner (CLF-C02) exam'
                ],
                // NOTE ON NUMBERING: the live modules are renumbered 1–3. The syllabus
                // modal prints `moduleNumber` verbatim as the row eyebrow while numbering
                // the rail by array position, so leaving the original 'Module 3/4/5' here
                // would have rendered as "01 — Module 3". If any parked module below is
                // restored, renumber the whole list again.
                modules: [
                    // {
                    //     moduleNumber: 'Module 1',
                    //     title: 'Networking Essentials',
                    //     topics: [
                    //         'OSI 7-Layer & TCP/IP Network Models, Ports & Protocols',
                    //         'IPv4 / IPv6 Addressing, Subnetting & CIDR Notation',
                    //         'Routing, Switching, DNS & DHCP Name Resolution',
                    //         'Network Security: Firewalls, VPNs, NAT Gateways & Proxies',
                    //         'Hands-on Lab: Subnet Design Exercise & Wireshark Packet Capture'
                    //     ]
                    // },
                    // {
                    //     moduleNumber: 'Module 2',
                    //     title: 'Linux Fundamentals & Shell Scripting',
                    //     topics: [
                    //         'Linux Architecture & Major Distributions (Amazon Linux, Ubuntu)',
                    //         'Filesystem Hierarchy, Users, Groups & Sudo Permissions',
                    //         'Package Management (yum/dnf, apt) & Systemd Service Controls',
                    //         'Bash Scripting: Variables, Loops, Conditionals & Functions',
                    //         'Remote Access (SSH Key-Auth), Cron Jobs & Journald System Logs',
                    //         'Hands-on Lab: Provision, Harden & Automate an EC2 Linux Server'
                    //     ]
                    // },
                    {
                        moduleNumber: 'Module 1',
                        title: 'AWS Cloud Core Services',
                        topics: [
                            'AWS Global Infrastructure: Regions, Availability Zones & Edge Locations',
                            'Identity & Access Management (IAM): Users, Roles, Policies & MFA',
                            'Virtual Private Cloud (VPC): Subnets, Route Tables, NAT & Security Groups',
                            'Compute: Amazon EC2 Instances, AMIs, Auto Scaling & Elastic Load Balancing',
                            'Storage & Databases: S3 Lifecycle Policies, RDS & DynamoDB',
                            'Observability: CloudWatch, CloudTrail & AWS Lambda',
                            // 'Cloud Security: Security Hub, GuardDuty, WAF & Well-Architected Framework',
                            'Mini-Project: Deploy a Highly Available 3-Tier Web App on AWS'
                        ]
                    },
                    {
                        moduleNumber: 'Module 2',
                        title: 'DevOps',
                        topics: [
                            'DevOps Culture, Branching Strategies & Git / GitHub Workflows',
                            'Automated CI/CD Pipelines with Jenkins, GitHub Actions',
                            'Docker: Containerization, Docker Compose',
                            // 'Kubernetes & Amazon EKS: Pods, Deployments, Services & Helm Charts',
                            'Infrastructure as Code (IaC) with Terraform & CloudFormation',
                            // 'Configuration Management with Ansible & DevSecOps Security Scanning',
                            'Hands-on Project: End-to-End CI/CD Pipeline Deploying App to EC2',
                            'Build Tools & Monitoring - Maven, Monitoring Tools'
                        ]
                    },
                    // {
                    //     moduleNumber: 'Module 5',
                    //     title: 'AI on AWS (GenAI & MLOps)',
                    //     duration: '18 Hours',
                    //     topics: [
                    //         'AWS AI/ML Ecosystem & Foundation Models Overview',
                    //         'Amazon Bedrock: Unified Claude, Llama & Nova Model Access',
                    //         'Knowledge Bases for Retrieval-Augmented Generation (RAG)',
                    //         'Bedrock AgentCore: Autonomous Multi-Tool AI Agents',
                    //         'Amazon Q Developer: AI Pair-Programming (/dev, /transform, /test)',
                    //         'Amazon SageMaker Fundamentals & Responsible AI Guardrails',
                    //         'Hands-on Lab: Build a RAG Chatbot with Bedrock Knowledge Bases'
                    //     ]
                    // },
                    {
                        moduleNumber: 'Module 3',
                        title: 'Capstone Project & AWS Certification Prep',
                        topics: [
                            'Capstone Project: 3-Tier App with Full CI/CD & EC2 Deployment',
                            'Live Project Demonstration, Architecture Review & Defense',
                            'AWS Certified Cloud Practitioner (CLF-C02) Prep & Mock Questions',
                            'AWS Certified Solutions Architect – Associate Roadmap',
                            'Final Practical Assessment & Technical Interview Prep'
                        ]
                    }
                ]
            },
            // ── Salesforce and ServiceNow, supplied 2026-12-29 ────────────────
            // These two sit LAST in the array on purpose: the "Courses We Offer"
            // cards address a syllabus by its position here (`courseIndex` in
            // components/srkr/courses.jsx), so they take 3 and 4 and nothing ahead
            // of them shifts. Do not reorder to match the marketing order.
            //
            // Both arrived AI-clean — no Now Assist, no GenAI Controller, no AI
            // Agent Studio (the parked AI Ready ServiceNow syllabus above still has
            // all three; it is the AI-track version and is NOT the base for this
            // one). Virtual Agent and Agentforce are kept deliberately: they are
            // first-party capabilities of their own platforms and are examinable on
            // the CSA and Platform Administrator tracks, which is exactly the
            // "AI that comes with the technology is fine" side of the Drive Ready
            // rule — unlike a bolt-on "AI Integration" module, which is not.
            {
                id: 'driveready-salesforce',
                title: 'Salesforce Administration – Beginner to Certified',
                level: 'Beginner',
                prerequisites: 'Basic computer and internet skills. No coding or Salesforce experience needed.',
                overview: 'Learn Salesforce step by step, from what a CRM is to setting up users, data, security, reports, automation and Agentforce AI. Every module uses simple language and hands-on practice, and the course ends with a project and Platform Administrator exam prep.',
                outcomes: [
                    'Explain what a CRM is and how companies use Salesforce',
                    'Find your way around Salesforce and set up a company\'s basic settings',
                    'Add users and control what each person can see and do',
                    'Create custom objects, fields and page layouts without coding',
                    'Manage leads, sales deals and customer support cases',
                    'Import, clean and back up data safely',
                    'Build reports and dashboards that answer business questions',
                    'Automate everyday work using Flow Builder and approvals',
                    'Understand Agentforce and set up a simple AI agent',
                    'Complete a mini project and prepare for the Platform Administrator exam'
                ],
                modules: [
                    {
                        moduleNumber: 'Module 1',
                        title: 'Salesforce Basics & Company Setup',
                        duration: 'Admin Track',
                        topics: [
                            'What Is a CRM and What Does an Admin Do?',
                            'Creating Your Free Practice Org',
                            'Moving Around: Apps, Tabs, Search and List Views',
                            'Key Words: Org, Object, Record and Field',
                            'Company Settings: Time Zone, Currency and Business Hours'
                        ]
                    },
                    {
                        moduleNumber: 'Module 2',
                        title: 'Users & Security',
                        duration: 'Admin Track',
                        topics: [
                            'Adding, Editing and Deactivating Users',
                            'Licences, Profiles and Permission Sets in Simple Terms',
                            'Safe Login: Password Rules and Multi-Factor Authentication (MFA)',
                            'Who Can See What: Object, Field and Record Access',
                            'Organization-Wide Defaults, Role Hierarchy and Sharing Rules'
                        ]
                    },
                    {
                        moduleNumber: 'Module 3',
                        title: 'Build Without Code',
                        duration: 'Admin Track',
                        topics: [
                            'Standard Objects vs Custom Objects',
                            'Creating Objects, Tabs and Fields',
                            'Linking Objects: Lookup and Master-Detail',
                            'Formula Fields and Validation Rules',
                            'Page Layouts and Record Types',
                            'Building Pages and Apps with Lightning App Builder'
                        ]
                    },
                    {
                        moduleNumber: 'Module 4',
                        title: 'Sales, Support & Teamwork',
                        duration: 'Admin Track',
                        topics: [
                            'Leads and Campaigns: Finding New Customers',
                            'Accounts, Contacts and Opportunities',
                            'Products and Price Books',
                            'Cases, Queues and Assignment Rules',
                            'Creating Cases from Email and Web Forms',
                            'Tasks, Calendar, Email Templates and Mobile App',
                            'Adding Ready-Made Apps from AppExchange'
                        ]
                    },
                    {
                        moduleNumber: 'Module 5',
                        title: 'Data, Reports & Dashboards',
                        duration: 'Admin Track',
                        topics: [
                            'Preparing a Clean Excel or CSV File',
                            'Importing Data with Data Import Wizard and Data Loader',
                            'Stopping Duplicates and Backing Up Data',
                            'Creating Reports with Filters and Groups',
                            'Adding Charts and Building a Dashboard',
                            'Sharing and Scheduling Reports'
                        ]
                    },
                    {
                        moduleNumber: 'Module 6',
                        title: 'Automation, Agentforce & Final Project',
                        duration: 'Admin Track',
                        topics: [
                            'Flow Builder: Update a Field Automatically',
                            'Screen Flows, Scheduled Flows and Email Alerts',
                            'Approval Processes',
                            'Agentforce: Create and Test a Simple AI Agent',
                            'AI Safety and Why Good Data Matters',
                            'Mini Project',
                            'Platform Administrator Revision and Mock Tests'
                        ]
                    }
                ]
            },
            {
                id: 'driveready-servicenow',
                // Supplied as 'ITSM CSA & CAD – Complete Learning Program'. Prefixed
                // with the platform name because this string is the whole heading on
                // the "Courses We Offer" card and in the syllabus modal — without it
                // the card never says ServiceNow, while the registration form offers
                // the track under exactly that name.
                title: 'ServiceNow ITSM – CSA & CAD Complete Learning Program',
                level: 'Beginner to Advanced',
                prerequisites: 'Basic computer knowledge, understanding of web applications, and logical thinking. No prior ServiceNow experience required.',
                overview: 'A comprehensive learning program covering ITSM platform administration, ITSM processes, instance configuration, data management, automation, JavaScript, Glide APIs, application development, security, and integrations.',
                outcomes: [
                    'Navigate the ITSM platform and understand its architecture',
                    'Understand ITSM instances, platform capabilities, and services',
                    'Configure applications, lists, forms, filters, and tags',
                    'Understand Incident, Change, and Problem Management',
                    'Create reports, dashboards, and notifications',
                    'Understand Knowledge Management and Service Catalog',
                    'Explore Flow Designer and Virtual Agent',
                    'Understand tables, data schema, and CMDB',
                    'Work with UI Policies, Business Rules, and Update Sets',
                    'Understand JavaScript and Glide APIs',
                    'Develop application functionality using Client Scripts and UI Actions',
                    'Work with REST APIs, SOAP APIs, and Scoped Applications',
                    'Understand Script Includes, GlideAggregate, ATF, and Git Integration'
                ],
                modules: [
                    {
                        moduleNumber: 'Module 1',
                        title: 'Platform Overview and Navigation',
                        duration: 'CSA Track',
                        topics: [
                            'ServiceNow Platform overview',
                            'Platform capabilities and services',
                            'The ServiceNow Instance',
                            'Next Experience Unified Navigation'
                        ]
                    },
                    {
                        moduleNumber: 'Module 2',
                        title: 'Instance Configuration',
                        duration: 'CSA Track',
                        topics: [
                            'Installing applications and plugins',
                            'Personalizing/customizing the instance',
                            'Common user interfaces in the Platform'
                        ]
                    },
                    {
                        moduleNumber: 'Module 3',
                        title: 'Configuring Applications for Collaboration',
                        duration: 'CSA Track',
                        topics: [
                            'Lists, Filters, and Tags',
                            'List and Forms',
                            'Form Configuration',
                            'Incident Management',
                            'Change Management',
                            'Problem Management',
                            'Visual Task Boards (VTBs)',
                            'Reporting, Dashboards',
                            'Notifications'
                        ]
                    },
                    {
                        moduleNumber: 'Module 4',
                        title: 'Self Service & Automation',
                        duration: 'CSA Track',
                        topics: [
                            'Knowledge Management',
                            'Service Catalog',
                            'Flow Designer',
                            'Virtual Agent'
                        ]
                    },
                    {
                        moduleNumber: 'Module 5',
                        title: 'Database Management',
                        duration: 'CSA Track',
                        topics: [
                            'Data Schema and importing data',
                            'Application/Access Control',
                            'Tables',
                            'CMDB'
                        ]
                    },
                    {
                        moduleNumber: 'Module 6',
                        title: 'Data Migration and Integration',
                        duration: 'CSA Track',
                        topics: [
                            'UI Policies',
                            'Business Rules',
                            'System update sets',
                            'Scripting Basic'
                        ]
                    },
                    {
                        moduleNumber: 'Module 7',
                        title: 'Application Automation',
                        duration: 'CAD Track',
                        topics: [
                            'JavaScript Fundamentals',
                            'Glide API',
                            'Glide Record',
                            'Glide Form',
                            'Glide User',
                            'Client Script'
                        ]
                    },
                    {
                        moduleNumber: 'Module 8',
                        title: 'Application User Interface',
                        duration: 'CAD Track',
                        topics: [
                            'UI Actions',
                            'Schedule Jobs',
                            'ACL',
                            'Notifications',
                            'Business Rules'
                        ]
                    },
                    {
                        moduleNumber: 'Module 9',
                        title: 'Designing & Creating Application',
                        duration: 'CAD Track',
                        topics: [
                            'Glide Ajax',
                            'UI Policies',
                            'SLA and SLM\'S',
                            'REST & SOAP APIs',
                            'Scoped Applications & Studio'
                        ]
                    },
                    {
                        moduleNumber: 'Module 10',
                        title: 'Advanced Application Development',
                        duration: 'CAD Track',
                        topics: [
                            'Script Includes',
                            'GlideAggregate',
                            'Custom Tables and Table Relationships',
                            'UI Pages and UI Macros',
                            'Advanced ACLs and Cross-Scope Security',
                            'Import Sets and Transform Maps',
                            'Automated Test Framework (ATF)',
                            'Source Control and Git Integration'
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 'owlcoder',
        icon: '🦉',
        name: 'Owl Coder',
        year: 'Exclusive For 2028 Passouts',
        banner: '/assets/images/srkr/project-images/Torii_Program_banners/Owlcoder.png',
        tagline: 'Elite Competitive Programming & Advanced DSA',
        description: 'An exclusive program for coding champions focusing on advanced algorithms, competitive programming, and high-package placement preparation.',
        badge: 'Elite Competitive Track',
        themeColor: 'var(--srkr-primary)',
        accentBg: 'var(--srkr-bg-coral-tint)',
        courses: [
            {
                id: 'owl-adv-dsa',
                title: 'Advanced Competitive Programming & DSA Mastery',
                level: '',
                prerequisites: 'Strong DSA & Coding Foundations',
                overview: 'Intensive 21-module advanced roadmap covering complexity analysis, advanced data structures, Graph algorithms, DP patterns, Segment Trees, and competitive number theory.',
                outcomes: [
                    'Master Big-O, Big-Theta, and Big-Omega asymptotic complexity analysis',
                    'Implement advanced Sorting, Searching on Answer, and Kadane / Prefix Sum patterns',
                    'Solve Hard-tier Recursion, Backtracking (N-Queens, Sudoku), and Monotonic Stacks',
                    'Master complete Tree and Graph algorithms (Shortest Paths, MST, DSU, Bridges)',
                    'Master Dynamic Programming patterns (1D, 2D Grid, Knapsack, Bitmask, Digit DP)',
                    'Implement Segment Trees, Fenwick Trees, String Algorithms (KMP, Z-Algorithm), and Number Theory'
                ],
                modules: [
                    {
                        moduleNumber: 'Module 1',
                        title: 'Complexity Analysis',
                        duration: 'Core',
                        topics: [
                            'Big-O, Big-Theta & Big-Omega Asymptotic Analysis (Detailed)',
                            'Recurrence Relations & Master Theorem'
                        ]
                    },
                    {
                        moduleNumber: 'Module 2',
                        title: 'Sorting (Advanced)',
                        duration: 'Core',
                        topics: [
                            'Merge Sort Implementation & Inversion Count',
                            'Quick Sort (Lomuto & Hoare Partitioning)',
                            'Heap Sort & Priority Queue Sorting'
                        ]
                    },
                    {
                        moduleNumber: 'Module 3',
                        title: 'Arrays (Advanced)',
                        duration: 'Core',
                        topics: [
                            'Array Rearrangement & Rotation Techniques',
                            'Kadane\'s Algorithm for Maximum Subarray Sum',
                            'Prefix Sum & 2D Difference Array Optimization'
                        ]
                    },
                    {
                        moduleNumber: 'Module 4',
                        title: 'Searching (Advanced)',
                        duration: 'Core',
                        topics: [
                            'Binary Search on Answer Space (Predicate Functions)',
                            'Binary Search on Rotated & Modified Arrays'
                        ]
                    },
                    {
                        moduleNumber: 'Module 5',
                        title: 'Strings (Advanced)',
                        duration: 'Core',
                        topics: [
                            'Advanced String Manipulation & Substring Problems',
                            'String Polynomial Rolling Hashing Basics'
                        ]
                    },
                    {
                        moduleNumber: 'Module 6',
                        title: 'Linked List (Advanced)',
                        duration: 'Core',
                        topics: [
                            'Singly, Doubly & Circular Linked List Operations',
                            'Floyd\'s Cycle Detection, K-Group Reversal & Multi-Way Merge'
                        ]
                    },
                    {
                        moduleNumber: 'Module 7',
                        title: 'Recursion & Backtracking (Advanced)',
                        duration: 'Core',
                        topics: [
                            'Advanced Recursion State Trees & Call Stack Memory',
                            'N-Queens, Sudoku Solver & Complex Matrix Backtracking',
                            'Full Permutations, Combinations & Subsets Generation'
                        ]
                    },
                    {
                        moduleNumber: 'Module 8',
                        title: 'Bit Manipulation',
                        duration: 'Core',
                        topics: [
                            'Bit Manipulation Full Pattern Set & Bitmasks',
                            'Fast Exponentiation & Bitwise Subsets Generation'
                        ]
                    },
                    {
                        moduleNumber: 'Module 9',
                        title: 'Stack & Queue',
                        duration: 'Core',
                        topics: [
                            'Stack Advanced Applications & Expression Evaluation',
                            'Queue, Deque & Circular Queue Architecture',
                            'Monotonic Stack & Monotonic Queue Patterns'
                        ]
                    },
                    {
                        moduleNumber: 'Module 10',
                        title: 'Two Pointer & Sliding Window',
                        duration: 'Core',
                        topics: [
                            'Two Pointer Advanced Problems (Opposite Ends & Meet in Middle)',
                            'Sliding Window Dynamic Subarray & Substring Patterns'
                        ]
                    },
                    {
                        moduleNumber: 'Module 11',
                        title: 'Hashing',
                        duration: 'Core',
                        topics: [
                            'Advanced Frequency Counting & Custom Hash Functions',
                            'Target Pair & Subarray Sum Hashing Optimization'
                        ]
                    },
                    {
                        moduleNumber: 'Module 12',
                        title: 'Heaps (Advanced)',
                        duration: 'Core',
                        topics: [
                            'Min-Heap & Max-Heap Custom Comparators',
                            'Priority Queue Advanced K-Way Merge & Median Maintenance'
                        ]
                    },
                    {
                        moduleNumber: 'Module 13',
                        title: 'Greedy Algorithms',
                        duration: 'Core',
                        topics: [
                            'Greedy Choice Property Proofs & Full Pattern Set',
                            'Interval Scheduling, Huffman Coding & Gas Station Problems'
                        ]
                    },
                    {
                        moduleNumber: 'Module 14',
                        title: 'Divide & Conquer',
                        duration: 'Core',
                        topics: [
                            'Divide and Conquer Algorithmic Paradigm',
                            'Closest Pair of Points & Matrix Multiplication'
                        ]
                    },
                    {
                        moduleNumber: 'Module 15',
                        title: 'Trees (Complete)',
                        duration: 'Core',
                        topics: [
                            'Binary Trees & Binary Search Trees (BST) Full Concepts',
                            'Recursive & Iterative Tree Traversals',
                            'Diameter, Lowest Common Ancestor (LCA) & Tree Views',
                            'Tree Serialization, Deserialization & Construction'
                        ]
                    },
                    {
                        moduleNumber: 'Module 16',
                        title: 'Tries',
                        duration: 'Core',
                        topics: [
                            'Trie Construction, Insertion & Prefix Search',
                            'Trie Advanced Applications (Auto-complete & Maximum XOR Pair)'
                        ]
                    },
                    {
                        moduleNumber: 'Module 17',
                        title: 'Graphs (Complete)',
                        duration: 'Core',
                        topics: [
                            'Graph Representations (Adjacency Matrix & List)',
                            'Advanced BFS & DFS Traversals & Cycle Detection',
                            'Shortest Path: Dijkstra, Bellman-Ford & Floyd-Warshall',
                            'Minimum Spanning Trees: Prim\'s & Kruskal\'s Algorithms',
                            'Topological Sorting & Disjoint Set Union (DSU / Union-Find)',
                            'Strongly Connected Components (SCC), Bridges & Articulation Points'
                        ]
                    },
                    {
                        moduleNumber: 'Module 18',
                        title: 'Dynamic Programming (Complete)',
                        duration: 'Core',
                        topics: [
                            'DP 1D Patterns & Transition States',
                            'DP 2D & Matrix Grid Patterns',
                            'Knapsack Patterns (0/1, Unbounded, Fractional)',
                            'String DP: Longest Common Subsequence (LCS), Edit Distance, Palindromes',
                            'Advanced DP: Bitmask DP, Digit DP & Tree DP'
                        ]
                    },
                    {
                        moduleNumber: 'Module 19',
                        title: 'Segment Tree & Fenwick Tree',
                        duration: 'CP Track',
                        topics: [
                            'Segment Tree Construction, Point Updates & Range Queries',
                            'Fenwick Tree (Binary Indexed Tree / BIT) Operations'
                        ]
                    },
                    {
                        moduleNumber: 'Module 20',
                        title: 'String Algorithms',
                        duration: 'CP Track',
                        topics: [
                            'Knuth-Morris-Pratt (KMP) Pattern Matching',
                            'Z-Algorithm for Pattern Searching',
                            'Rabin-Karp Rolling Hash Algorithm',
                            'Manacher\'s Algorithm for Longest Palindromic Substring'
                        ]
                    },
                    {
                        moduleNumber: 'Module 21',
                        title: 'Number Theory',
                        duration: 'CP Track',
                        topics: [
                            'Greatest Common Divisor (GCD) & Extended Euclidean Algorithm',
                            'Sieve of Eratosthenes & Prime Factorization',
                            'Modular Arithmetic, Modular Inverse & Fermat\'s Little Theorem'
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 'mooncoder',
        icon: '🌙',
        name: 'Moon Coder',
        year: 'Exclusive For 2029 Passouts',
        banner: '/assets/images/srkr/project-images/Torii_Program_banners/Moon_coder.png',
        tagline: 'Core Problem Solving & DSA Readiness',
        description: 'Comprehensive 14-module core problem-solving curriculum taking learners from Arrays and Strings through Linear Data Structures, Two Pointers, and Backtracking — with weekly contest upsolving.',
        badge: 'Master Problem Solving Track',
        themeColor: 'var(--srkr-secondary)',
        accentBg: 'var(--srkr-bg-warm-tint)',
        // Intake ran 2026-10-24 → 2026-10-26 for the SkillUp Coder shortlist and is
        // now closed — the card carries the red badge and loses its Register CTA.
        // Flip back to `registrationsOpen: true` to reopen, together with the
        // matching `open` flag in lib/registration-schema.js, which is what the
        // form and the API actually enforce. `registrationKey` is the
        // REGISTRATION_PROGRAMS key the form opens on.
        registrationsClosed: true,
        registrationKey: 'mooncoder',
        courses: [
            {
                id: 'moon-dsa-mastery',
                title: 'Core Problem Solving & DSA Readiness',
                level: '',
                prerequisites: 'Beginner Friendly — Designed for BTech Coursework Pace',
                overview: 'Sequential 14-module coverage from Arrays and Strings through Math, Sorting, Searching, Hashing, Linked Lists, Stacks, Queues, Two Pointers, and Backtracking — paired with weekly contest upsolving on CodeChef and LeetCode.',
                // The program's specialty — rendered as the highlighted "Contest Upsolving" tab.
                contest: MOON_CONTEST,
                outcomes: [
                    'Compete every week on CodeChef and LeetCode, then upsolve what you missed',
                    'Solve standard problems in Arrays, Strings, Math, Sorting, and Searching',
                    'Implement core data structures: HashMaps, Linked Lists, Stacks, and Queues',
                    'Apply algorithmic patterns: Two Pointers, Sliding Window, Prefix Sum, and Backtracking',
                    'Build strong problem-solving foundations ready for competitive coding'
                ],
                modules: [
                    {
                        moduleNumber: 'Module 1',
                        title: 'Arrays',
                        duration: 'Core',
                        topics: [
                            '1D Arrays & Memory Layout',
                            '2D Arrays & Matrix Traversals',
                            'Basic Array Manipulations & Problem Solving'
                        ]
                    },
                    {
                        moduleNumber: 'Module 2',
                        title: 'Strings',
                        duration: 'Core',
                        topics: [
                            'String Basics & Memory Representation',
                            'String Manipulation Problems',
                            'Palindrome Checking & Pattern Matching'
                        ]
                    },
                    {
                        moduleNumber: 'Module 3',
                        title: 'Math & Number Problems',
                        duration: 'Core',
                        topics: [
                            'Number Theory & Digit Extraction Problems',
                            'Basic Math: GCD, LCM, Series & Prime Numbers'
                        ]
                    },
                    {
                        moduleNumber: 'Module 4',
                        title: 'Time & Space Complexity',
                        duration: 'Core',
                        topics: [
                            'Big-O Notation Fundamentals',
                            'Analyzing Loops, Nested Loops & Space Constraints'
                        ]
                    },
                    {
                        moduleNumber: 'Module 5',
                        title: 'Recursion',
                        duration: 'Core',
                        topics: [
                            'Recursion Fundamentals & Call Stack Memory',
                            'Array & String Recursion Problems',
                            'Introduction to Basic Backtracking'
                        ]
                    },
                    {
                        moduleNumber: 'Module 6',
                        title: 'Bit Manipulation (Basic)',
                        duration: 'Core',
                        topics: [
                            'Bitwise Operators (&, |, ^, ~, <<, >>)',
                            'Bitwise Masking & Problem Solving Basics'
                        ]
                    },
                    {
                        moduleNumber: 'Module 7',
                        title: 'Sorting',
                        duration: 'Core',
                        topics: [
                            'Bubble Sort Algorithm',
                            'Selection Sort Algorithm',
                            'Insertion Sort Algorithm'
                        ]
                    },
                    {
                        moduleNumber: 'Module 8',
                        title: 'Searching',
                        duration: 'Core',
                        topics: [
                            'Linear Search Implementation',
                            'Binary Search Fundamentals & Iterative / Recursive Logic'
                        ]
                    },
                    {
                        moduleNumber: 'Module 9',
                        title: 'Hashing',
                        duration: 'Core',
                        topics: [
                            'HashMap & HashSet Architecture',
                            'Frequency Counting & Fast Lookup Problems'
                        ]
                    },
                    {
                        moduleNumber: 'Module 10',
                        title: 'Linked List',
                        duration: 'Core',
                        topics: [
                            'Singly Linked List (Creation, Insertion, Deletion)',
                            'Doubly Linked List Implementation',
                            'Core Problems: Traversal, Reversal & Cycle Detection'
                        ]
                    },
                    {
                        moduleNumber: 'Module 11',
                        title: 'Stack',
                        duration: 'Core',
                        topics: [
                            'Stack Concepts & Array/Linked List Implementation',
                            'Basic Applications (Balanced Parentheses & Evaluation)'
                        ]
                    },
                    {
                        moduleNumber: 'Module 12',
                        title: 'Queue',
                        duration: 'Core',
                        topics: [
                            'Queue Concept & Implementation',
                            'Circular Queue & Deque Basics'
                        ]
                    },
                    {
                        moduleNumber: 'Module 13',
                        title: 'Two Pointer & Sliding Window',
                        duration: 'Core',
                        topics: [
                            'Two Pointer Technique (Opposite Ends & Same Direction)',
                            'Sliding Window Technique (Fixed & Dynamic Window)',
                            'Prefix Sum Basics & Subarray Problems'
                        ]
                    },
                    {
                        moduleNumber: 'Module 14',
                        title: 'Backtracking',
                        duration: 'Core',
                        topics: [
                            'Subsets & Permutations Generation',
                            'Basic Grid & Matrix Path Backtracking'
                        ]
                    }
                ]
            }
        ]
    }
];

export default programsData;
