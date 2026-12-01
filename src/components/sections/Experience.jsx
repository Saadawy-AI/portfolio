import { useState } from "react";
import { motion } from "framer-motion";
import { FaDatabase, FaGraduationCap, FaBrain, FaAward } from "react-icons/fa";

const experiences = [
  {
    title: "Data Engineer Trainee",
    organization: "Digital Egypt Pioneers Initiative (DEPI) · MCIT",
    period: "Jun 2025 – Dec 2025",
    status: "Completed",
    icon: <FaDatabase className="text-2xl text-cyan-300" />,
    summary:
      "Completed a six-month Data Engineering track focused on designing end-to-end batch and streaming pipelines, building analytics-ready data warehouses, processing data at scale, and implementing cloud analytics workflows.",
    highlights: [
      "Built and maintained 10+ end-to-end batch and streaming ETL pipelines using Python, SQL, Apache Spark, Apache Kafka, and Apache Airflow.",
      "Designed 5+ Star Schema data warehouse models and improved analytical query performance by 30–40%.",
      "Processed large datasets with Hadoop, Hive, and Spark.",
      "Implemented workflows using Azure Data Factory, Azure Synapse Analytics, Dedicated SQL Pools, and Azure Stream Analytics.",
      "Applied Git, GitHub Actions, and CI/CD practices to automate data engineering workflows.",
    ],
    stack: [
      "Python",
      "SQL",
      "Apache Spark",
      "Apache Kafka",
      "Apache Airflow",
      "Hadoop",
      "Hive",
      "Azure Data Factory",
      "Azure Synapse",
      "GitHub Actions",
    ],
    credential:
      "https://github.com/Saadawy-AI/Certifications/blob/main/02_DEPI_Microsoft_Data_Engineer_Certificate_of_Achievement.pdf",
    credentialLabel: "View DEPI Certificate",
  },
  {
    title: "Big Data Trainee",
    organization: "Huawei ICT Academy-Egypt",
    period: "Aug 4 – Aug 30, 2026",
    status: "Completed",
    icon: <FaDatabase className="text-2xl text-red-300" />,
    summary:
      "Completed practical Big Data training focused on distributed storage, large-scale processing, data querying, and the Hadoop ecosystem, with hands-on exercises and a graduation project.",
    highlights: [
      "Practiced distributed storage and batch-processing concepts with HDFS, MapReduce, and YARN.",
      "Worked with Apache Spark and Apache Flink for distributed and stream-processing workflows.",
      "Explored Hive and HBase for data warehousing, querying, and NoSQL storage.",
      "Applied Kafka and Flume concepts for data ingestion and streaming workflows.",
      "Used Python, SQL, Linux, and Jupyter Notebook throughout the practical exercises.",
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
    ],
    credential:
      "https://github.com/Saadawy-AI/Certifications/blob/main/09_Huawei_Big_Data_Associate_Certificate.pdf",
    credentialLabel: "View Huawei Certificate",
  },
  {
    title: "Machine Learning Trainee",
    organization: "National Telecommunication Institute (NTI)",
    period: "Aug 2025 – Sep 2025",
    status: "Completed",
    icon: <FaBrain className="text-2xl text-pink-300" />,
    summary:
      "Completed practical training in Machine Learning for Data Analysis, covering the model-development workflow from data preparation and feature engineering to model evaluation and deployment.",
    highlights: [
      "Developed and evaluated supervised and unsupervised machine learning models using Python.",
      "Applied data preprocessing, exploratory analysis, and feature engineering.",
      "Compared model performance using appropriate evaluation metrics.",
      "Built practical prediction interfaces and deployed applications with Streamlit.",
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
    credential:
      "https://github.com/Saadawy-AI/Certifications/blob/main/03_NTI_Machine_Learning_for_Data_Analysis_Certificate_of_Achievement.pdf",
    credentialLabel: "View NTI Certificate",
  },
];

const coursework = [
  "Database Systems",
  "Data Structures & Algorithms",
  "Data Warehousing",
  "Distributed Systems",
  "Data Mining",
  "Object-Oriented Programming",
  "Machine Learning",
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
            Professional Training
          </p>
          <h2 className="text-4xl font-black text-white lg:text-5xl">
            Experience & Education
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-400">
            A Data Engineering-first learning path, supported by hands-on Big
            Data training and complementary Machine Learning experience.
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
                  <span className="w-fit shrink-0 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-3 py-1.5 text-[11px] font-semibold text-emerald-200">
                    {item.status}
                  </span>
                </div>

                <div className="mt-5">
                  <span className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-gray-400">
                    {item.period}
                  </span>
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
                  <a
                    href={item.credential}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/[0.08] px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/15"
                  >
                    <FaAward />
                    {item.credentialLabel}
                  </a>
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
