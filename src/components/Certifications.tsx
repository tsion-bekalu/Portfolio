import { useState } from "react";
import { Award, ChevronLeft, ChevronRight, Code2, ExternalLink, PenTool, Server, Terminal } from "lucide-react";
import { certifications } from "../data";
import Section from "./Section";

const icons = [Code2, PenTool, Server, Terminal];

export default function Certifications() {
  const [i, setI] = useState(0);
  const total = certifications.length;
  const c = certifications[i];
  const go = (d: number) => setI((i + d + total) % total);
  const nav = "inline-flex items-center gap-1.5 rounded-xl bg-sand px-4 py-2 text-sm font-semibold transition-colors hover:bg-accent/30";

  return (
    <Section id="certifications" title="Certifications" intro="Use the arrows or pick an icon to browse my certificates.">
      <div className="grid items-start gap-8 md:grid-cols-[auto_1fr]">
        <ul className="flex flex-wrap gap-4 md:flex-col">
          {certifications.map((x, n) => {
            const Icon = icons[n % icons.length];
            return (
              <li key={x.title}>
                <button
                  aria-label={`${x.title}, ${x.issuer}`}
                  aria-pressed={i === n}
                  title={x.title}
                  onClick={() => setI(n)}
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl shadow-soft ring-1 ring-ink/5 transition-all duration-300 ${
                    i === n ? "scale-105 bg-btn text-white" : "bg-paper hover:bg-sand"
                  }`}
                >
                  <Icon size={26} />
                </button>
              </li>
            );
          })}
        </ul>

        <div aria-live="polite" className="rounded-3xl bg-paper p-6 shadow-soft ring-1 ring-ink/5">
          <div key={i} className="hero-in grid items-center gap-6 sm:grid-cols-2">
            {c.image ? (
              <img src={c.image} alt={`${c.title} certificate`} loading="lazy" className="w-full rounded-xl border border-ink/10" />
            ) : (
              <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-accent/50 bg-sand/50 text-center text-sm text-ink/60">
                <Award className="text-accent" size={30} />
                Certificate image coming soon
              </div>
            )}
            <div>
              <h3 className="font-display text-lg font-bold leading-snug">{c.title}</h3>
              <p className="mt-1 text-sm text-ink/75">{c.issuer}{c.year ? ` · ${c.year}` : ""}</p>
              {c.link && (
                <a href={c.link} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-btn hover:underline">
                  <ExternalLink size={14} />Verify
                </a>
              )}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4">
            <button onClick={() => go(-1)} className={nav}><ChevronLeft size={16} />Previous</button>
            <span className="text-sm font-semibold text-ink/70">{i + 1} / {total}</span>
            <button onClick={() => go(1)} className={nav}>Next<ChevronRight size={16} /></button>
          </div>
        </div>
      </div>
    </Section>
  );
}