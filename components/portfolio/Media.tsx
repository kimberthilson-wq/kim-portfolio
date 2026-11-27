"use client";

import { useEffect, useRef, useState } from "react";
import { asset, revisorShots, trionDemos } from "@/content/portfolio";

export function TrionDemos() {
  return (
    <div className="panel p-5">
      <p className="eyebrow">Interactive interface previews · opens in new tab</p>
      <p className="mt-2 text-sm text-warn">Not live trading. Not proof of performance. No real orders or money.</p>
      <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {trionDemos.map((d) => (
          <li key={d.path} className="min-w-0">
            <a href={asset(d.path)} target="_blank" rel="noopener noreferrer"
              className="group grid h-full min-h-11 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-md border px-3 py-2 text-sm transition-colors hover:border-primary hover:text-primary">
              <span className="min-w-0">{d.label}</span><span aria-hidden className="shrink-0 font-mono text-muted-foreground group-hover:text-primary">↗</span>
              <span className="sr-only">(opens in new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Shot({ path, alt, label, onOpen }: { path: string; alt: string; label: string; onOpen: () => void }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="panel flex aspect-video items-center justify-center p-4 text-center text-sm text-muted-foreground">{label} screenshot could not be loaded.</div>;
  return (
    <button type="button" onClick={onOpen} className="group block w-full overflow-hidden rounded-md border text-left hover:border-primary">
      <img src={asset(path)} alt={alt} loading="lazy" onError={() => setFailed(true)} className="aspect-video w-full object-cover object-top" />
      <span className="eyebrow block px-3 py-2 group-hover:text-primary">{label} · enlarge</span>
    </button>
  );
}

export function RevisorGallery() {
  const ref = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<number | null>(null);
  useEffect(() => { if (active !== null) ref.current?.showModal(); }, [active]);
  const shot = active !== null ? revisorShots[active] : undefined;
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-3">
        {revisorShots.map((s, i) => <Shot key={s.path} {...s} onOpen={() => setActive(i)} />)}
      </div>
      <p className="eyebrow mt-3">Real screenshots from the existing project</p>
      <dialog ref={ref} onClose={() => setActive(null)} aria-label={shot?.alt}
        className="m-auto max-w-5xl bg-transparent p-0 text-foreground backdrop:bg-background/85">
        {shot && (
          <div className="panel p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="eyebrow">{shot.label}</span>
              <button type="button" onClick={() => ref.current?.close()} className="rounded border px-2 py-1 text-sm hover:border-primary" autoFocus>Close</button>
            </div>
            <img src={asset(shot.path)} alt={shot.alt} className="max-h-[80vh] w-full object-contain" />
          </div>
        )}
      </dialog>
    </>
  );
}
