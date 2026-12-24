import { useState } from "react";
import { motion } from "framer-motion";
import { FaDatabase, FaGraduationCap, FaBrain, FaAward } from "react-icons/fa";

const experiences = [
  {
    title: "Data Engineer Trainee",
    organization: "Digital Egypt Pioneers Initiative (DEPI) · MCIT",
    period: "Jun 2025 – Dec 2025",
    status: "Completed",
    icon: <FaDatabase className="text-xl text-cyan-300" />,
    summary:
      "Completed a six-month Data Engineering track focused on designing end-to-end batch and streaming pipelines, building analytics-ready data warehouses, processing data at scale, and implementing cloud analytics workflows.",
    highlights: [
      "Built and maintained 10+ end-to-end batch and streaming ETL pipelines using Python, SQL, Apache Spark, Apache Kafka, and Apache Airflow.",
      "Designed 5+ Star Schema data warehouse models and improved analytical query performance by 30–40% in training exercises.",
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
    icon: <FaDatabase className="text-xl text-red-300" />,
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
    icon: <FaBrain className="text-xl text-pink-300" />,
    summary:
      "Completed practical training in Machine Learning for Data Analysis, covering the model-development workflow from data preparation and feature engineering to model evaluation and deployment.",
    highlights: [
      "Developed and evaluated supervised and unsupervised machine learning models using Python.",
      "Applied data preprocessing, exploratory analysis, and feature engineering.",
      "Compared model performance using appropriate evaluation metrics.",
      "Built practical prediction interfaces and deployed applications with Streamlit.",
      "Completed the track with a 92% score.",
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
  const [expandedExperience, setExpandedExperience] = useState(null);

  return (
    <section id="experience" className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24">
      <div className="pointer-events-none absolute left-0 top-24 h-[280px] w-[280px] rounded-full bg-cyan-500/[0.08] blur-[115px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[260px] w-[260px] rounded-full bg-blue-500/[0.08] blur-[110px]" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-cyan-400">
            Training & Education
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Experience & Education
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-400">
            A Data Engineering-first learning path, supported by hands-on Big
            Data training and complementary Machine Learning experience.
          </p>
        </motion.div>

        <div className="grid items-stretch gap-4 lg:grid-cols-2">
          {experiences.map((item, index) => {
            const isExpanded = expandedExperience === item.title;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`group flex h-full flex-col rounded-2xl border bg-[#08111f]/90 p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-[0_16px_48px_rgba(242,184,75,0.07)] sm:p-6 ${isExpanded ? "border-cyan-400/25" : "border-white/10"}`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex min-w-0 gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/[0.08]">
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold leading-snug text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium leading-5 text-cyan-300">
                        {item.organization}
                      </p>
                    </div>
                  </div>
                  <span className="w-fit shrink-0 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-2.5 py-1 text-[10px] font-semibold text-emerald-200">
                    {item.status}
                  </span>
                </div>

                <div className="mt-4">
                  <span className="rounded-md border border-white/10 px-2.5 py-1 text-[11px] text-gray-400">
                    {item.period}
                  </span>
                </div>

                <p className="mt-4 text-xs leading-6 text-gray-400">
                  {item.summary}
                </p>

                {isExpanded && (
                  <>
                    <div className="mt-5 h-px bg-gradient-to-r from-cyan-400/30 via-white/10 to-transparent" />
                    <h4 className="mt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-300">
                      Key Learning & Contributions
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex gap-2.5 text-xs leading-5 text-gray-300"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[10px] text-gray-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </>
                )}

                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-5">
                  <a
                    href={item.credential}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/[0.08] px-3 py-1.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/15"
                  >
                    <FaAward className="h-3.5 w-3.5" />
                    {item.credentialLabel}
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedExperience(isExpanded ? null : item.title)
                    }
                    aria-expanded={isExpanded}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-gray-300 transition hover:border-cyan-400/30 hover:text-cyan-200"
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
            className="rounded-2xl border border-white/10 bg-[#08111f]/90 p-5 backdrop-blur-xl sm:p-6"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.08]">
                <FaGraduationCap className="text-xl text-cyan-300" />
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-400">
                  Education
                </p>
                <h3 className="mt-1 text-lg font-bold leading-snug text-white">
                  B.Sc. Computer Science & Artificial Intelligence
                </h3>
              </div>
            </div>

            <p className="mt-4 text-xs font-medium text-gray-300">
              Minya National University · Egypt
            </p>
            <div className="mt-4 flex items-end justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-gray-500">
                  Expected graduation
                </p>
                <p className="mt-1 text-2xl font-bold text-cyan-300">2027</p>
              </div>
              <FaGraduationCap className="mb-1 text-2xl text-cyan-400/50" />
            </div>

            <h4 className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-300">
              Relevant Coursework
            </h4>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {coursework.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[11px] text-gray-400"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.article>
        </div>
        <p className="mt-6 text-center text-sm text-gray-300">Leadership: ICPC MNU Team Mentor · MENTOR Network Mentor · Student Activities Administrator</p>
      </div>
    </section>
  );
}
