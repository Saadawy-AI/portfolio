import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { trackEvent } from "../../utils/analytics";

export default function Navbar() {
  const resumeUrl = `${import.meta.env.BASE_URL}cv.pdf`;
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { name: "Projects", id: "projects" },
    { name: "Experience", id: "experience" },
    { name: "Skills", id: "skills" },
    { name: "About", id: "about" },
    { name: "Certifications", id: "certifications" },
    { name: "Contact", id: "contact" },
  ];

  useEffect(() => {
    const sections = ["top", ...links.map((link) => link.id)];
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      let currentSection = "top";
      for (const id of sections) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= 150) currentSection = id;
      }
      setActive((previous) => previous === currentSection ? previous : currentSection);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    trackEvent("nav_click", { section: id });
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className={`fixed inset-x-0 top-0 z-[99999] border-b transition-colors duration-200 ${scrolled ? "border-white/10 bg-[#0E1420]/95 backdrop-blur-md" : "border-transparent bg-[#0E1420]/70"}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={() => trackEvent("nav_click", { section: "top" })}
          className="text-lg font-semibold tracking-tight text-[#E8ECF4] transition hover:text-amber-300 sm:text-xl"
        >
          Muhammad Saadawy<span className="text-amber-300">.</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollToSection(link.id)}
              className={`rounded-lg px-3 py-2 text-xs transition xl:text-sm ${active === link.id ? "bg-[#172033] text-amber-300" : "text-slate-300 hover:text-[#E8ECF4]"}`}
            >
              {link.name}
            </button>
          ))}
          <a
            href={resumeUrl}
            download
            onClick={() => trackEvent("resume_download", { source: "navbar" })}
            className="ml-2 inline-flex items-center gap-2 rounded-lg bg-amber-300 px-3.5 py-2.5 text-xs font-semibold text-[#0E1420] transition hover:bg-amber-200"
          >
            <Download size={15} /> CV
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="rounded-lg border border-white/10 p-2 text-[#E8ECF4] lg:hidden"
        >
          {mobileOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            id="mobile-navigation"
            className="border-t border-white/10 bg-[#0E1420] px-4 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {links.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className={`rounded-lg px-3 py-3 text-left text-sm ${active === link.id ? "bg-[#172033] text-amber-300" : "text-slate-300"}`}
                >
                  {link.name}
                </button>
              ))}
              <a
                href={resumeUrl}
                download
                onClick={() => trackEvent("resume_download", { source: "mobile_nav" })}
                className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-amber-300 py-3 text-sm font-semibold text-[#0E1420]"
              >
                <Download size={16} /> Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
