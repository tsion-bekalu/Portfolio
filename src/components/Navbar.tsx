import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
const links = [["Home", "home"], ["About", "about"], ["Skills", "skills"], ["Work", "projects"], ["Design", "design"], ["Experience", "experience"], ["Certificates", "certifications"]];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const o = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-40% 0px -55% 0px" });
    links.forEach(([, id]) => { const el = document.getElementById(id); if (el) o.observe(el); });
    return () => o.disconnect();
  }, []);
  return (
    <header className="sticky top-0 z-40 bg-bg/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#home" className="font-display text-2xl font-extrabold">TB<span className="text-accent">.</span></a>
        <ul className="hidden items-center gap-6 lg:flex">
          {links.map(([l, id]) => (
            <li key={id} className="relative">
              <a href={`#${id}`} aria-current={active === id ? "true" : undefined} className={`text-sm font-semibold transition-colors hover:text-btn ${active === id ? "text-btn" : ""}`}>{l}</a>
              {active === id && <span className="absolute -bottom-2 left-1/2 h-[3px] w-5 -translate-x-1/2 rounded-full bg-accent" />}
            </li>
          ))}
          <li><a href="#contact" className="rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-btn">Contact Me</a></li>
        </ul>
        <button className="rounded-lg p-2 lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? <X size={24} /> : <Menu size={24} />}</button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="border-t border-sand bg-bg px-5 pb-4 lg:hidden">
          {links.map(([l, id]) => <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className="block py-3 font-semibold">{l}</a></li>)}
        </ul>
      )}
    </header>
  );
}
