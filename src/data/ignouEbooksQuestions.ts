import type { MCQQuestion } from '../types/exam';

/**
 * 25 BPSC TRE PGT CS exam-pattern MCQs extracted from the exact topics of the
 * user's Google Drive `e-Books (Pdf)/` IGNOU MCA Semester I–IV folders:
 * MCS-011, MCS-021, MCS-022, MCS-023, MCSL-025, MCSL-036, MCSL-045.
 */
export const IGNOU_EBOOKS_QUESTIONS: MCQQuestion[] = [
  // MCS-011: C Programming (4)
  {
    id: 'eb_mcs011_01',
    category: 'Semesters',
    topic: 'MCS-011 — C Memory & Structs',
    question:
      'Which C library function allocates dynamic memory for an array of elements and initializes ALL allocated bytes to zero?',
    options: ['malloc()', 'calloc()', 'realloc()', 'free()'],
    correctIndex: 1,
    explanation:
      '`calloc(n, size)` allocates memory for `n` elements and zero-initializes every byte. `malloc()` leaves garbage values, and `realloc()` resizes an existing block.',
  },
  {
    id: 'eb_mcs011_02',
    category: 'Semesters',
    topic: 'MCS-011 — C Memory & Structs',
    question:
      'Assuming `char` is 1 byte, `int` is 4 bytes, and `double` is 8 bytes, what is the memory size of a C `union` containing one `char`, one `int`, and one `double`?',
    options: ['13 bytes', '8 bytes', '4 bytes', '1 byte'],
    correctIndex: 1,
    explanation:
      'In a C `union`, all members share the same memory location, so its size equals the size of its largest member (8 bytes for `double`). A `struct` would allocate at least 13 bytes (plus padding).',
  },
  {
    id: 'eb_mcs011_03',
    category: 'Semesters',
    topic: 'MCS-011 — C Pointers',
    question:
      'A pointer in C that continues to hold the address of a memory block AFTER `free()` has been called on it is known as a:',
    options: [
      'Void pointer',
      'Null pointer',
      'Dangling pointer',
      'Function pointer',
    ],
    correctIndex: 2,
    explanation:
      'A dangling pointer references memory that has already been deallocated, causing undefined behavior if dereferenced. Assigning `ptr = NULL;` right after `free(ptr)` prevents this bug.',
  },
  {
    id: 'eb_mcs011_04',
    category: 'Semesters',
    topic: 'MCS-011 — C File Handling',
    question:
      'In C `fopen("data.txt", mode)`, which mode opens a file for appending at the end (creating it if it does not exist) without erasing existing data?',
    options: ['"r"', '"w"', '"a"', '"r+"'],
    correctIndex: 2,
    explanation:
      'The `"a"` (append) mode preserves existing contents and writes new data at the end of the file, creating the file if missing. `"w"` truncates existing contents to zero length.',
  },

  // MCS-021: Data & File Structures (5)
  {
    id: 'eb_mcs021_01',
    category: 'Semesters',
    topic: 'MCS-021 — AVL & B+ Trees',
    question:
      'In a valid AVL tree, what are the only permitted values for the Balance Factor (`height(Left) − height(Right)`) of every node?',
    options: ['{0, 1, 2}', '{−1, 0, +1}', '{−2, −1, 0, +1, +2}', '{0, +1}'],
    correctIndex: 1,
    explanation:
      'An AVL tree enforces strict height balance where every node’s left and right subtree heights differ by at most 1, guaranteeing O(log n) worst-case search, insertion, and deletion.',
  },
  {
    id: 'eb_mcs021_02',
    category: 'Semesters',
    topic: 'MCS-021 — AVL & B+ Trees',
    question:
      'Why do relational databases overwhelmingly prefer a **B+ Tree** over a standard **B-Tree** for disk indexing?',
    options: [
      'B+ Trees use linear probing instead of pointers',
      'B+ Trees store all data record pointers in linked leaf nodes, maximizing fan-out and speeding up range queries',
      'B+ Trees require no disk I/O at all',
      'B+ Trees allow leaves at different depths',
    ],
    correctIndex: 1,
    explanation:
      'Internal nodes of a B+ Tree store only routing keys (no record pointers), giving higher fan-out and shallower tree height, while sequentially linked leaf nodes make `BETWEEN`/range scans blazing fast.',
  },
  {
    id: 'eb_mcs021_03',
    category: 'Semesters',
    topic: 'MCS-021 — Hashing',
    question:
      'Which collision-resolution technique in open-addressing hash tables suffers most severely from **primary clustering**?',
    options: [
      'Separate Chaining',
      'Linear Probing',
      'Double Hashing',
      'AVL Rotation',
    ],
    correctIndex: 1,
    explanation:
      'Linear probing inspects consecutive slots `(h(k) + i) mod m`, causing occupied slots to clump into long contiguous blocks (primary clusters) that degrade lookup time. Double hashing eliminates this.',
  },
  {
    id: 'eb_mcs021_04',
    category: 'Semesters',
    topic: 'MCS-021 — Data Structures',
    question:
      'Which data structure follows the **FIFO (First-In, First-Out)** principle and is used directly to implement CPU Ready Queues and BFS?',
    options: ['Stack', 'Queue', 'Binary Heap', 'Hash Map'],
    correctIndex: 1,
    explanation:
      'A Queue inserts elements at the rear (enqueue) and removes them from the front (dequeue), following FIFO order. Stacks follow LIFO (Last-In, First-Out).',
  },
  {
    id: 'eb_mcs021_05',
    category: 'Semesters',
    topic: 'MCS-021 — File Organization',
    question:
      'Which file organization combines an index for fast random access with sequential ordering of records for efficient batch processing?',
    options: [
      'Heap (Unordered) File',
      'Indexed Sequential File (ISAM)',
      'Pure Stack File',
      'Circular Queue File',
    ],
    correctIndex: 1,
    explanation:
      'Indexed Sequential Access Method (ISAM) keeps records sorted for fast batch sweeps while maintaining a sparse index for rapid random lookup by key.',
  },

  // MCS-022: OS & Network Management (4)
  {
    id: 'eb_mcs022_01',
    category: 'Semesters',
    topic: 'MCS-022 — Network Ports & Security',
    question:
      'Which default TCP port is used by **HTTPS** (HTTP over TLS/SSL) for encrypted web traffic?',
    options: ['21', '22', '80', '443'],
    correctIndex: 3,
    explanation:
      'HTTPS runs on TCP port 443. Port 80 is unencrypted HTTP, port 22 is SSH, and port 21 is FTP control.',
  },
  {
    id: 'eb_mcs022_02',
    category: 'Semesters',
    topic: 'MCS-022 — Network Ports & Security',
    question:
      'Which remote login protocol encrypts credentials and commands, making it the secure replacement for plaintext **Telnet (port 23)**?',
    options: ['FTP (21)', 'SSH (22)', 'SMTP (25)', 'POP3 (110)'],
    correctIndex: 1,
    explanation:
      'SSH (Secure Shell) on TCP port 22 provides strong encrypted remote administration and file transfer, replacing insecure plaintext Telnet.',
  },
  {
    id: 'eb_mcs022_03',
    category: 'Semesters',
    topic: 'MCS-022 — RAID & Storage',
    question:
      'Which RAID level uses pure disk striping for maximum speed but provides **NO fault tolerance (zero redundancy)** if a single drive fails?',
    options: ['RAID 0', 'RAID 1', 'RAID 5', 'RAID 6'],
    correctIndex: 0,
    explanation:
      'RAID 0 splits data across disks without mirroring or parity; losing any single disk destroys the entire array. RAID 1 mirrors data, and RAID 5/6 use parity for fault tolerance.',
  },
  {
    id: 'eb_mcs022_04',
    category: 'Semesters',
    topic: 'MCS-022 — Network Management',
    question:
      'Which mechanism allows an entire home or office LAN using private IPv4 addresses (like `192.168.1.x`) to share a single public IPv4 address on the Internet?',
    options: ['ARP', 'NAT', 'SMTP', 'ICMP'],
    correctIndex: 1,
    explanation:
      'NAT (Network Address Translation) rewrites private source IP/port tuples on outbound packets into the router’s public IP, conserving scarce IPv4 addresses and hiding internal LAN hosts.',
  },

  // MCS-023: DBMS Design & ER (3)
  {
    id: 'eb_mcs023_01',
    category: 'Semesters',
    topic: 'MCS-023 — ER Modeling',
    question:
      'In a standard Entity-Relationship (ER) diagram, how is a **derived attribute** (such as `Age` calculated from `DateOfBirth`) represented?',
    options: [
      'Double Rectangle',
      'Dashed (Dotted) Ellipse',
      'Double Ellipse',
      'Diamond',
    ],
    correctIndex: 1,
    explanation:
      'A dashed ellipse denotes a derived attribute computed from other stored attributes. A double ellipse represents a multivalued attribute, and a double rectangle represents a weak entity.',
  },
  {
    id: 'eb_mcs023_02',
    category: 'Semesters',
    topic: 'MCS-023 — DBMS Architecture',
    question:
      'In the ANSI/SPARC Three-Schema Architecture, modifying the physical storage format (e.g., adding an index) without altering the conceptual schema demonstrates:',
    options: [
      'Physical Data Independence',
      'Logical Data Independence',
      'Referential Integrity',
      'Entity Integrity',
    ],
    correctIndex: 0,
    explanation:
      'Physical data independence shields the conceptual schema from changes at the internal (physical storage) level. Logical data independence shields external user views from conceptual schema changes.',
  },
  {
    id: 'eb_mcs023_03',
    category: 'Semesters',
    topic: 'MCS-023 — SQL Views',
    question:
      'Which statement accurately describes a standard SQL `VIEW`?',
    options: [
      'It physically copies and duplicates all table rows onto a new disk partition',
      'It is a virtual table defined by a stored SQL query',
      'It cannot be used inside a `SELECT` statement',
      'It deletes the underlying base table when created',
    ],
    correctIndex: 1,
    explanation:
      'A standard SQL `VIEW` stores only the query definition and dynamically pulls live data from base tables when queried, helping simplify queries and restrict column/row access.',
  },

  // MCSL-025 & MCSL-036: Java & OOAD (4)
  {
    id: 'eb_java_01',
    category: 'Semesters',
    topic: 'MCSL-025 — Java Programming',
    question:
      'What intermediate file format does the Java compiler (`javac`) generate to achieve platform independence via the JVM?',
    options: ['Native x86 machine code', 'Bytecode (`.class` file)', 'SQL script', 'Shell script'],
    correctIndex: 1,
    explanation:
      '`javac` compiles `.java` source files into platform-neutral bytecode (`.class`), which any operating system’s Java Virtual Machine (JVM) can execute.',
  },
  {
    id: 'eb_java_02',
    category: 'Semesters',
    topic: 'MCSL-025 — Java Programming',
    question:
      'How does Java support multiple inheritance of behavior while avoiding the C++ Diamond Problem for classes?',
    options: [
      'Multiple inheritance of classes with `extends`',
      'Implementing multiple `interface`s',
      'Using `goto` statements',
      'Using pointer arithmetic',
    ],
    correctIndex: 1,
    explanation:
      'Java forbids extending more than one superclass to avoid state ambiguity, allowing a class to implement multiple `interface`s instead.',
  },
  {
    id: 'eb_java_03',
    category: 'Semesters',
    topic: 'MCSL-025 — Java Programming',
    question:
      'In Java, declaring a class with the `final` keyword means that the class:',
    options: [
      'Cannot be instantiated with `new`',
      'Cannot be inherited (subclassed) by any other class',
      'Must contain only abstract methods',
      'Is automatically deleted by the compiler',
    ],
    correctIndex: 1,
    explanation:
      'A `final` class (like `java.lang.String`) cannot be extended. A `final` method cannot be overridden, and a `final` variable cannot be reassigned.',
  },
  {
    id: 'eb_java_04',
    category: 'Semesters',
    topic: 'MCSL-025 — Java Programming',
    question:
      'Which Java string class is **mutable** AND **thread-safe** (synchronized)?',
    options: ['String', 'StringBuffer', 'StringBuilder', 'CharSequence'],
    correctIndex: 1,
    explanation:
      '`StringBuffer` is mutable and synchronized (thread-safe). `StringBuilder` is mutable and faster but NOT synchronized; `String` is immutable.',
  },

  // MCSL-045: UNIX & Oracle PL/SQL (5)
  {
    id: 'eb_unix_01',
    category: 'Semesters',
    topic: 'MCSL-045 — UNIX Commands',
    question:
      'In UNIX/Linux, what permission string does `chmod 755 script.sh` assign?',
    options: [
      'rwxrwxrwx',
      'rwxr-xr-x',
      'rw-r--r--',
      'rwx------',
    ],
    correctIndex: 1,
    explanation:
      'Using octal weights (r=4, w=2, x=1): `7 = 4+2+1 (rwx)` for owner, `5 = 4+1 (r-x)` for group, and `5 = 4+1 (r-x)` for others → `rwxr-xr-x`.',
  },
  {
    id: 'eb_unix_02',
    category: 'Semesters',
    topic: 'MCSL-045 — UNIX Commands',
    question:
      'Which UNIX redirection operator **appends** command output to the end of an existing file without overwriting it?',
    options: ['>', '>>', '<', '|'],
    correctIndex: 1,
    explanation:
      '`>>` appends stdout to the file. `>` overwrites (truncates) the file, `<` redirects stdin from a file, and `|` pipes stdout into the next command.',
  },
  {
    id: 'eb_unix_03',
    category: 'Semesters',
    topic: 'MCSL-045 — UNIX Commands',
    question:
      'Which UNIX command pipeline counts the exact number of lines in `notes.txt` that contain the word `"BPSC"`?',
    options: [
      'ls notes.txt | find "BPSC"',
      'grep "BPSC" notes.txt | wc -l',
      'chmod "BPSC" notes.txt',
      'ps -l notes.txt',
    ],
    correctIndex: 1,
    explanation:
      '`grep "BPSC" notes.txt` filters matching lines and pipes them to `wc -l`, which counts the number of lines.',
  },
  {
    id: 'eb_oracle_01',
    category: 'Semesters',
    topic: 'MCSL-045 — Oracle PL/SQL',
    question:
      'In an Oracle PL/SQL block, which two sections are **MANDATORY**?',
    options: [
      'DECLARE and EXCEPTION',
      'BEGIN and END',
      'DECLARE and END',
      'TRIGGER and CURSOR',
    ],
    correctIndex: 1,
    explanation:
      'Every PL/SQL anonymous block requires `BEGIN ... END;`. Both `DECLARE` and `EXCEPTION` are optional sections.',
  },
  {
    id: 'eb_oracle_02',
    category: 'Semesters',
    topic: 'MCSL-045 — Oracle PL/SQL',
    question:
      'Which Oracle database object is a stored PL/SQL block that executes **automatically** whenever a specified `INSERT`, `UPDATE`, or `DELETE` event occurs on a table?',
    options: ['Cursor', 'Sequence', 'Trigger', 'View'],
    correctIndex: 2,
    explanation:
      'A Trigger fires automatically in response to DML/DDL events (useful for auditing and enforcing complex rules). Cursors iterate through query result rows.',
  },
];
