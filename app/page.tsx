const projects = [
  {
    title: "Trion",
    subtitle: "Featured project · AI-native trading system",
    description:
      "A desktop AI trading system built around event-driven workers, structured AI output, risk-first decisions, backtesting, observability and simulation-only validation.",
    features: [
      "Event-driven architecture",
      "AI signal pipeline",
      "Risk-first safety model",
      "Backtesting foundation",
      "Observability dashboard",
      "Simulation-only validation",
    ],
    tech: ["Python", "FastAPI", "React", "Electron", "Redis Streams", "AI Workers"],
    demo: "/trion-demo/Trion Dashboard.html",
  },
  {
    title: "Media Program",
    subtitle: "Media workflow tool",
    description:
      "A desktop-style tool for organizing and improving media production workflows.",
    features: ["Workflow automation", "Media organization", "Desktop UI"],
    tech: ["Desktop app", "Automation", "Media tools"],
  },
  {
    title: "Revisor Program",
    subtitle: "Finance and audit tool",
    description:
      "A structured finance/auditing program focused on transaction review, financial oversight and automation.",
    features: ["Transaction review", "Financial dashboard", "Audit workflow"],
    tech: ["Finance tools", "Automation", "Dashboard UI"],
  },
];

const trionDemos = [
  ["Dashboard", "/trion-demo/Trion Dashboard.html"],
  ["Backtests", "/trion-demo/Trion Backtests.html"],
  ["Signals", "/trion-demo/Trion Signals.html"],
  ["Risk Manager", "/trion-demo/Trion Risk Manager.html"],
  ["Portfolio", "/trion-demo/Trion Portfolio.html"],
  ["Workers", "/trion-demo/Trion Workers.html"],
  ["Logs", "/trion-demo/Trion Logs.html"],
  ["Traces", "/trion-demo/Trion Traces.html"],
];

const revisorImages = [
  {
    title: "Dashboard",
    src: "/revisor/dashboard.png",
  },
  {
    title: "Transaction Review",
    src: "/revisor/review.png",
  },
  {
    title: "Transactions",
    src: "/revisor/transactions.png",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-20">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
          AI Systems Portfolio
        </p>

        <h1 className="max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
          I build AI-native systems, desktop apps and automation tools.
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
          A portfolio of real software projects including Trion, an AI-native
          trading system, plus media and finance automation tools.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          {["AI Systems", "Desktop Software", "Automation", "Trading Infrastructure"].map(
            (item) => (
              <span
                key={item}
                className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200"
              >
                {item}
              </span>
            ),
          )}
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className={`rounded-2xl border border-white/10 bg-white/5 p-6 shadow-2xl ${
                project.title === "Trion"
                  ? "md:col-span-3 border-cyan-400/30 bg-cyan-400/10"
                  : ""
              }`}
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
                {project.subtitle}
              </p>

              <h2 className="mt-4 text-3xl font-bold">{project.title}</h2>

              <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-300">
                {project.description}
              </p>

              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  className="mt-6 inline-flex rounded-full bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
                >
                  Explore Trion Platform
                </a>
              )}

              <div className="mt-6 flex flex-wrap gap-2">
                {project.features.map((feature) => (
                  <span
                    key={feature}
                    className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Tech / Focus
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Trion UI Demo
          </p>

          <h2 className="mt-4 text-4xl font-bold">Interactive product previews</h2>

          <p className="mt-4 max-w-3xl leading-7 text-slate-300">
            Trion includes multiple desktop-style UI surfaces for signals,
            backtests, risk, workers, logs, traces and portfolio monitoring.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trionDemos.map(([title, href]) => (
              <a
                key={title}
                href={href}
                target="_blank"
                className="rounded-2xl border border-white/10 bg-slate-950/70 p-5 transition hover:border-cyan-400/40 hover:bg-cyan-400/10"
              >
                <p className="text-lg font-bold">{title}</p>
                <p className="mt-2 text-sm text-slate-400">Open demo page</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Revisor Program
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            Finance automation and transaction review
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-slate-300">
            A finance workflow system for reviewing transactions, tracking
            automation status and supporting structured audit processes.
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {revisorImages.map((image) => (
              <div
                key={image.title}
                className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/70"
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="h-64 w-full object-cover object-top"
                />
                <div className="border-t border-white/10 p-4">
                  <p className="font-bold">{image.title}</p>
                  <p className="mt-1 text-sm text-slate-400">
                    Product screenshot
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-24">
        <h2 className="text-3xl font-bold">About</h2>

        <p className="mt-6 leading-7 text-slate-300">
          I focus on building structured, event-driven systems powered by AI.
          My work centers around combining automation, decision systems and
          real-world applications into production-style software.
        </p>

        <p className="mt-4 leading-7 text-slate-400">
          I build systems — not just apps — with strong emphasis on architecture,
          safety, traceability and long-term scalability.
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-24">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-3xl font-bold">Contact</h2>

          <p className="mt-4 leading-7 text-slate-300">
            Open to collaborations, beta testing, investor conversations and AI
            software projects.
          </p>

          <p className="mt-6 text-cyan-300">Email: kimberthilson@gmail.com</p>
        </div>
      </section>
    </main>
  );
}