import { lazy, Suspense, useEffect, useRef, useState } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import SectionWrapper from "./components/common/SectionWrapper";
import CustomCursor from "./components/common/CustomCursor";
import { ThemeProvider } from "./components/common/ThemeProvider";
import ProjectDetails from "./pages/ProjectDetails";
import projects from "./data/projects";

const eagerProjectsOnDesktop = typeof window !== "undefined"
  && window.matchMedia("(min-width: 1024px) and (min-height: 900px)").matches;
const eagerProjectsModule = eagerProjectsOnDesktop
  ? import("./components/sections/Projects")
  : null;
const Projects = lazy(() => eagerProjectsModule || import("./components/sections/Projects"));
const Experience = lazy(() => import("./components/sections/Experience"));
const Skills = lazy(() => import("./components/sections/Skills"));
const About = lazy(() => import("./components/sections/About"));
const Certifications = lazy(() => import("./components/sections/Certifications"));
const Contact = lazy(() => import("./components/sections/Contact"));
const ChatBot = lazy(() => import("./components/chatbot/ChatBot"));

function SectionFallback() {
  return (
    <div role="status" aria-live="polite" aria-label="Loading section" className="mx-auto my-8 min-h-40 max-w-6xl px-4">
      <div className="skeleton-line mb-4 h-3 w-28 rounded-full" />
      <div className="skeleton-line mb-3 h-8 max-w-md rounded-lg" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="skeleton-card h-28 rounded-2xl" />
        <div className="skeleton-card h-28 rounded-2xl" />
        <div className="skeleton-card h-28 rounded-2xl" />
      </div>
    </div>
  );
}

function DeferredSection({ children, sectionId, eager = false, reserveSpace = false }) {
  const sectionRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(
    () => eager || (typeof window !== "undefined" && !("IntersectionObserver" in window))
  );

  useEffect(() => {
    const node = sectionRef.current;
    if (shouldLoad || !node || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setShouldLoad(true);
        observer.disconnect();
      }
    }, { rootMargin: "480px 0px" });

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <SectionWrapper id={sectionId}>
      <div
        ref={sectionRef}
        aria-busy={!shouldLoad}
        className={reserveSpace ? "min-h-[1772px] xl:min-h-[1694px]" : undefined}
      >
        {shouldLoad ? <Suspense fallback={<SectionFallback />}>{children}</Suspense> : <SectionFallback />}
      </div>
    </SectionWrapper>
  );
}

function PortfolioHome() {
  const [projectHashRequested, setProjectHashRequested] = useState(false);

  useEffect(() => {
    const loadProjectsForHash = () => {
      const matchesProject = projects.some(
        (project) => `#${project.anchor || project.slug}` === window.location.hash
      );
      if (matchesProject) setProjectHashRequested(true);
    };
    loadProjectsForHash();
    window.addEventListener("hashchange", loadProjectsForHash);
    return () => window.removeEventListener("hashchange", loadProjectsForHash);
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-[100002] rounded-lg bg-amber-300 px-4 py-2 font-semibold text-[#0E1420] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <CustomCursor />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="relative min-w-0">
        <Hero />
        <DeferredSection key={eagerProjectsOnDesktop || projectHashRequested ? "eager-projects" : "deferred-projects"} sectionId="projects" eager={eagerProjectsOnDesktop || projectHashRequested} reserveSpace={eagerProjectsOnDesktop}><Projects /></DeferredSection>
        <DeferredSection sectionId="experience"><Experience /></DeferredSection>
        <DeferredSection sectionId="skills"><Skills /></DeferredSection>
        <DeferredSection sectionId="about"><About /></DeferredSection>
        <DeferredSection sectionId="certifications"><Certifications /></DeferredSection>
        <DeferredSection sectionId="contact"><Contact /></DeferredSection>
      </main>
      <Footer />
      <Suspense fallback={null}><ChatBot /></Suspense>
    </>
  );
}

function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-start justify-center px-5 pt-24">
        <p className="text-sm font-semibold text-amber-300">404 · PAGE NOT FOUND</p>
        <h1 className="mt-3 text-3xl font-bold text-white">This page is unavailable.</h1>
        <a href="/" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-amber-300 px-4 py-3 text-sm font-semibold text-[#0E1420]">Back to portfolio</a>
      </main>
      <Footer />
    </>
  );
}

function RoutedContent() {
  const pathname = window.location.pathname;
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (match) return <ProjectDetails slug={decodeURIComponent(match[1])} />;
  if (pathname === "/" || pathname === "/index.html") return <PortfolioHome />;
  return <NotFound />;
}

export default function App() {
  return (
    <ThemeProvider>
      <RoutedContent />
    </ThemeProvider>
  );
}
