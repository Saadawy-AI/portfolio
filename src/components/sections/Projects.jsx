import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiArrowRight, FiChevronLeft, FiChevronRight, FiExternalLink, FiGithub, FiMaximize2, FiSearch, FiX } from "react-icons/fi";
import { trackEvent } from "../../utils/analytics";
import projects, { filterProjectsByCategory, projectFilters } from "../../data/projects";
import { getImageDimensions, getResponsiveImageSrcSet } from "../../utils/responsiveImages";

const projectAnchor = (project) => project.anchor || project.slug;

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState(
    () => projects.find((project) => `#${projectAnchor(project)}` === window.location.hash) || null
  );
  const [modalScrollProgress, setModalScrollProgress] = useState(0);
  const [lightboxProject, setLightboxProject] = useState(null);
  const isProjectImageOpenRef = useRef(false);
  const modalRef = useRef(null);
  const modalContentRef = useRef(null);
  const triggerRef = useRef(null);
  const projectImageTriggerRef = useRef(null);
  const projectImageCloseRef = useRef(null);
  const touchStartRef = useRef(null);
  const isNavigatingRef = useRef(false);

  const goToAdjacentProject = useCallback((direction) => {
    if (!selectedProject) return;
    const currentIndex = projects.findIndex((project) => project.slug === selectedProject.slug);
    if (currentIndex < 0) return;
    const nextIndex = (currentIndex + direction + projects.length) % projects.length;
    const nextProject = projects[nextIndex];
    isNavigatingRef.current = true;
    setModalScrollProgress(0);
    trackEvent("project_modal_navigate", { project: nextProject.title });
    setSelectedProject(nextProject);
  }, [selectedProject]);

  const handleModalScroll = (event) => {
    const element = event.currentTarget;
    const scrollableHeight = element.scrollHeight - element.clientHeight;
    const progress = scrollableHeight > 0 ? (element.scrollTop / scrollableHeight) * 100 : 0;
    setModalScrollProgress(Math.min(100, Math.max(0, progress)));
  };

  useEffect(() => {
    const openFromHash = () => {
      const match = projects.find((project) => `#${projectAnchor(project)}` === window.location.hash);
      if (match) setSelectedProject(match);
    };
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  useEffect(() => {
    isProjectImageOpenRef.current = Boolean(lightboxProject);
  }, [lightboxProject]);

  useEffect(() => {
    if (!selectedProject) return undefined;

    window.history.replaceState(window.history.state, "", `#${projectAnchor(selectedProject)}`);
    const previousBodyOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    if (!triggerRef.current) {
      triggerRef.current = document.getElementById(projectAnchor(selectedProject))
        ?.querySelector("button[aria-haspopup='dialog']") || null;
    }

    const content = modalContentRef.current;
    if (content) content.scrollTop = 0;
    const dialog = modalRef.current;
    const getFocusable = () => Array.from(
      dialog?.querySelectorAll('a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])') || []
    );
    getFocusable()[0]?.focus();

    const onKeyDown = (event) => {
      if (isProjectImageOpenRef.current) return;
      if (event.key === "Escape") {
        setSelectedProject(null);
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goToAdjacentProject(1);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToAdjacentProject(-1);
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
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
      window.removeEventListener("keydown", onKeyDown);

      if (isNavigatingRef.current) {
        isNavigatingRef.current = false;
        return;
      }
      if (window.location.hash === `#${projectAnchor(selectedProject)}`) {
        window.history.replaceState(window.history.state, "", "#projects");
      }
      const focusTarget = triggerRef.current?.isConnected
        ? triggerRef.current
        : document.getElementById(projectAnchor(selectedProject))
          ?.querySelector("button[aria-haspopup='dialog']");
      focusTarget?.focus({ preventScroll: true });
    };
  }, [selectedProject, goToAdjacentProject]);

  useEffect(() => {
    if (!lightboxProject) return undefined;

    const content = modalContentRef.current;
    const previousContentOverflow = content?.style.overflow || "";
    const previousBodyOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    if (content) content.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const closeButton = projectImageCloseRef.current;
    const imageTrigger = projectImageTriggerRef.current;
    closeButton?.focus();

    const handleImageKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        setLightboxProject(null);
        trackEvent("project_image_close", { project: lightboxProject.title });
        return;
      }
      if (event.key === "Tab") {
        event.preventDefault();
        closeButton?.focus();
      }
    };

    window.addEventListener("keydown", handleImageKeyDown);
    return () => {
      window.removeEventListener("keydown", handleImageKeyDown);
      if (content) content.style.overflow = previousContentOverflow;
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
      imageTrigger?.focus({ preventScroll: true });
    };
  }, [lightboxProject]);

  const openProjectImage = (project, element) => {
    projectImageTriggerRef.current = element;
    trackEvent("project_image_open", { project: project.title });
    setLightboxProject(project);
  };

  const closeProjectImage = () => {
    if (!lightboxProject) return;
    trackEvent("project_image_close", { project: lightboxProject.title });
    setLightboxProject(null);
  };

  const openProject = (project, element) => {
    triggerRef.current = element;
    trackEvent("project_open", { project: project.title });
    setSelectedProject(project);
  };
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const categoryProjects = filterProjectsByCategory(projects, activeFilter);
  const visibleProjects = categoryProjects.filter((project) => {
    if (!normalizedQuery) return true;
    const searchableText = [
      project.title,
      project.shortTitle,
      project.category,
      project.impact,
      project.result,
      ...(project.stack || []),
      ...(project.filters || []),
    ].filter(Boolean).join(" ").toLowerCase();
    return searchableText.includes(normalizedQuery);
  });
  const selectedProjectIndex = selectedProject
    ? projects.findIndex((project) => project.slug === selectedProject.slug)
    : -1;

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

        <div className="projects-discovery-panel mb-4 rounded-2xl p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="project-search" className="projects-search-label inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em]">
              <span className="projects-search-icon inline-flex h-7 w-7 items-center justify-center rounded-lg">
                <FiSearch aria-hidden="true" size={14} />
              </span>
              Search projects
            </label>
            <p className="projects-result-count text-xs" role="status" aria-live="polite">
              <span className="font-semibold">{visibleProjects.length}</span> of {projects.length} projects
            </p>
          </div>
          <div className="relative">
            <FiSearch aria-hidden="true" className="projects-search-input-icon pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              id="project-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search by project, technology, or keyword..."
              aria-label="Search projects by name, description, or technology"
              className="projects-search-input w-full rounded-xl py-3.5 pl-11 pr-11 text-sm outline-none transition-all duration-200"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear project search"
                className="projects-search-clear absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 transition"
              >
                <FiX size={15} />
              </button>
            )}
          </div>
          <p className="projects-search-hint mt-2 text-[11px]">Search across project names, descriptions, results, technologies, and categories.</p>
        </div>

        <div className="projects-filter-panel mb-6 rounded-2xl p-4 sm:p-5" aria-label="Project categories">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="projects-filter-label text-xs font-bold uppercase tracking-[0.14em]">Explore by category</p>
            <span className="projects-filter-count text-[10px] font-semibold">{projectFilters.length - 1} categories</span>
          </div>
          <div className="projects-filter-grid grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-2.5" role="group" aria-label="Filter projects">
            {projectFilters.map((filter) => {
              const count = filterProjectsByCategory(projects, filter).length;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-label={filter + ", " + count + " " + (count === 1 ? "project" : "projects")}
                  aria-pressed={activeFilter === filter}
                  onClick={() => setActiveFilter(filter)}
                  className={"projects-filter-chip inline-flex min-h-11 items-center justify-center rounded-xl border px-3 py-2.5 text-center text-xs font-semibold transition-all duration-200 " + (activeFilter === filter ? "is-active" : "") + (filter === "All" ? " projects-filter-all" : "")}
                >
                  {filter}
                  <span className="ml-1.5 rounded-md bg-current/10 px-1.5 py-0.5 text-[10px] tabular-nums">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {visibleProjects.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {visibleProjects.map((project, index) => (
            <article
              key={project.slug}
              id={projectAnchor(project)}
              className="glass-surface overflow-hidden rounded-2xl"
            >
              <div>
                <button
                  type="button"
                  onClick={(event) => openProjectImage(project, event.currentTarget)}
                  aria-haspopup="dialog"
                  aria-label={`Open full-size image: ${project.title}`}
                  className="project-image-trigger group relative block w-full overflow-hidden bg-[#101827] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-300"
                >
                  <img
                    src={project.image}
                    srcSet={getResponsiveImageSrcSet(project.image)}
                    sizes="(min-width: 1280px) 568px, (min-width: 768px) 50vw, 100vw"
                    alt={project.imageAlt || `${project.title} project architecture or dashboard preview`}
                    {...getImageDimensions(project.image)}
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "auto"}
                    decoding={index === 0 ? "sync" : "async"}
                    className={project.imageFit === "contain"
                      ? "h-auto w-full object-contain transition duration-500 group-hover:scale-[1.01]"
                      : "h-44 w-full object-cover object-left-top transition duration-500 group-hover:scale-[1.015] sm:h-48"}
                  />
                  <span className="project-image-expand absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-[#101827]/90 px-3 py-2 text-[10px] font-semibold text-white shadow-lg backdrop-blur-sm transition sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                    <FiMaximize2 size={13} aria-hidden="true" />
                    View full image
                  </span>
                </button>
                <div className="flex min-w-0 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[11px] font-medium text-amber-300">{project.category}</p>
                    {project.status && <span className="rounded-full border border-emerald-300/20 bg-emerald-300/[0.06] px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.08em] text-emerald-200">{project.status}</span>}
                  </div>
                  <h3 className="mt-2 text-lg font-semibold leading-snug text-[#E8ECF4]">{project.shortTitle || project.title}</h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">{project.impact}</p>
                  {project.result && (
                    <p className="mt-4 border-l-2 border-amber-300 pl-3 text-xs font-semibold leading-5 text-amber-100">{project.result}</p>
                  )}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span key={tech} className="rounded-md border border-white/10 px-2 py-1 font-mono text-[10px] text-slate-400">{tech}</span>
                    ))}
                  </div>
                  <div className="mt-auto flex flex-col items-center gap-2 pt-5">
                    <button
                      type="button"
                      onClick={(event) => openProject(project, event.currentTarget)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-300 px-3 py-2 text-xs font-semibold text-[#0E1420] transition hover:bg-amber-200"
                    >
                      Case study <FiArrowRight />
                    </button>
                    <div className="flex flex-wrap items-center justify-center gap-2">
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
              </div>
            </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/15 bg-[#101827]/70 px-5 py-12 text-center">
            <p className="text-sm font-semibold text-[#E8ECF4]">No projects found</p>
            <p className="mt-2 text-xs text-slate-400">Try another keyword or clear the selected filters.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveFilter("All");
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-amber-300 px-4 py-2.5 text-xs font-semibold text-[#0E1420] transition hover:bg-amber-200"
            >
              Reset search and filters
            </button>
          </div>
        )}
      </div>

      {selectedProject && createPortal(
        <div
          onClick={() => setSelectedProject(null)}
          role="presentation"
          className="project-modal-backdrop fixed inset-0 z-[99999] flex items-start justify-center overflow-hidden bg-[#080D16]/88 px-2 pt-[max(0.5rem,env(safe-area-inset-top))] pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:items-center sm:p-5"
        >
          <div
            ref={modalRef}
            onClick={(event) => event.stopPropagation()}
            onTouchStart={(event) => {
              const touch = event.touches[0];
              touchStartRef.current = { x: touch.clientX, y: touch.clientY };
            }}
            onTouchEnd={(event) => {
              if (!touchStartRef.current) return;
              const touch = event.changedTouches[0];
              const deltaX = touch.clientX - touchStartRef.current.x;
              const deltaY = touch.clientY - touchStartRef.current.y;
              touchStartRef.current = null;
              if (Math.abs(deltaX) > 65 && Math.abs(deltaY) < 85) {
                goToAdjacentProject(deltaX < 0 ? 1 : -1);
              }
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            aria-describedby="project-modal-hint"
            tabIndex={-1}
            className="project-modal-panel relative flex h-[76dvh] min-h-[65dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#172033] shadow-2xl outline-none sm:h-auto sm:min-h-0 sm:max-h-[90svh]"
          >
            <div className="relative shrink-0 border-b border-white/10 bg-[#172033]/95 px-4 pb-3 pt-3 backdrop-blur-xl sm:px-7 sm:pt-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-300">{selectedProject.category}</p>
                    <span className="rounded-full border border-white/10 px-2 py-0.5 text-[9px] font-medium text-slate-400">
                      Project {selectedProjectIndex + 1} / {projects.length}
                    </span>
                  </div>
                  <h2 id="project-modal-title" className="mt-1.5 text-base font-semibold leading-snug text-[#E8ECF4] sm:text-2xl">{selectedProject.title}</h2>
                  <p id="project-modal-hint" className="mt-1 text-[10px] text-slate-400 sm:text-xs">Swipe to explore other projects · Scroll for full details</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="shrink-0 rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-slate-300 transition hover:border-amber-300/50 hover:bg-amber-300/10 hover:text-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <FiX size={19} />
                </button>
              </div>
              <div className="mt-3 flex items-center gap-2" aria-label="Project navigation">
                <button type="button" onClick={() => goToAdjacentProject(-1)} aria-label="Previous project" className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-[10px] font-semibold text-slate-300 transition hover:border-amber-300/40 hover:text-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300">
                  <FiChevronLeft size={14} /> Previous
                </button>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label="Project reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(modalScrollProgress)}>
                  <div className="h-full rounded-full bg-gradient-to-r from-amber-300 to-cyan-300 transition-[width] duration-150" style={{ width: modalScrollProgress + "%" }} />
                </div>
                <button type="button" onClick={() => goToAdjacentProject(1)} aria-label="Next project" className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-[10px] font-semibold text-slate-300 transition hover:border-amber-300/40 hover:text-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300">
                  Next <FiChevronRight size={14} />
                </button>
              </div>
            </div>

            <div
              ref={modalContentRef}
              onScroll={handleModalScroll}
              className="project-modal-content min-h-0 flex-1 touch-pan-y overscroll-contain overflow-y-auto px-4 py-4 [scrollbar-color:rgba(148,163,184,.4)_transparent] [scrollbar-width:thin] sm:px-7 sm:py-6"
            >
              <button
                ref={projectImageTriggerRef}
                type="button"
                onClick={(event) => openProjectImage(selectedProject, event.currentTarget)}
                aria-haspopup="dialog"
                aria-label={`Open full-size image for ${selectedProject.title}`}
                className="project-image-trigger group relative flex w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0E1420] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <img
                  src={selectedProject.image}
                  srcSet={getResponsiveImageSrcSet(selectedProject.image)}
                  sizes="(min-width: 768px) 720px, calc(100vw - 2rem)"
                  alt={selectedProject.imageAlt || selectedProject.title + " project visual"}
                  {...getImageDimensions(selectedProject.image)}
                  loading="eager"
                  decoding="async"
                  className="max-h-44 w-full object-contain transition duration-300 group-hover:scale-[1.01] sm:max-h-64"
                />
                <span className="project-image-expand absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-[#101827]/90 px-3 py-2 text-[10px] font-semibold text-white shadow-lg backdrop-blur-sm transition sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                  <FiMaximize2 size={13} aria-hidden="true" />
                  View full image
                </span>
              </button>

              <div className="mt-4 grid gap-3 sm:mt-5 sm:grid-cols-3 sm:gap-4">
                {[
                  ["Problem", selectedProject.problem],
                  ["Solution", selectedProject.solution],
                  ["Impact", selectedProject.impact],
                ].map(([label, text]) => (
                  <div key={label} className="rounded-xl border border-white/10 bg-[#0E1420] p-3.5 sm:p-4">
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
            </div>

            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#172033]/95 px-4 py-3 backdrop-blur-xl sm:px-7">
              <div className="flex flex-wrap gap-2">
                <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("project_github_click", { project: selectedProject.title })} className="inline-flex items-center gap-2 rounded-lg bg-amber-300 px-3.5 py-2.5 text-xs font-semibold text-[#0E1420] transition hover:bg-amber-200">
                  <FiGithub /> GitHub
                </a>
                {selectedProject.demo && (
                  <a href={selectedProject.demo} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("project_demo_click", { project: selectedProject.title })} className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-amber-300/40 hover:text-amber-200">
                    <FiExternalLink /> {selectedProject.demoLabel || "Demo"}
                  </a>
                )}
              </div>
              <p className="text-[10px] text-slate-400">{Math.round(modalScrollProgress)}% read</p>
            </div>
          </div>
        </div>,
        document.body
      )}
      {lightboxProject && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-image-dialog-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeProjectImage();
          }}
          className="fixed inset-0 z-[100001] flex items-center justify-center bg-[#050914]/95 px-3 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[max(6rem,calc(env(safe-area-inset-top)+6.5rem))] backdrop-blur-md sm:px-6 sm:pb-6 sm:pt-28"
        >
          <h2 id="project-image-dialog-title" className="sr-only">Full-size project image: {lightboxProject.title}</h2>
          <button
            ref={projectImageCloseRef}
            type="button"
            aria-label="Close enlarged project image"
            onClick={closeProjectImage}
            className="fixed right-[max(1rem,env(safe-area-inset-right))] top-[calc(env(safe-area-inset-top)+5.25rem)] lg:top-[calc(env(safe-area-inset-top)+5.75rem)] z-[100002] inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/35 bg-[#101827] px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(0,0,0,.55)] backdrop-blur-md transition hover:border-amber-300 hover:bg-[#1C2940] hover:text-amber-100 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-amber-300"
          >
            <FiX size={22} strokeWidth={2.8} aria-hidden="true" />
            <span>Close</span>
          </button>
          <img
            src={lightboxProject.image}
            srcSet={getResponsiveImageSrcSet(lightboxProject.image)}
            sizes="100vw"
            alt={lightboxProject.imageAlt || lightboxProject.title + " project visual"}
            {...getImageDimensions(lightboxProject.image)}
            decoding="async"
            className="max-h-[calc(100dvh-8rem)] max-w-full rounded-xl object-contain shadow-2xl sm:max-h-[calc(100dvh-9rem)]"
          />
        </div>,
        document.body
      )}
    </section>
  );
}
