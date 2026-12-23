import { lazy, Suspense } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import AvailableFor from "./components/sections/AvailableFor";
import ScrollProgress from "./components/common/ScrollProgress";
import SectionWrapper from "./components/common/SectionWrapper";

const About = lazy(() => import("./components/sections/About"));
const Skills = lazy(() => import("./components/sections/Skills"));
const Experience = lazy(() => import("./components/sections/Experience"));
const Projects = lazy(() => import("./components/sections/Projects"));
const Certifications = lazy(() => import("./components/sections/Certifications"));
const Contact = lazy(() => import("./components/sections/Contact"));
const ChatBot = lazy(() => import("./components/chatbot/ChatBot"));

function SectionFallback() {
  return <div aria-hidden="true" className="min-h-56" />;
}

function DeferredSection({ children }) {
  return (
    <SectionWrapper>
      <Suspense fallback={<SectionFallback />}>{children}</Suspense>
    </SectionWrapper>
  );
}

export default function App() {
  return (
    <>
      <ScrollProgress />
      <a
        href="#main-content"
        className="sr-only z-[100002] rounded-lg bg-cyan-400 px-4 py-2 font-semibold text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <Navbar />

      <main id="main-content" className="relative">
        <Hero />
        <AvailableFor />

        <DeferredSection>
          <About />
        </DeferredSection>

        <DeferredSection>
          <Skills />
        </DeferredSection>

        <DeferredSection>
          <Projects />
        </DeferredSection>

        <DeferredSection>
          <Experience />
        </DeferredSection>

        <DeferredSection>
          <Certifications />
        </DeferredSection>

        <DeferredSection>
          <Contact />
        </DeferredSection>
      </main>

      <Footer />
      <Suspense fallback={null}>
        <ChatBot />
      </Suspense>
    </>
  );
}
