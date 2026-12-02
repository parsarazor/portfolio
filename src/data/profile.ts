export const profile = {
  name: "Parsa Mohammadi Heragh",
  role: "Aspiring Go (Golang) Backend Software Engineer",
  tagline: "Final-year CS Student at Islamic Azad University of Tabriz (IAUT) · Graduation 2027",
  location: "Tabriz, Iran",
  email: "parsamohamadi@proton.me",
  links: [
    {
      label: "LinkedIn",
      icon: "linkedin",
      href: "https://www.linkedin.com/in/parsamohammadiheragh",
      display: "parsamohammadiheragh",
    },
    { label: "GitHub", icon: "github", href: "https://github.com/parsarazor", display: "parsarazor" },
  ],
  skills: [
    "Go (Golang)",
    "C",
    "C++",
    "Python",
    "PostgreSQL",
    "Redis",
    "Docker",
    "Docker Compose",
    "gRPC",
    "RabbitMQ",
    "Protocol Buffers (buf)",
    "OpenTelemetry",
    "Prometheus",
    "golang-migrate",
    "Distributed Systems patterns",
  ],
} as const;

export type TimelineItem = {
  marker: string;
  title: string;
  subtitle?: string;
  description: string;
  tags?: readonly string[];
  href?: string;
};

export const projects: readonly TimelineItem[] = [
  {
    marker: "Project",
    title: "Distributed Job Scheduler",
    subtitle: "Multi-tenant background job scheduler",
    description:
      "Multi-tenant job scheduling system in Go. Jobs are claimed with PostgreSQL row locking and published reliably through the transactional outbox pattern to RabbitMQ; services talk over gRPC and are instrumented with OpenTelemetry.",
    tags: ["Go", "gRPC", "RabbitMQ", "PostgreSQL", "Row locking", "Transactional outbox", "OpenTelemetry"],
    href: "https://github.com/parsarazor/Distributed-Job-Scheduler",
  },
  {
    marker: "Project",
    title: "URL Shortener",
    subtitle: "project-A",
    description: "URL shortening service written in Go, with Redis for caching and PostgreSQL for persistent storage.",
    tags: ["Go", "Redis", "PostgreSQL"],
    href: "https://github.com/parsarazor/project-A",
  },
];

export const education: readonly TimelineItem[] = [
  {
    marker: "2027",
    title: "B.Sc. in Computer Science",
    subtitle: "Islamic Azad University of Tabriz (IAUT) · Expected graduation 2027",
    description: "Final year of the undergraduate Computer Science program.",
  },
];
