import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import { trackEvent } from "../../utils/analytics";

const pipeline = [
  { name: "Sources", detail: "Three implemented adapters with distinct roles: optional OpenAQ station/sensor measurements, Open-Meteo CAMS Global air-quality model output, and Open-Meteo Best Match gridded weather forecasts." },
  { name: "Kafka", detail: "A message-broker boundary for local development and cloud-compatible ingestion. The production target uses Azure Event Hubs with the Kafka protocol." },
  { name: "Spark", detail: "PySpark transformations validate, standardize, and shape observations before publishing governed dimensional data." },
  { name: "Delta", detail: "Bronze, Silver, and Gold layers separate raw history, the dimensional warehouse, and consumer-ready outputs." },
  { name: "Dashboard", detail: "Streamlit presents versioned analytics snapshots. A separate local six-tab Operations Center reads PostgreSQL OLTP for service telemetry, historical alert records, notifications, and audit. Research forecasts remain separate from approved operational products." },
];

export default function Hero() {
  const resumeUrl = `${import.meta.env.BASE_URL}cv.pdf`;
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section id="top" aria-labelledby="hero-title" className="relative min-w-0 overflow-hidden px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:pb-10 lg:pt-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_18%,rgba(242,184,75,0.09),transparent_34rem)]" />
      <div className="relative mx-auto grid w-full min-w-0 grid-cols-1 max-w-6xl items-center gap-9 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div className="hero-enter hero-enter-left w-full min-w-0">
          <p className="mb-4 text-xs font-semibold tracking-[0.12em] text-amber-300 sm:text-sm">DATA ENGINEERING · BIG DATA</p>
          <h1 id="hero-title" className="w-full max-w-full whitespace-normal break-words text-[clamp(1.85rem,7vw,3.65rem)] font-bold leading-[1.08] tracking-tight text-white">
            <span className="block sm:inline">Muhammad</span>{" "}<span className="block sm:inline">Saadawy</span>
          </h1>
          <h2 className="mt-4 w-full max-w-[25ch] whitespace-normal break-words text-lg font-semibold leading-snug text-gray-200 sm:text-xl lg:text-2xl">
            Building reliable batch and streaming data platforms.
          </h2>
          <p className="mt-5 w-full max-w-2xl whitespace-normal break-words text-sm leading-7 text-gray-300 sm:text-base">
            I turn raw data into reliable, analytics-ready tables with Python, SQL, Spark, Kafka and Airflow. B.Sc. student in Computers and Artificial Intelligence at Minia National University, Egypt.
          </p>
          <div className="mt-5 flex flex-wrap gap-2" aria-label="Availability">
            <span className="rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-3 py-1.5 text-xs font-semibold text-cyan-200">Open to internships</span>
            <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300">Minya</span>
            <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300">Hybrid / Remote</span>
          </div>

          <div className="mt-7 flex min-w-0 flex-wrap gap-3">
            <a href="#projects" onClick={() => trackEvent("hero_view_projects")} className="inline-flex items-center gap-2 rounded-lg bg-amber-300 px-4 py-3 text-sm font-semibold text-[#101827] transition hover:bg-amber-200 sm:px-5">
              View projects <FiArrowRight aria-hidden="true" />
            </a>
            <a href={resumeUrl} download onClick={() => trackEvent("resume_download", { source: "hero" })} className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-3 text-sm font-semibold text-gray-100 transition hover:border-amber-300/50 hover:text-amber-200 sm:px-5">
              <FiDownload aria-hidden="true" /> Download CV
            </a>
          </div>

          <div className="mt-7 flex items-center gap-4 text-gray-400">
            <a href="https://github.com/Saadawy-AI" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="transition hover:text-amber-300"><FaGithub size={19} /></a>
            <a href="https://www.linkedin.com/in/muhammad-saadawy" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="transition hover:text-amber-300"><FaLinkedin size={19} /></a>
            <a href="mailto:elsameenm@gmail.com" aria-label="Email Muhammad" className="transition hover:text-amber-300"><MdEmail size={20} /></a>
          </div>
        </div>

        <div className="hero-enter hero-enter-right grid min-w-0 w-full gap-4 sm:gap-5">
          <div className="mx-auto w-full max-w-[min(100%,280px)] overflow-hidden rounded-2xl border border-white/10 bg-[#172033] shadow-[0_22px_60px_rgba(2,8,23,.18)] lg:max-w-[260px]">
            <img
              src="/images/profile-nti-560.webp"
              srcSet="/images/profile-nti-360.webp 360w, /images/profile-nti-560.webp 560w, /images/profile-nti-1120.webp 1120w"
              sizes="280px"
              alt="Muhammad Mostafa Saadawy standing in front of the National Telecommunication Institute"
              width="560"
              height="840"
              className="aspect-[2/3] w-full object-cover"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="glass-surface min-w-0 rounded-2xl p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-300">Air Quality pipeline</p>
              <span className="shrink-0 font-mono text-[10px] text-gray-500">EAQI / FLOW</span>
            </div>
            <ol className="mt-4 grid grid-cols-5 gap-1.5" aria-label="Interactive air quality platform pipeline">
              {pipeline.map((stage, index) => (
                <li key={stage.name} className="min-w-0">
                  <button type="button" aria-pressed={activeStage === index} onClick={() => setActiveStage(index)} className={`w-full min-w-0 break-words rounded-md border px-1 py-2 text-[9px] font-semibold transition sm:text-xs ${activeStage === index ? "border-amber-300/70 bg-amber-300/10 text-amber-100" : "border-white/10 text-gray-400 hover:border-white/30"}`}>
                    {stage.name}
                  </button>
                </li>
              ))}
            </ol>
            <p className="mt-4 min-h-[4.5rem] break-words text-xs leading-6 text-gray-300" aria-live="polite">{pipeline[activeStage].detail}</p>
            <a href="#air-quality" className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-amber-300 hover:text-amber-200">
              Explore the project <FiArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
