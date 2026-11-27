// Content source of truth. Port as-is to the Next.js repo (e.g. content/portfolio.ts).
export const LIVE_SITE = "https://kim-portfolio-seven.vercel.app";
// In the Next.js port set ASSET_BASE = "" so links resolve to the repo's own /public files.
export const ASSET_BASE = "";
export const asset = (path: string) => ASSET_BASE + encodeURI(path);

export const profile = {
  name: "Kim Berthilson",
  title: "AI Developer",
  subtitle: "AI Automation & Prompt Engineering",
  intro:
    "Two years of hands-on personal development experience building AI agents, automation workflows, multi-agent systems and LLM integrations.",
  focus: ["Python", "API integrations", "System architecture", "Cybersecurity", "Server infrastructure"],
  note: "All projects below are personal projects — not paid AI employment.",
  email: "kimberthilson@gmail.com",
  github: "https://github.com/kimberthilson-wq",
  linkedin: "https://www.linkedin.com/in/kim-berthilson-9346b8241/",
};

export type Status = "In development" | "Experimental" | "Existing project";
export type Project = {
  id: string;
  index: string;
  name: string;
  tagline: string;
  status: Status[];
  summary: string;
  problem: string;
  approach: string;
  highlights: string[];
  tech: string[];
  visual: "jarvis" | "hermes" | "ai-company" | "media" | "trion" | "revisor";
  disclaimer?: string;
};

export const projects: Project[] = [
  {
    id: "jarvis", index: "01", name: "Jarvis", tagline: "Personal AI Command Center",
    status: ["In development"],
    summary: "A personal, backend-first AI assistant built around FastAPI, agent connectors, read-only research, approval-gated task workflows and voice experiments.",
    problem: "Assistants that act on your behalf need clear boundaries between reading, proposing and executing.",
    approach: "A FastAPI core routes requests to agent connectors. Research is read-only by default; tasks that change anything wait for explicit approval. Voice is an ongoing experiment.",
    highlights: ["FastAPI backend core", "Agent connectors", "Read-only research mode", "Approval-gated task workflows", "Voice experiments"],
    tech: ["Python", "FastAPI", "LLM integrations", "Voice AI", "MCP (integration work)"],
    visual: "jarvis",
    disclaimer: "Work in progress — not all planned features are complete.",
  },
  {
    id: "hermes", index: "02", name: "Hermes", tagline: "AI Agent Infrastructure",
    status: ["In development"],
    summary: "A self-hosted Linux agent bridge running on a Raspberry Pi, with API task management, memory and approval-gated execution.",
    problem: "Agents need a controlled, always-on place to run tasks without handing them unrestricted access.",
    approach: "A small FastAPI service on a Raspberry Pi exposes REST endpoints for tasks, keeps agent memory, and only executes once a task is approved.",
    highlights: ["Self-hosted on Raspberry Pi", "REST task management", "Agent memory", "Approval-gated execution"],
    tech: ["Python", "Linux", "FastAPI", "REST APIs"],
    visual: "hermes",
  },
  {
    id: "trion", index: "03", name: "Trion", tagline: "AI-native trading research & paper simulation platform",
    status: ["In development"],
    summary: "Event-driven workers, an AI signal pipeline and a risk-first safety model, with a backtesting foundation, observability and simulation-only validation.",
    problem: "Exploring AI-generated trading signals safely requires isolation from real money and strong observability.",
    approach: "Workers communicate over Redis Streams. Signals pass a risk layer before anything is simulated. Everything is validated in paper simulation only.",
    highlights: ["Event-driven workers", "AI signal pipeline", "Risk-first safety model", "Backtesting foundation", "Observability: logs & traces", "Simulation-only validation"],
    tech: ["Python", "FastAPI", "React", "Electron", "Redis Streams", "AI Workers"],
    visual: "trion",
    disclaimer: "UI demos are interactive interface previews — not live trading and not proof of performance. No real orders, no real money.",
  },
  {
    id: "ai-company", index: "04", name: "AI Company", tagline: "Autonomous Development Framework",
    status: ["In development", "Experimental"],
    summary: "A personal initiative exploring agent coordination, development workflows and approval governance using Codex and Claude Code.",
    problem: "Multiple coding agents need roles, hand-offs and a human approval step to produce dependable work.",
    approach: "Experimenting with role-based agents, structured workflows and governance gates where a human approves changes.",
    highlights: ["Agent coordination", "Development workflows", "Approval governance", "Codex & Claude Code"],
    tech: ["Multi-agent systems", "Codex", "Claude Code", "Workflow automation"],
    visual: "ai-company",
    disclaimer: "Experimental. Not running in production and has no customers.",
  },
  {
    id: "revisor", index: "05", name: "Revisor Program", tagline: "Finance & audit workflow tool",
    status: ["Existing project"],
    summary: "A tool for transaction review, financial dashboards and audit workflows with automation.",
    problem: "Reviewing transactions manually is slow and hard to keep consistent.",
    approach: "A dashboard overview, a structured review flow and a transaction list, with automation for repetitive steps.",
    highlights: ["Transaction review", "Financial dashboard", "Audit workflow", "Automation"],
    tech: ["Automation", "Dashboard UI"],
    visual: "revisor",
  },
  {
    id: "media", index: "06", name: "Media Program", tagline: "Media organization & workflow automation",
    status: ["Existing project"],
    summary: "A desktop-style tool for organizing media and automating repetitive media workflows.",
    problem: "Media libraries grow messy and sorting them by hand takes time.",
    approach: "A desktop-style interface that organizes files and automates recurring workflow steps.",
    highlights: ["Media organization", "Desktop-style interface", "Workflow automation"],
    tech: ["Desktop UI", "Automation"],
    visual: "media",
  },
];

export const trionDemos = [
  "Dashboard", "Backtests", "Signals", "Risk Manager", "Portfolio", "Workers",
  "Logs", "Traces", "Settings", "Strategies", "Trade History",
].map((n) => ({ label: n, path: `/trion-demo/Trion ${n}.html` }));

export const revisorShots = [
  { path: "/revisor/dashboard.png", label: "Dashboard", alt: "Revisor Program dashboard screenshot" },
  { path: "/revisor/review.png", label: "Review", alt: "Revisor Program review view screenshot" },
  { path: "/revisor/transactions.png", label: "Transactions", alt: "Revisor Program transactions list screenshot" },
];

export const skills = [
  { group: "AI", items: ["Agent development", "Prompt engineering", "LLMs", "Multi-agent systems", "MCP", "Workflow automation"] },
  { group: "Backend", items: ["Python", "FastAPI", "REST APIs", "Redis", "pytest"] },
  { group: "Frontend", items: ["React", "Electron"] },
  { group: "Infrastructure", items: ["Docker", "Linux / Ubuntu", "Raspberry Pi", "Git / GitHub"] },
  { group: "Security", items: ["Cybersecurity", "Security testing"] },
];

export const education = [
  { title: "AI Engineering coursework", detail: "Python and applied AI development", org: "NTI Karlskrona", year: "2026" },
  { title: "Diploma in Cybersecurity and Digital Asset Protection", detail: "50 Swedish Higher Vocational Education credits", org: "XeDrix", year: "Issued 2026" },
  { title: "IT and Programming", detail: "IT Security and Server Technology", org: "NTI Karlskrona", year: "" },
];

export const about = [
  "I'm self-driven, analytical and solution-oriented. Most of what I build starts with a question about system architecture: where should a decision be made, and who — or what — is allowed to act on it.",
  "That's why safe execution runs through my projects: read-only defaults, approval gates and simulation before anything real. I prefer practical solutions that work reliably over impressive ones that don't.",
];
