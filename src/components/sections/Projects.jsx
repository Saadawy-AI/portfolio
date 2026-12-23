import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowRight, FiExternalLink, FiGithub, FiX } from "react-icons/fi";
import { trackEvent } from "../../utils/analytics";

import ikea from "../../assets/ikea.webp";
import smartcity from "../../assets/smartcity.webp";
import road from "../../assets/road.webp";

const projects = [
  {
      title: "Egypt Air Quality Intelligence Platform",
      category: "End-to-End Data Engineering & Cloud Lakehouse",
      image: "https://raw.githubusercontent.com/Saadawy-AI/Egypt-Air-Quality-Intelligence-Platform/main/docs/assets/screenshots/00_System_Architecture.jpg",
      problem:
        "Egyptian air-quality and weather data arrives from multiple providers with different schemas, timestamps, geographic coverage, and measurement semantics. The platform needs a traceable pipeline that can publish useful products without mixing station observations, provider AQI, and research model outputs.",
      solution:
        "Built a source-to-consumption platform around Python ingestion and validation, Kafka-compatible event transport, an ADLS Gen2 medallion lakehouse, PySpark and Azure Databricks processing, Airflow orchestration, and Streamlit products. Operational telemetry, notifications, and audit records are kept in a separate PostgreSQL OLTP boundary.",
      impact:
        "Established a governed data platform for Egypt's 27 governorates, with source lineage, data-quality and publication gates, dimensional analytics, and explicit separation between operational monitoring, published analytics, and research-only ML.",
      architecture:
        "OpenAQ + Open-Meteo Air Quality / Weather -> Python ingestion, normalization & validation -> Azure Event Hubs (Kafka protocol; local Kafka for development) -> ADLS Gen2 Bronze -> Azure Databricks / PySpark + Delta Lake -> Silver dimensional warehouse -> Gold Analytics and gated ML outputs -> Streamlit. Airflow orchestrates workflows; PostgreSQL stores operational OLTP separately.",
      dataset:
        "Core feeds: OpenAQ station observations, Open-Meteo Air Quality, and Open-Meteo Weather. The data model preserves source identity, sensor and event-time lineage, multiple readings within an hour, and Africa/Cairo reporting context. CAMS historical and research data is handled as a separately qualified dataset.",
      challenges: [
        "Preserving source, sensor, and batch lineage while preventing duplicate or conflicting records from collapsing into one hourly row.",
        "Designing Silver dimensional facts that retain multiple OpenAQ readings in the same hour and keep provider/model outputs separate from physical observations.",
        "Maintaining a strict boundary between the analytical lakehouse and PostgreSQL operational OLTP services.",
        "Adding freshness, completeness, validation, and release gates so stale snapshots or research forecasts are not presented as approved operational products.",
      ],
      learned:
        "How to design cloud-ready lakehouse platforms with reliable ingestion, event-time governance, dimensional modeling, orchestration, independent consumer products, and explicit ML release controls.",
      stack: [
        "Python",
        "Apache Kafka",
        "Azure Event Hubs",
        "Apache Airflow",
        "Azure Databricks",
        "Apache Spark",
        "PySpark",
        "ADLS Gen2",
        "Delta Lake",
        "PostgreSQL",
        "Docker",
        "Streamlit",
        "Pytest",
      ],
      github: "https://github.com/Saadawy-AI/Egypt-Air-Quality-Intelligence-Platform",
      demo: "https://egypt-air-quality-intelligence-platform-kzg4nyxhvzpkcgmgjqpzvg.streamlit.app/",
    },
  {
      title: "Big Data Project — Distributed Kubernetes Cluster for NYC FHVHV Trip Duration Prediction",
      category: "Big Data & Distributed Data Engineering",
      image:
        "https://raw.githubusercontent.com/Saadawy-AI/fhvhv-distributed-data-cluster/main/Project%20Architecture.jpg",
      problem:
        "A distributed Big Data platform was needed to handle the full lifecycle of NYC FHVHV trip data across multiple physical machines instead of a single local environment.",
      solution:
        "Built a 4-device Kubernetes (K3s) cluster connected through a private Tailscale mesh network, then deployed Spark, MinIO, Airflow, Kafka, PostgreSQL, JupyterLab, and Streamlit as one integrated platform.",
      impact:
        "Created a working end-to-end data platform that distributed processing across 3 Spark worker nodes and enabled ML-driven trip duration prediction with analytics dashboards.",
      architecture:
        "NYC TLC Data -> MinIO Bronze -> Spark transformation -> MinIO Silver -> ML / analytics -> MinIO Gold -> Streamlit dashboard, orchestrated by Airflow.",
      dataset:
        "NYC TLC FHVHV trip dataset processed in distributed stages with MinIO as the data lake and Spark as the compute engine.",
      challenges: [
        "Connecting four separate physical machines into one private Kubernetes cluster.",
        "Distributing Spark workloads across 3 worker nodes with 32 CPU cores and ~20 GiB RAM in total.",
        "Coordinating ingestion, orchestration, storage, and analytics across multiple services.",
      ],
      learned:
        "How to design and operate a real distributed Big Data platform where infrastructure, orchestration, and machine learning all work together as a single system.",
      stack: [
        "Kubernetes",
        "K3s",
        "Spark",
        "MinIO",
        "Airflow",
        "Kafka",
        "PySpark",
        "PostgreSQL",
        "JupyterLab",
        "Streamlit",
      ],
      github: "https://github.com/Saadawy-AI/fhvhv-distributed-data-cluster",
      demo: "https://fhvhv-distributed-data-cluster.streamlit.app/",
    },
  {
      title: "IKEA Shopping Analytics Platform",
      category: "Data Engineering & Analytics",
      image: ikea,
      problem:
        "An e-commerce admin workflow needed a cleaner way to move transactional sales data into analytics and forecasting.",
      solution:
        "Built a Java Swing and SQL Server OLTP layer, then designed ETL jobs, a star-schema warehouse, XGBoost forecasting, and a Streamlit analytics dashboard.",
      impact:
        "Delivered a complete OLTP to warehouse to forecasting flow with a deployed dashboard for business-style analysis.",
      architecture:
        "Java Swing App -> SQL Server -> Python ETL -> SQLite star schema -> XGBoost forecasting -> Streamlit dashboard.",
      dataset:
        "Operational SQL Server data extended with reproducible synthetic historical sales because the original demo database was too small for time-series training.",
      challenges: [
        "Keeping the operational Java app separate from the analytics layer.",
        "Designing a star schema from transactional order data.",
        "Using time-based features, lag values, and rolling means for forecasting.",
      ],
      learned:
        "How to connect OLTP systems to analytics and ML workflows without changing the original application code.",
      stack: ["Java", "SQL Server", "Python", "ETL", "XGBoost", "Streamlit"],
      github: "https://github.com/Saadawy-AI/Ikea-Shopping-Data-ML-Platform",
      demo: "https://saadawy-ai-ikea-shopping-dashboardapp-kpdswe.streamlit.app/",
    },
  {
      title: "Smart City Real-Time Pipeline",
      category: "Streaming Data Engineering",
      image: smartcity,
      problem:
        "Smart city sensor events need continuous ingestion, transformation, and storage without waiting for batch windows.",
      solution:
        "Simulated IoT producers, streamed 5 Kafka topics into Spark Structured Streaming, orchestrated services with Docker, and wrote curated Parquet outputs.",
      impact:
        "Created a distributed real-time architecture with checkpointing and scalable storage patterns.",
      architecture:
        "Python IoT simulation -> Kafka topics -> Spark Structured Streaming -> checkpointed Parquet storage.",
      dataset:
        "Simulated smart city events covering vehicle movement, GPS, traffic cameras, weather readings, and emergency alerts.",
      challenges: [
        "Processing five independent Kafka topics at the same time.",
        "Defining schemas for JSON streams before writing reliable outputs.",
        "Managing Docker services for Kafka, Zookeeper, Spark master, and workers.",
      ],
      learned:
        "How streaming platforms separate ingestion, processing, and storage in real-time data systems.",
      stack: ["Kafka", "Spark", "Docker", "Python", "Parquet", "Streaming"],
      github: "https://github.com/Saadawy-AI/SmartCity",
    },
  {
      title: "Road Collisions Prediction",
      category: "Machine Learning",
      image: road,
      problem:
        "Road collision severity is hard to estimate from messy, imbalanced real-world accident data.",
      solution:
        "Built a full ML pipeline with cleaning, EDA, feature engineering, CatBoost training, evaluation, and Streamlit deployment.",
      impact:
        "Achieved 92.6% accuracy and packaged the model into a usable prediction application.",
      architecture:
        "CSV dataset -> cleaning and EDA -> feature engineering -> CatBoost model -> evaluation -> Streamlit app.",
      dataset:
        "Road collision dataset with dates, locations, road conditions, weather, vehicle details, and a 3-class severity target.",
      challenges: [
        "Handling a highly imbalanced target where slight collisions dominate.",
        "Engineering useful temporal and categorical features.",
        "Choosing metrics beyond accuracy, including weighted F1 and class-level performance.",
      ],
      learned:
        "Why CatBoost is useful for categorical-heavy data and how evaluation changes when classes are imbalanced.",
      stack: ["Python", "CatBoost", "Scikit-learn", "EDA", "Streamlit"],
      github: "https://github.com/Saadawy-AI/Road-Collisions-ML",
      demo: "https://road-collision-severity-app.streamlit.app/",
    },

];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="relative px-4 py-20 sm:px-6 sm:py-24">
      <div className="pointer-events-none absolute left-0 top-0 h-[280px] w-[280px] rounded-full bg-cyan-500/[0.08] blur-[120px]" />

      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-400">
            Portfolio
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Selected Case Studies
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-400">
            End-to-end Data Engineering, warehouse design, orchestration, and
            streaming platforms — supported by distributed Big Data and
            complementary Machine Learning projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-6 xl:gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              viewport={{ once: true }}
              className={`h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#08111f] shadow-[0_12px_36px_rgba(0,0,0,0.12)] transition duration-300 hover:-translate-y-1 hover:border-cyan-400/25 hover:shadow-[0_18px_44px_rgba(6,182,212,0.07)] ${index === 3 ? "xl:col-span-2 xl:col-start-2" : index === 4 ? "xl:col-span-2 xl:col-start-4" : "xl:col-span-2"}`}
            >
              <button
                type="button"
                onClick={() => {
                  trackEvent("project_open", { project: project.title })
                  setSelectedProject(project);
                }}
                className="group flex h-full w-full flex-col text-left"
              >
                <div className="relative aspect-[16/8] shrink-0 overflow-hidden bg-[#050b16]">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08111f]/35 via-transparent to-transparent" />
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <span className="inline-flex w-fit max-w-full items-center rounded-full border border-cyan-400/15 bg-cyan-400/[0.07] px-2.5 py-1 text-[10px] font-medium leading-4 tracking-wide text-cyan-200">
                    {project.category}
                  </span>

                  <h3 className="mt-3 line-clamp-3 min-h-[3.9rem] text-base font-bold leading-[1.3] tracking-tight sm:text-lg">
                    {project.title}
                  </h3>

                  <div className="mt-3 grid gap-3">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-gray-500">
                        Problem
                      </p>
                      <p className="mt-1.5 line-clamp-3 text-xs leading-[1.55] text-gray-300">
                        {project.problem}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[3px] text-gray-500">
                        Impact
                      </p>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-[1.55] text-cyan-100/90">
                        {project.impact}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/[0.02] px-2 py-0.5 text-[10px] leading-4 text-gray-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className="mt-auto flex items-center justify-between border-t border-white/[0.07] pt-3.5 text-xs font-semibold text-cyan-300">
                    <span>View case study</span>
                    <FiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </p>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-cyan-400/10 bg-[#08111f] p-5 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="rounded-full bg-cyan-400/10 px-2.5 py-1 text-xs text-cyan-300">
                    {selectedProject.category}
                  </span>
                  <h2 className="mt-3 text-2xl font-bold tracking-tight">
                    {selectedProject.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg border border-white/10 p-2 text-gray-300 transition hover:border-cyan-400 hover:text-cyan-300"
                  aria-label="Close project details"
                >
                  <FiX className="h-4 w-4" />
                </button>
              </div>

              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="mt-6 aspect-[16/8] w-full rounded-xl object-cover"
              />

              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {[
                  ["Problem", selectedProject.problem],
                  ["Solution", selectedProject.solution],
                  ["Impact", selectedProject.impact],
                ].map(([label, text]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-5"
                  >
                    <h4 className="text-sm font-semibold uppercase tracking-[3px] text-cyan-300">
                      {label}
                    </h4>
                    <p className="mt-3 text-sm leading-7 text-gray-300">
                      {text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <h4 className="text-sm font-semibold uppercase tracking-[3px] text-cyan-300">
                  Architecture
                </h4>
                <p className="mt-3 text-sm leading-7 text-gray-300">
                  {selectedProject.architecture}
                </p>
              </div>

              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                  <h4 className="text-sm font-semibold uppercase tracking-[3px] text-cyan-300">
                    Data
                  </h4>
                  <p className="mt-3 text-sm leading-7 text-gray-300">
                    {selectedProject.dataset}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                  <h4 className="text-sm font-semibold uppercase tracking-[3px] text-cyan-300">
                    What I Learned
                  </h4>
                  <p className="mt-3 text-sm leading-7 text-gray-300">
                    {selectedProject.learned}
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <h4 className="text-sm font-semibold uppercase tracking-[3px] text-cyan-300">
                  Challenges
                </h4>
                <ul className="mt-4 space-y-3">
                  {selectedProject.challenges.map((challenge) => (
                    <li
                      key={challenge}
                      className="flex gap-3 text-sm leading-6 text-gray-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-gray-700 px-3 py-1 text-xs text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() =>
                    trackEvent("project_github_click", {
                      project: selectedProject.title,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-400 px-5 py-3 font-semibold text-cyan-300 transition hover:bg-cyan-400 hover:text-black"
                >
                  <FiGithub className="h-4 w-4" />
                  GitHub
                </a>

                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() =>
                      trackEvent("project_demo_click", {
                        project: selectedProject.title,
                      })
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-black transition hover:bg-cyan-300"
                  >
                    <FiExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
