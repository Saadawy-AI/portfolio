import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#030712]/80 px-5 pb-8 pt-10 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-7 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#top" className="text-lg font-bold tracking-tight text-white transition hover:text-cyan-300">
              Muhammad Saadawy<span className="text-cyan-400">.</span>
            </a>
            <p className="mt-2 text-xs leading-6 text-gray-500">
              Data Engineering · Big Data · Applied Machine Learning
            </p>
            <p className="mt-3 text-xs leading-6 text-gray-500">
              Building dependable data systems, from ingestion and streaming to analytics-ready platforms.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-3">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="text-xs text-gray-400 transition hover:text-cyan-300">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href="https://github.com/Saadawy-AI" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="rounded-lg border border-white/10 p-2.5 text-gray-400 transition hover:border-cyan-400/30 hover:text-cyan-300">
              <FaGithub size={16} />
            </a>
            <a href="https://www.linkedin.com/in/muhammad-saadawy-b52b01226/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="rounded-lg border border-white/10 p-2.5 text-gray-400 transition hover:border-cyan-400/30 hover:text-cyan-300">
              <FaLinkedin size={16} />
            </a>
            <a href="mailto:elsameenm@gmail.com" aria-label="Send email" className="rounded-lg border border-white/10 p-2.5 text-gray-400 transition hover:border-cyan-400/30 hover:text-cyan-300">
              <MdEmail size={16} />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/[0.07] pt-5 text-[11px] text-gray-600 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Muhammad Mostafa Saadawy. All rights reserved.</p>
          <a href="#top" className="w-fit transition hover:text-cyan-300">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
