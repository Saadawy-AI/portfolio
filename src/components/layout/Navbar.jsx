import { useEffect, useRef, useState } from "react";
import { Menu, X, Download, Sun, Moon } from "lucide-react";
import { trackEvent } from "../../utils/analytics";
import useTheme from "../common/useTheme";

const links = [
  { name: "Projects", id: "projects" },
  { name: "Experience", id: "experience" },
  { name: "Skills", id: "skills" },
  { name: "About", id: "about" },
  { name: "Certifications", id: "certifications" },
  { name: "Contact", id: "contact" },
];

function ThemeButton({ theme, toggleTheme }) {
  const nextTheme = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${nextTheme} mode`}
      title={`Switch to ${nextTheme} mode`}
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-amber-300 transition hover:border-amber-300/40 hover:bg-amber-300/10"
    >
      {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}

export default function Navbar() {
  const resumeUrl = `${import.meta.env.BASE_URL}cv.pdf`;
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const menuButtonRef = useRef(null);
  const { theme, toggleTheme } = useTheme();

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
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    const resizeObserver = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(handleScroll)
      : null;
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) resizeObserver?.observe(element);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      resizeObserver?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [mobileOpen]);

  const scrollToSection = (id) => {
    trackEvent("nav_click", { section: id });
    if (window.location.pathname !== "/") { window.location.assign("/#" + id); return; }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  };

  return (
    <nav
      className={`glass-nav navbar-enter fixed inset-x-0 top-0 z-[99999] transition-colors duration-200 ${scrolled ? "shadow-[0_12px_40px_rgba(2,8,23,0.10)]" : ""}`}
    >
      <div className="mx-auto flex w-full min-w-0 max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href={window.location.pathname.startsWith("/projects/") ? "/" : "#top"}
          onClick={() => trackEvent("nav_click", { section: "top" })}
          className="min-w-0 text-base font-semibold tracking-tight text-[#E8ECF4] transition hover:text-amber-300 sm:text-xl"
        >
          Muhammad Saadawy<span className="text-amber-300">.</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollToSection(link.id)}
              aria-current={active === link.id ? "location" : undefined}
              className={`rounded-lg px-3 py-2 text-xs transition xl:text-sm ${active === link.id ? "bg-[#172033] text-amber-300" : "text-slate-300 hover:text-[#E8ECF4]"}`}
            >
              {link.name}
            </button>
          ))}
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <ThemeButton theme={theme} toggleTheme={toggleTheme} />
          <a
            href={resumeUrl}
            download
            onClick={() => trackEvent("resume_download", { source: "navbar" })}
            className="hidden items-center gap-2 rounded-lg bg-amber-300 px-3.5 py-2.5 text-xs font-semibold text-[#0E1420] transition hover:bg-amber-200 sm:inline-flex"
          >
            <Download size={15} /> CV
          </a>
          <button
            ref={menuButtonRef}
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
      </div>

      {mobileOpen && (
          <div
            id="mobile-navigation"
            className="glass-surface navbar-menu-enter border-x-0 border-b-0 px-4 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {links.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  aria-current={active === link.id ? "location" : undefined}
                  className={`rounded-lg px-3 py-3 text-left text-sm ${active === link.id ? "bg-[#172033] text-amber-300" : "text-slate-300"}`}
                >
                  {link.name}
                </button>
              ))}
              <a
                href={resumeUrl}
                download
                onClick={() => trackEvent("resume_download", { source: "mobile_nav" })}
                className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-amber-300 py-3 text-sm font-semibold text-[#0E1420] sm:hidden"
              >
                <Download size={16} /> Download CV
              </a>
            </div>
          </div>
        )}

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden bg-transparent">
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-amber-300 via-amber-200 to-cyan-300"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>
    </nav>
  );
}
