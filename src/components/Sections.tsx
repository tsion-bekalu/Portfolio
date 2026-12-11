import { useState } from "react";
import { Briefcase, Check, Code2, Copy, Database, Download, Github, Lightbulb, Linkedin, ListChecks, Mail, MapPin, PenTool, Search, Server, ShieldCheck, Smartphone, TrendingUp } from "lucide-react";
import { experience, process, profile } from "../data";
import Section from "./Section";
import { Cat } from "./Characters";
import { AboutIllustration, HeroIllustration } from "./Illustrations";

export function Hero() {
  return (
    <section id="home" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-10 md:grid-cols-2 md:px-8 md:py-16">
      <div className="hero-in">
        <p className="font-semibold">Hi, I'm<span className="mt-1 block h-[3px] w-8 rounded-full bg-accent" /></p>
        <h1 className="mt-3 font-display text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">Tsion <span className="text-accent">Bekalu</span></h1>
        <p className="mt-4 font-semibold text-ink/80">{profile.role} | Aspiring Software Developer</p>
        <p className="mt-5 max-w-md leading-relaxed text-ink/75">Building ideas into useful digital experiences. I'm interested in backend engineering, web and mobile development, and interfaces that are easy to use.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#projects" className="rounded-xl bg-btn px-6 py-3 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-ink">View My Projects</a>
          {profile.cv
            ? <a href={profile.cv} download className="inline-flex items-center gap-2 rounded-xl border-2 border-ink/20 px-6 py-3 text-sm font-semibold transition-colors hover:bg-sand">Download CV<Download size={16} className="text-btn" /></a>
            : <a href="#contact" className="rounded-xl border-2 border-ink/20 px-6 py-3 text-sm font-semibold transition-colors hover:bg-sand">Contact Me</a>}
        </div>
      </div>
      <HeroIllustration />
    </section>
  );
}

const traits = [[Lightbulb, "Problem-solving"], [Server, "Backend engineering"], [Smartphone, "Web & mobile apps"], [Database, "Databases"], [PenTool, "UI/UX design"], [ShieldCheck, "Cybersecurity"]] as const;
export function About() {
  return (
    <section id="about" aria-labelledby="about-h" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8">
      <div className="mx-auto w-full max-w-md"><AboutIllustration /></div>
      <div>
        <h2 id="about-h" className="font-display text-2xl font-bold md:text-3xl">About Me</h2>
        <span className="mt-2 block h-[3px] w-10 rounded-full bg-accent" />
        <div className="mt-5 space-y-4 leading-relaxed text-ink/80">
          <p>I'm Tsion Bekalu, a Software Engineering student at Addis Ababa University, Ethiopia. I enjoy turning ideas into practical solutions through technology. My experience includes developing web and mobile applications, working with databases and APIs, and designing user interfaces.</p>
          <p>I'm interested in understanding how software works from both the technical and user perspectives. I believe good software should not only work well but also be easy to use.</p>
          <p className="text-sm font-semibold text-ink">BSc in Software Engineering · Addis Ababa University · 2023–2028</p>
          <p className="text-sm text-ink/75">Solved 200+ problems on LeetCode.</p>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3">
          {traits.map(([Icon, label]) => <li key={label} className="flex items-center gap-3 text-sm font-semibold"><Icon size={22} className="shrink-0 text-accent" />{label}</li>)}
        </ul>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="relative ml-6 space-y-8 border-l-2 border-dashed border-accent/50 md:ml-8">
        {experience.map((e) => (
          <li key={e.org} className="relative pl-8 md:pl-10">
            <span className="absolute -left-[1.6rem] top-0 flex h-12 w-12 items-center justify-center rounded-full bg-sand ring-4 ring-bg"><Briefcase size={20} /></span>
            <div className="rounded-2xl bg-paper p-6 shadow-soft ring-1 ring-ink/5">
              <p className={`text-xs font-bold ${e.period ? "text-btn" : "italic text-ink/50"}`}>{e.period || "Year coming soon"}</p>
              <h3 className="mt-1 font-display text-lg font-bold">{e.role}</h3>
              <p className="text-sm font-semibold text-btn">{e.org}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink/75">{e.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

const stepIcons = [Search, PenTool, Code2, ListChecks, TrendingUp];
export function Process() {
  return (
    <Section id="process" title="My Process">
      <ol className="grid gap-8 sm:grid-cols-2 md:grid-cols-5">
        {process.map((s, i) => { const Icon = stepIcons[i]; return (
          <li key={s.title} className="relative flex flex-col items-center text-center">
            {i < process.length - 1 && <span aria-hidden="true" className="absolute left-1/2 top-8 hidden w-full border-t-2 border-dashed border-accent/50 md:block" />}
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-sand"><Icon size={24} /></span>
            <p className="mt-3 text-xs font-bold text-btn">0{i + 1}</p>
            <h3 className="font-bold">{s.title}</h3>
            <p className="mt-1 max-w-[11rem] text-sm text-ink/70">{s.text}</p>
          </li>); })}
      </ol>
    </Section>
  );
}

export function Contact() {
  const mail = profile.email ? `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${encodeURIComponent("Hello Tsion")}` : "";
const [copied, setCopied] = useState(false);
const copy = async () => {
  try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* ignore */ }
};
  const socials = [[Github, "GitHub", profile.github], [Linkedin, "LinkedIn", profile.linkedin], [Mail, "Email", mail]] as const;
  const row = "flex items-center gap-3 text-sm";
  const todo = <span className="italic text-ink/60">coming soon</span>;
  return (
    <footer id="contact" aria-labelledby="contact-h" className="relative bg-sand/60">
      <Cat className="absolute -top-[33px] right-8 w-11 md:right-16" />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
        <div>
          <h2 id="contact-h" className="font-display text-2xl font-bold leading-snug">Let's Connect</h2>
          <span className="mt-2 block h-[3px] w-10 rounded-full bg-accent" />
          <p className="mt-4 text-sm leading-relaxed text-ink/75">I'm interested in software engineering internships, collaborative projects, and opportunities to learn and grow as a developer. Feel free to reach out.</p>
        </div>
        <ul className="space-y-4">
          <li className={row}><Mail size={18} />{mail ? <><a className="hover:text-btn hover:underline" href={mail} target="_blank" rel="noopener noreferrer">{profile.email}</a><button onClick={copy} aria-label="Copy email address" className="rounded-lg p-1.5 text-btn hover:bg-paper">{copied ? <Check size={16} /> : <Copy size={16} />}</button>{copied && <span className="text-xs font-semibold text-btn">Copied</span>}</> : <>Email {todo}</>}</li>
          <li className={row}><Linkedin size={18} />{profile.linkedin ? <a className="hover:text-btn hover:underline" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn profile</a> : <>LinkedIn {todo}</>}</li>
          <li className={row}><MapPin size={18} />{profile.location}</li>
        </ul>
        <div>
          <p className="text-sm font-bold">Find me online</p>
          <div className="mt-4 flex gap-3">
            {socials.map(([Icon, label, href]) => href
              ? <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-xl bg-paper shadow-soft transition-colors hover:bg-btn hover:text-white"><Icon size={20} /></a>
              : <span key={label} title={`${label}: add in src/data.ts`} className="flex h-11 w-11 items-center justify-center rounded-xl bg-paper/50 text-ink/30"><Icon size={20} /></span>)}
          </div>
        </div>
      </div>
      <p className="pb-8 text-center text-xs text-ink/60">© {new Date().getFullYear()} {profile.name}</p>
    </footer>
  );
}
