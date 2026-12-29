import type { MCQQuestion } from '../types/exam';

/**
 * Additional BPSC TRE PGT Computer Science exam-pattern MCQs mapped directly
 * to the exact folders & books discovered in the user's Google Drive:
 * - BPSC/ (Question Paper, GK GS)
 * - PW Notes/ (OS sanchit jain.pdf, BPSC class, UGC)
 * - ALGORITHAMS STET/ (AlgorithmAnalysis_1.pdf)
 * - IT 402/ (Class 10 Part A & B, Class IX IT)
 * - IGNOU/ (AI, Basic, C, C++, COA, Design Analysis and Algorithms, Network)
 * - Learning_Python by mark lutz.pdf
 * - First–Fifth Semester & e-Books (Pdf)
 */
export const DRIVE_RESEARCHED_QUESTIONS: MCQQuestion[] = [
  // --- BPSC (Question Paper & GK GS / Core CS) ---
  {
    id: 'drv_bpsc_001',
    category: 'BPSC',
    topic: 'BPSC PYQ — Boolean Logic & K-Map',
    question:
      'In a 4-variable Karnaugh Map (K-Map), how many minterms are eliminated (combined) when you form an octet (group of 8 adjacent 1s)?',
    options: [
      '1 variable is eliminated',
      '2 variables are eliminated',
      '3 variables are eliminated',
      'All 4 variables are eliminated',
    ],
    correctIndex: 2,
    explanation:
      'A group of 2^k adjacent cells in a K-Map eliminates k variables from the product term. Since an octet has 8 = 2^3 cells, it eliminates exactly 3 variables, leaving a single-literal term.',
  },
  {
    id: 'drv_bpsc_002',
    category: 'BPSC',
    topic: 'BPSC PYQ — Computer Organization',
    question:
      'Which register in the CPU always holds the memory address of the NEXT instruction to be fetched from main memory?',
    options: [
      'Instruction Register (IR)',
      'Program Counter (PC)',
      'Memory Buffer Register (MBR)',
      'Accumulator (AC)',
    ],
    correctIndex: 1,
    explanation:
      'The Program Counter (PC) tracks the address of the next instruction to execute and automatically increments after each fetch. The Instruction Register (IR) holds the currently fetched instruction opcode itself.',
  },
  {
    id: 'drv_bpsc_003',
    category: 'BPSC',
    topic: 'BPSC PYQ — Data Structures',
    question:
      'What is the maximum number of nodes possible in a binary tree of height h (where the root alone has height 0)?',
    options: ['2^h − 1', '2^(h+1) − 1', '2^(h−1)', '2h + 1'],
    correctIndex: 1,
    explanation:
      'When the root is at height 0, level i can hold at most 2^i nodes. Summing 2^0 + 2^1 + ... + 2^h yields 2^(h+1) − 1 maximum nodes (2^h − 1 applies only when root height is defined as 1).',
  },
  {
    id: 'drv_bpsc_004',
    category: 'BPSC',
    topic: 'BPSC PYQ — Cyber Security & IT Act',
    question:
      'Which type of malware secretly monitors a user’s keystrokes or activity without consent and exfiltrates credentials to an attacker?',
    options: ['Worm', 'Spyware / Keylogger', 'Firewall', 'Ad-blocker'],
    correctIndex: 1,
    explanation:
      'Spyware (specifically keyloggers) silently records user input such as passwords and banking details and transmits them to an attacker. A worm is defined by self-replication across networks without requiring a host program.',
  },
  {
    id: 'drv_bpsc_005',
    category: 'BPSC',
    topic: 'BPSC PYQ — Web Technologies',
    question:
      'Which HTTP status code indicates that a requested resource has NOT been found on the web server?',
    options: ['200', '301', '404', '503'],
    correctIndex: 2,
    explanation:
      'HTTP 404 (Not Found) is a client error indicating the server could not locate the requested URL. 200 means OK, 301 is a permanent redirect, and 503 means Service Unavailable (server error).',
  },

  // --- PW Notes (OS sanchit jain.pdf, UGC, BPSC class) ---
  {
    id: 'drv_pw_001',
    category: 'PW Notes',
    topic: 'OS (Sanchit Jain) — Thrashing',
    question:
      'In Operating Systems, what phenomenon occurs when a system spends more time swapping pages between RAM and disk than actually executing instructions?',
    options: ['Convoy Effect', 'Thrashing', 'Belady’s Anomaly', 'Starvation'],
    correctIndex: 1,
    explanation:
      'Thrashing happens when the degree of multiprogramming is too high for available physical frames, causing constant page faults and collapsing CPU utilization. The Convoy Effect occurs in FCFS CPU scheduling.',
  },
  {
    id: 'drv_pw_002',
    category: 'PW Notes',
    topic: 'OS (Sanchit Jain) — Page Replacement',
    question:
      'Which page replacement algorithm can unexpectedly suffer from Belady’s Anomaly (MORE page faults when MORE memory frames are allocated)?',
    options: [
      'LRU (Least Recently Used)',
      'Optimal Page Replacement',
      'FIFO (First-In, First-Out)',
      'Working Set Algorithm',
    ],
    correctIndex: 2,
    explanation:
      'FIFO is not a stack algorithm, so increasing the number of frames can increase page faults for certain reference strings (Belady’s Anomaly). Both LRU and Optimal satisfy the inclusion property and are immune to this anomaly.',
  },
  {
    id: 'drv_pw_003',
    category: 'PW Notes',
    topic: 'OS (Sanchit Jain) — Semaphores',
    question:
      'A counting semaphore is initialized to 5. After 8 P() (wait) operations and 4 V() (signal) operations are executed, what is the current value of the semaphore?',
    options: ['0', '1', '−1', '2'],
    correctIndex: 1,
    explanation:
      'Each P()/wait decrements the semaphore by 1 and each V()/signal increments it by 1. Starting from 5: 5 − 8 + 4 = 1.',
  },
  {
    id: 'drv_pw_004',
    category: 'PW Notes',
    topic: 'UGC / Theory — Regular Expressions',
    question:
      'Which of the following languages over Σ = {a, b} is NOT regular?',
    options: [
      'Strings ending with "ab"',
      'Strings with an even number of a’s',
      '{ a^n b^n | n ≥ 1 }',
      'Strings of length exactly 5',
    ],
    correctIndex: 2,
    explanation:
      'The language { a^n b^n | n ≥ 1 } requires unbounded counting/matching of a’s against b’s, which a finite automaton cannot perform (violates the Pumping Lemma). It is a Context-Free Language requiring a stack (PDA).',
  },
  {
    id: 'drv_pw_005',
    category: 'PW Notes',
    topic: 'OS (Sanchit Jain) — Banker’s Algorithm',
    question:
      'Dijkstra’s Banker’s Algorithm is primarily used by an Operating System for:',
    options: [
      'Deadlock Prevention',
      'Deadlock Avoidance',
      'CPU Scheduling',
      'Page Table Compression',
    ],
    correctIndex: 1,
    explanation:
      'The Banker’s Algorithm dynamically checks whether granting a resource request keeps the system in a safe state before allocating it, which is classic Deadlock Avoidance. Prevention breaks one of the four Coffman conditions structurally.',
  },

  // --- ALGORITHAMS STET (AlgorithmAnalysis_1.pdf) ---
  {
    id: 'drv_algo_001',
    category: 'ALGORITHAMS STET',
    topic: 'Algorithm Analysis — Asymptotic Notation',
    question:
      'Which asymptotic notation represents a TIGHT bound (both upper and lower bound within constant factors) on the growth rate of an algorithm?',
    options: ['Big-O (O)', 'Big-Omega (Ω)', 'Big-Theta (Θ)', 'Little-o (o)'],
    correctIndex: 2,
    explanation:
      'Big-Theta (Θ) bounds a function tightly from both above and below (c₁·g(n) ≤ f(n) ≤ c₂·g(n)). Big-O provides only an asymptotic upper bound, and Big-Omega provides only a lower bound.',
  },
  {
    id: 'drv_algo_002',
    category: 'ALGORITHAMS STET',
    topic: 'Algorithm Analysis — Stability',
    question:
      'Which of the following sorting algorithms is inherently STABLE (preserves the relative order of equal keys) in its standard implementation?',
    options: ['Merge Sort', 'Heap Sort', 'Quick Sort', 'Selection Sort'],
    correctIndex: 0,
    explanation:
      'Merge Sort preserves equal elements’ original order when merging left before right on ties. Standard Heap Sort, Quick Sort, and Selection Sort perform long-distance swaps that can reorder equal keys.',
  },
  {
    id: 'drv_algo_003',
    category: 'ALGORITHAMS STET',
    topic: 'Algorithm Analysis — Dynamic Programming',
    question:
      'Which of the following problems CANNOT be solved optimally using a Greedy strategy and instead requires Dynamic Programming?',
    options: [
      'Fractional Knapsack',
      '0/1 Knapsack',
      'Huffman Coding',
      'Activity Selection',
    ],
    correctIndex: 1,
    explanation:
      'In the 0/1 Knapsack problem, items cannot be split, so picking the highest value/weight ratio greedily can leave suboptimal capacity unused; DP is required. Fractional Knapsack, Huffman Coding, and Activity Selection all satisfy the greedy-choice property.',
  },
  {
    id: 'drv_algo_004',
    category: 'ALGORITHAMS STET',
    topic: 'Algorithm Analysis — Graph Traversal',
    question:
      'What is the time complexity of Breadth-First Search (BFS) on a graph with V vertices and E edges when represented using an adjacency list?',
    options: ['O(V²)', 'O(V + E)', 'O(V · E)', 'O(log V)'],
    correctIndex: 1,
    explanation:
      'With an adjacency list, BFS visits each vertex once and inspects each edge once (twice for undirected graphs), yielding O(V + E) time. O(V²) occurs when an adjacency matrix is used.',
  },
  {
    id: 'drv_algo_005',
    category: 'ALGORITHAMS STET',
    topic: 'Algorithm Analysis — Searching',
    question:
      'For a sorted array of 1,024 elements, what is the maximum number of key comparisons required by Binary Search in the worst case?',
    options: ['10', '11', '512', '1024'],
    correctIndex: 1,
    explanation:
      'Binary Search performs at most ⌊log₂(n)⌋ + 1 comparisons in the worst case. For n = 1,024, log₂(1024) = 10, so the maximum is 10 + 1 = 11 comparisons.',
  },

  // --- IT 402 (Class 10 Part A & B, Class IX) ---
  {
    id: 'drv_it_001',
    category: 'IT 402',
    topic: 'IT 402 Part B — Digital Documentation',
    question:
      'In LibreOffice Writer / Word, which feature merges a main document (such as a certificate or invitation) with a structured data source to generate personalized copies?',
    options: ['Track Changes', 'Mail Merge', 'Macro Recorder', 'Page Break'],
    correctIndex: 1,
    explanation:
      'Mail Merge connects a template document with a spreadsheet or address list so each recipient gets a personalized letter, label, or certificate automatically. Track Changes records edits for review.',
  },
  {
    id: 'drv_it_002',
    category: 'IT 402',
    topic: 'IT 402 Part B — Electronic Spreadsheets',
    question:
      'Which spreadsheet "What-If" analysis tool works backward from a desired output value to find the exact input value needed in a single cell?',
    options: ['Solver', 'Goal Seek', 'Subtotals', 'Pivot Table'],
    correctIndex: 1,
    explanation:
      'Goal Seek solves for one unknown input cell to hit a specific target result in a formula cell. Pivot Tables summarize large datasets, while Solver handles multiple variables and constraints.',
  },
  {
    id: 'drv_it_003',
    category: 'IT 402',
    topic: 'IT 402 Part B — DBMS Forms & Reports',
    question:
      'In a relational DBMS like LibreOffice Base, which database object is specifically designed to present summarized query/table data in a formatted, print-ready layout?',
    options: ['Table', 'Form', 'Report', 'Index'],
    correctIndex: 2,
    explanation:
      'Reports format data cleanly with headers, totals, and page layouts for printing or sharing. Forms provide an interactive UI for entering and editing records one at a time.',
  },
  {
    id: 'drv_it_004',
    category: 'IT 402',
    topic: 'IT 402 Part A — Employability Skills',
    question:
      'Which type of communication barrier occurs when technical jargon or language differences prevent the receiver from understanding the sender’s message?',
    options: [
      'Physical Barrier',
      'Linguistic / Semantic Barrier',
      'Mechanical Barrier',
      'Thermal Barrier',
    ],
    correctIndex: 1,
    explanation:
      'Linguistic (or semantic) barriers arise from unfamiliar language, idioms, or jargon that obscure the intended meaning. Physical barriers refer to environmental obstacles like noise or distance.',
  },
  {
    id: 'drv_it_005',
    category: 'IT 402',
    topic: 'IT 402 Class IX — Computer Basics',
    question:
      'Which of the following is volatile memory that loses all stored data immediately when the computer power is turned off?',
    options: ['ROM', 'SSD', 'RAM', 'DVD-ROM'],
    correctIndex: 2,
    explanation:
      'RAM (Random Access Memory) is volatile primary memory used for active programs and data while powered on. ROM, SSD, and optical disks are non-volatile storage.',
  },

  // --- IGNOU (AI, C, C++, COA, DAA, Network) ---
  {
    id: 'drv_ignou_001',
    category: 'IGNOU',
    topic: 'IGNOU AI — Search Algorithms',
    question:
      'In Artificial Intelligence, A* search is guaranteed to find the optimal (least-cost) path if its heuristic function h(n) is:',
    options: [
      'Always greater than the true cost',
      'Admissible (never overestimates the true remaining cost)',
      'Always equal to zero and randomized',
      'Negative for goal nodes',
    ],
    correctIndex: 1,
    explanation:
      'An admissible heuristic satisfies 0 ≤ h(n) ≤ h*(n), ensuring A* never skips a cheaper path to the goal. Setting h(n) = 0 reduces A* to Uniform Cost Search (still optimal, just uninformed).',
  },
  {
    id: 'drv_ignou_002',
    category: 'IGNOU',
    topic: 'IGNOU C — Pointers & Storage Classes',
    question:
      'In C programming, what happens to the value of a `static` local variable declared inside a function after that function returns?',
    options: [
      'It is destroyed and re-initialized on the next call',
      'It causes a compilation error',
      'It retains its value in memory across multiple calls to the function',
      'It becomes accessible globally from every file',
    ],
    correctIndex: 2,
    explanation:
      'A `static` local variable has static storage duration (lives for the entire program execution) while keeping local block scope, so it preserves its value between function calls without polluting the global namespace.',
  },
  {
    id: 'drv_ignou_003',
    category: 'IGNOU',
    topic: 'IGNOU C++ — OOP Concepts',
    question:
      'In C++, which type of inheritance creates the classic "Diamond Problem" that is resolved using the `virtual` keyword on the base class?',
    options: [
      'Single Inheritance',
      'Multilevel Inheritance',
      'Hierarchical Inheritance',
      'Hybrid (Multipath) Inheritance',
    ],
    correctIndex: 3,
    explanation:
      'When two intermediate classes inherit from a common base class and a derived class inherits from both (multipath/hybrid inheritance), ambiguity arises over duplicated base sub-objects. Declaring virtual inheritance ensures only one shared base instance exists.',
  },
  {
    id: 'drv_ignou_004',
    category: 'IGNOU',
    topic: 'IGNOU COA — Pipelining',
    question:
      'Which type of CPU pipeline hazard occurs when an instruction tries to read a register value before a previous instruction has finished writing it back?',
    options: [
      'Structural Hazard',
      'Data Hazard (RAW)',
      'Control Hazard',
      'Thermal Hazard',
    ],
    correctIndex: 1,
    explanation:
      'A Read-After-Write (RAW) dependency is a Data Hazard, commonly mitigated by operand forwarding (bypassing) or pipeline stalls. Control hazards come from branches/jumps, and structural hazards come from hardware resource conflicts.',
  },
  {
    id: 'drv_ignou_005',
    category: 'IGNOU',
    topic: 'IGNOU Network — Switching & Protocols',
    question:
      'Which protocol automatically assigns IP addresses, subnet masks, and default gateways dynamically to hosts joining a TCP/IP network?',
    options: ['DNS', 'ARP', 'DHCP', 'SMTP'],
    correctIndex: 2,
    explanation:
      'DHCP (Dynamic Host Configuration Protocol) leases IP configuration parameters automatically via the DORA handshake. DNS resolves domain names to IPs, ARP resolves IPs to MAC addresses, and SMTP sends email.',
  },

  // --- Python (Learning_Python by mark lutz.pdf) ---
  {
    id: 'drv_py_001',
    category: 'Python',
    topic: 'Learning Python (Mark Lutz) — Generators',
    question:
      'In Python, what does replacing `return` with `yield` inside a function definition create?',
    options: [
      'A recursive lambda',
      'A generator function that produces values lazily via an iterator',
      'A static class method',
      'A multithreaded daemon',
    ],
    correctIndex: 1,
    explanation:
      'Any function containing `yield` compiles into a generator function that returns a generator object. It pauses execution at each `yield`, saving local state and resuming on the next `next()` call, which saves memory for large sequences.',
  },
  {
    id: 'drv_py_002',
    category: 'Python',
    topic: 'Learning Python (Mark Lutz) — Comprehensions',
    question:
      'What is the output of `[x * x for x in range(5) if x % 2 == 1]` in Python?',
    options: ['[0, 4, 16]', '[1, 9]', '[1, 9, 25]', '[1, 3]'],
    correctIndex: 1,
    explanation:
      '`range(5)` produces 0, 1, 2, 3, 4. Filtering `x % 2 == 1` keeps 1 and 3, and squaring each produces `[1, 9]`.',
  },
  {
    id: 'drv_py_003',
    category: 'Python',
    topic: 'Learning Python (Mark Lutz) — Shallow vs Deep Copy',
    question:
      'If `a = [[1, 2], [3, 4]]` and `b = a.copy()`, what happens to `a[0][0]` after executing `b[0][0] = 99`?',
    options: [
      '`a[0][0]` stays `1` because `.copy()` always deep-copies',
      '`a[0][0]` becomes `99` because `.copy()` creates only a shallow copy',
      'A `TypeError` is raised',
      '`a` becomes empty',
    ],
    correctIndex: 1,
    explanation:
      '`list.copy()` creates a shallow copy: a new outer list containing references to the exact same inner lists. Mutating `b[0][0]` therefore mutates `a[0][0]`; use `copy.deepcopy(a)` for independent nested lists.',
  },
  {
    id: 'drv_py_004',
    category: 'Python',
    topic: 'Learning Python (Mark Lutz) — Exceptions',
    question:
      'In a Python `try / except / else / finally` block, when does the `else` block execute?',
    options: [
      'Only when an exception IS raised inside `try`',
      'Always, whether an exception occurred or not',
      'Only when NO exception is raised inside `try`',
      'Only after `finally` fails',
    ],
    correctIndex: 2,
    explanation:
      'The `else` clause runs exclusively if the `try` block completes without raising any exception. The `finally` clause always runs regardless of whether an exception occurred.',
  },
  {
    id: 'drv_py_005',
    category: 'Python',
    topic: 'Learning Python (Mark Lutz) — Dictionaries',
    question:
      'Which method safely retrieves a value from a Python dictionary `d` and returns a fallback default instead of raising a `KeyError` if the key is missing?',
    options: ['d.find(k)', 'd.get(k, default)', 'd.lookup(k)', 'd.pop(k)'],
    correctIndex: 1,
    explanation:
      '`dict.get(key, default)` returns `default` (or `None` if omitted) without raising `KeyError` when the key is absent. Direct indexing `d[k]` and `d.pop(k)` without a default raise `KeyError`.',
  },

  // --- Semesters (First–Fifth Semester CS Degree Notes) ---
  {
    id: 'drv_sem_001',
    category: 'Semesters',
    topic: 'DBMS — Relational Algebra',
    question:
      'Which Relational Algebra operator selects specific ROWS (tuples) from a relation that satisfy a given Boolean predicate?',
    options: [
      'Projection (π)',
      'Selection (σ)',
      'Cartesian Product (×)',
      'Rename (ρ)',
    ],
    correctIndex: 1,
    explanation:
      'Selection (σ) filters tuples (rows) horizontally according to a condition. Projection (π) filters attributes (columns) vertically.',
  },
  {
    id: 'drv_sem_002',
    category: 'Semesters',
    topic: 'Software Engineering — Testing',
    question:
      'Which software testing technique derives test cases strictly from functional specifications WITHOUT inspecting internal source code?',
    options: [
      'White-Box Testing',
      'Path Coverage Testing',
      'Black-Box Testing',
      'Cyclomatic Complexity Testing',
    ],
    correctIndex: 2,
    explanation:
      'Black-Box testing (such as Equivalence Partitioning and Boundary Value Analysis) tests inputs against expected outputs purely from requirements. White-Box testing examines internal code structure and execution paths.',
  },
  {
    id: 'drv_sem_003',
    category: 'Semesters',
    topic: 'Discrete Maths — Graph Theory',
    question:
      'According to the Handshaking Lemma in an undirected graph, the sum of degrees of all vertices equals:',
    options: ['|V| − 1', '|E|', '2 · |E|', '|V| · |E|'],
    correctIndex: 2,
    explanation:
      'Every undirected edge connects two endpoints, contributing 1 to the degree of each endpoint, so the total sum of degrees is exactly 2|E| (always an even number).',
  },
  {
    id: 'drv_sem_004',
    category: 'Semesters',
    topic: 'Computer Networks — Flow & Error Control',
    question:
      'In the OSI/TCP-IP stack, which protocol converts a known IPv4 address into its corresponding 48-bit physical MAC address on a local LAN?',
    options: ['DNS', 'RARP', 'ARP', 'ICMP'],
    correctIndex: 2,
    explanation:
      'ARP (Address Resolution Protocol) broadcasts a request on the LAN to map a known Layer-3 IPv4 address to its Layer-2 MAC address. ICMP is used for error reporting and diagnostics like `ping`.',
  },
  {
    id: 'drv_sem_005',
    category: 'Semesters',
    topic: 'Operating Systems — Memory Fragmentation',
    question:
      'Which memory allocation scheme suffers from EXTERNAL fragmentation when free memory is broken into scattered non-contiguous holes too small for a new process?',
    options: [
      'Paging',
      'Variable-Size Contiguous Partitioning / Segmentation',
      'Demand Paging',
      'TLB Caching',
    ],
    correctIndex: 1,
    explanation:
      'Contiguous variable partitioning and segmentation allocate variable-sized blocks, leaving scattered unusable gaps (external fragmentation) that require compaction. Fixed-size Paging eliminates external fragmentation (though it can have small internal fragmentation in the last page).',
  },
];
