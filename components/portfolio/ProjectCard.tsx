"use client";

import { useState } from "react";
import type { Project } from "@/content/portfolio";
import { Diagram } from "./Diagram";
import { RevisorGallery, TrionDemos } from "./Media";

export function StatusTag({ s }: { s: string }) {
  return <span className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-wider text-steel">
    <span aria-hidden className={`size-1.5 rounded-full ${s === "Existing project" ? "bg-steel" : "bg-primary"}`} />{s}</span>;
}

export function ProjectCard({ p, featured }: { p: Project; featured?: boolean }) {
  const [open, setOpen] = useState(false);
  const detailId = `${p.id}-details`;
  const media = p.visual === "trion" ? <TrionDemos /> : p.visual === "revisor" ? <RevisorGallery /> : <Diagram kind={p.visual} />;
  return (
    <article id={p.id} aria-labelledby={`${p.id}-title`} className="rule-top grid gap-8 py-12 lg:grid-cols-12">
      <div className={featured ? "lg:col-span-5" : "lg:col-span-6"}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="font-mono text-sm text-muted-foreground">{p.index}</span>
          {p.status.map((s) => <StatusTag key={s} s={s} />)}
        </div>
        <h3 id={`${p.id}-title`} className="mt-4 font-display text-4xl leading-none sm:text-5xl">{p.name}</h3>
        <p className="mt-2 text-lg text-steel">{p.tagline}</p>
        <p className="mt-5 max-w-prose leading-relaxed text-muted-foreground">{p.summary}</p>
        {p.disclaimer && <p className="mt-4 border-l-2 border-warn pl-3 text-sm text-foreground/85">{p.disclaimer}</p>}
        <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground" aria-label="Tech stack">
          {p.tech.map((t, i) => <li key={t}>{t}{i < p.tech.length - 1 && <span aria-hidden className="ml-3 text-border">/</span>}</li>)}
        </ul>
        <button type="button" aria-expanded={open} aria-controls={detailId} onClick={() => setOpen(!open)}
          className="mt-6 font-mono text-xs uppercase tracking-wider text-primary hover:underline">
          {open ? "− Hide details" : "+ Problem, approach & scope"}
        </button>
        <div id={detailId} hidden={!open} className="mt-4 space-y-4 text-sm leading-relaxed">
          <div><h4 className="eyebrow">Problem</h4><p className="mt-1 text-muted-foreground">{p.problem}</p></div>
          <div><h4 className="eyebrow">Approach</h4><p className="mt-1 text-muted-foreground">{p.approach}</p></div>
          <div><h4 className="eyebrow">Scope</h4>
            <ul className="mt-1 list-inside list-disc text-muted-foreground marker:text-primary">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul></div>
        </div>
      </div>
      <div className={`${featured ? "lg:col-span-7" : "lg:col-span-6"} self-start`}>{media}</div>
    </article>
  );
}
