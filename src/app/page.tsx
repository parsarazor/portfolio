import { education, profile, projects, type TimelineItem } from "@/data/profile";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className} aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
      />
    </svg>
  );
}

const linkIcons = { github: GitHubIcon, linkedin: LinkedInIcon } as const;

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

function Timeline({ items }: { items: readonly TimelineItem[] }) {
  return (
    <ol className="relative border-l border-neutral-800">
      {items.map((item) => (
        <li key={item.title} className="relative pb-10 pl-6 last:pb-0">
          <span
            aria-hidden
            className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border border-neutral-600 bg-neutral-950"
          />
          <p className="font-mono text-xs text-neutral-500">{item.marker}</p>
          <h3 className="mt-1 text-base font-semibold text-bone">
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 hover:text-white"
              >
                {item.title}
                <span
                  aria-hidden
                  className="text-neutral-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </a>
            ) : (
              item.title
            )}
          </h3>
          {item.subtitle && <p className="text-sm text-neutral-400">{item.subtitle}</p>}
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-neutral-300">{item.description}</p>
          {item.tags && (
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies">
              {item.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-neutral-800 bg-neutral-900/60 px-2 py-0.5 font-mono text-[11px] text-neutral-400"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-20 sm:py-28">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-bone sm:text-4xl">{profile.name}</h1>
        <p className="mt-6 text-base text-neutral-200">{profile.role}</p>
        <p className="mt-1 text-sm text-neutral-400">{profile.tagline}</p>
        <p className="mt-1 text-sm text-neutral-500">{profile.location}</p>

      </header>


      <Section id="projects" title="Projects">
        <Timeline items={projects} />
      </Section>

      <Section id="skills" title="Skills">
        <ul className="flex flex-wrap gap-2">
          {profile.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-md border border-neutral-800 bg-neutral-900/60 px-2.5 py-1 text-sm text-neutral-300"
            >
              {skill}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="education" title="Education">
        <Timeline items={education} />
      </Section>

      <Section id="contact" title="Contact">
        <ul className="space-y-3 text-sm">
          <li className="flex items-center gap-3">
            <MailIcon className="h-4 w-4 shrink-0 text-neutral-500" />
            <a href={`mailto:${profile.email}`} className="text-neutral-300 hover:text-white">
              {profile.email}
            </a>
          </li>
          {profile.links.map((link) => {
            const Icon = linkIcons[link.icon as keyof typeof linkIcons];
            return (
              <li key={link.label} className="flex items-center gap-3">
                <Icon className="h-4 w-4 shrink-0 text-neutral-500" />
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.label}: ${link.display}`}
                  className="text-neutral-300 hover:text-white"
                >
                  {link.display}
                </a>
              </li>
            );
          })}
        </ul>
      </Section>

      <footer className="mt-24 border-t border-neutral-900 pt-6 font-mono text-xs text-neutral-600">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </main>
  );
}
