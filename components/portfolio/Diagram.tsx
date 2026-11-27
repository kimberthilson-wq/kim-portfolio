import type { Project } from "@/content/portfolio";

// Conceptual diagrams only — not runtime screenshots.
type Node = { x: number; y: number; label: string; hl?: boolean };
const graphs: Record<string, { nodes: Node[]; edges: [number, number][] }> = {
  jarvis: {
    nodes: [
      { x: 20, y: 70, label: "Voice / Text" }, { x: 160, y: 70, label: "FastAPI core", hl: true },
      { x: 300, y: 20, label: "Research (read-only)" }, { x: 300, y: 70, label: "Agent connectors" },
      { x: 300, y: 120, label: "Approval gate" },
    ],
    edges: [[0, 1], [1, 2], [1, 3], [1, 4]],
  },
  hermes: {
    nodes: [
      { x: 20, y: 70, label: "REST API" }, { x: 160, y: 30, label: "Task queue" },
      { x: 160, y: 110, label: "Memory" }, { x: 300, y: 70, label: "Approval → Execute", hl: true },
    ],
    edges: [[0, 1], [0, 2], [1, 3], [2, 3]],
  },
  "ai-company": {
    nodes: [
      { x: 20, y: 70, label: "Task" }, { x: 160, y: 20, label: "Planner agent" },
      { x: 160, y: 70, label: "Codex" }, { x: 160, y: 120, label: "Claude Code" },
      { x: 300, y: 70, label: "Human approval", hl: true },
    ],
    edges: [[0, 1], [1, 2], [1, 3], [2, 4], [3, 4]],
  },
  media: {
    nodes: [
      { x: 20, y: 70, label: "Media files" }, { x: 160, y: 70, label: "Organize", hl: true },
      { x: 300, y: 30, label: "Library" }, { x: 300, y: 110, label: "Automated steps" },
    ],
    edges: [[0, 1], [1, 2], [1, 3]],
  },
  trion: {
    nodes: [
      { x: 20, y: 70, label: "Market data" }, { x: 160, y: 30, label: "AI signal workers" },
      { x: 160, y: 110, label: "Redis Streams" }, { x: 300, y: 70, label: "Risk → Paper sim", hl: true },
    ],
    edges: [[0, 1], [1, 2], [2, 3], [1, 3]],
  },
};

const W = 118, H = 26;
export function Diagram({ kind }: { kind: Project["visual"] }) {
  const g = graphs[kind];
  if (!g) return null;
  return (
    <figure className="panel p-4">
      <svg viewBox="0 0 440 150" className="h-auto w-full" role="img" aria-label={`Conceptual architecture diagram: ${g.nodes.map((n) => n.label).join(", ")}`}>
        {g.edges.map(([a, b], i) => {
          const s = g.nodes[a], t = g.nodes[b];
          if (!s || !t) return null;
          return <path key={i} d={`M${s.x + W} ${s.y + H / 2} C ${s.x + W + 20} ${s.y + H / 2}, ${t.x - 20} ${t.y + H / 2}, ${t.x} ${t.y + H / 2}`} className="fill-none stroke-border" strokeWidth={1.2} />;
        })}
        {g.nodes.map((n, i) => (
          <g key={i}>
            <rect x={n.x} y={n.y} width={W} height={H} rx={4} className={n.hl ? "fill-accent stroke-primary" : "fill-secondary stroke-border"} strokeWidth={1} />
            <text x={n.x + W / 2} y={n.y + H / 2 + 4} textAnchor="middle" className={n.hl ? "fill-primary" : "fill-muted-foreground"} style={{ font: "10px var(--font-mono)" }}>{n.label}</text>
          </g>
        ))}
      </svg>
      <figcaption className="eyebrow mt-3">Conceptual diagram — not a runtime screenshot</figcaption>
    </figure>
  );
}
