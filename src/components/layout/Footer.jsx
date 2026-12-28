import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const links = [
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/#about" },
  { label: "Certifications", href: "/#certifications" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B111C] px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <a href={window.location.pathname.startsWith("/projects/") ? "/" : "#top"} className="text-base font-semibold text-[#E8ECF4] hover:text-amber-300">Muhammad Saadawy<span className="text-amber-300">.</span></a>
          <p className="mt-1 text-xs text-slate-400">Data Engineering · Batch and streaming data platforms</p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-4 gap-y-2">
          {links.map((link) => <a key={link.href} href={link.href} className="text-xs text-slate-400 hover:text-amber-300">{link.label}</a>)}
        </nav>
        <div className="flex items-center gap-2.5">
          <a href="https://github.com/Saadawy-AI" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="rounded-lg border border-white/10 p-2.5 text-slate-400 hover:border-amber-300/40 hover:text-amber-300"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/muhammad-saadawy" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="rounded-lg border border-white/10 p-2.5 text-slate-400 hover:border-amber-300/40 hover:text-amber-300"><FaLinkedin /></a>
          <a href="mailto:elsameenm@gmail.com" aria-label="Send email" className="rounded-lg border border-white/10 p-2.5 text-slate-400 hover:border-amber-300/40 hover:text-amber-300"><MdEmail /></a>
        </div>
      </div>
      <p className="mx-auto mt-6 max-w-6xl border-t border-white/10 pt-4 text-center text-[11px] text-slate-400">© {new Date().getFullYear()} Muhammad Mostafa Saadawy</p>
    </footer>
  );
}
