import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { trackEvent } from "../../utils/analytics";
export default function Navbar() {
  const resumeUrl = `${import.meta.env.BASE_URL}cv.pdf`;
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");
  const [mobileOpen, setMobileOpen] = useState(false);


  useEffect(() => {
    const sections = ["top", "projects", "experience", "skills", "about", "certifications", "contact"];

    const handleScroll = () => {
      const current = window.scrollY;
      setScrolled(current > 24);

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

  const links = [
    { name: "Home", id: "top" },
      { name: "Projects", id: "projects" },
      { name: "Experience", id: "experience" },
      { name: "Skills", id: "skills" },
      { name: "About", id: "about" },
      { name: "Certifications", id: "certifications" },
    { name: "Contact", id: "contact" },
  ];
 
  const scrollToSection = (id) => {
    trackEvent("nav_click", { section: id });

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setMobileOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.35,
        ease: "easeInOut",
      }}
      className={`fixed inset-x-0 top-0 z-[99999] transition-all duration-500 ${
        scrolled
          ? "border-b border-cyan-400/10 bg-[#020817]/65 backdrop-blur-3xl shadow-[0_10px_50px_rgba(242,184,75,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
        {/* Logo */}

        <motion.a
          href="#top"
          whileHover={{ scale: 1.05 }}
          className="group flex items-center gap-2 text-2xl font-bold tracking-tight sm:text-3xl"
        >
          <span className="transition group-hover:text-cyan-300">
            Saadawy
          </span>

          <motion.span
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.3, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
            className="text-cyan-400"
          >
            ●
          </motion.span>
        </motion.a>

        {/* Desktop */}

        <div className="hidden items-center gap-1 lg:flex xl:gap-2">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="relative overflow-hidden rounded-full px-2.5 py-2 text-xs xl:px-3 xl:text-sm"
            >
              {active === link.id && (
                <motion.div
                  layoutId="activeLink"
                  className="absolute inset-0 rounded-full border border-cyan-400/30 bg-cyan-400/15"
                />
              )}

              <span
                className={`relative z-10 ${
                  active === link.id
                    ? "text-cyan-300"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {link.name}
              </span>
            </button>
          ))}

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
 
            href={resumeUrl}
            download
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("resume_download", { source: "navbar" })}
            className="ml-2 flex items-center gap-1.5 rounded-full bg-cyan-400 px-4 py-2.5 text-xs font-semibold text-black shadow-[0_0_24px_rgba(242,184,75,.24)] transition hover:bg-cyan-300"
          >
            <Download size={18} />
            Resume
          </motion.a>
        </div>

        {/* Mobile */}

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="rounded-xl border border-cyan-400/20 bg-white/5 p-2.5 lg:hidden"
        >
          {mobileOpen ? (
            <X className="text-cyan-300" />
          ) : (
            <Menu className="text-cyan-300" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            id="mobile-navigation"
            className="border-t border-cyan-400/10 bg-[#020817]/95 px-5 py-5 backdrop-blur-3xl lg:hidden"
          >
            <div className="flex flex-col gap-3">
              {links.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`rounded-xl px-4 py-3 text-left ${
                    active === link.id
                      ? "border border-cyan-400/20 bg-cyan-400/10 text-cyan-300"
                      : "text-gray-300 hover:bg-cyan-400/10"
                  }`}
                >
                  {link.name}
                </button>
              ))}

              <a
                href={resumeUrl}
                download
 
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("resume_download", { source: "mobile_nav" })}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-cyan-400 py-2.5 text-sm font-semibold text-black"
              >
                <Download size={18} />
                Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
 
}
