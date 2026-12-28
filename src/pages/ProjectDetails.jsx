import { useEffect } from "react";
import { FiArrowLeft, FiArrowRight, FiExternalLink, FiGithub, FiX } from "react-icons/fi";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import CustomCursor from "../components/common/CustomCursor";
import projects from "../data/projects";
import { getImageDimensions, getResponsiveImageSrcSet } from "../utils/responsiveImages";

function setMeta(attribute, key, value) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", value);
}

export default function ProjectDetails({ slug }) {
  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    if (!project) {
      document.title = "Project not found | Muhammad Saadawy";
      return;
    }
    const pageUrl = `https://saadawy-portfolio.vercel.app/projects/${project.slug}/`;
    const description = project.seoDescription || project.impact;
    document.title = `${project.title} | Muhammad Saadawy`;
    setMeta("name", "description", description);
    setMeta("property", "og:type", "article");
    setMeta("property", "og:title", `${project.title} | Muhammad Saadawy`);
    setMeta("property", "og:description", description);
    const socialImage = `https://saadawy-portfolio.vercel.app/images/social/${project.slug}.jpg`;
    setMeta("property", "og:image", socialImage);
    setMeta("property", "og:image:type", "image/jpeg");
    setMeta("property", "og:image:width", "1200");
    setMeta("property", "og:image:height", "630");
    setMeta("property", "og:url", pageUrl);
    setMeta("property", "og:image:alt", `${project.title} project visual`);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", `${project.title} | Muhammad Saadawy`);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", socialImage);
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "SoftwareSourceCode",
      name: project.title,
      headline: project.title,
      description,
      url: pageUrl,
      image: socialImage,
      author: { "@type": "Person", name: "Muhammad Mostafa Saadawy", url: "https://saadawy-portfolio.vercel.app/" },
      keywords: project.stack.join(", "),
      codeRepository: project.github,
      programmingLanguage: project.stack,
      isAccessibleForFree: true,
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Portfolio", item: "https://saadawy-portfolio.vercel.app/" },
          { "@type": "ListItem", position: 2, name: "Projects", item: "https://saadawy-portfolio.vercel.app/#projects" },
          { "@type": "ListItem", position: 3, name: project.title, item: pageUrl }
        ]
      },
    };
    let structuredDataElement = document.getElementById("project-structured-data");
    if (!structuredDataElement) {
      structuredDataElement = document.createElement("script");
      structuredDataElement.id = "project-structured-data";
      structuredDataElement.type = "application/ld+json";
      document.head.appendChild(structuredDataElement);
    }
    structuredDataElement.textContent = JSON.stringify(structuredData);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = pageUrl;
    return () => { document.title = "Muhammad Saadawy | Data Engineering Portfolio"; };
  }, [project]);

  if (!project) {
    return (
      <>
        <Navbar />
        <main className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-start justify-center px-5 pt-24">
          <p className="text-sm font-semibold text-amber-300">404 · PROJECT NOT FOUND</p>
          <h1 className="mt-3 text-3xl font-bold text-white">This case study is unavailable.</h1>
          <a href="/" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-amber-300 px-4 py-3 text-sm font-semibold text-[#0E1420]"><FiArrowLeft /> Back to portfolio</a>
        </main>
        <Footer />
      </>
    );
  }

  const index = projects.indexOf(project);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <a href="#project-content" className="sr-only z-[100002] rounded-lg bg-amber-300 px-4 py-2 font-semibold text-[#0E1420] focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to project details</a>
      <CustomCursor />
      <Navbar />
      <a
        href="/#projects"
        aria-label="Close full-page case study and return to projects"
        title="Close"
        className="project-page-close fixed right-[max(1rem,env(safe-area-inset-right))] top-[calc(env(safe-area-inset-top)+5.25rem)] z-[100001] inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/30 bg-[#101827]/95 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(0,0,0,.36)] backdrop-blur-md transition hover:border-amber-300 hover:bg-[#1C2940] hover:text-amber-100 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 lg:top-[calc(env(safe-area-inset-top)+5.75rem)]"
      >
        <FiX size={19} strokeWidth={2.6} aria-hidden="true" />
        <span>Close</span>
      </a>
      <main id="project-content" tabIndex={-1} className="min-w-0 px-4 pb-16 pt-28 sm:px-6">
        <article className="mx-auto max-w-5xl">
          <a href="/#projects" className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-amber-300"><FiArrowLeft /> All projects</a>
          <header className="mt-8 max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-300">{project.category}</p>
            <h1 className="mt-3 break-words text-3xl font-bold leading-tight tracking-tight text-[#E8ECF4] sm:text-4xl lg:text-5xl">{project.title}</h1>
            {project.result && <p className="mt-4 inline-flex rounded-lg border border-amber-300/25 bg-amber-300/[0.08] px-3 py-2 text-sm font-semibold text-amber-100">{project.result}</p>}
            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">{project.impact}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-amber-300 px-4 py-3 text-sm font-semibold text-[#0E1420] transition hover:bg-amber-200"><FiGithub /> Source code</a>
              {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-3 text-sm font-semibold text-white transition hover:border-amber-300/40 hover:text-amber-200"><FiExternalLink /> {project.demoLabel || "Live demo"}</a>}
              <button
                type="button"
                onClick={() => navigator.clipboard?.writeText(window.location.href)}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-amber-300/40 hover:text-amber-200"
              >
                Copy link
              </button>
            </div>
          </header>

          {project.facts?.length > 0 && (
            <section aria-label="Project metrics" className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <h2 className="sr-only">Project metrics</h2>
              {project.facts.map((fact) => (
                <article key={fact.label} className="glass-surface min-w-0 rounded-xl p-4 sm:p-5">
                  <p className="text-2xl font-semibold tabular-nums tracking-tight text-amber-200 sm:text-3xl">{fact.value}</p>
                  <h3 className="mt-2 text-xs font-semibold leading-5 text-[#E8ECF4]">{fact.label}</h3>
                  <p className="mt-1 text-[11px] leading-5 text-slate-400">{fact.note}</p>
                </article>
              ))}
            </section>
          )}

          <figure className="glass-surface mt-10 overflow-hidden rounded-2xl p-2 sm:p-3">
            <img
              src={project.image}
              srcSet={getResponsiveImageSrcSet(project.image)}
              sizes="(min-width: 1024px) 960px, calc(100vw - 2rem)"
              alt={project.imageAlt || `${project.title} project visual`}
              {...getImageDimensions(project.image)}
              loading="eager"
              decoding="async"
              className="max-h-[560px] w-full rounded-xl bg-[#0E1420] object-contain"
            />
            <figcaption className="px-2 pb-1 pt-3 text-xs text-slate-400">{project.imageCaption || "Project implementation visual"}</figcaption>
          </figure>

          <section className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              ["Problem", project.problem],
              ["Solution", project.solution],
              ["Impact", project.impact],
            ].map(([title, value]) => (
              <div key={title} className="glass-surface min-w-0 rounded-2xl p-5">
                <h2 className="text-sm font-semibold text-amber-300">{title}</h2>
                <p className="mt-3 break-words text-sm leading-7 text-slate-300">{value}</p>
              </div>
            ))}
          </section>

          {project.flow?.length > 0 && (
            <section className="glass-surface mt-5 rounded-2xl p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-[#E8ECF4]">Architecture flow</h2>
              <ol className="mt-4 flex flex-wrap items-center gap-2">
                {project.flow.map((step, stepIndex) => (
                  <li key={step} className="inline-flex max-w-full items-center gap-2 rounded-lg border border-white/10 bg-black/10 px-3 py-2 text-xs text-slate-300">
                    {stepIndex > 0 && <FiArrowRight className="shrink-0 text-amber-300" />}
                    <span className="break-words">{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {project.architectureLayers?.length > 0 && (
            <section className="glass-surface mt-5 rounded-2xl p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-[#E8ECF4]">Architecture layers</h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">A layer-by-layer view of the implemented adapters, cloud target, local development boundary, and consumer architecture.</p>
              <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {project.architectureLayers.map((layer, layerIndex) => (
                  <article key={layer.title} className="min-w-0 rounded-xl border border-white/10 bg-black/10 p-4">
                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-amber-300/25 bg-amber-300/[0.08] text-xs font-semibold tabular-nums text-amber-200">{String(layerIndex + 1).padStart(2, "0")}</span>
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-amber-200">{layer.title}</h3>
                        <p className="mt-1 text-xs leading-5 text-slate-400">{layer.summary}</p>
                      </div>
                    </div>
                    <ul className="mt-3 space-y-2">
                      {layer.details.map((detail) => (
                        <li key={detail} className="flex gap-2 text-xs leading-6 text-slate-300">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300/80" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          )}

          {(project.dataProducts?.length || project.qualityGates?.length || project.modelStatus) && (
            <section className="glass-surface mt-5 rounded-2xl p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-[#E8ECF4]">Data products & engineering controls</h2>
              {project.dataProducts?.length > 0 && (
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {project.dataProducts.map((item) => (
                    <article key={item.title} className="min-w-0 rounded-xl border border-white/10 bg-black/10 p-4">
                      <h3 className="text-sm font-semibold text-amber-200">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-300">{item.detail}</p>
                    </article>
                  ))}
                </div>
              )}
              {project.qualityGates?.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-amber-200">Quality, lineage & publication gates</h3>
                  <ul className="mt-3 grid gap-2 md:grid-cols-2">
                    {project.qualityGates.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-7 text-slate-300">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {project.modelStatus && (
                <p className="mt-5 rounded-xl border border-amber-300/20 bg-amber-300/[0.05] p-4 text-sm leading-7 text-slate-300">
                  <strong className="text-amber-200">ML release boundary: </strong>{project.modelStatus}
                </p>
              )}
            </section>
          )}
          <section className="mt-5 grid gap-5 lg:grid-cols-2">
            <div className="glass-surface min-w-0 rounded-2xl p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-[#E8ECF4]">Engineering challenges</h2>
              <ul className="mt-4 space-y-3">
                {(project.challenges || []).map((item) => <li key={item} className="flex gap-3 text-sm leading-7 text-slate-300"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" /><span>{item}</span></li>)}
              </ul>
            </div>
            <div className="glass-surface min-w-0 rounded-2xl p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-[#E8ECF4]">Dataset & implementation references</h2>
              {!project.architectureLayers?.length && <p className="mt-4 text-sm leading-7 text-slate-300">{project.architecture}</p>}
              <p className={`${project.architectureLayers?.length ? "mt-4" : "mt-3"} text-sm leading-7 text-slate-400`}>{project.dataset}</p>
              {(project.erdImage || project.erdSource || project.sourceAudit) && <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold">{project.erdImage && <a href={project.erdImage} target="_blank" rel="noopener noreferrer" className="text-amber-300 hover:text-amber-200">Operational OLTP ERD (PNG)</a>}{project.erdSource && <a href={project.erdSource} target="_blank" rel="noopener noreferrer" className="text-amber-300 hover:text-amber-200">Editable draw.io source</a>}{project.sourceAudit && <a href={project.sourceAudit} target="_blank" rel="noopener noreferrer" className="text-amber-300 hover:text-amber-200">Data-source audit</a>}</div>}
              {project.operationalNote && <p className="mt-3 rounded-lg border border-amber-300/20 bg-amber-300/[0.06] p-3 text-xs leading-6 text-slate-300">{project.operationalNote}</p>}
            </div>
          </section>

          <section className="glass-surface mt-5 rounded-2xl p-5 sm:p-6">
            <h2 className="text-lg font-semibold text-[#E8ECF4]">Highlights and technology stack</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {(project.highlights || []).map((item) => <li key={item} className="flex gap-2 text-sm leading-6 text-slate-300"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" /><span>{item}</span></li>)}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((item) => <span key={item} className="rounded-lg border border-white/10 bg-black/10 px-3 py-2 font-mono text-xs text-slate-300">{item}</span>)}
            </div>
            {project.learned && <p className="mt-5 border-t border-white/10 pt-5 text-sm leading-7 text-slate-400"><strong className="text-amber-200">What I learned: </strong>{project.learned}</p>}
          </section>

          <nav aria-label="Other project case studies" className="mt-8 grid gap-3 sm:grid-cols-2">
            <a href={`/projects/${previous.slug}/`} className="glass-surface rounded-xl p-4 transition hover:border-amber-300/40">
              <span className="text-xs text-slate-400">Previous case study</span>
              <span className="mt-1 block text-sm font-semibold text-[#E8ECF4]">{previous.shortTitle || previous.title}</span>
            </a>
            <a href={`/projects/${next.slug}/`} className="glass-surface rounded-xl p-4 text-right transition hover:border-amber-300/40">
              <span className="text-xs text-slate-400">Next case study</span>
              <span className="mt-1 block text-sm font-semibold text-[#E8ECF4]">{next.shortTitle || next.title}</span>
            </a>
          </nav>
        </article>
      </main>
      <Footer />
    </>
  );
}
