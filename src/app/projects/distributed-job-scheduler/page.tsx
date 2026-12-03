import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Distributed Job Scheduler — Case Study",
  description:
    "Engineering case study: reliable at-least-once job execution with PostgreSQL row locking, the transactional outbox pattern, fencing tokens, and OpenTelemetry.",
};

function Section({ title, stagger, children }: { title: string; stagger: number; children: React.ReactNode }) {
  return (
    <section className="mt-12" data-animate style={{ "--stagger": stagger } as React.CSSProperties}>
      <h2 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-bone">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function ArchitectureDiagram() {
  const box = (y: number, label: string, sub?: string, height = 46) => (
    <g>
      <rect x={150} y={y} width={240} height={height} rx={6} fill="#111111" stroke="#3f3f3f" strokeWidth={1} />
      <text x={270} y={sub ? y + 20 : y + height / 2 + 4} textAnchor="middle" fill="#e5e5e5" fontSize={13} fontFamily="ui-monospace, monospace">
        {label}
      </text>
      {sub && (
        <text x={270} y={y + 37} textAnchor="middle" fill="#737373" fontSize={10.5} fontFamily="ui-monospace, monospace">
          {sub}
        </text>
      )}
    </g>
  );
  const arrow = (y1: number, y2: number, caption?: string) => (
    <g>
      <line x1={270} y1={y1} x2={270} y2={y2} stroke="#525252" strokeWidth={1.2} markerEnd="url(#arrowhead)" />
      {caption && (
        <text x={282} y={(y1 + y2) / 2 + 3} fill="#525252" fontSize={10} fontFamily="ui-monospace, monospace">
          {caption}
        </text>
      )}
    </g>
  );
  return (
    <svg viewBox="0 0 640 560" className="w-full max-w-xl" role="img" aria-label="Architecture diagram: Client to gRPC API to PostgreSQL with row locking and outbox, to publisher, to RabbitMQ, to workers, with OpenTelemetry tracing across services">
      <defs>
        <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#525252" />
        </marker>
      </defs>

      {box(8, "Client")}
      {arrow(54, 84, "SubmitJob")}
      {box(88, "gRPC API", "authn · tenant admission quotas")}
      {arrow(134, 164, "FOR UPDATE SKIP LOCKED")}
      {box(168, "PostgreSQL", "row locking + transactional outbox", 56)}
      {arrow(224, 254, "same-transaction event rows")}
      {box(258, "Outbox Publisher", "retry with exponential backoff")}
      {arrow(304, 334, "confirmed publish")}
      {box(338, "RabbitMQ", "durable per-job-name queues")}
      {arrow(384, 414, "consume · ack after commit")}
      {box(418, "Workers", "claim lease · execute · report")}

      {/* OpenTelemetry side annotation */}
      <rect x={440} y={170} width={180} height={56} rx={6} fill="none" stroke="#525252" strokeWidth={1} strokeDasharray="4 4" />
      <text x={530} y={193} textAnchor="middle" fill="#a3a3a3" fontSize={12} fontFamily="ui-monospace, monospace">
        OpenTelemetry
      </text>
      <text x={530} y={211} textAnchor="middle" fill="#737373" fontSize={10.5} fontFamily="ui-monospace, monospace">
        traces across all services
      </text>
      <path d="M390 111 H500 V170" fill="none" stroke="#404040" strokeWidth={1} strokeDasharray="3 4" />
      <path d="M390 196 H440" fill="none" stroke="#404040" strokeWidth={1} strokeDasharray="3 4" />
      <path d="M470 226 V441" fill="none" stroke="#404040" strokeWidth={1} strokeDasharray="3 4" />
      <path d="M390 281 H470" fill="none" stroke="#404040" strokeWidth={1} strokeDasharray="3 4" />
      <path d="M390 361 H470" fill="none" stroke="#404040" strokeWidth={1} strokeDasharray="3 4" />
      <path d="M390 441 H470" fill="none" stroke="#404040" strokeWidth={1} strokeDasharray="3 4" />

      {/* lease notes */}
      <text x={30} y={500} fill="#525252" fontSize={10.5} fontFamily="ui-monospace, monospace">
        fencing tokens guard every write; expired leases are fenced and retried or dead-lettered
      </text>
    </svg>
  );
}

const tradeoffs = [
  {
    title: "Transactional outbox over dual writes",
    body: "Writing a job to PostgreSQL and publishing to RabbitMQ are two separate systems, so a crash between them either loses the announcement or double-publishes it. Instead, the job and its outbox event row commit in one database transaction; a publisher process delivers those rows asynchronously with bounded retries, so the database and the broker can never disagree about what exists.",
  },
  {
    title: "PostgreSQL row locking (FOR UPDATE SKIP LOCKED)",
    body: "Dispatch selection happens inside the database: a transaction locks ready jobs, creates their outbox rows, and marks attempts dispatched atomically. Competing scheduler replicas simply skip rows locked by others — no distributed lock service, no double dispatch, no serialization-abort retry storms.",
  },
  {
    title: "Fencing tokens and leases over heartbeats alone",
    body: "A worker that loses its lease (network partition, GC pause) becomes a zombie: it may still believe it owns the job. Every completion or renewal carries a fencing token minted at claim time, so state transitions from stale workers are rejected rather than silently overwriting a newer owner's work.",
  },
  {
    title: "At-least-once delivery, honestly",
    body: "Exactly-once delivery does not exist across a broker boundary, so the system embraces at-least-once: a crash after an external effect but before reporting completion can repeat that effect. Handlers receive idempotency keys for downstream deduplication instead of the scheduler pretending duplicates can't happen.",
  },
  {
    title: "Stateless workers with no database access",
    body: "Workers hold no database credentials — they claim, renew, and complete work only through the scheduler's worker RPCs. The scheduler is the sole owner of Postgres, which shrinks the blast radius of a compromised worker to the jobs it has already claimed.",
  },
];

export default function CaseStudy() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-20 sm:py-28">
      <div data-animate style={{ "--stagger": 0 } as React.CSSProperties}><Link href="/" className="font-mono text-xs text-neutral-500 transition-colors hover:text-neutral-200">
        ← back
      </Link>

      <header className="mt-8">
        <h1 className="text-2xl font-semibold tracking-tight text-bone sm:text-3xl">Distributed Job Scheduler</h1>
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-neutral-400">
          Engineering case study —{" "}
          <a
            href="https://github.com/parsarazor/Distributed-Job-Scheduler"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-200 underline decoration-neutral-600 underline-offset-4 hover:text-white"
          >
            github.com/parsarazor/Distributed-Job-Scheduler ↗
          </a>
        </p>
      </header>
      </div>

      <Section title="Problem" stagger={1}>
        <div className="max-w-prose space-y-3 text-sm leading-relaxed text-neutral-300">
          <p>
            Multi-tenant background job execution sounds simple until the failure modes show up: two workers grabbing the
            same job, a worker dying mid-execution, the database saying one thing while the queue says another. The system
            requirements:
          </p>
          <ul className="space-y-1.5">
            {[
              "No job is ever lost, even if a worker or scheduler replica crashes at any point in the pipeline",
              "No job is dispatched twice to two workers at the same time",
              "Failed jobs retry with backoff; poison jobs dead-letter instead of looping forever",
              "Tenants are isolated and rate-limited so one tenant cannot starve the others",
              "Every state transition is auditable and the whole pipeline is traceable",
            ].map((req) => (
              <li key={req} className="flex gap-2">
                <span aria-hidden className="text-neutral-600">
                  –
                </span>
                {req}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section title="Architecture" stagger={2}>
        <div className="rounded-lg border border-neutral-800/70 bg-neutral-950 p-4 sm:p-6">
          <ArchitectureDiagram />
        </div>
      </Section>

      <Section title="Key trade-offs" stagger={3}>
        <div className="space-y-6">
          {tradeoffs.map((item) => (
            <div key={item.title}>
              <h3 className="text-sm font-semibold text-bone">{item.title}</h3>
              <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-neutral-300">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Stress & chaos testing" stagger={4}>
        <p className="max-w-prose text-xs leading-relaxed text-neutral-500">
          Medians of three runs each, measured on a single-host Docker Compose setup (8-vCPU VM) with the benchmark
          harness in <code className="font-mono">cmd/benchmark</code> — not multi-machine production numbers.
        </p>
        <dl className="mt-5 space-y-4">
          {[
            {
              term: "Throughput",
              value: "143 jobs/s end-to-end",
              detail: "sustained over 60 s windows with ~500 jobs outstanding across 20 tenants",
            },
            {
              term: "Dispatch latency",
              value: "p50 9.3 ms · p99 93.6 ms",
              detail: "submission persistence to worker claim at a fixed 100 jobs/s; one run showed a transient ~10 s degradation, kept in the data",
            },
            {
              term: "Worker-crash chaos",
              value: "0 lost jobs · 0 duplicate executions",
              detail: "3 × 4,000 jobs with repeated SIGKILL mid-execution; all expired leases reclaimed, recovery p50 ≈ 2.5 s after lease expiry",
            },
            {
              term: "Broker restart",
              value: "healthy in 8.2 s · 0 jobs lost",
              detail: "every outage-created outbox row republished within 8.5 s of restart; nothing in flight left incomplete",
            },
            {
              term: "PostgreSQL pause (5 s)",
              value: "recovered in ≈ 25 ms",
              detail: "first completion and submission after unpause; idempotent retries converged to exactly-once logical submission (container pause, not a failover)",
            },
          ].map((row) => (
            <div key={row.term}>
              <dt className="text-sm font-semibold text-bone">
                {row.term} <span className="ml-2 font-mono text-xs font-normal text-neutral-200">{row.value}</span>
              </dt>
              <dd className="mt-1 max-w-prose text-sm leading-relaxed text-neutral-400">{row.detail}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <footer className="mt-20">
        <hr className="border-0 border-t border-neutral-800/60" />
        <p className="mt-5 font-mono text-xs text-neutral-700">
          <Link href="/" className="transition-colors hover:text-neutral-400">
            parsa mohammadi heragh
          </Link>
        </p>
      </footer>
    </main>
  );
}
