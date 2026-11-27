import { about, education, profile, projects, skills } from "@/content/portfolio";
import { ProjectCard } from "./ProjectCard";

const nav = [["Projects", "#projects"], ["Skills", "#skills"], ["About", "#about"], ["Contact", "#contact"]] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:text-primary">Skip to content</a>
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="font-mono text-sm tracking-tight">kim<span className="text-primary">.</span>berthilson</a>
        <nav aria-label="Primary"><ul className="flex gap-4 text-sm text-muted-foreground sm:gap-6">
          {nav.map(([l, h]) => <li key={h} className={l === "Skills" || l === "About" ? "hidden sm:block" : ""}><a href={h} className="hover:text-foreground">{l}</a></li>)}
        </ul></nav>
      </div>
    </header>
  );
}

const btn = "inline-flex h-11 items-center rounded-md px-5 text-sm font-medium transition-colors";
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="mx-auto max-w-6xl px-5 pb-20 pt-20 sm:pt-28">
      <p className="eyebrow animate-rise">{profile.title} · {profile.subtitle}</p>
      <h1 id="hero-title" className="animate-rise mt-6 font-display text-6xl leading-[0.95] tracking-tight sm:text-8xl lg:text-9xl">
        Kim<br /><span className="italic text-steel">Berthilson</span>
      </h1>
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xl leading-relaxed text-foreground/90 sm:text-2xl">{profile.intro}</p>
          <p className="mt-4 text-sm text-muted-foreground">{profile.note}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className={`${btn} bg-primary text-primary-foreground hover:bg-primary/90`}>View Projects</a>
            <a href="#contact" className={`${btn} border hover:border-primary hover:text-primary`}>Contact</a>
            <span aria-disabled="true" title="A public CV will be added once approved" className={`${btn} cursor-not-allowed border border-dashed text-muted-foreground`}>CV coming soon</span>
          </div>
        </div>
        <aside className="lg:col-span-4 lg:col-start-9" aria-label="Focus areas">
          <p className="eyebrow">Focus</p>
          <ul className="mt-3 divide-y border-y">{profile.focus.map((f) => <li key={f} className="py-2.5 text-sm">{f}</li>)}</ul>
          <div className="mt-5 flex gap-5 font-mono text-sm">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary">GitHub ↗</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary">LinkedIn ↗</a>
          </div>
        </aside>
      </div>
    </section>
  );
}

function SectionHead({ id, n, title, children }: { id: string; n: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <h2 id={id} className="font-display text-4xl sm:text-5xl"><span className="mr-4 font-mono text-sm align-middle text-primary">{n}</span>{title}</h2>
      {children && <p className="max-w-md text-sm text-muted-foreground">{children}</p>}
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHead id="projects-title" n="/01" title="Selected work">Personal projects in AI agents, infrastructure and automation. Statuses are stated honestly.</SectionHead>
      {projects.map((p) => <ProjectCard key={p.id} p={p} featured={p.id === "trion"} />)}
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHead id="skills-title" n="/02" title="Technical skills" />
      <dl className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-5">
        {skills.map((s) => (
          <div key={s.group} className="bg-card p-5">
            <dt className="eyebrow text-primary">{s.group}</dt>
            {s.items.map((i) => <dd key={i} className="mt-2 text-sm">{i}</dd>)}
          </div>
        ))}
      </dl>
    </section>
  );
}

export function AboutEducation() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto grid max-w-6xl gap-14 px-5 py-20 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <SectionHead id="about-title" n="/03" title="About" />
        {about.map((t) => <p key={t} className="mb-4 leading-relaxed text-muted-foreground">{t}</p>)}
      </div>
      <div className="lg:col-span-5 lg:col-start-8">
        <h2 className="eyebrow mb-6 lg:mt-6">Education & certificate</h2>
        <ol className="space-y-6">
          {education.map((e) => (
            <li key={e.title} className="border-l pl-4">
              <h3 className="font-medium">{e.title}</h3>
              <p className="text-sm text-muted-foreground">{e.detail}</p>
              <p className="mt-1 font-mono text-xs text-steel">{e.org}{e.year && ` · ${e.year}`}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-5 py-24">
      <div className="panel p-8 sm:p-12">
        <p className="eyebrow">/04 · Contact</p>
        <h2 id="contact-title" className="mt-4 max-w-2xl font-display text-4xl sm:text-6xl">For recruiters, collaborations and technical projects.</h2>
        <a href={`mailto:${profile.email}`} className="mt-8 inline-block max-w-full break-all font-mono text-lg text-primary underline-offset-4 hover:underline sm:text-2xl">{profile.email}</a>
        <div className="mt-6 flex gap-5 font-mono text-sm text-muted-foreground">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary">GitHub ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary">LinkedIn ↗</a>
        </div>
      </div>
      <footer className="mt-12 grid gap-2 font-mono text-xs text-muted-foreground sm:flex sm:justify-between">
        <span>© 2026 Kim Berthilson</span><span>AI Developer</span>
      </footer>
    </section>
  );
}
