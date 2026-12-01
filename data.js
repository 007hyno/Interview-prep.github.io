const QUESTION_BANK = {
  java: {
    label: "Core Java Essentials",
    description: "OOP, Strings, Collections, Exceptions, Java 8 & Multithreading",
    questions: [
      {
        id: "java-1",
        question: "Explain the 4 pillars of OOP (Encapsulation, Inheritance, Polymorphism, Abstraction) with real project examples.",
        hints: [
          "Encapsulation: private fields + public getters/setters in DTOs/Entities",
          "Polymorphism: Method overloading (compile-time) vs overriding (runtime, e.g., payment/notification handlers)",
          "Abstraction: Interfaces & abstract classes hiding implementation details"
        ]
      },
      {
        id: "java-2",
        question: "What is the difference between an Abstract Class and an Interface in Java 8+?",
        hints: [
          "Interface supports multiple inheritance, has default/static methods, variables are public static final",
          "Abstract class can have constructors, instance state (non-final fields), and access modifiers (protected/private)"
        ]
      },
      {
        id: "java-3",
        question: "Why is String immutable in Java, and what is the difference between String, StringBuilder, and StringBuffer?",
        hints: [
          "String immutability enables String Constant Pool caching, thread safety, and HashMap key security",
          "StringBuilder: mutable, fast, NOT thread-safe (use inside single methods/loops)",
          "StringBuffer: mutable, thread-safe (synchronized methods, slower)"
        ]
      },
      {
        id: "java-4",
        question: "What is the difference between == and .equals() in Java, and why do we override hashCode() with equals()?",
        hints: [
          "== compares memory references (or primitive values); .equals() compares logical content",
          "HashMap/HashSet use hashCode() to find the bucket and equals() to match the exact key"
        ]
      },
      {
        id: "java-5",
        question: "Compare ArrayList vs LinkedList vs Vector, and HashSet vs TreeSet.",
        hints: [
          "ArrayList: dynamic array, O(1) random get, O(n) middle insert; LinkedList: doubly-linked nodes, O(1) ends insert, O(n) get",
          "HashSet: O(1) unordered (backed by HashMap); TreeSet: O(log n) sorted (Red-Black Tree)"
        ]
      },
      {
        id: "java-6",
        question: "How does HashMap work internally in Java 8+?",
        hints: [
          "Uses array of buckets (default size 16, load factor 0.75)",
          "hashCode() -> index; equals() resolves collisions in LinkedList, converting to Red-Black Tree when bucket size >= 8"
        ]
      },
      {
        id: "java-7",
        question: "What is the difference between final, finally, and finalize()?",
        hints: [
          "final: keyword to restrict variable reassignment, method overriding, or class inheritance",
          "finally: block in try-catch that always executes for resource cleanup",
          "finalize(): deprecated Object method called by Garbage Collector before reclaiming memory"
        ]
      },
      {
        id: "java-8",
        question: "Explain Checked vs Unchecked Exceptions and the difference between throw and throws.",
        hints: [
          "Checked (IOException, SQLException): checked at compile time; Unchecked (NullPointerException, IllegalArgumentException): RuntimeException subclasses",
          "throw explicitly throws an exception instance; throws declares exceptions in a method signature"
        ]
      },
      {
        id: "java-9",
        question: "What are the key Java 8 features you use regularly (Lambda, Functional Interfaces, Stream API, Optional)?",
        hints: [
          "Functional interfaces: Predicate, Function, Consumer, Supplier (@FunctionalInterface)",
          "Streams: filter(), map(), collect(), sorted(), distinct() for declarative collection processing",
          "Optional: clean null handling (orElse, orElseGet, orElseThrow)"
        ]
      },
      {
        id: "java-10",
        question: "What is the difference between Comparable and Comparator?",
        hints: [
          "Comparable (java.lang): single natural sort order implemented inside the class via compareTo()",
          "Comparator (java.util): multiple custom sort orders outside the class via compare()"
        ]
      },
      {
        id: "java-11",
        question: "How do you create a thread in Java, and what is the difference between Runnable and Callable?",
        hints: [
          "Extend Thread class, implement Runnable, or submit Callable to ExecutorService",
          "Callable returns a Future<T> result and can throw checked exceptions; Runnable returns void",
          "Resume Anchor: ExecutorService worker threads in File-Processing-Server"
        ]
      },
      {
        id: "java-12",
        question: "What is Synchronization and how do you prevent multiple threads from processing the same record?",
        hints: [
          "synchronized keyword / ReentrantLock for thread-level mutual exclusion; ConcurrentHashMap for thread-safe maps",
          "DB-level locking (SELECT FOR UPDATE / status flag transition) when multiple workers share a database queue",
          "Resume Anchor: File-Processing-Server multi-worker H2 job queue"
        ]
      },
      {
        id: "java-13",
        question: "How does Garbage Collection work in Java, and what is the difference between Stack and Heap memory?",
        hints: [
          "Stack: stores local variables and method call frames per thread (LIFO, fast)",
          "Heap: stores all objects and instance variables shared across threads (Young Gen + Old Gen)",
          "GC automatically reclaims unreachable objects on the Heap"
        ]
      },
      {
        id: "java-14",
        question: "How do you create an Immutable class in Java?",
        hints: [
          "Declare class as final, make all fields private final, remove setters",
          "Initialize via constructor and return deep/defensive copies of any mutable objects"
        ]
      }
    ]
  },
  springboot: {
    label: "Spring Boot & REST APIs",
    description: "Annotations, IoC/DI, MVC, JPA, Transactions & Security",
    questions: [
      {
        id: "sb-1",
        question: "What is Spring Boot, and how is it different from the traditional Spring Framework?",
        hints: [
          "Opinionated auto-configuration (@EnableAutoConfiguration), starter dependencies, and embedded Tomcat/Jetty servers",
          "Eliminates boilerplate XML configuration and manual WAR deployment setup"
        ]
      },
      {
        id: "sb-2",
        question: "Explain Inversion of Control (IoC) and Dependency Injection (DI) types in Spring.",
        hints: [
          "IoC container (ApplicationContext) manages object creation, wiring, and lifecycle",
          "DI types: Constructor Injection (recommended for mandatory dependencies & testability), Setter Injection, Field Injection (@Autowired)"
        ]
      },
      {
        id: "sb-3",
        question: "Explain the difference between @Component, @Service, @Repository, and @Controller / @RestController.",
        hints: [
          "All are stereotype annotations scanned into Spring beans",
          "@Repository adds automatic database exception translation (DataAccessException)",
          "@RestController = @Controller + @ResponseBody (serializes return objects directly to JSON/XML)"
        ]
      },
      {
        id: "sb-4",
        question: "What are the most common HTTP methods and Status Codes used in REST APIs?",
        hints: [
          "GET (fetch), POST (create), PUT (full update), PATCH (partial update), DELETE (remove)",
          "200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 500 Internal Server Error"
        ]
      },
      {
        id: "sb-5",
        question: "What is the difference between @RequestParam, @PathVariable, and @RequestBody?",
        hints: [
          "@PathVariable: extracts values from URI path (/users/{id})",
          "@RequestParam: extracts query parameters (?status=ACTIVE&page=1)",
          "@RequestBody: deserializes incoming JSON payload into a Java DTO"
        ]
      },
      {
        id: "sb-6",
        question: "How do you handle exceptions globally in a Spring Boot REST API?",
        hints: [
          "Use @RestControllerAdvice combined with @ExceptionHandler methods",
          "Return clean ResponseEntity with structured error JSON (timestamp, status, message, path)"
        ]
      },
      {
        id: "sb-7",
        question: "Explain Spring Bean Scopes (Singleton, Prototype, Request, Session).",
        hints: [
          "Singleton (default): single shared bean instance per Spring container",
          "Prototype: new bean instance created every time it is requested",
          "Request/Session: scoped to a single HTTP request or user HTTP session in web apps"
        ]
      },
      {
        id: "sb-8",
        question: "How does @Transactional work in Spring Boot, and when does it NOT roll back?",
        hints: [
          "Wraps bean methods in a proxy to manage commit/rollback boundaries",
          "By default rolls back only on unchecked exceptions (RuntimeException), NOT checked exceptions unless rollbackFor is set",
          "Self-invocation within the same class bypasses the proxy"
        ]
      },
      {
        id: "sb-9",
        question: "What is the difference between CrudRepository, JpaRepository, and Hibernate?",
        hints: [
          "Hibernate is the ORM implementation (JPA provider) mapping Java classes to DB tables",
          "CrudRepository provides basic CRUD; JpaRepository extends it with pagination, sorting, and batch flush methods"
        ]
      },
      {
        id: "sb-10",
        question: "What is the N+1 query problem in JPA/Hibernate and how do you fix it?",
        hints: [
          "1 query fetches parent records, followed by N separate queries to fetch lazy-loaded child records",
          "Fix using JOIN FETCH in @Query, @EntityGraph, or DTO projections"
        ]
      },
      {
        id: "sb-11",
        question: "How do you schedule background tasks or retries in Spring Boot?",
        hints: [
          "Enable with @EnableScheduling and annotate methods with @Scheduled(fixedDelay / cron)",
          "Resume Anchor: Scheduled retry polling (nextRetryAt) in File-Processing-Server"
        ]
      },
      {
        id: "sb-12",
        question: "How do you configure multiple environments (Dev, QA, Prod) in Spring Boot?",
        hints: [
          "Profile-specific files: application-dev.properties, application-qa.properties, application-prod.properties",
          "Activate via spring.profiles.active environment variable or CLI flag"
        ]
      }
    ]
  },
  sql: {
    label: "SQL & Databases",
    description: "Joins, Group By, Subqueries, Indexes, Procedures & ACID",
    questions: [
      {
        id: "sql-1",
        question: "Explain all types of SQL JOINs (INNER, LEFT, RIGHT, FULL OUTER, SELF JOIN) with examples.",
        hints: [
          "INNER: only matching rows in both tables; LEFT: all left rows + matching right (NULL if none)",
          "SELF JOIN: joining a table to itself (e.g., Employee table with manager_id pointing to emp_id)"
        ]
      },
      {
        id: "sql-2",
        question: "What is the difference between WHERE and HAVING clauses, and what is the SQL execution order?",
        hints: [
          "WHERE filters individual rows before grouping; HAVING filters aggregated groups after GROUP BY",
          "Execution order: FROM/JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> TOP/LIMIT"
        ]
      },
      {
        id: "sql-3",
        question: "How do you write a query to find the 2nd highest salary or duplicate records in a table?",
        hints: [
          "2nd highest: SELECT MAX(salary) FROM emp WHERE salary < (SELECT MAX(salary) FROM emp) OR DENSE_RANK() OVER (ORDER BY salary DESC)",
          "Duplicates: GROUP BY col HAVING COUNT(*) > 1"
        ]
      },
      {
        id: "sql-4",
        question: "What is the difference between DELETE, TRUNCATE, and DROP?",
        hints: [
          "DELETE: DML, removes specific rows with WHERE, logged row-by-row, can be rolled back",
          "TRUNCATE: DDL, removes all rows fast, resets identity counter, minimal logging",
          "DROP: DDL, removes entire table structure, data, and indexes from database"
        ]
      },
      {
        id: "sql-5",
        question: "What are Primary Key, Foreign Key, Unique Key, and Composite Key?",
        hints: [
          "Primary Key: uniquely identifies each row, cannot be NULL (only 1 per table)",
          "Unique Key: enforces uniqueness but allows one NULL (in SQL Server) or multiple NULLs (in PostgreSQL)",
          "Foreign Key: enforces referential integrity linking to another table's Primary/Unique key"
        ]
      },
      {
        id: "sql-6",
        question: "What is an Index in SQL, and what is the difference between Clustered and Non-Clustered Index?",
        hints: [
          "Speeds up SELECT queries at the cost of slightly slower INSERT/UPDATE/DELETE and extra disk space",
          "Clustered: sorts and stores actual table rows physically (1 per table); Non-Clustered: separate structure with pointers to rows"
        ]
      },
      {
        id: "sql-7",
        question: "What is a Stored Procedure vs a Function in SQL, and how do you debug a slow Stored Procedure?",
        hints: [
          "Stored Procedure can perform DML, return multiple result sets, and use transactions; Function must return a value and can be used inside SELECT",
          "Debug slow SP: Check Execution Plan in SSMS, look for table scans, missing indexes, or temp table bottlenecks",
          "Resume Anchor: Analyzing SQL Server stored procedures in SSMS during SoCalGas support"
        ]
      },
      {
        id: "sql-8",
        question: "Explain Normalization (1NF, 2NF, 3NF) and ACID properties of transactions.",
        hints: [
          "1NF: atomic values; 2NF: no partial dependency on composite key; 3NF: no transitive dependency",
          "ACID: Atomicity (all or nothing), Consistency, Isolation, Durability"
        ]
      },
      {
        id: "sql-9",
        question: "What is the difference between UNION and UNION ALL?",
        hints: [
          "UNION combines result sets and removes duplicate rows (performs sorting/distinct)",
          "UNION ALL combines all rows including duplicates (faster, no sort overhead)"
        ]
      }
    ]
  },
  support_sdlc: {
    label: "Support, Tools & SDLC",
    description: "Production Support, ITIL, Git, CI/CD, Agile & Troubleshooting",
    questions: [
      {
        id: "ops-1",
        question: "Walk through how you investigate and resolve a failed batch job or production alert.",
        hints: [
          "Check alert details & batch scheduler (Control-M) logs to identify the exact failed step and upstream/downstream impact",
          "Inspect application logs (Splunk) and database procedures/locks (SSMS) to pinpoint root cause",
          "Apply fix/rerun safely, validate data consistency, and communicate status to stakeholders",
          "Resume Anchor: SoCalGas / Sempra AMS support (ENVOY, CCS, SCBS, Control-M, Splunk, SSMS)"
        ]
      },
      {
        id: "ops-2",
        question: "What is the difference between an Incident, a Problem, and a Change Request in ITIL/AMS support?",
        hints: [
          "Incident: unplanned interruption or degradation of service (focus on restoring service fast)",
          "Problem: underlying root cause of one or more recurring incidents (RCA & permanent fix)",
          "Change Request: planned modification/deployment to production with approvals and rollback plan"
        ]
      },
      {
        id: "ops-3",
        question: "How do you handle a P1/Critical production issue during a release or weekend validation?",
        hints: [
          "Assess business impact immediately, join bridge call, check recent deployment/config changes",
          "Provide clear, periodic ETA updates to leads/clients while isolating logs and DB state",
          "Resume Anchor: Weekend deployment validations & rotating shift coordination on SoCalGas"
        ]
      },
      {
        id: "ops-4",
        question: "Explain Git workflow you follow in projects (merge vs rebase, resolving conflicts, cherry-pick).",
        hints: [
          "Feature branches from develop/main -> Pull Request -> Code Review -> Merge",
          "git merge preserves commit history with a merge commit; git rebase rewrites commit history linearly",
          "git stash for saving uncommitted work temporarily; git cherry-pick for applying a specific commit"
        ]
      },
      {
        id: "ops-5",
        question: "Explain Agile Scrum ceremonies and artifacts you have worked with.",
        hints: [
          "Ceremonies: Sprint Planning, Daily Stand-up, Sprint Review/Demo, Sprint Retrospective",
          "Artifacts: Product Backlog, Sprint Backlog, Increment; tracking stories/bugs in Jira"
        ]
      },
      {
        id: "ops-6",
        question: "What is Docker and why do teams containerize Java/Spring Boot applications?",
        hints: [
          "Packages app + JRE + dependencies into a lightweight, portable container image (eliminates 'works on my machine')",
          "Dockerfile -> Image -> Container; consistent deployment across local, QA, and cloud environments"
        ]
      },
      {
        id: "ops-7",
        question: "What Unix/Linux commands do you use most often when checking application servers?",
        hints: [
          "tail -f / grep / less for inspecting live logs; ps -ef | grep java & top/htop for processes",
          "df -h & du -sh for disk space; netstat / ss / curl for port and endpoint connectivity",
          "Resume Anchor: Checking Unix servers via SecureCRT in production support"
        ]
      }
    ]
  },
  coding_basics: {
    label: "Coding & Logic (Service-Based)",
    description: "Strings, Arrays, HashMaps, Basic Recursion & Java 8 One-Liners",
    questions: [
      {
        id: "code-1",
        question: "How do you count the frequency of each character or word in a String using HashMap and Java 8 Streams?",
        hints: [
          "HashMap loop: map.put(ch, map.getOrDefault(ch, 0) + 1)",
          "Java 8 Stream: str.chars().mapToObj(c -> (char) c).collect(Collectors.groupingBy(Function.identity(), Collectors.counting()))"
        ]
      },
      {
        id: "code-2",
        question: "How do you find the first non-repeating character in a String?",
        hints: [
          "Use LinkedHashMap<Character, Integer> (preserves insertion order) to store character counts",
          "Iterate over map entries and return the first key with count == 1; Time: O(n)"
        ]
      },
      {
        id: "code-3",
        question: "How do you check if two Strings are Anagrams, or if a String is a Palindrome?",
        hints: [
          "Anagram: check equal length -> sort char arrays and Arrays.equals(), OR use int[26] frequency counter in O(n)",
          "Palindrome: Two-pointer approach (left = 0, right = n - 1) comparing characters inward in O(n) time, O(1) space"
        ]
      },
      {
        id: "code-4",
        question: "How do you reverse words in a sentence or reverse a Linked List?",
        hints: [
          "Reverse words: trim(), split("\\s+"), iterate backwards appending to StringBuilder",
          "Reverse Linked List: three pointers (prev = null, curr = head, next) iterating until curr == null"
        ]
      },
      {
        id: "code-5",
        question: "How do you find missing numbers, duplicates, or second largest element in an integer array in a single pass?",
        hints: [
          "Second largest: track largest and secondLargest initialized to Integer.MIN_VALUE in one O(n) loop",
          "Missing number (1 to N): expectedSum = N*(N+1)/2 minus actual array sum (or XOR approach)"
        ]
      },
      {
        id: "code-6",
        question: "How do you check for balanced parentheses ({[()]}) in an expression?",
        hints: [
          "Push opening brackets onto a Deque/Stack (ArrayDeque)",
          "On closing bracket, check stack is non-empty and top matches the corresponding opening bracket"
        ]
      },
      {
        id: "code-7",
        question: "Write/explain Java 8 Stream logic to filter employees by department and sort by salary descending.",
        hints: [
          "employees.stream().filter(e -> "IT".equals(e.getDept())).sorted(Comparator.comparing(Employee::getSalary).reversed()).toList()"
        ]
      },
      {
        id: "code-8",
        question: "How do you implement Binary Search and what is its time complexity?",
        hints: [
          "Requires sorted array; mid = low + (high - low) / 2 (prevents integer overflow)",
          "Halves search space each step -> O(log n) time, O(1) iterative space"
        ]
      }
    ]
  },
  hr: {
    label: "HR & Managerial",
    description: "Introduction, Role Shift, Strengths, Relocation & Client Handling",
    questions: [
      {
        id: "hr-1",
        question: "Tell me about yourself and walk me through your experience so far.",
        hints: [
          "MCA graduate (8.5 CGPA) with 3+ years at Accenture (promoted to Software Engineer Analyst)",
          "1.5+ yrs Salesforce Developer (Apex, LWC, SOQL) + current AMS support role (SQL Server, Control-M, Splunk, Java automation)",
          "Hands-on Java & Spring Boot backend builder (File-Processing-Server, Android apps with 35k+ downloads)"
        ]
      },
      {
        id: "hr-2",
        question: "Why do you want to switch from your current company/project, and why are you targeting Java/Backend roles?",
        hints: [
          "Grateful for production exposure and promotion, but want to work full-time in core Java/Spring Boot application development",
          "Combines prior development experience with strong production debugging skills"
        ]
      },
      {
        id: "hr-3",
        question: "Tell me about a time you automated a manual task or added value beyond your assigned tickets.",
        hints: [
          "Built a standalone Java + Playwright + Apache POI executable to automate multi-environment login & screenshot verification",
          "Generated formatted Word validation reports automatically, saving significant manual effort during releases"
        ]
      },
      {
        id: "hr-4",
        question: "How do you handle working in rotational shifts, tight deadlines, or coordinating with onsite/client teams?",
        hints: [
          "Experienced with rotating shifts and weekend release validations on the SoCalGas account",
          "Proactive handover notes, clear status updates, and calm prioritization under SLA timelines"
        ]
      },
      {
        id: "hr-5",
        question: "What are your key strengths and one area you are actively improving?",
        hints: [
          "Strength: Quick adaptability across tech stacks (Salesforce -> Production Support -> Spring Boot) & strong root-cause debugging",
          "Improvement: Deepening cloud-native microservices & system design knowledge through hands-on backend projects"
        ]
      },
      {
        id: "hr-6",
        question: "Are you comfortable with relocation, hybrid work, and adapting to new project tech stacks if required?",
        hints: [
          "Yes — previously relocated (Pune, Dehradun, Delhi/NCR) and adapted quickly to client project requirements",
          "Primary preference is Java/Spring Boot backend, while remaining flexible to project needs"
        ]
      }
    ]
  },
  product_bonus: {
    label: "Bonus: Product & System Design",
    description: "Good-to-have Advanced DSA, Caching, Queues & Architecture",
    questions: [
      {
        id: "pb-1",
        question: "Walk through the architecture of an Asynchronous File Processing Server and how you would scale it.",
        hints: [
          "Upload -> S3/Storage -> DB/Message Queue (PENDING) -> Worker Pool (ExecutorService) -> WebSocket live updates",
          "DB row locking prevents duplicate pickup; exponential backoff retries (nextRetryAt) + Dead Letter Queue",
          "Resume Anchor: File-Processing-Server project"
        ]
      },
      {
        id: "pb-2",
        question: "How do you design an LRU Cache with O(1) get() and O(1) put() operations?",
        hints: [
          "HashMap<Key, Node> for O(1) access + Doubly Linked List for O(1) move-to-front and tail eviction"
        ]
      },
      {
        id: "pb-3",
        question: "How does Caching (Cache-Aside with Redis) work, and how do you handle cache invalidation?",
        hints: [
          "Read: check Redis -> on miss, query DB and populate Redis with TTL",
          "Write: update DB and invalidate/evict cache key to prevent stale reads"
        ]
      },
      {
        id: "pb-4",
        question: "When would you use a Message Queue (Kafka/RabbitMQ) instead of synchronous REST calls?",
        hints: [
          "Decoupling slow background tasks, absorbing traffic spikes, and guaranteed retry/delivery"
        ]
      },
      {
        id: "pb-5",
        question: "How do you detect a cycle in a Linked List and find where the cycle starts?",
        hints: [
          "Floyd's Slow (1 step) & Fast (2 steps) pointers; after meeting, reset slow to head and move both 1 step at a time"
        ]
      },
      {
        id: "pb-6",
        question: "How do you design an idempotent REST API so duplicate network retries don't create duplicate records?",
        hints: [
          "Client sends unique Idempotency-Key header -> server stores key + response in DB/Redis and returns cached result on repeat calls"
        ]
      }
    ]
  }
};
