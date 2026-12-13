export const profile = {
  name: "Parsa Mohammadi Heragh",
  role: "Backend Software Engineer — Go & Distributed Systems",
  valueProp:
    "Building reliable, observable backend services in Go. Open to Backend Engineering internships & junior roles (Remote / On-site).",
  location: "Tabriz, Iran",
  email: "parsamohamadi@proton.me",
  github: "https://github.com/parsarazor",
  linkedin: "https://www.linkedin.com/in/parsamohammadiheragh",
  x: "https://x.com/parsamohamedi",
  resumeUrl: "/resume.pdf",
} as const;

export type Project = {
  slug?: string;
  title: string;
  summary: string;
  results?: readonly string[];
  techStack: readonly string[];
  architecture?: readonly string[];
  bullets?: readonly string[];
  href: string;
};

export const projects: readonly Project[] = [
  {
    slug: "distributed-job-scheduler",
    title: "Distributed Job Scheduler",
    summary:
      "Reliable at-least-once execution for multi-tenant background jobs in Go: no lost jobs when workers crash, no dual-write failures between the database and the broker, no zombie workers overwriting live state.",
    results: ["143 jobs/s end-to-end on one 8-vCPU host", "p99 dispatch latency 93.6 ms @ 100 jobs/s", "0 lost/duplicate jobs in 12,000-job SIGKILL chaos runs"],
    techStack: ["Go", "gRPC", "PostgreSQL", "RabbitMQ", "OpenTelemetry", "Prometheus", "Docker"],
    architecture: [
      "Row locking (FOR UPDATE SKIP LOCKED)",
      "Transactional outbox",
      "Fencing tokens & leases",
      "Multi-tenant admission quotas",
    ],
    href: "https://github.com/parsarazor/Distributed-Job-Scheduler",
  },
  {
    title: "Tuskell",
    slug: "tuskell",
    summary:
      "A compiler and interactive engine written in Haskell for a custom .tsk language covering the Theory of Computation (Sipser): build, test, minimize, trace, and visualize DFAs, NFAs, Mealy machines, regexes, CFGs, PDAs, and Turing machines.",
    bullets: [
      "Full compiler pipeline — lexer, parser, semantic analysis with undecidability checks, evaluator — with zero external dependencies beyond GHC boot libraries",
      "Automata algorithms: NFA determinization, DFA minimization, GNFA state elimination to regex, Mealy composition, CFG-to-PDA conversion, Chomsky Normal Form",
      "Decidability-aware execution: step limits and timeouts separate inconclusive results from real failures in test reporting",
      "Language tooling: interactive REPL, watch-mode diagnostics, Graphviz visualization, tree-sitter grammar, VS Code & Zed extensions",
    ],
    techStack: ["Haskell", "GHC", "Tree-sitter", "Graphviz", "Docker"],
    href: "https://github.com/parsarazor/tuskell",
  },
  {
    title: "URL Shortener",
    summary:
      "RESTful URL shortener in Go built around hexagonal architecture (ports & adapters): domain use cases stay isolated from HTTP, database, and security adapters.",
    bullets: [
      "Short-code collisions are caught by the database unique index and retried with a fresh code",
      "JWT authentication, bcrypt password hashing, role-based access control",
      "Per-IP rate limiting on public redirect and credential endpoints",
      "Click tracking with automated unit and integration tests",
    ],
    techStack: ["Go", "Fiber", "PostgreSQL", "GORM", "JWT", "Docker"],
    href: "https://github.com/parsarazor/url-shortener",
  },
];

export type EducationItem = {
  marker: string;
  title: string;
  subtitle?: string;
  details?: readonly string[];
};

export const education: readonly EducationItem[] = [
  {
    marker: "Expected 2027",
    title: "B.Sc. in Computer Science",
    subtitle: "Islamic Azad University of Tabriz (IAUT)",
    details: [
      "Relevant Coursework: Data Structures, Algorithms, Operating Systems, Database Systems, Computer Networks, Theory of Computation, Artificial Intelligence, Linear Algebra"
    ],
  },
];

export type SkillGroup = {
  title: string;
  skills: readonly string[];
};

export const skillGroups: readonly SkillGroup[] = [
  { title: "Languages", skills: ["Go (primary)", "Haskell", "Python", "C", "C++"] },
  { title: "Data & Messaging", skills: ["PostgreSQL", "RabbitMQ"] },
  { title: "APIs & RPC", skills: ["gRPC", "Protocol Buffers (buf)", "REST"] },
  { title: "Infrastructure & Observability", skills: ["Docker", "Linux", "Git", "OpenTelemetry", "Prometheus"] },
];

export const footerLinks = [
  { label: "GitHub", href: "https://github.com/parsarazor" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/parsamohammadiheragh" },
  { label: "Email", href: "mailto:parsamohamadi@proton.me" },
  { label: "X", href: "https://x.com/parsamohamedi" },
  { label: "Resume PDF", href: "/resume.pdf" },
] as const;
