import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Hero from "./components/sections/Hero";
import AvailableFor from "./components/sections/AvailableFor";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import Certifications from "./components/sections/Certifications";
import Contact from "./components/sections/Contact";
import ChatBot from "./components/chatbot/ChatBot";

import SectionWrapper from "./components/common/SectionWrapper";
import ScrollProgress from "./components/common/ScrollProgress";

export default function App() {
  return (
    <>
      <ScrollProgress />
      <a href="#main-content" className="sr-only z-[100002] rounded-lg bg-cyan-400 px-4 py-2 font-semibold text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to main content</a>\n      <Navbar />

      <main id="main-content" className="relative">
        <Hero />
        <AvailableFor />

        <SectionWrapper>
          <About />
        </SectionWrapper>

        <SectionWrapper>
          <Skills />
        </SectionWrapper>

        <SectionWrapper>
          <Projects />
        </SectionWrapper>

        <SectionWrapper>
          <Experience />
        </SectionWrapper>

        <SectionWrapper>
          <Certifications />
        </SectionWrapper>

        <SectionWrapper>
          <Contact />
        </SectionWrapper>
      </main>

      <Footer />
      <ChatBot />
    </>
  );
}
