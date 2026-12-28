import { useEffect, useRef, useState } from "react";

import { FiArrowRight, FiExternalLink, FiGithub, FiX } from "react-icons/fi";
import { trackEvent } from "../../utils/analytics";
import projects from "../../data/projects";
import { getImageDimensions, getResponsiveImageSrcSet } from "../../utils/responsiveImages";

const projectAnchor = (project) => project.anchor || project.slug;

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(
    () => projects.find((project) => `#${projectAnchor(project)}` === window.location.hash) || null
  );
  const modalRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const openFromHash = () => {
      const match = projects.find((project) => `#${projectAnchor(project)}` === window.location.hash);
      if (match) setSelectedProject(match);
    };
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  useEffect(() => {
    if (!selectedProject) return undefined;
    window.history.replaceState(null, "", `#${projectAnchor(selectedProject)}`);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!triggerRef.current) {
      triggerRef.current = document.getElementById(projectAnchor(selectedProject))
        ?.querySelector("button[aria-haspopup='dialog']") || null;
    }
    const dialog = modalRef.current;
    const getFocusable = () => Array.from(
      dialog?.querySelectorAll('a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])') || []
    );
    getFocusable()[0]?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = getFocusable();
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

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (window.location.hash === `#${projectAnchor(selectedProject)}`) {
        window.history.replaceState(null, "", "#projects");
      }
      const focusTarget = triggerRef.current?.isConnected
        ? triggerRef.current
        : document.getElementById(projectAnchor(selectedProject))
          ?.querySelector("button[aria-haspopup='dialog']");
      focusTarget?.focus({ preventScroll: true });
    };
  }, [selectedProject]);

  const openProject = (project, element) => {
    triggerRef.current = element;
    trackEvent("project_open", { project: project.title });
    setSelectedProject(project);
  };
  const filters = ["All", "Data Engineering", "Distributed Systems", "Streaming", "Analytics", "Machine Learning"];
  const visibleProjects = activeFilter === "All"
    ? projects
    : projects.filter((project) => project.filter === activeFilter);

  return (
    <section aria-labelledby="projects-title" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold tracking-[0.12em] text-amber-300">SELECTED WORK</p>
            <h2 id="projects-title" className="text-3xl font-semibold tracking-tight text-[#E8ECF4] sm:text-4xl">Projects built around the data pipeline.</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-400">From source ingestion and distributed processing to analytical products and applied ML.</p>
        </div>

        <div className="mb-5 flex flex-wrap gap-2" aria-label="Filter projects">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-3 py-2 text-xs font-semibold transition ${activeFilter === filter
                ? "border-amber-300 bg-amber-300 text-[#0E1420]"
                : "border-white/10 text-slate-400 hover:border-amber-300/40 hover:text-amber-200"}`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <article
              key={project.slug}
              id={projectAnchor(project)}
              className={`glass-surface overflow-hidden rounded-2xl ${index === 0 ? "md:col-span-2" : ""}`}
            >
              <div className={index === 0 ? "grid lg:grid-cols-[1.02fr_0.98fr]" : ""}>
                <button
                  type="button"
                  onClick={(event) => openProject(project, event.currentTarget)}
                  aria-haspopup="dialog"
                  aria-label={`Open case study: ${project.title}`}
                  className="group block w-full overflow-hidden bg-[#101827] text-left"
                >
                  <img
                    src={project.image}
                    srcSet={getResponsiveImageSrcSet(project.image)}
                    sizes={index === 0
                      ? "(min-width: 1280px) 590px, (min-width: 768px) 50vw, 100vw"
                      : "(min-width: 1280px) 568px, (min-width: 768px) 50vw, 100vw"}
                    alt={`${project.title} project architecture or dashboard preview`}
                    {...getImageDimensions(project.image)}
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "auto"}
                    decoding={index === 0 ? "sync" : "async"}
                    className={`w-full object-cover object-left-top transition duration-500 group-hover:scale-[1.015] ${index === 0 ? "h-full min-h-[240px] max-h-[360px]" : "h-44 sm:h-48"}`}
                  />
                </button>
                <div className="flex min-w-0 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[11px] font-medium text-amber-300">{project.category}</p>
                    {project.status && <span className="rounded-full border border-emerald-300/20 bg-emerald-300/[0.06] px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.08em] text-emerald-200">{project.status}</span>}
                  </div>
                  <h3 className={`mt-2 font-semibold leading-snug text-[#E8ECF4] ${index === 0 ? "text-xl sm:text-2xl" : "text-lg"}`}>{project.shortTitle || project.title}</h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">{project.impact}</p>
                  {project.result && (
                    <p className="mt-4 border-l-2 border-amber-300 pl-3 text-xs font-semibold leading-5 text-amber-100">{project.result}</p>
                  )}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, index === 0 ? 7 : 5).map((tech) => (
                      <span key={tech} className="rounded-md border border-white/10 px-2 py-1 font-mono text-[10px] text-slate-400">{tech}</span>
                    ))}
                  </div>
                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                    <button
                      type="button"
                      onClick={(event) => openProject(project, event.currentTarget)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-amber-300 px-3 py-2 text-xs font-semibold text-[#0E1420] transition hover:bg-amber-200"
                    >
                      Case study <FiArrowRight />
                    </button>
                    <a href={"/projects/" + project.slug + "/"} onClick={() => trackEvent("project_case_study_page", { project: project.title })} className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-amber-300/40 hover:text-amber-200">Full page <FiExternalLink /></a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent("project_github_click", { project: project.title })}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-amber-300/40 hover:text-amber-200"
                    >
                      <FiGithub /> GitHub
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent("project_demo_click", { project: project.title })}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-amber-300/40 hover:text-amber-200"
                      >
                        <FiExternalLink /> {project.demoLabel || "Demo"}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          role="presentation"
          className="project-modal-backdrop fixed inset-0 z-[99999] flex items-center justify-center bg-[#080D16]/85 p-3 backdrop-blur-sm sm:p-5"
        >
          <div
            ref={modalRef}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            tabIndex={-1}
            className="project-modal-panel max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-[#172033] p-5 outline-none sm:max-h-[90svh] sm:p-7"
          >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-amber-300">{selectedProject.category}</p>
                  <h2 id="project-modal-title" className="mt-2 text-xl font-semibold text-[#E8ECF4] sm:text-2xl">{selectedProject.title}</h2>
                </div>
                <button type="button" onClick={() => setSelectedProject(null)} aria-label="Close project details" className="rounded-lg border border-white/10 p-2 text-slate-300 hover:border-amber-300/50 hover:text-amber-200">
                  <FiX />
                </button>
              </div>

              <img
                src={selectedProject.image}
                srcSet={getResponsiveImageSrcSet(selectedProject.image)}
                sizes="(min-width: 768px) 720px, calc(100vw - 3rem)"
                alt={`${selectedProject.title} project visual`}
                {...getImageDimensions(selectedProject.image)}
                loading="lazy"
                decoding="async"
                className="mt-5 max-h-64 w-full rounded-xl bg-[#0E1420] object-contain"
              />

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {[
                  ["Problem", selectedProject.problem],
                  ["Solution", selectedProject.solution],
                  ["Impact", selectedProject.impact],
                ].map(([label, text]) => (
                  <div key={label} className="rounded-xl border border-white/10 bg-[#0E1420] p-4">
                    <h3 className="text-xs font-semibold text-amber-300">{label}</h3>
                    <p className="mt-2 text-xs leading-6 text-slate-300">{text}</p>
                  </div>
                ))}
              </div>

              {selectedProject.flow?.length > 0 && (
                <div className="mt-4 rounded-xl border border-white/10 bg-[#0E1420] p-4">
                  <h3 className="text-xs font-semibold text-amber-300">Pipeline flow</h3>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {selectedProject.flow.map((step, index) => (
                      <span key={step} className="inline-flex items-center gap-2 rounded-md border border-white/10 px-2.5 py-1.5 font-mono text-[10px] text-slate-300">
                        {index > 0 && <FiArrowRight className="text-amber-300" />}
                        {step}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {selectedProject.operationalNote && (
                <p className="mt-4 rounded-xl border border-amber-300/20 bg-amber-300/[0.05] p-4 text-xs leading-6 text-slate-300">
                  <strong className="text-amber-200">Implementation note: </strong>{selectedProject.operationalNote}
                </p>
              )}

              <details className="mt-4 rounded-xl border border-white/10 bg-[#0E1420] p-4">
                <summary className="cursor-pointer text-xs font-semibold text-slate-200">Engineering notes, data and tools</summary>
                {!selectedProject.architectureLayers?.length && <p className="mt-3 text-xs leading-6 text-slate-400">{selectedProject.architecture}</p>}
                <p className="mt-3 text-xs leading-6 text-slate-400">{selectedProject.dataset}</p>
                {selectedProject.architectureLayers?.length > 0 && (
                  <div className="mt-4">
                    <h4 className="text-xs font-semibold text-amber-200">Architecture layers</h4>
                    <div className="mt-3 space-y-3">
                      {selectedProject.architectureLayers.map((layer) => (
                        <section key={layer.title} className="rounded-lg border border-white/10 p-3">
                          <h5 className="text-xs font-semibold text-slate-200">{layer.title}</h5>
                          <p className="mt-1 text-xs leading-5 text-slate-400">{layer.summary}</p>
                          <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-5 text-slate-400">
                            {layer.details.map((detail) => <li key={detail}>{detail}</li>)}
                          </ul>
                        </section>
                      ))}
                    </div>
                  </div>
                )}
                {selectedProject.dataProducts?.length > 0 && (
                  <div className="mt-4">
                    <h4 className="text-xs font-semibold text-amber-200">Data products</h4>
                    <ul className="mt-2 space-y-2 text-xs leading-6 text-slate-400">
                      {selectedProject.dataProducts.map((item) => (
                        <li key={item.title}><strong className="text-slate-200">{item.title}: </strong>{item.detail}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {selectedProject.qualityGates?.length > 0 && (
                  <div className="mt-4">
                    <h4 className="text-xs font-semibold text-amber-200">Quality & release controls</h4>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-5 text-slate-400">
                      {selectedProject.qualityGates.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                )}
                {selectedProject.modelStatus && (
                  <p className="mt-4 text-xs leading-6 text-slate-400"><strong className="text-amber-200">ML release boundary: </strong>{selectedProject.modelStatus}</p>
                )}
                {selectedProject.highlights?.length > 0 && (
                  <ul className="mt-3 list-disc space-y-1 pl-4 text-xs leading-5 text-slate-400">
                    {selectedProject.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                )}
                <p className="mt-3 text-xs leading-5 text-slate-400">{selectedProject.stack.join(" · ")}</p>
              </details>

              <div className="mt-5 flex flex-wrap gap-2">
                <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("project_github_click", { project: selectedProject.title })} className="inline-flex items-center gap-2 rounded-lg bg-amber-300 px-4 py-2.5 text-xs font-semibold text-[#0E1420] hover:bg-amber-200"><FiGithub /> GitHub</a>
                {selectedProject.demo && <a href={selectedProject.demo} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("project_demo_click", { project: selectedProject.title })} className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-amber-300/40 hover:text-amber-200"><FiExternalLink /> {selectedProject.demoLabel || "Demo"}</a>}
              </div>
          </div>
        </div>
      )}
    </section>
  );
}
