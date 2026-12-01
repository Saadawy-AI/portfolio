import { useState } from "react";
import { motion } from "framer-motion";
import { FaDatabase, FaGraduationCap, FaBrain, FaAward } from "react-icons/fa";

const experiences = [
  {
    title: "Big Data Trainee",
    organization: "Huawei ICT Academy-Egypt",
    period: "Aug 4 – Aug 30, 2026",
    status: "Completed · 95% · 80 hours",
    icon: <FaDatabase className="text-2xl text-red-300" />,
    accent: "red",
    summary:
      "Completed the 80-hour Huawei Big Data Associate training program through hands-on labs and a graduation project. The program strengthened my practical understanding of distributed storage, large-scale processing, data querying, and streaming technologies.",
    highlights: [
      "Worked with Hadoop fundamentals including HDFS, MapReduce, and YARN for distributed storage and batch processing.",
      "Practiced distributed data processing with Apache Spark and Apache Flink.",
      "Explored Hive and HBase for data querying, warehousing, and NoSQL storage.",
      "Applied Kafka and Flume concepts for data ingestion and streaming workflows.",
      "Used Python, SQL, Linux, and Jupyter Notebook throughout the practical exercises.",
      "Completed a graduation project applying concepts and technologies from the training in a practical data-processing workflow.",
    ],
    stack: [
      "Hadoop",
      "HDFS",
      "MapReduce",
      "YARN",
      "Hive",
      "HBase",
      "Apache Spark",
      "Apache Flink",
      "Kafka",
      "Flume",
      "Python",
      "SQL",
      "Linux",
      "Jupyter Notebook",
    ],
    metrics: [
      { value: "95%", label: "Final score" },
      { value: "80h", label: "Hands-on training" },
    ],
    credential:
      "https://github.com/Saadawy-AI/Certifications/blob/main/09_Huawei_Big_Data_Associate_Certificate.pdf",
  },
  {
    title: "Junior Data Engineer Trainee",
    organization: "Digital Egypt Pioneers Initiative (DEPI) · MCIT",
    period: "Jun 2025 – Dec 2025",
    status: "Completed",
    icon: <FaDatabase className="text-2xl text-cyan-300" />,
    summary:
      "Completed a six-month Data Engineering track focused on building end-to-end data pipelines, designing analytics-ready warehouses, processing data at scale, and working with Microsoft Azure data services.",
    highlights: [
      "Built batch and streaming ETL workflows using Python, SQL, Apache Spark, Kafka, and Airflow.",
      "Designed dimensional data models and Star Schema warehouses for analytical workloads.",
      "Processed large datasets with Hadoop, Hive, and Spark.",
      "Worked with Azure Data Factory, Azure Synapse Analytics, Dedicated SQL Pools, and Azure Stream Analytics.",
      "Practiced version control and deployment workflows using Git, GitHub, and CI/CD fundamentals.",
      "Recognized among the top-performing students in the program across my governorate.",
    ],
    stack: [
      "Python",
      "SQL",
      "Apache Spark",
      "Kafka",
      "Airflow",
      "Hadoop",
      "Hive",
      "Azure Data Factory",
      "Azure Synapse",
      "Git",
      "GitHub Actions",
    ],
  },
  {
    title: "Machine Learning Trainee",
    organization: "National Telecommunication Institute (NTI)",
    period: "Aug 2025 – Sep 2025",
    status: "Completed · 92%",
    icon: <FaBrain className="text-2xl text-pink-300" />,
    summary:
      "Completed practical training in machine learning for data analysis, covering the end-to-end model development workflow from data preparation and feature engineering to evaluation and deployment.",
    highlights: [
      "Developed and evaluated supervised and unsupervised machine learning models using Python.",
      "Applied data preprocessing, exploratory analysis, feature engineering, and model selection.",
      "Compared model performance and used evaluation metrics to guide improvements.",
      "Built practical prediction interfaces and deployed applications with Streamlit.",
      "Completed 90 technical training hours and achieved a final score of 92%.",
    ],
    stack: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Feature Engineering",
      "Model Evaluation",
      "Streamlit",
    ],
    metrics: [
      { value: "92%", label: "Final score" },
      { value: "90h", label: "Technical training" },
    ],
  },
];

const coursework = [
  "Data Structures & Algorithms",
  "Database Systems",
  "Object-Oriented Programming",
  "Data Mining",
  "Machine Learning",
  "Distributed Systems",
];

export default function Experience() {
  const [expandedExperience, setExpandedExperience] = useState(experiences[0].title);

  return (
    <section id="experience" className="relative overflow-hidden px-6 py-28">
      <div className="pointer-events-none absolute left-0 top-24 h-[360px] w-[360px] rounded-full bg-cyan-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[320px] w-[320px] rounded-full bg-blue-500/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-400">
            Experience & Learning
          </p>
          <h2 className="text-4xl font-black text-white lg:text-5xl">
            Building Skills Through Practice
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-400">
            Technical training, practical assignments, and academic study that
            shape my approach to data engineering and intelligent systems.
          </p>
        </motion.div>

        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          {experiences.map((item, index) => {
            const isExpanded = expandedExperience === item.title;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`group flex h-full flex-col rounded-3xl border bg-[#08111f]/90 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-[0_20px_70px_rgba(6,182,212,0.08)] sm:p-7 ${isExpanded ? "border-cyan-400/25" : "border-white/10"}`}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex min-w-0 gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.08]">
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xl font-bold leading-snug text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-cyan-300">
                        {item.organization}
                      </p>
                    </div>
                  </div>
                  <span className="w-fit shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-gray-300">
                    {item.status}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-gray-400">
                  <span className="rounded-lg border border-white/10 px-3 py-1.5">
                    {item.period}
                  </span>
                  {item.metrics?.map((metric) => (
                    <span
                      key={metric.label}
                      className="rounded-lg border border-cyan-400/15 bg-cyan-400/[0.06] px-3 py-1.5 text-cyan-200"
                    >
                      <strong className="mr-1.5 text-white">{metric.value}</strong>
                      {metric.label}
                    </span>
                  ))}
                </div>

                <p className="mt-5 text-sm leading-7 text-gray-400">
                  {item.summary}
                </p>

                {isExpanded && (
                  <>
                    <div className="mt-6 h-px bg-gradient-to-r from-cyan-400/30 via-white/10 to-transparent" />
                    <h4 className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-gray-300">
                      Key Learning & Contributions
                    </h4>
                    <ul className="mt-4 space-y-3">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex gap-3 text-sm leading-6 text-gray-300"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </>
                )}

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                  {item.credential ? (
                    <a
                      href={item.credential}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/[0.08] px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/15"
                    >
                      <FaAward />
                      View Huawei Certificate
                    </a>
                  ) : <span />}
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedExperience(isExpanded ? null : item.title)
                    }
                    aria-expanded={isExpanded}
                    className="rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-gray-300 transition hover:border-cyan-400/30 hover:text-cyan-200"
                  >
                    {isExpanded ? "Show less" : "Explore details"}
                  </button>
                </div>
              </motion.article>
            );
          })}

          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/10 bg-[#08111f]/90 p-7 backdrop-blur-xl sm:p-8"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.08]">
                <FaGraduationCap className="text-2xl text-cyan-300" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  Education
                </p>
                <h3 className="mt-1 text-xl font-bold text-white">
                  B.Sc. Computer Science & Artificial Intelligence
                </h3>
              </div>
            </div>

            <p className="mt-5 text-sm font-medium text-gray-300">
              Minya National University · Egypt
            </p>
            <div className="mt-5 flex items-end justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-gray-500">
                  Expected graduation
                </p>
                <p className="mt-1 text-3xl font-black text-cyan-300">2027</p>
              </div>
              <FaGraduationCap className="mb-1 text-3xl text-cyan-400/50" />
            </div>

            <h4 className="mt-7 text-xs font-bold uppercase tracking-[0.22em] text-gray-300">
              Relevant Coursework
            </h4>
            <div className="mt-4 flex flex-wrap gap-2">
              {coursework.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-gray-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
