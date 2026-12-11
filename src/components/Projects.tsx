import { useEffect, useState } from "react";
import { ArrowRight, ExternalLink, Github, MousePointerClick, User, Users, X } from "lucide-react";
import { designWork, profile, projects, type Project } from "../data";
import Section from "./Section";

const Badge = ({ p }: { p: Project }) => p.collaboration === "unspecified" ? null : (
  <span className="inline-flex items-center gap-1.5 rounded-full bg-sand px-3 py-1 text-xs font-semibold text-btn">
    {p.collaboration === "team" ? <Users size={13} /> : <User size={13} />}{p.collaboration === "team" ? "Team project" : "Individual project"}
  </span>
);
const frameOf = (p: Project) => p.frame ?? (p.category === "Mobile" ? "phone" : "browser");
// Device frame: shows the screenshot if set, otherwise a neutral placeholder.
const Mock = ({ p }: { p: Project }) => {
  const f = frameOf(p);
  const inner = p.image ? <img src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" className="h-full w-full object-cover object-top" />
    : <div className="space-y-2 p-3"><i className="block h-2 w-2/3 rounded bg-sand" /><i className="block h-2 w-full rounded bg-sand" /><i className="block h-2 w-1/2 rounded bg-sand" /><i className="block h-8 w-full rounded bg-sand/70" /></div>;
  if (f === "wide") return <div className="h-44 overflow-hidden bg-sand/60">{inner}</div>;
  return <div className="flex h-44 items-center justify-center bg-sand/60">
    {f === "phone" ? <div className="h-36 w-20 overflow-hidden rounded-2xl border-4 border-ink bg-paper">{inner}</div> : <div className="h-32 w-56 overflow-hidden rounded-lg border-4 border-ink bg-paper">{inner}</div>}
  </div>;
};
const Tech = ({ t }: { t: string[] }) => <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium">{t.map((x) => <li key={x} className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-accent" />{x}</li>)}</ul>;
const btn = "inline-flex items-center gap-2 rounded-xl bg-btn px-6 py-3 text-sm font-semibold text-white hover:bg-ink";

function ProjectSection({ id, title, intro, items, filters, allLink }: { id: string; title: string; intro?: string; items: Project[]; filters?: string[]; allLink?: boolean }) {
  const [sel, setSel] = useState<Project | null>(null);
  const [filter, setFilter] = useState("All");
  const shown = items.filter((p) => filter === "All" || (filter === "Team" ? p.collaboration === "team" : p.category === filter));
  useEffect(() => {
    if (!sel) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setSel(null);
    document.addEventListener("keydown", k); document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [sel]);
  const imgs = sel ? sel.gallery ?? (sel.image ? [sel.image] : []) : [];
  return (
    <Section id={id} title={title} intro={intro} action={allLink ? <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-bold hover:text-btn">All on GitHub<ArrowRight size={16} className="text-accent" /></a> : undefined}>
      {filters && (
        <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
          {filters.map((f) => <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)} className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${filter === f ? "bg-btn text-white" : "bg-sand hover:bg-accent/30"}`}>{f}</button>)}
        </div>
      )}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => { const href = p.github ?? p.figma; return (
          <article key={p.title} className="flex flex-col overflow-hidden rounded-2xl bg-paper shadow-soft ring-1 ring-ink/5 transition-transform duration-300 hover:-translate-y-1">
            <Mock p={p} />
            <div className="flex flex-1 flex-col gap-3 p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display font-bold leading-snug">{p.title}</h3>
                {href && <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} link`} className="text-btn"><ExternalLink size={16} /></a>}
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-ink/70"><span>{p.type}</span><Badge p={p} /></div>
              <p className="text-sm leading-relaxed text-ink/75">{p.description}</p>
              <Tech t={p.tech} />
              <button onClick={() => setSel(p)} className="mt-auto self-start pt-2 text-sm font-bold text-btn hover:underline">View details</button>
            </div>
          </article>); })}
      </div>
      {sel && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 sm:items-center sm:p-6" onClick={() => setSel(null)}>
          <div role="dialog" aria-modal="true" aria-label={sel.title} onClick={(e) => e.stopPropagation()} className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-paper p-6 shadow-soft sm:rounded-3xl md:p-8">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-2xl font-bold">{sel.title}</h3>
              <button autoFocus aria-label="Close details" onClick={() => setSel(null)} className="rounded-full p-2 hover:bg-sand"><X size={20} /></button>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-ink/70"><span>{sel.type}</span><Badge p={sel} /></div>
            {imgs.length
              ? <div className={`mt-5 max-h-[55vh] overflow-y-auto rounded-2xl bg-sand/50 p-3 ${frameOf(sel) === "phone" ? "mx-auto grid max-w-md grid-cols-2 gap-3" : "space-y-3"}`}>
                  {imgs.map((s, n) => <img key={s} src={s} alt={`${sel.title} screen ${n + 1}`} loading="lazy" className="w-full rounded-xl" />)}</div>
              : <div className="mt-5 overflow-hidden rounded-2xl"><Mock p={sel} /></div>}
            <p className="mt-5 leading-relaxed">{sel.description}</p>
            <h4 className="mb-2 mt-6 text-sm font-bold">{sel.category === "Design" ? "Tools & focus" : "Technologies"}</h4><Tech t={sel.tech} />
            <div className="mt-8 flex flex-wrap gap-3">
              {sel.github && <a href={sel.github} target="_blank" rel="noopener noreferrer" className={btn}><Github size={16} />View on GitHub</a>}
              {sel.figma && <a href={sel.figma} target="_blank" rel="noopener noreferrer" className={btn}><MousePointerClick size={16} />View prototype</a>}
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
export default function Projects() { return <ProjectSection id="projects" title="Selected Work" items={projects} filters={["All", "Web", "Mobile", "Team"]} allLink />; }
export function DesignWork() { return <ProjectSection id="design" title="Design Work" intro="UI/UX design projects. Open one to scroll through the screens." items={designWork} />; }
