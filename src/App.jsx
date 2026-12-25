import { lazy, Suspense } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import SectionWrapper from "./components/common/SectionWrapper";
import CustomCursor from "./components/common/CustomCursor";
import { ThemeProvider } from "./components/common/ThemeProvider";
import ProjectDetails from "./pages/ProjectDetails";

const Projects = lazy(() => import("./components/sections/Projects"));
const Experience = lazy(() => import("./components/sections/Experience"));
const Skills = lazy(() => import("./components/sections/Skills"));
const About = lazy(() => import("./components/sections/About"));
const Certifications = lazy(() => import("./components/sections/Certifications"));
const Contact = lazy(() => import("./components/sections/Contact"));
const ChatBot = lazy(() => import("./components/chatbot/ChatBot"));

function SectionFallback() {
  return (
    <div className="mx-auto my-8 min-h-40 max-w-6xl px-4" aria-label="Loading section">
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

function DeferredSection({ children }) {
  return (
    <SectionWrapper>
      <Suspense fallback={<SectionFallback />}>{children}</Suspense>
    </SectionWrapper>
  );
}

function PortfolioHome() {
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
      <main id="main-content" className="relative min-w-0">
        <Hero />
        <DeferredSection><Projects /></DeferredSection>
        <DeferredSection><Experience /></DeferredSection>
        <DeferredSection><Skills /></DeferredSection>
        <DeferredSection><About /></DeferredSection>
        <DeferredSection><Certifications /></DeferredSection>
        <DeferredSection><Contact /></DeferredSection>
      </main>
      <Footer />
      <Suspense fallback={null}><ChatBot /></Suspense>
    </>
  );
}

function RoutedContent() {
  const match = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (match) return <ProjectDetails slug={decodeURIComponent(match[1])} />;
  return <PortfolioHome />;
}

export default function App() {
  return (
    <ThemeProvider>
      <RoutedContent />
    </ThemeProvider>
  );
}
