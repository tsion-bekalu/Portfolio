import type { ReactNode } from "react";
export default function Section({ id, title, intro, action, tone = "bg", children }: { id: string; title: string; intro?: string; action?: ReactNode; tone?: "bg" | "sand"; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`${tone === "sand" ? "bg-sand/50" : ""} py-16 md:py-20`}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id={`${id}-h`} className="font-display text-2xl font-bold tracking-tight md:text-3xl">{title}</h2>
            <span className="mt-2 block h-[3px] w-10 rounded-full bg-accent" />
            {intro && <p className="mt-4 max-w-xl text-ink/70">{intro}</p>}
          </div>
          {action}
        </div>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
