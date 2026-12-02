import Link from "next/link";
import { education, footerLinks, profile, projects, skillGroups } from "@/data/profile";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="mt-16">
      <h2
        id={`${id}-heading`}
        className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-bone"
      >
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <li className="rounded-md border border-neutral-800 bg-neutral-900/60 px-2 py-0.5 font-mono text-[11px] text-neutral-400">
      {children}
    </li>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article>
      <h3 className="text-base font-semibold text-bone">
        {project.slug ? (
          <Link href={`/projects/${project.slug}`} className="group inline-flex items-center gap-1 hover:text-white">
            {project.title}
            <span
              aria-hidden
              className="text-neutral-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        ) : (
          project.title
        )}
      </h3>
      <p className="mt-2 max-w-prose text-sm leading-relaxed text-neutral-300">{project.summary}</p>

      {project.bullets && (
        <ul className="mt-3 max-w-prose space-y-1.5">
          {project.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-2 text-sm leading-relaxed text-neutral-300">
              <span aria-hidden className="text-neutral-600">
                –
              </span>
              {bullet}
            </li>
          ))}
        </ul>
      )}

      {project.results && (
        <div className="mt-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">Key results</p>
          <ul className="mt-1.5 flex flex-wrap gap-1.5">
            {project.results.map((result) => (
              <li
                key={result}
                className="rounded-md border border-dashed border-neutral-700 px-2 py-0.5 font-mono text-[11px] text-neutral-500"
              >
                {result}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4">
        <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">Tech stack</p>
        <ul className="mt-1.5 flex flex-wrap gap-1.5">
          {project.techStack.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </ul>
      </div>

      {project.architecture && (
        <div className="mt-3">
          <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">Architecture highlights</p>
          <ul className="mt-1.5 flex flex-wrap gap-1.5">
            {project.architecture.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-neutral-700/80 px-2 py-0.5 font-mono text-[11px] text-neutral-300"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
        {project.slug && (
          <Link
            href={`/projects/${project.slug}`}
            className="text-neutral-200 underline decoration-neutral-600 underline-offset-4 hover:text-white"
          >
            Engineering case study
          </Link>
        )}
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-neutral-400 underline decoration-neutral-700 underline-offset-4 hover:text-white"
        >
          GitHub ↗
        </a>
      </p>
    </article>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-20 sm:py-28">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-bone sm:text-4xl">{profile.name}</h1>
        <p className="mt-3 text-base text-neutral-200">{profile.role}</p>
        <p className="mt-2 max-w-prose text-sm leading-relaxed text-neutral-400">{profile.valueProp}</p>
        <p className="mt-2 text-sm text-neutral-500">{profile.location}</p>

        <div className="mt-7 flex flex-wrap gap-2.5">
          <a
            href={profile.resumeUrl}
            download
            className="rounded-md bg-neutral-100 px-3.5 py-1.5 text-sm font-medium text-neutral-950 transition-colors hover:bg-white"
          >
            Download Resume (PDF)
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-neutral-700 px-3.5 py-1.5 text-sm text-neutral-200 transition-colors hover:border-neutral-500 hover:text-white"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-neutral-700 px-3.5 py-1.5 text-sm text-neutral-200 transition-colors hover:border-neutral-500 hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-md border border-neutral-700 px-3.5 py-1.5 text-sm text-neutral-200 transition-colors hover:border-neutral-500 hover:text-white"
          >
            Email
          </a>
        </div>
      </header>

      <Section id="projects" title="Projects">
        <ol className="relative border-l border-neutral-800">
          {projects.map((project) => (
            <li key={project.title} className="relative pb-12 pl-6 last:pb-0">
              <span
                aria-hidden
                className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border border-neutral-600 bg-neutral-950"
              />
              <ProjectCard project={project} />
            </li>
          ))}
        </ol>
      </Section>

      <Section id="skills" title="Skills">
        <div className="grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-bone">{group.title}</h3>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-neutral-800 bg-neutral-900/60 px-2 py-0.5 font-mono text-[11px] text-neutral-400"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="education" title="Education">
        <ol className="relative border-l border-neutral-800">
          {education.map((item) => (
            <li key={item.title} className="relative pl-6">
              <span
                aria-hidden
                className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border border-neutral-600 bg-neutral-950"
              />
              <p className="font-mono text-xs text-neutral-500">{item.marker}</p>
              <h3 className="mt-1 text-base font-semibold text-bone">{item.title}</h3>
              {item.subtitle && <p className="text-sm text-neutral-400">{item.subtitle}</p>}
              {item.details?.map((detail) => (
                <p key={detail} className="mt-2 max-w-prose text-sm leading-relaxed text-neutral-300">
                  {detail}
                </p>
              ))}
            </li>
          ))}
        </ol>
      </Section>

      <footer className="mt-24">
        <hr className="border-0 border-t border-neutral-800/60" />
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs">
          {footerLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.href.startsWith("mailto:") || link.href.startsWith("/")
                  ? {}
                  : { target: "_blank", rel: "noopener noreferrer" })}
                className="text-neutral-500 transition-colors hover:text-neutral-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 font-mono text-xs text-neutral-700">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </footer>
    </main>
  );
}
