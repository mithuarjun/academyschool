import type { CSNote } from '../types/exam';

/**
 * Offline Computer Science Encyclopedia & Revision Notes
 * Aligned with the user's real study folders & textbooks (IGNOU, PW Notes / Sanchit Jain OS,
 * AlgorithmAnalysis_1.pdf, Learning Python by Mark Lutz, IT 402 Class IX & X, Semesters)
 * plus crisp Sanfoundry-style exam-oriented tables, formulas, and trap alerts.
 */
export const CS_NOTES: CSNote[] = [
  {
    id: 'note_os_scheduling',
    category: 'PW Notes',
    subject: 'Operating Systems',
    title: 'CPU Scheduling Algorithms',
    sourceBook: 'PW Notes — OS (Sanchit Jain)',
    summary:
      'CPU scheduling determines which ready process receives the CPU next to maximize utilization and throughput while minimizing waiting, turnaround, and response times.',
    keyPoints: [
      'Turnaround Time (TAT) = Completion Time (CT) − Arrival Time (AT).',
      'Waiting Time (WT) = Turnaround Time (TAT) − Burst Time (BT).',
      'FCFS is non-preemptive and suffers from the Convoy Effect when a long process runs first.',
      'SJF (non-preemptive) and SRTF (preemptive) give the minimum average waiting time.',
      'Round Robin (RR) is preemptive, designed for time-sharing systems; performance depends heavily on time quantum q.',
      'Priority Scheduling can cause starvation of low-priority processes — solved using Aging.',
    ],
    table: {
      headers: ['Algorithm', 'Preemptive?', 'Starvation?', 'Key Property'],
      rows: [
        ['FCFS', 'No', 'No', 'Convoy effect'],
        ['SJF', 'No', 'Yes', 'Optimal avg WT (non-preemptive)'],
        ['SRTF', 'Yes', 'Yes', 'Optimal avg WT (preemptive)'],
        ['Round Robin', 'Yes', 'No', 'Fair; uses fixed time quantum'],
        ['Priority', 'Both', 'Yes', 'Solved using Aging'],
      ],
    },
    examTraps: [
      'Large time quantum in Round Robin behaves like FCFS; very small quantum increases context-switch overhead.',
      'Aging gradually increases the priority of waiting processes to prevent indefinite blocking.',
    ],
    keywords: ['cpu', 'scheduling', 'fcfs', 'sjf', 'srtf', 'round robin', 'priority', 'starvation', 'aging', 'convoy'],
  },
  {
    id: 'note_os_deadlock',
    category: 'IGNOU',
    subject: 'Operating Systems',
    title: 'Deadlocks, Coffman Conditions & Banker’s Algorithm',
    sourceBook: 'IGNOU & PW Notes — OS (Sanchit Jain)',
    summary:
      'A deadlock occurs when a set of processes are permanently blocked because each holds a resource and waits for another resource held by someone else in the set.',
    keyPoints: [
      'All 4 Coffman conditions must hold simultaneously: Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait.',
      'Deadlock Prevention eliminates at least one of the four necessary conditions structurally.',
      'Deadlock Avoidance (Banker’s Algorithm by Dijkstra) checks for a Safe State before granting any request.',
      'Safe state guarantees NO deadlock; an Unsafe state does NOT necessarily mean deadlock (it just might lead to one).',
      'Counting Semaphore P()/wait decrements by 1; V()/signal increments by 1.',
    ],
    formulaOrCode: 'Need[i] = Max[i] − Allocation[i]\nSemaphore Final = Initial − count(P) + count(V)',
    examTraps: [
      'Allowing preemption prevents deadlock — it is NOT a Coffman condition (the condition is NO Preemption).',
      'Single-instance Resource Allocation Graph (RAG): cycle ⇔ deadlock. Multi-instance: cycle is necessary but NOT sufficient.',
    ],
    keywords: ['deadlock', 'coffman', 'banker', 'safe state', 'semaphore', 'mutual exclusion', 'preemption', 'circular wait'],
  },
  {
    id: 'note_os_paging',
    category: 'Semesters',
    subject: 'Operating Systems',
    title: 'Virtual Memory, Paging, Page Faults & Thrashing',
    sourceBook: 'PW Notes — OS (Sanchit Jain) & Semesters',
    summary:
      'Paging divides logical memory into fixed-size pages and physical RAM into equal-size frames, eliminating external fragmentation and enabling virtual memory via demand paging.',
    keyPoints: [
      'Logical address = (Page Number p, Offset d); Physical address = (Frame Number f, Offset d).',
      'Page Fault occurs when the CPU references a page whose valid/invalid bit is invalid (not in RAM).',
      'Belady’s Anomaly: adding MORE frames causes MORE page faults in FIFO replacement.',
      'LRU and Optimal are stack algorithms — guaranteed NEVER to suffer from Belady’s Anomaly.',
      'Thrashing: CPU spends more time swapping pages (page faults) than executing instructions.',
      'External fragmentation occurs in variable partitioning & segmentation; fixed paging has only small internal fragmentation.',
    ],
    formulaOrCode: 'Effective Access Time (EMAT) = (1 − p) × ma + p × page_fault_time\nTLB EMAT = h × (t + m) + (1 − h) × (t + 2m)',
    examTraps: [
      'Paging has NO external fragmentation (only internal fragmentation on the last page).',
      'FIFO suffers from Belady’s Anomaly; LRU and Optimal do NOT.',
    ],
    keywords: ['paging', 'page fault', 'thrashing', 'belady', 'fifo', 'lru', 'optimal', 'fragmentation', 'tlb', 'virtual memory'],
  },
  {
    id: 'note_os_disk',
    category: 'PW Notes',
    subject: 'Operating Systems',
    title: 'Disk Scheduling Algorithms (FCFS, SSTF, SCAN, C-SCAN)',
    sourceBook: 'PW Notes — OS (Sanchit Jain)',
    summary:
      'Disk scheduling minimizes seek time by ordering pending cylinder I/O requests efficiently.',
    keyPoints: [
      'FCFS: Services requests in arrival order; fair but high total head movement.',
      'SSTF (Shortest Seek Time First): Picks nearest cylinder; reduces seek time but can starve distant tracks.',
      'SCAN (Elevator): Moves to one end of disk servicing requests, reverses direction to the other end.',
      'C-SCAN (Circular SCAN): Services in one direction only, jumps back to start without servicing — gives more uniform wait times.',
      'LOOK / C-LOOK: Stops at the last actual request instead of going all the way to track 0 or max track.',
    ],
    examTraps: [
      'BPSC often asks which algorithm gives more uniform wait time than SCAN — the answer is always C-SCAN.',
    ],
    keywords: ['disk', 'scan', 'c-scan', 'sstf', 'look', 'c-look', 'seek time', 'elevator'],
  },
  {
    id: 'note_dbms_norm',
    category: 'PW Notes',
    subject: 'DBMS',
    title: 'Normalization (1NF, 2NF, 3NF, BCNF)',
    sourceBook: 'PW Notes & IGNOU — DBMS',
    summary:
      'Normalization decomposes relational tables to eliminate data redundancy and insertion, update, and deletion anomalies using functional dependencies (FDs).',
    keyPoints: [
      '1NF: Every cell holds atomic (indivisible) values — no multi-valued or nested attributes.',
      '2NF: In 1NF + NO partial dependency (non-prime attribute depending on a proper subset of a candidate key).',
      '3NF: In 2NF + NO transitive dependency (for every non-trivial X → Y, X is a super key OR Y is a prime attribute).',
      'BCNF: Strictest of these — for every non-trivial X → Y, X MUST be a super key.',
      'Every relation in BCNF is automatically in 3NF, 2NF, and 1NF (converse is not always true).',
    ],
    table: {
      headers: ['Normal Form', 'Eliminates', 'Key Rule'],
      rows: [
        ['1NF', 'Repeating / multi-valued groups', 'Atomic values only'],
        ['2NF', 'Partial dependency', 'No non-prime depends on part of CK'],
        ['3NF', 'Transitive dependency', 'X is super key OR Y is prime'],
        ['BCNF', 'All FD anomalies', 'X must ALWAYS be a super key'],
      ],
    },
    examTraps: [
      'A 2-attribute table is ALWAYS in BCNF.',
      '3NF guarantees BOTH lossless-join and dependency preservation; BCNF guarantees lossless-join but NOT always dependency preservation.',
    ],
    keywords: ['normalization', '1nf', '2nf', '3nf', 'bcnf', 'functional dependency', 'partial', 'transitive', 'super key', 'candidate key'],
  },
  {
    id: 'note_dbms_acid',
    category: 'Semesters',
    subject: 'DBMS',
    title: 'Transactions, ACID Properties & Conflict Serializability',
    sourceBook: 'Semesters — DBMS',
    summary:
      'A transaction is a logical unit of work that must execute reliably while preserving database consistency even under concurrent access or power failure.',
    keyPoints: [
      'Atomicity: All-or-nothing execution (managed by Recovery Manager).',
      'Consistency: Database moves from one valid state to another (constraints preserved).',
      'Isolation: Concurrent transactions behave as if executed serially (Concurrency Control).',
      'Durability: Once committed, changes persist permanently even after crashes (Write-Ahead Logging).',
      'Conflict Serializability: A schedule is conflict-serializable ⇔ its precedence (serialization) graph has NO cycles (DAG).',
    ],
    examTraps: [
      'Two operations conflict if they belong to different transactions, access the same data item, and at least one is a WRITE.',
      'Read-Read (R-R) is NOT a conflict.',
    ],
    keywords: ['acid', 'atomicity', 'consistency', 'isolation', 'durability', 'serializability', 'precedence graph', 'dag', 'transaction'],
  },
  {
    id: 'note_dbms_sql',
    category: 'IT 402',
    subject: 'DBMS & SQL',
    title: 'SQL Commands (DDL/DML/DCL/TCL), Keys & Relational Algebra',
    sourceBook: 'IT 402 Part B & Semesters',
    summary:
      'SQL statements are grouped by purpose, while Relational Algebra provides the formal procedural foundation for query execution.',
    keyPoints: [
      'DDL (Schema): CREATE, ALTER, DROP, TRUNCATE, RENAME (auto-committed).',
      'DML (Rows): SELECT, INSERT, UPDATE, DELETE.',
      'DCL (Access): GRANT, REVOKE. TCL (Transactions): COMMIT, ROLLBACK, SAVEPOINT.',
      'WHERE filters rows BEFORE grouping; HAVING filters groups AFTER GROUP BY (allows aggregates like COUNT, AVG).',
      'Foreign Key references a Primary/Unique key of another table to maintain Referential Integrity.',
      'Relational Algebra: Selection (σ) filters ROWS; Projection (π) filters COLUMNS.',
    ],
    formulaOrCode: 'SELECT dept, COUNT(*)\nFROM employees\nWHERE salary > 20000\nGROUP BY dept\nHAVING COUNT(*) >= 3;',
    examTraps: [
      'ALTER and TRUNCATE are DDL, NOT DML. DELETE is DML (supports WHERE and ROLLBACK).',
      'COUNT(*) counts all rows including NULLs; COUNT(col) skips NULL values.',
    ],
    keywords: ['sql', 'ddl', 'dml', 'dcl', 'tcl', 'alter', 'truncate', 'delete', 'having', 'where', 'foreign key', 'selection', 'projection', 'relational algebra'],
  },
  {
    id: 'note_algo_complexity',
    category: 'ALGORITHAMS STET',
    subject: 'Algorithms',
    title: 'Asymptotic Notation, Recurrences & Master Theorem',
    sourceBook: 'ALGORITHAMS STET — AlgorithmAnalysis_1.pdf',
    summary:
      'Asymptotic analysis classifies how algorithm running time or memory grows as input size n approaches infinity, independent of hardware.',
    keyPoints: [
      'Big-O (O): Upper bound (worst-case growth ceiling).',
      'Big-Omega (Ω): Lower bound (minimum growth floor).',
      'Big-Theta (Θ): Tight bound (both upper and lower within constant factors).',
      'Binary Search worst-case comparisons on sorted array of size n: ⌊log₂(n)⌋ + 1 (for n=1024 → 11).',
      'Master Theorem for T(n) = aT(n/b) + f(n): compare f(n) with n^(log_b a).',
      'For Merge Sort: T(n) = 2T(n/2) + n → Θ(n log n).',
    ],
    formulaOrCode: 'T(n) = 2T(n/2) + n  ⇒  Θ(n log n)\nT(n) = T(n/2) + 1   ⇒  Θ(log n)\nT(n) = T(n−1) + n   ⇒  Θ(n²)',
    table: {
      headers: ['Algorithm', 'Best', 'Average', 'Worst', 'Stable?'],
      rows: [
        ['Quick Sort', 'O(n log n)', 'O(n log n)', 'O(n²)', 'No'],
        ['Merge Sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'Yes'],
        ['Heap Sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'No'],
        ['Insertion Sort', 'O(n)', 'O(n²)', 'O(n²)', 'Yes'],
        ['Selection Sort', 'O(n²)', 'O(n²)', 'O(n²)', 'No'],
      ],
    },
    examTraps: [
      'Worst case of Quick Sort is O(n²) when the pivot is always the smallest or largest element.',
      'Heap Sort uses O(1) extra space; Merge Sort uses O(n) extra space.',
    ],
    keywords: ['big-o', 'theta', 'omega', 'master theorem', 'recurrence', 'quick sort', 'merge sort', 'heap sort', 'stable', 'binary search', 'complexity'],
  },
  {
    id: 'note_algo_graphs',
    category: 'ALGORITHAMS STET',
    subject: 'Algorithms & Graphs',
    title: 'Graphs: BFS, DFS, Shortest Paths, MST & Greedy vs DP',
    sourceBook: 'ALGORITHAMS STET — AlgorithmAnalysis_1.pdf & IGNOU DAA',
    summary:
      'Graph algorithms solve traversal, shortest-path, and minimum-spanning-tree problems using queues, stacks, heaps, and Union-Find.',
    keyPoints: [
      'BFS uses a Queue; finds shortest path in unweighted graphs. Time: O(V + E) with adjacency list, O(V²) with matrix.',
      'DFS uses a Stack / Recursion; used for topological sort, cycle detection, and SCCs.',
      'Dijkstra’s Algorithm (Greedy): Fails on NEGATIVE edge weights; use Bellman-Ford when negative weights exist.',
      'Kruskal’s MST: Sorts edges by weight and uses Disjoint Set Union (Union-Find) to avoid cycles.',
      'Prim’s MST: Grows one connected tree using a Min-Heap priority queue.',
      'Greedy works for Fractional Knapsack, Huffman Coding, Activity Selection; 0/1 Knapsack REQUIRES Dynamic Programming.',
    ],
    examTraps: [
      'BST In-order traversal (Left → Root → Right) ALWAYS outputs keys in sorted ascending order.',
      'Maximum nodes in a binary tree of height h (root = height 0) is 2^(h+1) − 1.',
    ],
    keywords: ['graph', 'bfs', 'dfs', 'dijkstra', 'bellman-ford', 'kruskal', 'prim', 'mst', 'union-find', 'knapsack', 'greedy', 'dynamic programming', 'bst', 'inorder'],
  },
  {
    id: 'note_net_osi',
    category: 'BPSC',
    subject: 'Computer Networks',
    title: 'OSI Model, TCP vs UDP, Subnetting & Core Protocols',
    sourceBook: 'IGNOU Network & BPSC Notes',
    summary:
      'Understanding the 7-layer OSI model, transport-layer guarantees, IPv4 subnet math, and application protocols is one of the highest-weightage BPSC CS topics.',
    keyPoints: [
      'Layer 3 (Network): IP logical addressing, routing (routers, IP, ICMP).',
      'Layer 2 (Data Link): MAC physical addressing, framing, switches, ARP.',
      'Layer 4 (Transport): TCP (connection-oriented, reliable, 3-way handshake) vs UDP (connectionless, faster).',
      'Usable hosts per IPv4 subnet = 2^(host bits) − 2 (subtract network & broadcast IDs).',
      'DHCP: Automatically assigns IP/subnet/gateway. DNS: Domain → IP. ARP: IP → MAC. SMTP: Send email.',
      'HTTP status codes: 200 OK, 301 Moved Permanently, 404 Not Found, 503 Service Unavailable.',
    ],
    formulaOrCode: 'Mask /27 (255.255.255.224)\nHost bits = 32 − 27 = 5\nTotal IPs = 2⁵ = 32\nUsable hosts = 32 − 2 = 30',
    examTraps: [
      'TCP provides ordered, reliable delivery; UDP does NOT guarantee delivery or ordering.',
      'ARP maps IP → MAC; DNS maps hostname → IP.',
    ],
    keywords: ['osi', 'tcp', 'udp', 'subnetting', 'ipv4', 'dhcp', 'dns', 'arp', 'smtp', 'http', '404', 'network', 'mac'],
  },
  {
    id: 'note_coa_digital',
    category: 'IGNOU',
    subject: 'COA & Digital Logic',
    title: 'CPU Registers, Pipelining, Cache Mapping & Boolean Logic',
    sourceBook: 'IGNOU COA & BPSC Notes',
    summary:
      'Covers hardware fundamentals frequently tested in BPSC TRE PGT CS: registers, pipeline hazards, cache mapping, 2’s complement, and K-Map simplification.',
    keyPoints: [
      'Program Counter (PC) holds the address of the NEXT instruction; Instruction Register (IR) holds the current instruction.',
      'Pipeline Hazards: Structural (hardware conflict), Data/RAW (operand not written back yet), Control (branch/jump).',
      'Cache Mapping: Direct (1 fixed slot per block), Fully Associative (any slot, lowest conflict miss), Set-Associative (hybrid).',
      'De Morgan’s Laws: (A + B)′ = A′·B′  and  (A·B)′ = A′ + B′.',
      '2’s Complement = 1’s Complement + 1 (invert all bits, then add 1).',
      'In a K-Map, grouping 2^k adjacent 1s eliminates exactly k variables (pair=1, quad=2, octet=3).',
    ],
    formulaOrCode: '−12 in 8-bit 2’s complement:\n+12 = 00001100\n1’s = 11110011\n2’s = 11110100',
    examTraps: [
      'In 4-variable K-Map, an octet (8 cells) leaves 1 literal (eliminates 3 variables).',
      'RAM is volatile; ROM/SSD/optical discs are non-volatile.',
    ],
    keywords: ['coa', 'register', 'program counter', 'pipeline', 'hazard', 'raw', 'cache', 'associative', 'k-map', 'boolean', 'de morgan', '2s complement', 'binary'],
  },
  {
    id: 'note_python_core',
    category: 'Python',
    subject: 'Python Programming',
    title: 'Python Core: Mutability, LEGB, Generators & Common Traps',
    sourceBook: 'Learning Python by Mark Lutz',
    summary:
      'Essential Python concepts emphasized in Mark Lutz’s Learning Python and tested via output-tracing questions in BPSC TRE.',
    keyPoints: [
      'Immutable types: int, float, str, tuple, frozenset (hashable if contents are hashable).',
      'Mutable types: list, dict, set (unhashable — cannot be dictionary keys).',
      'LEGB scope lookup order: Local → Enclosing → Global → Built-in.',
      '`is` checks object identity (`id(a) == id(b)`); `==` checks value equality (`__eq__`).',
      'Replacing `return` with `yield` creates a lazy Generator function returning an iterator.',
      '`list.copy()` is a SHALLOW copy (inner mutable objects remain shared); use `copy.deepcopy()` for full independence.',
      '`try/except/else/finally`: `else` runs ONLY when NO exception occurred; `finally` ALWAYS runs.',
      '`dict.get(key, default)` safely avoids `KeyError` when a key is missing.',
    ],
    formulaOrCode: '"BPSC_CS"[::-2]  →  "S_SB"\n[x*x for x in range(5) if x % 2 == 1]  →  [1, 9]\n\n# Trap: mutable default argument is created ONCE!\ndef add(item, bucket=None):\n    if bucket is None: bucket = []\n    bucket.append(item)\n    return bucket',
    examTraps: [
      'Mutable default argument `def f(x=[]):` shares the same list across every call!',
      'Using `b = a.copy()` on a nested list still shares inner sub-lists.',
    ],
    keywords: ['python', 'legb', 'tuple', 'list', 'mutable', 'immutable', 'yield', 'generator', 'slicing', 'copy', 'deepcopy', 'try', 'except', 'else', 'finally', 'dict', 'get', 'mark lutz'],
  },
  {
    id: 'note_c_cpp_toc',
    category: 'IGNOU',
    subject: 'C, C++, TOC & AI',
    title: 'C/C++ OOP, Automata, Compiler Phases & AI Search',
    sourceBook: 'IGNOU — C, C++, AI & TOC',
    summary:
      'High-yield degree-level notes covering C storage classes, C++ virtual inheritance, Chomsky hierarchy, compiler design, and A* search.',
    keyPoints: [
      'C `static` local variable retains its value across function calls while keeping local block scope.',
      'C++ Diamond Problem (hybrid/multipath inheritance) is resolved with `virtual` base-class inheritance.',
      'Dynamic (runtime) polymorphism uses `virtual` functions and vtable lookup; overloading is static (compile-time).',
      'Chomsky Hierarchy: Regular (DFA/NFA) ⊂ Context-Free (PDA) ⊂ Context-Sensitive (LBA) ⊂ Recursively Enumerable (TM).',
      'Language { a^n b^n | n ≥ 1 } is Context-Free (NOT regular).',
      'Compiler Lexical Analysis converts raw source characters into tokens (keywords, identifiers, operators).',
      'A* search is optimal if heuristic h(n) is admissible: 0 ≤ h(n) ≤ h*(n) (never overestimates true cost).',
    ],
    examTraps: [
      'DFAs cannot count unbounded matching symbols like balanced parentheses or a^n b^n.',
      'Infix A + B * (C − D) converts to Postfix: A B C D − * +.',
    ],
    keywords: ['c', 'c++', 'static', 'diamond problem', 'virtual', 'polymorphism', 'dfa', 'pda', 'context-free', 'regular', 'compiler', 'lexical', 'postfix', 'ai', 'a*', 'admissible', 'heuristic'],
  },
  {
    id: 'note_it402_se',
    category: 'IT 402',
    subject: 'IT 402 & Software Engg',
    title: 'Spreadsheets, Writer, DBMS Objects & Software Testing',
    sourceBook: 'IT 402 (Class IX & X Part A/B) & Semesters',
    summary:
      'Practical office-suite IT 402 concepts paired with Software Engineering SDLC and testing models asked in BPSC TRE.',
    keyPoints: [
      'Absolute cell reference uses `$` (e.g., `$A$1`) so it stays locked when copied across cells.',
      '`COUNT()` counts ONLY numeric cells; `COUNTA()` counts ALL non-empty cells (numbers + text).',
      'Goal Seek works backward from a desired formula result to find ONE unknown input cell.',
      'Mail Merge combines a template document with a data source to produce personalized letters/certificates.',
      'Database Form = interactive data entry; Database Report = formatted, print-ready summary output.',
      'Spiral Model (Barry Boehm) handles large, high-risk projects using iterative risk analysis.',
      'Black-Box Testing tests specifications without reading code; White-Box Testing inspects internal code/paths.',
    ],
    examTraps: [
      'Linguistic/semantic barriers arise from jargon or language differences — NOT physical noise.',
      'Reports are for formatted printing; Forms are for data entry/editing.',
    ],
    keywords: ['it 402', 'spreadsheet', 'excel', 'calc', 'goal seek', 'mail merge', 'count', 'counta', 'absolute', 'form', 'report', 'spiral', 'black-box', 'white-box', 'sdlc', 'testing'],
  },
  {
    id: 'note_exam_blueprint',
    category: 'BPSC',
    subject: 'Exam Blueprint',
    title: 'BPSC TRE vs RPSC vs KVS/DSSSB Computer Teacher Pattern',
    sourceBook: 'Official Exam Research (BPSC, RPSC/RSSB, KVS, DSSSB)',
    summary:
      'Side-by-side comparison of major Indian Computer Science teacher recruitment exams so you can target one unified preparation strategy.',
    keyPoints: [
      'BPSC TRE PGT CS (Bihar): 150 Q / 150 Marks / 2h 30m — Part I Language (30 Q, qualifying 30%), Part II GS (40 Q), Part III CS (80 Q). Watch for negative marking (0.33).',
      'RPSC/RSSB Computer Instructor (Rajasthan): 2 Papers × 100 Q = 200 Marks (2h each), 1/3rd negative marking, 40% min qualifying each paper.',
      'RPSC Senior CI extra topics: Compiler Design, Software Engineering, AI/ML, Python, Blockchain, and Network Security.',
      'Core High-Weightage Overlap (All Exams): DBMS/SQL, OS, Computer Networks, DSA/Algorithms, COA/Digital Logic, C/C++/Python/Java OOP.',
    ],
    table: {
      headers: ['Exam', 'Total Q / Marks', 'Negative', 'Min Qualify'],
      rows: [
        ['BPSC TRE PGT CS', '150 Q (80 CS + 40 GS + 30 Lang)', '0.33 (recent)', '30% in Lang'],
        ['RPSC Basic CI', '200 Q (100 GK + 100 CS)', '1/3 mark', '40% each paper'],
        ['RPSC Senior CI', '200 Q (100 GK + 100 Adv CS)', '1/3 mark', '40% each paper'],
        ['STET Paper II CS', '150 Q (100 CS + 50 Pedagogy/GK)', 'None', '50% (Gen)'],
      ],
    },
    examTraps: [
      'With 1/3 negative marking, avoid random guessing — eliminate at least 2 wrong options first.',
      'NCERT Class 11–12 CS (Python, SQL, Networks, Cyber Safety) is the #1 common base across BPSC, RPSC, KVS & DSSSB.',
    ],
    keywords: ['bpsc', 'rpsc', 'rajasthan', 'rssb', 'computer instructor', 'kvs', 'dsssb', 'stet', 'pattern', 'syllabus', 'negative marking', 'exam blueprint'],
  },
  {
    id: 'note_pedagogy_emerging',
    category: 'BPSC',
    subject: 'Pedagogy & Emerging Tech',
    title: 'CS Pedagogy, Cyber Safety, IoT & Blockchain (Short Notes)',
    sourceBook: 'BPSC / RPSC / STET Quick Notes',
    summary:
      'Short revision bullets for non-core CS topics frequently asked in BPSC TRE, STET, and RPSC Computer Instructor papers.',
    keyPoints: [
      'CS Pedagogy: Bloom’s Taxonomy levels — Remember → Understand → Apply → Analyze → Evaluate → Create.',
      'Cyber Security: Phishing (fake emails/sites), Ransomware (encrypts files for ransom), DoS/DDoS (floods server), SSL/TLS (HTTPS encryption).',
      'CIA Triad: Confidentiality (authorized access only), Integrity (no tampering), Availability (uptime when needed).',
      'IoT (Internet of Things): Physical devices + sensors + actuators communicating via MQTT/CoAP/Wi-Fi.',
      'Blockchain: Decentralized, immutable distributed ledger using cryptographic hashes (SHA-256) and consensus (PoW/PoS).',
    ],
    examTraps: [
      'Symmetric encryption (AES/DES) uses 1 shared key; Asymmetric (RSA) uses a Public + Private key pair.',
    ],
    keywords: ['pedagogy', 'bloom', 'cyber security', 'phishing', 'ransomware', 'ddos', 'cia triad', 'iot', 'mqtt', 'blockchain', 'sha-256', 'aes', 'rsa', 'encryption'],
  },
];
