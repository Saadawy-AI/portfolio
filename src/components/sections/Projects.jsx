import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowRight, FiExternalLink, FiGithub, FiX } from "react-icons/fi";
import { trackEvent } from "../../utils/analytics";

import projects from "../../data/projects";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(() => projects.find((p) => `#${p.slug}` === window.location.hash) || null);
  const modalRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const openFromHash = () => {
      const match = projects.find((p) => `#${p.slug}` === window.location.hash);
      if (match) setSelectedProject(match);
    };
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  useEffect(() => {
    if (!selectedProject) return undefined;
    window.history.replaceState(null, "", `#${selectedProject.slug}`);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const dialog = modalRef.current;
    const getFocusableElements = () =>
      dialog?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      ) || [];
    getFocusableElements()[0]?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = getFocusableElements();
      if (!focusable.length) {
        event.preventDefault();
        dialog?.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.history.replaceState(null, "", "#projects");
      triggerRef.current?.focus?.();
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="relative px-4 py-20 sm:px-6 sm:py-24">
      <div className="pointer-events-none absolute left-0 top-0 h-[280px] w-[280px] rounded-full bg-cyan-500/[0.08] blur-[120px]" />

      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-400">
            Portfolio
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Selected Case Studies
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-400">
            End-to-end Data Engineering, warehouse design, orchestration, and
            streaming platforms — supported by distributed Big Data and
            complementary Machine Learning projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-6 xl:gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              viewport={{ once: true }}
              className={`h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#08111f] shadow-[0_12px_36px_rgba(0,0,0,0.12)] transition duration-300 hover:-translate-y-1 hover:border-cyan-400/25 hover:shadow-[0_18px_44px_rgba(242,184,75,0.07)] ${index === 0 ? "md:col-span-2 xl:col-span-6" : index < 3 ? "xl:col-span-3" : "xl:col-span-3"}`}
            >
              <button
                type="button"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  trackEvent("project_open", { project: project.title });
                  setSelectedProject(project);
                }}
                aria-haspopup="dialog"
                aria-label={`View case study: ${project.title}`}
                className="group flex h-full w-full flex-col text-left"
              >
                <div className="relative aspect-[16/8] shrink-0 overflow-hidden bg-[#050b16]">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08111f]/35 via-transparent to-transparent" />
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <span className="inline-flex w-fit max-w-full items-center rounded-full border border-cyan-400/15 bg-cyan-400/[0.07] px-2.5 py-1 text-[10px] font-medium leading-4 tracking-wide text-cyan-200">
                    {project.category}
                  </span>

                  <h3 className="mt-3 line-clamp-3 min-h-[3.9rem] text-base font-bold leading-[1.3] tracking-tight sm:text-lg">
                    {project.title}
                  </h3>

                  <div className="mt-3 grid gap-3">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-gray-500">
                        Problem
                      </p>
                      <p className="mt-1.5 line-clamp-3 text-xs leading-[1.55] text-gray-300">
                        {project.problem}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-gray-500">
                        Impact
                      </p>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-[1.55] text-cyan-100/90">
                        {project.impact}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/[0.02] px-2 py-0.5 text-[10px] leading-4 text-gray-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className="mt-auto flex items-center justify-between border-t border-white/[0.07] pt-3.5 text-xs font-semibold text-cyan-300">
                    <span>View case study</span>
                    <FiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </p>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            role="presentation"
            className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 p-3 backdrop-blur-xl sm:p-4"
          >
            <motion.div
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              tabIndex={-1}
              className="max-h-[calc(100dvh-1.5rem)] w-full max-w-4xl overflow-y-auto rounded-2xl border border-cyan-400/10 bg-[#08111f] p-4 outline-none sm:max-h-[92vh] sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="rounded-full bg-cyan-400/10 px-2.5 py-1 text-xs text-cyan-300">
                    {selectedProject.category}
                  </span>
                  <h2 id="project-modal-title" className="mt-3 text-2xl font-bold tracking-tight">
                    {selectedProject.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg border border-white/10 p-2 text-gray-300 transition hover:border-cyan-400 hover:text-cyan-300"
                  aria-label="Close project details"
                >
                  <FiX className="h-4 w-4" />
                </button>
              </div>

              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="mt-6 aspect-[16/8] w-full rounded-xl object-cover"
              />

              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {[
                  ["Problem", selectedProject.problem],
                  ["Solution", selectedProject.solution],
                  ["Impact", selectedProject.impact],
                ].map(([label, text]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-5"
                  >
                    <h4 className="text-sm font-semibold uppercase tracking-[3px] text-cyan-300">
                      {label}
                    </h4>
                    <p className="mt-3 text-sm leading-7 text-gray-300">
                      {text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <h4 className="text-sm font-semibold uppercase tracking-[3px] text-cyan-300">
                  Architecture
                </h4>
                <p className="mt-3 text-sm leading-7 text-gray-300">
                  {selectedProject.architecture}
                </p>
              </div>

              {selectedProject.flow?.length > 0 && (
                <section
                  aria-label="Data pipeline flow"
                  className="mt-4 rounded-xl border border-cyan-400/15 bg-cyan-400/[0.035] p-4 sm:p-5"
                >
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-200">
                    Pipeline at a glance
                  </h4>
                  <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2">
                    {selectedProject.flow.map((step, index) => (
                      <div key={`${index}-${step}`} className="inline-flex items-center gap-2">
                        {index > 0 && (
                          <FiArrowRight aria-hidden="true" className="h-3 w-3 shrink-0 text-cyan-400/60" />
                        )}
                        <span className="rounded-lg border border-white/10 bg-[#08111f] px-2.5 py-1.5 text-[11px] font-medium text-gray-200">
                          {step}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {selectedProject.operationalNote && (
                <aside className="mt-4 rounded-xl border border-amber-300/15 bg-amber-300/[0.04] p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-200">
                    Implementation note
                  </p>
                  <p className="mt-2 text-xs leading-6 text-gray-300">
                    {selectedProject.operationalNote}
                  </p>
                </aside>
              )}


              {selectedProject.highlights?.length > 0 && (
                <section className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                    Key Highlights
                  </h4>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {selectedProject.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5 text-xs leading-5 text-gray-300">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                  <h4 className="text-sm font-semibold uppercase tracking-[3px] text-cyan-300">
                    Data
                  </h4>
                  <p className="mt-3 text-sm leading-7 text-gray-300">
                    {selectedProject.dataset}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                  <h4 className="text-sm font-semibold uppercase tracking-[3px] text-cyan-300">
                    What I Learned
                  </h4>
                  <p className="mt-3 text-sm leading-7 text-gray-300">
                    {selectedProject.learned}
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <h4 className="text-sm font-semibold uppercase tracking-[3px] text-cyan-300">
                  Challenges
                </h4>
                <ul className="mt-4 space-y-3">
                  {selectedProject.challenges.map((challenge) => (
                    <li
                      key={challenge}
                      className="flex gap-3 text-sm leading-6 text-gray-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-gray-700 px-3 py-1 text-xs text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("project_github_click", {
                      project: selectedProject.title,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-400 px-5 py-3 font-semibold text-cyan-300 transition hover:bg-cyan-400 hover:text-black"
                >
                  <FiGithub className="h-4 w-4" />
                  GitHub
                </a>

                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("project_demo_click", {
                        project: selectedProject.title,
                      })
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-black transition hover:bg-cyan-300"
                  >
                    <FiExternalLink className="h-4 w-4" />
                    {selectedProject.demoLabel || "Live Demo"}
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
