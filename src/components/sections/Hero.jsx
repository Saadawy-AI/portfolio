import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import profile from "../../assets/profile.webp";
import { trackEvent } from "../../utils/analytics";

const pipeline = [
  {
    name: "Sources",
    detail: "OpenAQ station observations and Open-Meteo air-quality and weather feeds, each normalized with source identity and event-time context.",
  },
  {
    name: "Kafka",
    detail: "A message-broker boundary for local development and cloud-compatible ingestion. The production target uses Azure Event Hubs with the Kafka protocol.",
  },
  {
    name: "Spark",
    detail: "PySpark transformations validate, standardize, and shape observations before publishing governed dimensional data.",
  },
  {
    name: "Delta",
    detail: "Bronze, Silver, and Gold layers separate raw history, the dimensional warehouse, and consumer-ready outputs.",
  },
  {
    name: "Dashboard",
    detail: "Streamlit presents versioned analytics snapshots. Research forecasts are kept separate from approved operational data products.",
  },
];

export default function Hero() {
  const resumeUrl = `${import.meta.env.BASE_URL}cv.pdf`;
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden px-5 pb-14 pt-28 sm:px-6 lg:min-h-[88vh] lg:pt-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_18%,rgba(242,184,75,0.08),transparent_34rem)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <p className="mb-4 text-sm font-semibold text-cyan-300">Data Engineering · Big Data</p>
          <h1 id="hero-title" className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Muhammad Saadawy
          </h1>
          <h2 className="mt-5 max-w-2xl text-xl font-semibold leading-snug text-gray-200 sm:text-2xl">
            Data engineer building batch and streaming pipelines.
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
            I turn raw data into reliable, analytics-ready tables with Python, SQL, Spark, Kafka and Airflow. B.Sc. student in Computers and Artificial Intelligence at Minia National University, Egypt.
          </p>
          <p className="mt-4 text-sm text-cyan-200">
            Open to data engineering internships and junior roles · Cairo · Hybrid · Remote
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" onClick={() => trackEvent("hero_view_projects")} className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-5 py-3 text-sm font-semibold text-[#101827] transition hover:bg-cyan-300">
              View projects <FiArrowRight aria-hidden="true" />
            </a>
            <a href={resumeUrl} download onClick={() => trackEvent("resume_download", { source: "hero" })} className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-gray-100 transition hover:border-cyan-300/50 hover:text-cyan-200">
              <FiDownload aria-hidden="true" /> Download CV
            </a>
          </div>

          <div className="mt-7 flex items-center gap-4 text-gray-400">
            <a href="https://github.com/Saadawy-AI" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="transition hover:text-cyan-200"><FaGithub size={19} /></a>
            <a href="https://www.linkedin.com/in/muhammad-saadawy/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="transition hover:text-cyan-200"><FaLinkedin size={19} /></a>
            <a href="mailto:elsameenm@gmail.com" aria-label="Email Muhammad" className="transition hover:text-cyan-200"><MdEmail size={20} /></a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.08 }} className="grid gap-5">
          <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-2xl border border-white/10 bg-[#172033] lg:max-w-[260px]">
            <img src={profile} alt="Muhammad Mostafa Saadawy" className="aspect-[4/5] w-full object-cover" fetchPriority="high" />
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#172033] p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-300">Air Quality pipeline</p>
              <span className="font-mono text-[10px] text-gray-500">EAQI / FLOW</span>
            </div>
            <ol className="mt-4 grid grid-cols-5 gap-1.5" aria-label="Interactive air quality platform pipeline">
              {pipeline.map((stage, index) => (
                <li key={stage.name}>
                  <button type="button" aria-pressed={activeStage === index} onClick={() => setActiveStage(index)} className={`w-full rounded-md border px-1 py-2 text-[10px] font-semibold transition sm:text-xs ${activeStage === index ? "border-cyan-300/70 bg-cyan-300/10 text-cyan-100" : "border-white/10 text-gray-400 hover:border-white/30"}`}>
                    {stage.name}
                  </button>
                </li>
              ))}
            </ol>
            <p className="mt-4 min-h-[4.5rem] text-xs leading-6 text-gray-300" aria-live="polite">{pipeline[activeStage].detail}</p>
            <a href="#egypt-air-quality-intelligence-platform" className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-cyan-200 hover:text-cyan-100">
              Explore the project <FiArrowRight aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
