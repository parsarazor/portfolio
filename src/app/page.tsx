import { education, profile, projects, type TimelineItem } from "@/data/profile";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="mt-16">
      <h2
        id={`${id}-heading`}
        className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-neutral-500"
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
          <h3 className="mt-1 text-base font-semibold text-neutral-100">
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
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-50 sm:text-4xl">{profile.name}</h1>
        <p className="mt-2 text-lg text-neutral-400">
          <bdi lang="fa" dir="rtl" className="font-fa">
            {profile.nameFa}
          </bdi>
        </p>
        <p className="mt-6 text-base text-neutral-200">{profile.role}</p>
        <p className="mt-1 text-sm text-neutral-400">{profile.tagline}</p>
        <p className="mt-1 text-sm text-neutral-500">{profile.location}</p>

        <nav aria-label="Contact" className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <a
            href={`mailto:${profile.email}`}
            className="text-neutral-300 underline decoration-neutral-700 underline-offset-4 hover:text-white hover:decoration-neutral-400"
          >
            {profile.email}
          </a>
          {profile.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-300 underline decoration-neutral-700 underline-offset-4 hover:text-white hover:decoration-neutral-400"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      <Section id="about" title="About">
        <p className="max-w-prose text-sm leading-relaxed text-neutral-300">{profile.summary}</p>
      </Section>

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
        <dl className="grid grid-cols-[6rem_1fr] gap-y-2 text-sm">
          <dt className="text-neutral-500">Email</dt>
          <dd>
            <a href={`mailto:${profile.email}`} className="text-neutral-300 hover:text-white">
              {profile.email}
            </a>
          </dd>
          {profile.links.map((link) => (
            <div key={link.label} className="contents">
              <dt className="text-neutral-500">{link.label}</dt>
              <dd>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-300 hover:text-white"
                >
                  {link.display}
                </a>
              </dd>
            </div>
          ))}
          <dt className="text-neutral-500">Location</dt>
          <dd className="text-neutral-300">{profile.location}</dd>
        </dl>
      </Section>

      <footer className="mt-24 border-t border-neutral-900 pt-6 font-mono text-xs text-neutral-600">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </main>
  );
}
