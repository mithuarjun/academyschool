import type { MCQQuestion } from '../types/exam';

export const SAMPLE_QUESTIONS: MCQQuestion[] = [
  // BPSC (3)
  {
    id: 'bpsc_001',
    category: 'BPSC',
    topic: 'Operating Systems — Scheduling',
    question:
      'Which CPU scheduling algorithm can lead to starvation of low-priority processes if high-priority processes arrive continuously?',
    options: [
      'Round Robin (RR)',
      'First-Come, First-Served (FCFS)',
      'Priority Scheduling',
      'Shortest Remaining Time (with aging)',
    ],
    correctIndex: 2,
    explanation:
      'Priority Scheduling always selects the ready process with the highest priority, so a steady stream of high-priority tasks can starve low-priority ones indefinitely. FCFS and Round Robin are fair and prevent starvation, while aging is specifically added to solve starvation.',
  },
  {
    id: 'bpsc_002',
    category: 'BPSC',
    topic: 'Computer Networks — OSI Model',
    question:
      'At which layer of the OSI model do IP addressing and logical routing between different networks take place?',
    options: [
      'Data Link Layer',
      'Network Layer',
      'Transport Layer',
      'Session Layer',
    ],
    correctIndex: 1,
    explanation:
      'The Network Layer (Layer 3) handles logical addressing (IP) and packet routing across interconnected networks. The Data Link Layer deals with physical MAC addresses within a local link, and the Transport Layer handles end-to-end delivery via TCP/UDP.',
  },
  {
    id: 'bpsc_003',
    category: 'BPSC',
    topic: 'Digital Logic — Boolean Algebra',
    question:
      "According to De Morgan's Law, the Boolean expression (A + B)' is logically equivalent to which of the following?",
    options: [
      "A' + B'",
      "A' · B'",
      'A · B',
      "(A · B)'",
    ],
    correctIndex: 1,
    explanation:
      "De Morgan's first theorem states that the complement of a sum equals the product of the complements: (A + B)' = A' · B'. Option A represents the sum of complements, which corresponds to (A · B)' instead.",
  },

  // PW Notes (3)
  {
    id: 'pw_001',
    category: 'PW Notes',
    topic: 'DBMS — Normalization',
    question:
      'A relational table is said to be in Third Normal Form (3NF) if it is in 2NF and has no:',
    options: [
      'Partial dependencies',
      'Transitive dependencies of non-prime attributes on a candidate key',
      'Composite primary keys',
      'Foreign key constraints',
    ],
    correctIndex: 1,
    explanation:
      '3NF eliminates transitive dependencies where a non-prime attribute depends on another non-prime attribute rather than directly on a super key. Partial dependencies are eliminated earlier when moving from 1NF to 2NF.',
  },
  {
    id: 'pw_002',
    category: 'PW Notes',
    topic: 'Computer Architecture — Cache Memory',
    question:
      'Which cache mapping technique allows a main memory block to be placed in any line of the cache?',
    options: [
      'Direct Mapping',
      'Set-Associative Mapping',
      'Fully Associative Mapping',
      'Static Mapping',
    ],
    correctIndex: 2,
    explanation:
      'In Fully Associative Mapping, any block from main memory can occupy any available cache line, giving the lowest conflict miss rate at the cost of searching all tags in parallel. Direct Mapping restricts each block to exactly one cache line.',
  },
  {
    id: 'pw_003',
    category: 'PW Notes',
    topic: 'Software Engineering — SDLC',
    question:
      'Which SDLC model is best suited for large, high-risk projects because it explicitly incorporates iterative risk analysis in every phase?',
    options: [
      'Waterfall Model',
      'Spiral Model',
      'V-Model',
      'Big Bang Model',
    ],
    correctIndex: 1,
    explanation:
      'Barry Boehm’s Spiral Model combines iterative prototyping with systematic risk assessment at each loop of the spiral. The Waterfall Model is sequential and does not handle evolving risks well.',
  },

  // ALGORITHAMS STET (3)
  {
    id: 'algo_001',
    category: 'ALGORITHAMS STET',
    topic: 'Sorting & Time Complexity',
    question:
      'What is the worst-case time complexity of Quick Sort when the pivot is always chosen as the smallest or largest element?',
    options: ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'],
    correctIndex: 2,
    explanation:
      'When the pivot always produces partitions of size 0 and n−1, Quick Sort degrades to O(n²) because the recursion depth becomes n and each level processes O(n) elements. Its average-case complexity remains O(n log n).',
  },
  {
    id: 'algo_002',
    category: 'ALGORITHAMS STET',
    topic: 'Graph Algorithms — Shortest Path',
    question:
      "Dijkstra's shortest path algorithm fails to guarantee the correct shortest path when a graph contains:",
    options: [
      'Cycles with positive weights',
      'Disconnected vertices',
      'Negative edge weights',
      'More than 100 vertices',
    ],
    correctIndex: 2,
    explanation:
      "Dijkstra's algorithm uses a greedy strategy assuming that once a vertex is finalized, no later path can shorten its distance. Negative edge weights break this assumption; use Bellman-Ford when negative weights are present.",
  },
  {
    id: 'algo_003',
    category: 'ALGORITHAMS STET',
    topic: 'Data Structures — Binary Trees',
    question:
      'Which traversal of a Binary Search Tree (BST) always visits the node keys in strictly ascending sorted order?',
    options: ['Pre-order', 'In-order', 'Post-order', 'Level-order'],
    correctIndex: 1,
    explanation:
      'An In-order traversal visits Left subtree → Root → Right subtree, which respects the BST invariant (left < root < right) and yields keys in sorted ascending order. Pre-order and Post-order do not produce sorted output.',
  },

  // IT 402 (3)
  {
    id: 'it402_001',
    category: 'IT 402',
    topic: 'Electronic Spreadsheets',
    question:
      'In a spreadsheet (Calc/Excel), which symbol is used to make a cell reference absolute so it does not change when copied across cells?',
    options: ['#', '&', '$', '@'],
    correctIndex: 2,
    explanation:
      'The dollar sign ($) locks the column and/or row coordinate (for example, $A$1 is fully absolute). When the formula is dragged or copied elsewhere, the locked reference continues pointing to the original cell.',
  },
  {
    id: 'it402_002',
    category: 'IT 402',
    topic: 'Database Management — SQL',
    question:
      'Which SQL command is classified under Data Definition Language (DDL) rather than Data Manipulation Language (DML)?',
    options: ['INSERT', 'UPDATE', 'DELETE', 'ALTER'],
    correctIndex: 3,
    explanation:
      'ALTER modifies the structure/schema of a database object (such as adding or dropping a column), making it a DDL command. INSERT, UPDATE, and DELETE operate on table row data and belong to DML.',
  },
  {
    id: 'it402_003',
    category: 'IT 402',
    topic: 'DBMS — Keys & Integrity',
    question:
      'A column in a table that references the Primary Key of another table to maintain referential integrity is called a:',
    options: [
      'Super Key',
      'Foreign Key',
      'Candidate Key',
      'Alternate Key',
    ],
    correctIndex: 1,
    explanation:
      'A Foreign Key establishes a link between two tables by referencing the Primary Key (or unique key) of the parent table. This prevents orphan records and preserves referential integrity.',
  },

  // IGNOU (3)
  {
    id: 'ignou_001',
    category: 'IGNOU',
    topic: 'Theory of Computation',
    question:
      'Which abstract machine is exactly powerful enough to recognize Context-Free Languages (CFLs)?',
    options: [
      'Deterministic Finite Automaton (DFA)',
      'Pushdown Automaton (PDA)',
      'Linear Bounded Automaton (LBA)',
      'Mealy Machine',
    ],
    correctIndex: 1,
    explanation:
      'A Pushdown Automaton adds a stack to a finite automaton, allowing it to match nested structures like balanced parentheses and recognize Context-Free Languages. DFAs recognize only Regular Languages.',
  },
  {
    id: 'ignou_002',
    category: 'IGNOU',
    topic: 'Operating Systems — Deadlocks',
    question:
      'Which of the following is NOT one of the four Coffman necessary conditions for a deadlock to occur?',
    options: [
      'Mutual Exclusion',
      'Hold and Wait',
      'Preemption',
      'Circular Wait',
    ],
    correctIndex: 2,
    explanation:
      'The four necessary conditions for deadlock are Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. Allowing preemption actually prevents deadlock by letting the OS reclaim resources.',
  },
  {
    id: 'ignou_003',
    category: 'IGNOU',
    topic: 'Computer Graphics & OOP',
    question:
      'In Object-Oriented Programming, binding a function call to the exact method implementation at runtime using virtual functions is known as:',
    options: [
      'Encapsulation',
      'Static Binding',
      'Dynamic Polymorphism',
      'Data Abstraction',
    ],
    correctIndex: 2,
    explanation:
      'Dynamic (runtime) polymorphism resolves overridden method calls at execution time based on the actual object type, typically via a vtable. Function overloading is resolved at compile time (static binding).',
  },

  // Python (3)
  {
    id: 'py_001',
    category: 'Python',
    topic: 'Core Data Types & Mutability',
    question:
      'Which of the following built-in Python data types is IMMUTABLE and therefore hashable when all its elements are hashable?',
    options: ['list', 'dict', 'set', 'tuple'],
    correctIndex: 3,
    explanation:
      'A tuple cannot be modified in place after creation, so it is immutable and can be used as a dictionary key if its elements are also hashable. Lists, dicts, and sets are all mutable and unhashable.',
  },
  {
    id: 'py_002',
    category: 'Python',
    topic: 'Functions & Scope (LEGB Rule)',
    question:
      'In Python (as explained in Learning Python by Mark Lutz), what is the exact order in which names are looked up under the LEGB rule?',
    options: [
      'Local → Enclosing → Global → Built-in',
      'Local → Global → Enclosing → Built-in',
      'Global → Local → Enclosing → Built-in',
      'Enclosing → Local → Global → Built-in',
    ],
    correctIndex: 0,
    explanation:
      'Python resolves identifiers from the innermost scope outward: Local (current function), Enclosing (outer function scopes for closures), Global (module level), and finally Built-in (the builtins module).',
  },
  {
    id: 'py_003',
    category: 'Python',
    topic: 'Object References & Copying',
    question:
      'What does the `is` operator check in Python compared to the `==` operator?',
    options: [
      'Both always compare values identically',
      '`is` checks object identity (same memory object), while `==` checks value equality',
      '`is` checks type compatibility, while `==` checks identity',
      '`is` only works for strings and integers',
    ],
    correctIndex: 1,
    explanation:
      'The `is` operator returns True only when both operands point to the exact same object in memory (`id(a) == id(b)`). The `==` operator calls `__eq__` to compare logical values, so two distinct lists with identical contents satisfy `a == b` but not `a is b`.',
  },

  // Semesters (3)
  {
    id: 'sem_001',
    category: 'Semesters',
    topic: 'DBMS — ACID Properties',
    question:
      'In database transactions, which ACID property guarantees that once a transaction is committed, its changes survive system crashes or power failures?',
    options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'],
    correctIndex: 3,
    explanation:
      'Durability ensures committed updates are permanently recorded (usually via write-ahead logs on non-volatile storage) even after a failure. Atomicity guarantees the all-or-nothing rule for a transaction.',
  },
  {
    id: 'sem_002',
    category: 'Semesters',
    topic: 'Computer Networks — TCP vs UDP',
    question:
      'Which transport-layer protocol is connection-oriented and provides reliable, ordered, error-checked delivery of a byte stream?',
    options: ['UDP', 'IP', 'TCP', 'ICMP'],
    correctIndex: 2,
    explanation:
      'TCP (Transmission Control Protocol) uses a three-way handshake, sequence numbers, acknowledgments, and retransmission for reliable ordered delivery. UDP is connectionless and faster with no delivery guarantee.',
  },
  {
    id: 'sem_003',
    category: 'Semesters',
    topic: 'Operating Systems — Paging',
    question:
      'In virtual memory paging, what occurs when the CPU accesses a page that is currently marked invalid (not loaded into physical RAM)?',
    options: [
      'Deadlock',
      'Page Fault',
      'Buffer Overflow',
      'Race Condition',
    ],
    correctIndex: 1,
    explanation:
      'Accessing a page not present in main memory triggers a hardware trap called a Page Fault. The OS then loads the missing page from disk into a free frame, updates the page table, and restarts the instruction.',
  },

  // --- Extended BPSC TRE PGT CS Exam-Pattern Questions (2 each category) ---
  {
    id: 'bpsc_004',
    category: 'BPSC',
    topic: 'Computer Networks — Subnetting',
    question:
      'How many usable host IP addresses are available in a single IPv4 subnet with subnet mask 255.255.255.224 (/27)?',
    options: ['32', '30', '62', '14'],
    correctIndex: 1,
    explanation:
      'A /27 mask leaves 32 − 27 = 5 host bits, giving 2^5 = 32 total IP addresses. Subtracting the network address and the broadcast address yields 32 − 2 = 30 usable host addresses.',
  },
  {
    id: 'bpsc_005',
    category: 'BPSC',
    topic: 'Digital Logic — Number Systems',
    question:
      'What is the 2’s complement representation of the decimal number −12 in an 8-bit signed binary register?',
    options: ['11110100', '11110011', '00001100', '10001100'],
    correctIndex: 0,
    explanation:
      '+12 in 8-bit binary is 00001100. Inverting all bits gives the 1’s complement 11110011, and adding 1 gives the 2’s complement 11110100 (whereas 10001100 is sign-magnitude representation).',
  },
  {
    id: 'pw_004',
    category: 'PW Notes',
    topic: 'Operating Systems — Disk Scheduling',
    question:
      'Which disk scheduling algorithm provides a more uniform wait time than SCAN by servicing requests in one direction only and jumping back to the start without servicing on the return?',
    options: ['SSTF', 'FCFS', 'C-SCAN', 'LOOK'],
    correctIndex: 2,
    explanation:
      'Circular SCAN (C-SCAN) sweeps from one end of the disk to the other servicing requests, then immediately returns to the beginning without servicing any requests on the return trip, giving uniform waiting times. SSTF can starve requests far from the current head.',
  },
  {
    id: 'pw_005',
    category: 'PW Notes',
    topic: 'DBMS — Functional Dependencies & BCNF',
    question:
      'A relation R is in Boyce-Codd Normal Form (BCNF) if, for every non-trivial functional dependency X → Y in R:',
    options: [
      'Y is a prime attribute',
      'X is a super key',
      'X is a non-prime attribute',
      'Y contains only atomic values',
    ],
    correctIndex: 1,
    explanation:
      'BCNF strengthens 3NF by requiring that the left-hand side (determinant X) of every non-trivial functional dependency X → Y must be a super key. Allowing Y to be a prime attribute is the weaker 3NF exception.',
  },
  {
    id: 'algo_004',
    category: 'ALGORITHAMS STET',
    topic: 'Recurrence Relations & Master Theorem',
    question:
      'What is the asymptotic time complexity of the recurrence relation T(n) = 2T(n/2) + n?',
    options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
    correctIndex: 1,
    explanation:
      'By the Master Theorem, a = 2, b = 2, so n^(log_b a) = n^1 = n, which matches f(n) = Θ(n) (Case 2). Therefore T(n) = Θ(n log n), the exact recurrence of Merge Sort.',
  },
  {
    id: 'algo_005',
    category: 'ALGORITHAMS STET',
    topic: 'Minimum Spanning Tree (MST)',
    question:
      'Which data structure is most commonly used in Kruskal’s algorithm to efficiently detect cycles while adding minimum-weight edges?',
    options: [
      'Priority Queue (Heap)',
      'Disjoint Set Union (Union-Find)',
      'Stack',
      'Adjacency Matrix',
    ],
    correctIndex: 1,
    explanation:
      'Kruskal’s algorithm sorts edges by weight and uses Disjoint Set Union (Union-Find with path compression and union by rank) to check in near-O(1) time whether two vertices already belong to the same connected component (which would form a cycle).',
  },
  {
    id: 'it402_004',
    category: 'IT 402',
    topic: 'SQL — Aggregation & Filtering',
    question:
      'Which SQL clause is used to filter grouped rows AFTER an aggregate function like COUNT(*) or AVG() has been computed?',
    options: ['WHERE', 'ORDER BY', 'HAVING', 'DISTINCT'],
    correctIndex: 2,
    explanation:
      'HAVING filters groups produced by GROUP BY using aggregate conditions (e.g., HAVING COUNT(*) > 5). The WHERE clause runs before grouping and cannot directly reference aggregate functions.',
  },
  {
    id: 'it402_005',
    category: 'IT 402',
    topic: 'Electronic Spreadsheets — Functions',
    question:
      'If cells A1=10, A2="Text", A3=20, and A4 is empty, what values do =COUNT(A1:A4) and =COUNTA(A1:A4) return respectively?',
    options: ['2 and 3', '3 and 4', '2 and 4', '4 and 4'],
    correctIndex: 0,
    explanation:
      'COUNT() counts only cells containing numeric values (10 and 20 → 2). COUNTA() counts all non-empty cells including text (10, "Text", and 20 → 3), ignoring empty cell A4.',
  },
  {
    id: 'ignou_004',
    category: 'IGNOU',
    topic: 'Compiler Design — Phases',
    question:
      'During which phase of a compiler are source-code characters grouped into meaningful tokens such as keywords, identifiers, and operators?',
    options: [
      'Syntax Analysis (Parsing)',
      'Semantic Analysis',
      'Lexical Analysis (Scanning)',
      'Code Optimization',
    ],
    correctIndex: 2,
    explanation:
      'Lexical Analysis (the scanner/lexer) reads the raw character stream and produces tokens while removing whitespace and comments. Syntax Analysis then arranges those tokens into a parse tree.',
  },
  {
    id: 'ignou_005',
    category: 'IGNOU',
    topic: 'Data Structures — Stack Applications',
    question:
      'What is the postfix (Reverse Polish Notation) equivalent of the infix expression A + B * (C − D)?',
    options: [
      'A B + C D − *',
      'A B C D − * +',
      'A B * C D − +',
      'A B C * − D +',
    ],
    correctIndex: 1,
    explanation:
      'Evaluate parentheses first: (C − D) → C D −. Next multiply by B (higher precedence than +): B C D − *. Finally add A: A B C D − * +.',
  },
  {
    id: 'py_004',
    category: 'Python',
    topic: 'Output Tracing — Slicing',
    question:
      'What is the output of the Python expression `"BPSC_CS"[::-2]`?',
    options: ['SC_SB', 'S_SB', 'B_SC', 'SCB'],
    correctIndex: 1,
    explanation:
      'A slice step of -2 reverses the string and picks every second character starting from the last index: index -1 (`S`), -3 (`_`), -5 (`S`), and -7 (`B`), producing `"S_SB"`.',
  },
  {
    id: 'py_005',
    category: 'Python',
    topic: 'Functions — Default Arguments Trap',
    question:
      'In Python, why is using a mutable default argument like `def add(item, bucket=[]):` generally discouraged?',
    options: [
      'It causes a SyntaxError in Python 3',
      'The default list is created once at function definition time and shared across calls',
      'Lists cannot be passed as arguments to functions',
      'It makes the function run in O(n²) time',
    ],
    correctIndex: 1,
    explanation:
      'Default parameter expressions are evaluated only once when the `def` statement executes, not on each function call. Mutating `bucket` inside the function persists changes across subsequent calls; use `bucket=None` and initialize `[]` inside the body instead.',
  },
  {
    id: 'sem_004',
    category: 'Semesters',
    topic: 'Operating Systems — Critical Section',
    question:
      'Which hardware instruction or OS synchronization primitive executes a read-and-modify operation atomically without being interrupted?',
    options: [
      'Busy Wait Loop',
      'Test-and-Set (TAS)',
      'Context Switch',
      'Page Replacement',
    ],
    correctIndex: 1,
    explanation:
      'Test-and-Set (TAS) is an atomic hardware instruction that reads a memory location and sets it to true in a single indivisible step, enabling spinlocks and mutual exclusion across processes or threads.',
  },
  {
    id: 'sem_005',
    category: 'Semesters',
    topic: 'DBMS — Transactions & Schedules',
    question:
      'A database transaction schedule is guaranteed to be conflict-serializable if its precedence (serialization) graph contains:',
    options: [
      'At least one self-loop',
      'No cycles (it is a DAG)',
      'Exactly two connected components',
      'Equal numbers of reads and writes',
    ],
    correctIndex: 1,
    explanation:
      'A schedule is conflict-serializable if and only if its precedence graph is acyclic (a Directed Acyclic Graph). Any topological ordering of that acyclic graph gives an equivalent serial execution order.',
  },
];
