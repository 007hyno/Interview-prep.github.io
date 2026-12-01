const QUESTION_BANK = {
  java: {
    label: "Core Java",
    description: "Concurrency, Collections, Streams, JVM & OOP",
    questions: [
      {
        id: "java-1",
        question: "How do you prevent multiple worker threads from picking up the same job from a database queue?",
        hints: [
          "Row-level pessimistic locking (SELECT ... FOR UPDATE)",
          "Atomic status state transitions (PENDING -> PROCESSING)",
          "Resume Anchor: File-Processing-Server multi-worker H2 job queue"
        ]
      },
      {
        id: "java-2",
        question: "When would you choose Callable and Future over Runnable with ExecutorService?",
        hints: [
          "Returning computed results or propagating checked exceptions",
          "Future.get() blocking vs timeout handling",
          "Resume Anchor: Asynchronous background task execution in File-Processing-Server"
        ]
      },
      {
        id: "java-3",
        question: "How does HashMap handle hash collisions internally in Java 8+?",
        hints: [
          "Bucket array -> LinkedList -> Balanced Red-Black Tree at TREEIFY_THRESHOLD (8)",
          "equals() and hashCode() contract",
          "O(1) average lookup degrading to O(log n) worst-case"
        ]
      },
      {
        id: "java-4",
        question: "What is the difference between intermediate and terminal operations in Java Stream API?",
        hints: [
          "Lazy evaluation (filter, map) vs eager execution (collect, forEach, reduce)",
          "Streams cannot be reused once a terminal operation runs"
        ]
      },
      {
        id: "java-5",
        question: "How do you avoid NullPointerException cleanly without overusing null checks?",
        hints: [
          "Optional.ofNullable(), map(), flatMap(), orElseThrow()",
          "Avoid using Optional as method parameters or entity fields"
        ]
      },
      {
        id: "java-6",
        question: "Explain the difference between fail-fast and fail-safe iterators in Java Collections.",
        hints: [
          "ConcurrentModificationException via modCount check (ArrayList, HashMap)",
          "Snapshot/copy or weakly consistent traversal (CopyOnWriteArrayList, ConcurrentHashMap)"
        ]
      }
    ]
  },
  springboot: {
    label: "Spring Boot & Backend",
    description: "REST APIs, JPA/Hibernate, Scheduling & WebSockets",
    questions: [
      {
        id: "sb-1",
        question: "How do you implement exponential backoff or scheduled retries for failed asynchronous jobs?",
        hints: [
          "Track retryCount and nextRetryAt timestamp in DB",
          "@Scheduled poller querying jobs due for retry",
          "Resume Anchor: File-Processing-Server retry mechanism"
        ]
      },
      {
        id: "sb-2",
        question: "What causes the N+1 query problem in Spring Data JPA / Hibernate, and how do you fix it?",
        hints: [
          "Lazy-loaded @OneToMany associations queried inside a loop",
          "Fix with JOIN FETCH in JPQL, @EntityGraph, or DTO projections"
        ]
      },
      {
        id: "sb-3",
        question: "How do WebSockets differ from standard HTTP REST endpoints, and when do you use them?",
        hints: [
          "Full-duplex persistent TCP connection vs request-response polling",
          "Resume Anchor: Real-time job status updates in File-Processing-Server & mobile-to-PC gyro controller"
        ]
      },
      {
        id: "sb-4",
        question: "How does @Transactional work under the hood in Spring, and what are common pitfalls?",
        hints: [
          "AOP dynamic proxies intercepting public methods",
          "Self-invocation within the same bean bypasses the proxy",
          "Checked exceptions do not trigger rollback unless rollbackFor is specified"
        ]
      },
      {
        id: "sb-5",
        question: "How do you handle exceptions globally across all REST controllers in Spring Boot?",
        hints: [
          "@RestControllerAdvice + @ExceptionHandler",
          "Standardized error response payload (timestamp, status, message, path)"
        ]
      }
    ]
  },
  sql: {
    label: "SQL & Databases",
    description: "Indexing, Stored Procedures, Joins & Query Tuning",
    questions: [
      {
        id: "sql-1",
        question: "How do you diagnose and optimize a slow-running stored procedure or SQL query in production?",
        hints: [
          "Inspect execution plan for table scans vs index seeks",
          "Check missing indexes on JOIN/WHERE columns, SARGable predicates",
          "Resume Anchor: Analyzing SQL Server stored procedures in SSMS during AMS production support"
        ]
      },
      {
        id: "sql-2",
        question: "What is the difference between clustered and non-clustered indexes?",
        hints: [
          "Clustered defines physical row order on disk (one per table)",
          "Non-clustered stores key pointers back to the clustered index/heap"
        ]
      },
      {
        id: "sql-3",
        question: "Explain ACID properties in relational databases with a practical example.",
        hints: [
          "Atomicity, Consistency, Isolation, Durability",
          "Job state transition + audit log write committed together or rolled back"
        ]
      },
      {
        id: "sql-4",
        question: "What is the difference between WHERE and HAVING clauses?",
        hints: [
          "WHERE filters individual rows before GROUP BY",
          "HAVING filters aggregated groups after GROUP BY"
        ]
      }
    ]
  },
  hr: {
    label: "HR & Behavioral",
    description: "Career Transition, Ownership, Support & Projects",
    questions: [
      {
        id: "hr-1",
        question: "Why are you looking to transition from your current support role into a product-based backend developer role?",
        hints: [
          "Enjoy production stability & root-cause analysis (Control-M, Splunk, SQL Server), but passion is building systems end-to-end",
          "Prior 1.5+ years Salesforce dev experience + building Java/Spring Boot backend projects (File-Processing-Server)"
        ]
      },
      {
        id: "hr-2",
        question: "Tell me about a time you automated a manual, repetitive process at work.",
        hints: [
          "Multi-environment login & screenshot verification workflow",
          "Built Java + Playwright + Apache POI standalone Windows executable",
          "Cut manual validation effort and generated formatted Word reports automatically"
        ]
      },
      {
        id: "hr-3",
        question: "Describe a production incident or urgent deadline you handled under pressure.",
        hints: [
          "SoCalGas / Sempra AMS rotating shift & weekend validation coordination",
          "Tracing Control-M batch failures, Splunk logs, and SQL Server procedures",
          "Clear timeline communication with leads and stakeholders"
        ]
      },
      {
        id: "hr-4",
        question: "Tell me about a side project you built from scratch and what you learned from it.",
        hints: [
          "Hanuman Chalisa Explained Android app (35,000+ organic downloads, 4.8 rating)",
          "Or File-Processing-Server (concurrency, DB locking, retries, WebSockets)"
        ]
      }
    ]
  }
};
