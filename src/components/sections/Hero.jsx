import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import profile from "../../assets/profile.webp";
import Container from "../common/Container";
import Button from "../common/Button";
import { trackEvent } from "../../utils/analytics";

const pipeline = [
  {
    label: "Sources",
    title: "Three source feeds",
    detail: "OpenAQ observations, Open-Meteo Air Quality, and Open-Meteo Weather enter through source-specific ingestion and validation.",
  },
  {
    label: "Kafka",
    title: "Event transport",
    detail: "Kafka is used in the local development pipeline for validated ingestion events; Azure Event Hubs is the documented cloud target.",
  },
  {
    label: "Spark",
    title: "Distributed processing",
    detail: "Spark transforms raw records, preserves event time and source lineage, and prepares dimensional warehouse outputs.",
  },
  {
    label: "Delta",
    title: "Lakehouse layers",
    detail: "Bronze, Silver, and Gold separate raw records, dimensional data, and downstream analytics products. Delta Lake belongs to the cloud target design.",
  },
  {
    label: "Dashboard",
    title: "Analytics products",
    detail: "Streamlit presents published snapshots and operational views; the dashboard does not imply that the cloud ingestion target is currently running.",
  },
];

export default function Hero() {
  const resumeUrl = `${import.meta.env.BASE_URL}cv.pdf`;
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[calc(100svh-4.25rem)] items-center overflow-hidden px-4 pb-12 pt-24 sm:px-6 lg:pt-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(242,184,75,0.07),transparent_34rem)]" />
      <Container className="relative z-10">
        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="min-w-0"
          >
            <div className="mb-5 flex items-center gap-3 lg:hidden">
              <img
                src={profile}
                alt="Muhammad Saadawy"
                className="h-14 w-14 rounded-2xl border border-amber-300/20 object-cover"
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-amber-300">Data Engineering</p>
                <p className="mt-0.5 text-xs text-slate-400">Minia National University · Egypt</p>
              </div>
            </div>

            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-amber-300">
              DATA ENGINEERING PORTFOLIO
            </p>
            <h1
              id="hero-title"
              className="max-w-3xl text-[2.65rem] font-semibold leading-[1.04] tracking-[-0.045em] text-[#E8ECF4] sm:text-6xl xl:text-[4.25rem]"
            >
              Muhammad <span className="text-amber-300">Saadawy</span>
            </h1>
            <h2 className="mt-5 max-w-2xl text-xl font-medium leading-snug text-slate-200 sm:text-2xl">
              Data engineer building batch and streaming pipelines.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              I turn raw data into reliable, analytics-ready tables with Python, SQL, Spark, Kafka and Airflow. B.Sc. student in Computers and Artificial Intelligence at Minia National University, Egypt.
            </p>

            <p className="mt-4 text-xs leading-5 text-amber-200/90 sm:text-sm">
              Open to data engineering internships and junior roles · Cairo · Hybrid · Remote
            </p>

            <div className="mt-7 rounded-2xl border border-white/10 bg-[#172033] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-slate-300">
                  AN AIR-QUALITY DATA PIPELINE
                </p>
                <span className="font-mono text-[10px] text-slate-500">EAQI</span>
              </div>
              <ol className="mt-3 grid grid-cols-5 gap-1.5" aria-label="Interactive data pipeline stages">
                {pipeline.map((step, index) => (
                  <li key={step.label} className="min-w-0">
                    <button
                      type="button"
                      aria-pressed={activeStage === index}
                      onClick={() => setActiveStage(index)}
                      className={`flex min-h-10 w-full items-center justify-center rounded-lg border px-1.5 py-2 text-[10px] font-semibold transition sm:text-xs ${activeStage === index ? "border-amber-300/60 bg-amber-300 text-[#0E1420]" : "border-white/10 bg-[#0E1420] text-slate-300 hover:border-amber-300/30"}`}
                    >
                      {step.label}
                    </button>
                    {index < pipeline.length - 1 && (
                      <span aria-hidden="true" className="sr-only">Next: {pipeline[index + 1].label}</span>
                    )}
                  </li>
                ))}
              </ol>
              <div className="mt-3 min-h-[54px] border-t border-white/10 pt-3" aria-live="polite">
                <p className="text-xs font-semibold text-[#E8ECF4]">{pipeline[activeStage].title}</p>
                <p className="mt-1 text-xs leading-5 text-slate-400">{pipeline[activeStage].detail}</p>
              </div>
              <a
                href="#air-quality"
                onClick={() => trackEvent("hero_pipeline_project_click")}
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200"
              >
                Explore the project <FiArrowRight />
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button
                onClick={() => {
                  trackEvent("hero_view_projects");
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                View projects <FiArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                href={resumeUrl}
                download
                onTrack={() => trackEvent("resume_download", { source: "hero" })}
              >
                <FiDownload className="mr-2 h-4 w-4" />
                Download CV
              </Button>
              <div className="ml-1 flex items-center gap-4 text-lg text-slate-400">
                <a href="https://github.com/Saadawy-AI" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" onClick={() => trackEvent("social_click", { platform: "github", source: "hero" })} className="transition hover:text-amber-300"><FaGithub /></a>
                <a href="https://www.linkedin.com/in/muhammad-saadawy/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" onClick={() => trackEvent("social_click", { platform: "linkedin", source: "hero" })} className="transition hover:text-amber-300"><FaLinkedin /></a>
                <a href="mailto:elsameenm@gmail.com" aria-label="Send email" onClick={() => trackEvent("contact_click", { source: "hero_email_icon" })} className="transition hover:text-amber-300"><MdEmail /></a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="hidden justify-center lg:flex"
          >
            <div className="relative w-full max-w-[380px] rounded-[2rem] border border-white/10 bg-[#172033] p-3">
              <img
                src={profile}
                alt="Muhammad Saadawy portrait"
                loading="eager"
                fetchPriority="high"
                className="aspect-[4/5] w-full rounded-[1.5rem] object-cover"
              />
              <div className="mt-3 flex items-center justify-between px-2 pb-1">
                <div>
                  <p className="text-sm font-semibold text-[#E8ECF4]">Muhammad Saadawy</p>
                  <p className="mt-0.5 text-xs text-slate-400">Data Engineering</p>
                </div>
                <span className="h-2 w-2 rounded-full bg-amber-300" aria-label="Open to opportunities" />
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
