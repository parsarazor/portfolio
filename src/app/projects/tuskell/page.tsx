import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tuskell — Case Study",
  description:
    "Engineering case study: a dependency-free Haskell compiler and engine for a Theory of Computation language — automata algorithms, static undecidability checks, and Graphviz output.",
};

function Section({ title, stagger, children }: { title: string; stagger: number; children: React.ReactNode }) {
  return (
    <section className="mt-12" data-animate style={{ "--stagger": stagger } as React.CSSProperties}>
      <h2 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-bone">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function PipelineDiagram() {
  const stages = [
    { label: "Lexer", sub: "tokens · positions" },
    { label: "Parser", sub: "AST" },
    { label: "Semantic", sub: "types · decidability" },
    { label: "Evaluator", sub: "execution" },
  ];
  const engines = ["DFA · NFA · Mealy · Regex", "CFG · PDA", "TM · SAT · PCP"];
  return (
    <svg
      viewBox="0 0 640 300"
      className="w-full"
      role="img"
      aria-label="Compiler pipeline: .tsk source to lexer, parser, semantic analysis and evaluator, which drives regular, context-free and Turing machine engines and writes logs and Graphviz diagrams"
    >
      <defs>
        <marker id="tsk-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#525252" />
        </marker>
      </defs>

      <text x={320} y={18} textAnchor="middle" fill="#a3a3a3" fontSize={12} fontFamily="ui-monospace, monospace">
        .tsk file · REPL · project
      </text>
      <line x1={320} y1={26} x2={320} y2={50} stroke="#525252" strokeWidth={1.2} markerEnd="url(#tsk-arrow)" />

      {stages.map((s, i) => {
        const x = 8 + i * 158;
        return (
          <g key={s.label}>
            <rect x={x} y={54} width={142} height={54} rx={6} fill="#111111" stroke="#3f3f3f" strokeWidth={1} />
            <text x={x + 71} y={77} textAnchor="middle" fill="#e5e5e5" fontSize={13} fontFamily="ui-monospace, monospace">
              {s.label}
            </text>
            <text x={x + 71} y={95} textAnchor="middle" fill="#737373" fontSize={10} fontFamily="ui-monospace, monospace">
              {s.sub}
            </text>
            {i < stages.length - 1 && (
              <line x1={x + 142} y1={81} x2={x + 154} y2={81} stroke="#525252" strokeWidth={1.2} markerEnd="url(#tsk-arrow)" />
            )}
          </g>
        );
      })}

      <path d="M563 108 V136 H109 V160" fill="none" stroke="#525252" strokeWidth={1.2} markerEnd="url(#tsk-arrow)" />
      <path d="M320 136 V160" fill="none" stroke="#525252" strokeWidth={1.2} markerEnd="url(#tsk-arrow)" />
      <path d="M531 136 V160" fill="none" stroke="#525252" strokeWidth={1.2} markerEnd="url(#tsk-arrow)" />

      {engines.map((e, i) => {
        const x = 8 + i * 211;
        return (
          <g key={e}>
            <rect x={x} y={164} width={202} height={42} rx={6} fill="#111111" stroke="#3f3f3f" strokeWidth={1} />
            <text x={x + 101} y={189} textAnchor="middle" fill="#d4d4d4" fontSize={11.5} fontFamily="ui-monospace, monospace">
              {e}
            </text>
          </g>
        );
      })}

      <path d="M320 206 V236" fill="none" stroke="#525252" strokeWidth={1.2} markerEnd="url(#tsk-arrow)" />
      <rect x={170} y={240} width={300} height={46} rx={6} fill="none" stroke="#525252" strokeWidth={1} strokeDasharray="4 4" />
      <text x={320} y={260} textAnchor="middle" fill="#a3a3a3" fontSize={12} fontFamily="ui-monospace, monospace">
        logs · step traces · diagrams
      </text>
      <text x={320} y={276} textAnchor="middle" fill="#737373" fontSize={10} fontFamily="ui-monospace, monospace">
        .log · .dot · .png (Graphviz)
      </text>
    </svg>
  );
}

const sourceSample = `alphabet Bin = 0 1

mealy Times3 : Bin -> Bin
  start state c0     0/0->c0    1/1->c1
  state c1           0/1->c0    1/0->c2
  state c2           0/0->c1    1/1->c2

let Times9    = Times3 >> Times3
let Times9Min = minimize(Times9)

assert equiv(Times9, Times9Min)

// LSB-first binary, 2 trailing 0s flush the carry: 5 -> 15
test Times3 "10100" -> "11110"
test Times9 "1010000" -> "1011010"

draw Times3
draw Times9Min "Times9Min"
trace Times3 "10100" to "times3_x5.log"`;

const runOutput = `[DEF]  Times3 : Mealy (3 states)
[LET]  Times9 = (Times3 >> Times3)  -> Mealy (9 states)
[LET]  Times9Min = minimize(Times9)  -> Mealy (9 states)
[ASSERT PASS] line 12: equiv(Times9, Times9Min) => EQUIVALENT
[TEST PASS] line 16: Times3("10100") == "11110"
[TEST PASS] line 19: Times9("1010000") == "1011010"
[DRAW] Times3 -> /out/Times3.dot, /out/Times3.png
[DRAW] Times9Min -> /out/Times9Min.dot, /out/Times9Min.png
[TRACE] Times3 on "10100" => OUT="11110" (saved /out/times3_x5.log + graph /out/times3_x5_trace.png)`;

const diagnosticsOutput = `ch5_ch7_undecidability_errors.tsk:28:16: [ERROR] Closure error (Sipser Chapter 2):
  Context-Free Languages are NOT closed under complement '!'
  let BadComp  = !G1
                 ^
ch5_ch7_undecidability_errors.tsk:32:14: [ERROR] Theoretical impossibility (Sipser Ch. 2.4):
  Nondeterministic PDAs are strictly more powerful than DPDAs and cannot be determinized in general
  let BadDet = determinize(P1)
               ^`;

function CodeBlock({ label, children }: { label: string; children: string }) {
  return (
    <figure>
      <figcaption className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">{label}</figcaption>
      <pre
        tabIndex={0}
        aria-label={label}
        className="mt-2 overflow-x-auto rounded-lg border border-neutral-800/70 bg-neutral-950 p-4 font-mono text-[12px] leading-relaxed text-neutral-300">
        <code>{children}</code>
      </pre>
    </figure>
  );
}

function Diagram({
  label,
  src,
  alt,
  width,
  height,
  imgClassName,
}: {
  label: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  imgClassName: string;
}) {
  return (
    <figure>
      <figcaption className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">{label}</figcaption>
      <div
        tabIndex={0}
        role="region"
        aria-label={label}
        className="mt-2 overflow-x-auto rounded-lg border border-neutral-800/70 bg-neutral-950 p-4">
        <Image src={src} alt={alt} width={width} height={height} className={`h-auto ${imgClassName}`} />
      </div>
    </figure>
  );
}

const decisions = [
  {
    title: "Undecidability is a compile-time error, not a runtime hang",
    body: "The semantic pass knows which questions are decidable for which machine class. Equivalence, emptiness, or infiniteness checks on Turing machines (EQ_TM, E_TM, INFINITE_TM) and equivalence of context-free grammars are rejected before anything runs, citing the theorem that rules them out. The same pass enforces closure properties: complementing or intersecting context-free languages, or determinizing a nondeterministic PDA, is an error.",
  },
  {
    title: "Step limits instead of pretending to decide halting",
    body: "PDA and TM simulation runs under a step limit (configurable per run). A run that exhausts it is a timeout, never a rejection, and the project test runner reports the file as INCONCLUSIVE rather than PASS or FAIL, so CI never treats a machine that may loop forever as correct.",
  },
  {
    title: "Classic constructions, implemented directly",
    body: "Subset construction for NFA determinization, partition refinement for DFA and Mealy minimization, Thompson construction for regexes, GNFA state elimination back to regexes, product machines, Mealy composition, Chomsky Normal Form, CYK parsing with parse trees, the CFG-to-PDA construction (Lemma 2.21), a DPLL SAT solver, and the 3SAT-to-CLIQUE reduction (Theorem 7.32).",
  },
  {
    title: "Zero external dependencies",
    body: "The compiler builds with plain GHC and its boot libraries (base, containers, directory, filepath, process, time), with no Hackage packages. Graphviz is optional and only renders .dot files to PNG.",
  },
];

const tooling = [
  { term: "REPL", detail: "single-line commands run immediately; multi-line machine definitions are collected until a blank line" },
  { term: "Projects", detail: "tuskell new / run / check / test, with per-file PASS, FAIL, ERROR, INCONCLUSIVE and UNVERIFIED results and a CI-friendly exit code" },
  { term: "Watch mode", detail: "re-runs static checks when the file or anything in its import closure changes, printing path:line:col diagnostics that VS Code can consume" },
  { term: "Editors", detail: "tree-sitter grammar plus VS Code and Zed extensions" },
  { term: "Inspection", detail: "--dump-tokens and --dump-ast expose the lexer and parser output directly" },
];

export default function TuskellCaseStudy() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-20 sm:py-28">
      <div data-animate style={{ "--stagger": 0 } as React.CSSProperties}>
        <Link href="/" className="font-mono text-xs text-neutral-500 transition-colors hover:text-neutral-200">
          ← back
        </Link>

        <header className="mt-8">
          <h1 className="text-2xl font-semibold tracking-tight text-bone sm:text-3xl">Tuskell</h1>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-neutral-400">
            Engineering case study —{" "}
            <a
              href="https://github.com/parsarazor/tuskell"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-200 underline decoration-neutral-600 underline-offset-4 hover:text-white"
            >
              github.com/parsarazor/tuskell ↗
            </a>
          </p>
        </header>
      </div>

      <Section title="Problem" stagger={1}>
        <div className="max-w-prose space-y-3 text-sm leading-relaxed text-neutral-300">
          <p>
            Theory of Computation is usually learned on paper: you draw a DFA, convince yourself it is minimal, and hope
            the subset construction you did by hand has no mistakes. Tuskell turns the constructs of Sipser&apos;s{" "}
            <em>Introduction to the Theory of Computation</em> into a small language with a real compiler, so machines can
            be defined, composed, checked for equivalence, traced step by step, and drawn.
          </p>
          <p>
            The interesting constraint is that much of the subject is about what <em>cannot</em> be computed. The compiler
            has to know which questions are decidable for which class of machine, and refuse the ones that are not.
          </p>
        </div>
      </Section>

      <Section title="Compiler pipeline" stagger={2}>
        <div className="rounded-lg border border-neutral-800/70 bg-neutral-950 p-4 sm:p-6">
          <PipelineDiagram />
        </div>
      </Section>

      <Section title="Example: a binary multiplier" stagger={3}>
        <div className="space-y-6">
          <p className="max-w-prose text-sm leading-relaxed text-neutral-300">
            A Mealy machine that multiplies an LSB-first binary number by three, composed with itself to multiply by nine,
            then minimized. <code className="font-mono text-xs">assert equiv</code> proves the composed and minimized
            machines agree on every input, not only the tested strings.
          </p>
          <CodeBlock label="examples/ch1_times3.tsk (excerpt)">{sourceSample}</CodeBlock>
          <CodeBlock label="session.log (excerpt)">{runOutput}</CodeBlock>
          <Diagram
            label="Times3 — generated by draw"
            src="/tuskell-times3.png"
            alt="Graphviz diagram generated by Tuskell: three-state Mealy machine Times3 with states c0, c1, c2"
            width={550}
            height={152}
            imgClassName="w-full max-w-[24rem]"
          />
          <Diagram
            label="Times9Min — generated by draw"
            src="/tuskell-times9min.png"
            alt="Graphviz diagram generated by Tuskell: nine-state product machine Times9Min with paired states"
            width={1970}
            height={617}
            imgClassName="w-full min-w-[560px]"
          />
        </div>
      </Section>

      <Section title="Static decidability checks" stagger={4}>
        <div className="space-y-4">
          <p className="max-w-prose text-sm leading-relaxed text-neutral-300">
            Running <code className="font-mono text-xs">--check-only</code> on a file that asks impossible questions aborts
            compilation with source-located errors:
          </p>
          <CodeBlock label="tuskell --check-only (excerpt)">{diagnosticsOutput}</CodeBlock>
        </div>
      </Section>

      <Section title="Key design decisions" stagger={5}>
        <div className="space-y-6">
          {decisions.map((item) => (
            <div key={item.title}>
              <h3 className="text-sm font-semibold text-bone">{item.title}</h3>
              <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-neutral-300">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Tooling" stagger={6}>
        <dl className="space-y-4">
          {tooling.map((row) => (
            <div key={row.term}>
              <dt className="text-sm font-semibold text-bone">{row.term}</dt>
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
