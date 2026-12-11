import type { ComponentType } from "react";
import { Code2, LayoutTemplate, MousePointerClick, PenTool } from "lucide-react";
import { FaJava } from "react-icons/fa";
import { SiCplusplus, SiCss, SiDart, SiExpress, SiFigma, SiFlutter, SiGit, SiGithub, SiHtml5, SiIntellijidea, SiJavascript, SiNodedotjs, SiPostgresql, SiPython, SiReact } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { skills } from "../data";
import Section from "./Section";
const icons: Record<string, ComponentType<{ size?: number | string }>> = {
  Python: SiPython, Java: FaJava, "C++": SiCplusplus, JavaScript: SiJavascript, Dart: SiDart, HTML: SiHtml5, CSS: SiCss, React: SiReact, "Node.js": SiNodedotjs,
  "Express.js": SiExpress, PostgreSQL: SiPostgresql, Flutter: SiFlutter, Figma: SiFigma, Wireframing: LayoutTemplate, Prototyping: MousePointerClick, "UI/UX Design": PenTool,
  Git: SiGit, GitHub: SiGithub, "VS Code": VscVscode, "IntelliJ IDEA": SiIntellijidea,
};
export default function Skills() {
  return (
    <Section id="skills" title="Skills & Technologies">
      <div className="space-y-8">
        {Object.entries(skills).map(([cat, items]) => (
          <div key={cat}>
            <h3 className="mb-3 text-sm font-semibold text-ink/70">{cat}</h3>
            <ul className="flex flex-wrap gap-4">
              {items.map((s) => { const Icon = icons[s] ?? Code2; return (
                <li key={s} className="flex w-28 flex-col items-center gap-3 rounded-2xl bg-paper px-3 py-5 shadow-soft ring-1 ring-ink/5 transition-transform duration-300 hover:-translate-y-1">
                  <Icon size={28} /><span className="text-center text-xs font-semibold">{s}</span>
                </li>); })}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
