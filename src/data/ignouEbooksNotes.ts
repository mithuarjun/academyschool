import type { CSNote } from '../types/exam';

/**
 * Structured offline encyclopedia notes aligned directly with the user's
 * Google Drive `e-Books (Pdf)/` IGNOU MCA Semester I–IV folders:
 * - Semester-I:  MCS-011 Problem Solving and Programming
 * - Semester-II: MCS-021 Data and File Structures
 *                MCS-022 Operating System Concept & Networking Management
 *                MCS-023 Introduction to Database Management Systems
 *                MCSL-025 Lab (DS, Networking, DBMS, Java Programming)
 * - Semester-III: MCSL-036 Lab (OOAD, SE, Java/C++)
 * - Semester-IV: MCSL-045 Lab (UNIX & Oracle PL/SQL)
 */
export const IGNOU_EBOOKS_NOTES: CSNote[] = [
  {
    id: 'eb_note_mcs011',
    category: 'Semesters',
    subject: 'MCS-011 (Sem I)',
    title: 'MCS-011: C Programming, Pointers, Struct vs Union & File I/O',
    sourceBook: 'e-Books (Pdf) / Semester-I / MCS-011',
    summary:
      'Foundational problem-solving concepts in C covering storage classes, pointers, dynamic memory allocation, structures vs unions, and standard file handling modes.',
    keyPoints: [
      'Dynamic memory functions (`<stdlib.h>`): `malloc()` (uninitialized), `calloc()` (zero-initialized), `realloc()` (resizes), `free()` (prevents memory leaks).',
      '`struct` allocates separate memory for EVERY member (sum of sizes + padding); `union` shares the SAME memory (size = largest member).',
      'Storage classes: `auto` (stack/local), `register` (CPU hint), `static` (persists across calls), `extern` (global linkage across files).',
      'Pointer arithmetic scales by `sizeof(*ptr)`: incrementing an `int*` (4-byte int) adds 4 to the address.',
      'File modes: `"r"` (read, NULL if missing), `"w"` (truncate/create), `"a"` (append), `"r+"` (read/write existing).',
      'Call by Value copies the argument; Call by Reference in C passes the address (`&x`) via a pointer parameter.',
    ],
    formulaOrCode: 'int *p = (int*) malloc(5 * sizeof(int));\nint *q = (int*) calloc(5, sizeof(int)); // zeroed\nfree(p); free(q);',
    examTraps: [
      'A dangling pointer points to freed/destroyed memory; set `p = NULL;` after `free(p)`.',
      'Size of a `union` equals the size of its LARGEST member (aligned), NOT the sum of all members.',
    ],
    keywords: ['mcs-011', 'semester 1', 'c programming', 'malloc', 'calloc', 'realloc', 'free', 'struct', 'union', 'pointer', 'dangling', 'file handling', 'fopen'],
  },
  {
    id: 'eb_note_mcs021',
    category: 'Semesters',
    subject: 'MCS-021 (Sem II)',
    title: 'MCS-021: Data & File Structures (AVL, B-Tree, Hashing & Files)',
    sourceBook: 'e-Books (Pdf) / Semester-II / MCS-021',
    summary:
      'High-yield tree, hashing, and disk-based file organization topics heavily asked in BPSC TRE PGT CS papers.',
    keyPoints: [
      'AVL Tree: Self-balancing BST where Balance Factor = height(Left) − height(Right) ∈ {−1, 0, +1}. Rotations: LL, RR, LR, RL.',
      'B-Tree of order m: Every non-root internal node has ⌈m/2⌉ to m children; all leaf nodes appear at the EXACT same depth.',
      'B+ Tree: Stores ALL data pointers in the leaves only, with leaves linked sequentially — ideal for DBMS range queries.',
      'Hashing collision resolution: Separate Chaining (linked lists) vs Open Addressing (Linear Probing, Quadratic Probing, Double Hashing).',
      'Primary Clustering is the main drawback of Linear Probing.',
      'File Organizations: Sequential (best for batch), Direct/Hash (O(1) random lookup), Indexed Sequential/ISAM (fast random + sequential).',
    ],
    table: {
      headers: ['Structure', 'Search (Avg)', 'Search (Worst)', 'Key Use'],
      rows: [
        ['BST (unbalanced)', 'O(log n)', 'O(n)', 'Sorted in-order traversal'],
        ['AVL Tree', 'O(log n)', 'O(log n)', 'Strict height balance'],
        ['B+ Tree', 'O(log n)', 'O(log n)', 'DBMS disk indexes & range scans'],
        ['Hash Table', 'O(1)', 'O(n)', 'Direct key lookup'],
      ],
    },
    examTraps: [
      'B-Tree stores data pointers in BOTH internal and leaf nodes; B+ Tree stores them ONLY in leaf nodes.',
      'Linear Probing suffers from primary clustering; Double Hashing eliminates both primary and secondary clustering.',
    ],
    keywords: ['mcs-021', 'semester 2', 'avl tree', 'balance factor', 'b-tree', 'b+ tree', 'hashing', 'linear probing', 'clustering', 'isam', 'file organization', 'linked list'],
  },
  {
    id: 'eb_note_mcs022',
    category: 'Semesters',
    subject: 'MCS-022 (Sem II)',
    title: 'MCS-022: OS & Network Management (Ports, Firewalls, DNS, NAT)',
    sourceBook: 'e-Books (Pdf) / Semester-II / MCS-022',
    summary:
      'Practical networking & system administration facts from MCS-022, including standard TCP/UDP port numbers, NAT, VPN, and firewalls.',
    keyPoints: [
      'Common Ports: FTP (20/21), SSH (22), Telnet (23), SMTP (25), DNS (53), DHCP (67/68), HTTP (80), POP3 (110), IMAP (143), HTTPS (443).',
      'NAT (Network Address Translation) maps private LAN IPv4 addresses (10.x, 172.16–31.x, 192.168.x) to public IPs.',
      'Firewall types: Packet-filtering (Layer 3/4), Stateful Inspection, and Application/Proxy Gateway (Layer 7).',
      'RAID 0 = Striping (speed, NO redundancy). RAID 1 = Mirroring (redundancy). RAID 5 = Striping with distributed parity.',
      'SNMP (Simple Network Management Protocol) monitors routers, switches, and servers on UDP ports 161/162.',
    ],
    examTraps: [
      'Telnet (port 23) sends passwords in PLAINTEXT; SSH (port 22) encrypts the entire session.',
      'RAID 0 offers ZERO fault tolerance — losing 1 disk loses all data.',
    ],
    keywords: ['mcs-022', 'semester 2', 'ports', 'http', 'https', 'ssh', 'telnet', 'ftp', 'smtp', 'dns', 'nat', 'firewall', 'raid', 'snmp', 'private ip'],
  },
  {
    id: 'eb_note_mcs023',
    category: 'Semesters',
    subject: 'MCS-023 (Sem II)',
    title: 'MCS-023: ER Modeling, Relational Model, Views & Indexing',
    sourceBook: 'e-Books (Pdf) / Semester-II / MCS-023',
    summary:
      'Core DBMS design concepts covering ER diagram symbols, cardinality, weak entities, SQL views, and indexing.',
    keyPoints: [
      'ER Symbols: Rectangle = Entity | Double Rectangle = Weak Entity | Ellipse = Attribute | Double Ellipse = Multivalued | Dashed Ellipse = Derived | Diamond = Relationship.',
      'Weak Entity lacks a full primary key of its own — identified by combining a Partial Key (discriminator) with the Owner Entity’s primary key.',
      'SQL `VIEW` is a virtual table stored as a query definition — does not duplicate row data physically (except Materialized Views).',
      'Dense Index has an entry for every search-key value; Sparse Index has entries only for some values (typically one per block).',
      'Three-Schema Architecture: External (user views) → Conceptual (logical schema) → Internal (physical storage).',
    ],
    examTraps: [
      'A Derived attribute (e.g., Age computed from DOB) is drawn as a DASHED ellipse in ER diagrams.',
      'Logical data independence isolates the External level from changes in the Conceptual schema.',
    ],
    keywords: ['mcs-023', 'semester 2', 'er diagram', 'weak entity', 'derived attribute', 'multivalued', 'view', 'dense index', 'sparse index', 'three schema', 'data independence'],
  },
  {
    id: 'eb_note_mcsl025_java',
    category: 'Semesters',
    subject: 'MCSL-025 & MCSL-036',
    title: 'Java Programming & OOAD: JVM, Inheritance, Exceptions & Threads',
    sourceBook: 'e-Books (Pdf) / Semester-II & III (MCSL-025, MCSL-036)',
    summary:
      'Essential Java & Object-Oriented Analysis/Design concepts tested across BPSC TRE PGT CS papers.',
    keyPoints: [
      'Java runs via WORA (Write Once, Run Anywhere): `javac` compiles `.java` → bytecode `.class`, executed by JVM.',
      'Java does NOT support multiple inheritance of CLASSES (avoids Diamond Problem) — it uses `interface` instead.',
      '`final` keyword: variable = constant, method = cannot be overridden, class = cannot be inherited.',
      'Method Overloading = compile-time polymorphism (same name, different parameter list). Method Overriding = runtime polymorphism (subclass replaces superclass method).',
      'In Java, `String` is immutable; `StringBuilder` (faster, non-synchronized) and `StringBuffer` (thread-safe) are mutable.',
      'JDK includes JRE + compiler/dev tools; JRE includes JVM + core libraries.',
    ],
    examTraps: [
      'Checked exceptions (e.g., `IOException`, `SQLException`) must be handled at compile time with `try/catch` or `throws`.',
      'Constructor cannot be `static`, `final`, or `abstract` in Java.',
    ],
    keywords: ['mcsl-025', 'mcsl-036', 'java', 'jvm', 'jdk', 'jre', 'bytecode', 'interface', 'final', 'overloading', 'overriding', 'stringbuilder', 'stringbuffer', 'checked exception', 'ooad'],
  },
  {
    id: 'eb_note_mcsl045',
    category: 'Semesters',
    subject: 'MCSL-045 (Sem IV)',
    title: 'MCSL-045: UNIX Shell Commands, Permissions & Oracle PL/SQL',
    sourceBook: 'e-Books (Pdf) / Semester-IV / MCSL-045 (UNIX & Oracle)',
    summary:
      'High-frequency exam cheatsheet covering UNIX/Linux file permissions (`chmod`), filters (`grep`, `sed`, `awk`), pipes, and Oracle PL/SQL blocks, cursors, and triggers.',
    keyPoints: [
      'UNIX Permission Bits: Read `r=4`, Write `w=2`, Execute `x=1`. So `chmod 755` = `rwxr-xr-x` (owner all, group/others read+execute).',
      'Key UNIX commands: `ls -la` (all incl. hidden), `grep` (search text), `wc -l` (count lines), `ps` (processes), `kill -9` (SIGKILL force stop).',
      'Pipe `|` sends stdout of one command into stdin of the next; `>` overwrites file; `>>` appends to file.',
      'Oracle PL/SQL Block Structure: `DECLARE` (optional) → `BEGIN` (mandatory) → `EXCEPTION` (optional) → `END;` (mandatory).',
      'Cursor: Pointer to the private SQL context area holding query result rows (Implicit vs Explicit cursors).',
      'Trigger: Stored PL/SQL block that fires AUTOMATICALLY on `INSERT`, `UPDATE`, or `DELETE` events on a table.',
    ],
    formulaOrCode: 'chmod 755 script.sh   # 7=rwx (owner), 5=r-x (group), 5=r-x (others)\nchmod 644 notes.txt   # 6=rw- (owner), 4=r-- (group), 4=r-- (others)\ncat marks.txt | grep "BPSC" | wc -l',
    examTraps: [
      '`>` OVERWRITES the destination file; `>>` APPENDS to it.',
      'In Oracle SQL/PL-SQL, a Trigger fires automatically — you do NOT invoke it directly with `EXECUTE`.',
    ],
    keywords: ['mcsl-045', 'semester 4', 'unix', 'linux', 'chmod', '755', '644', 'grep', 'wc', 'pipe', 'redirect', 'oracle', 'pl/sql', 'cursor', 'trigger', 'declare', 'begin'],
  },
];
