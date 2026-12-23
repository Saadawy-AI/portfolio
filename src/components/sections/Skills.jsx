import { motion } from "framer-motion";
import {
  FaDatabase,
  FaBrain,
  FaCode,
  FaTools,
  FaServer,
  FaProjectDiagram,
  FaCodeBranch,
  FaJava,
  FaCloud,
} from "react-icons/fa";
import {
  SiApachekafka,
  SiApachespark,
  SiApacheairflow,
  SiPython,
  SiDocker,
  SiGithub,
  SiLinux,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiStreamlit,
} from "react-icons/si";

const skillGroups = [
  {
    title: "Data Engineering",
    summary:
      "Core focus: reliable ingestion, ETL, orchestration, dimensional modeling, and analytics-ready data platforms.",
    icon: <FaDatabase className="text-2xl text-cyan-400" />,
    skills: [
      { name: "ETL Pipelines", icon: <FaProjectDiagram className="text-sky-400" /> },
      { name: "Data Warehousing", icon: <FaServer className="text-violet-400" /> },
      { name: "Star Schema Design", icon: <FaDatabase className="text-cyan-400" /> },
      { name: "Apache Airflow", icon: <SiApacheairflow className="text-slate-300" /> },
      { name: "Apache Kafka", icon: <SiApachekafka className="text-cyan-400" /> },
      { name: "Azure Data Factory", icon: <FaCloud className="text-cyan-400" /> },
      { name: "Azure Synapse Analytics", icon: <FaCloud className="text-blue-400" /> },
      { name: "Azure Databricks", icon: <FaCloud className="text-blue-400" /> },
      { name: "Azure Event Hubs", icon: <FaProjectDiagram className="text-cyan-400" /> },
      { name: "ADLS Gen2", icon: <FaDatabase className="text-cyan-400" /> },
      { name: "Delta Lake", icon: <FaDatabase className="text-emerald-400" /> },
      { name: "MinIO Data Lake", icon: <FaCloud className="text-cyan-400" /> },
      { name: "SQL", icon: <FaDatabase className="text-orange-400" /> },
      { name: "SQL Server", icon: <FaDatabase className="text-blue-400" /> },
      { name: "Batch & Streaming", icon: <FaProjectDiagram className="text-emerald-400" /> },
    ],
  },
  {
    title: "Big Data & Distributed Systems",
    summary:
      "Distributed storage, large-scale computation, and stream-processing technologies.",
    icon: <FaServer className="text-2xl text-violet-400" />,
    skills: [
      { name: "Apache Spark", icon: <SiApachespark className="text-orange-400" /> },
      { name: "PySpark", icon: <SiApachespark className="text-yellow-400" /> },
      { name: "Hadoop", icon: <FaServer className="text-violet-400" /> },
      { name: "HDFS", icon: <FaServer className="text-indigo-400" /> },
      { name: "MapReduce", icon: <FaProjectDiagram className="text-amber-400" /> },
      { name: "YARN", icon: <FaServer className="text-violet-400" /> },
      { name: "Hive", icon: <FaProjectDiagram className="text-emerald-400" /> },
      { name: "HBase", icon: <FaDatabase className="text-cyan-400" /> },
      { name: "Apache Flink", icon: <FaProjectDiagram className="text-sky-400" /> },
      { name: "Apache Flume", icon: <FaProjectDiagram className="text-orange-400" /> },
      { name: "ZooKeeper", icon: <FaTools className="text-amber-400" /> },
      { name: "Elasticsearch", icon: <FaProjectDiagram className="text-lime-400" /> },
      { name: "ClickHouse", icon: <FaServer className="text-pink-400" /> },
    ],
  },
  {
    title: "Programming",
    summary:
      "Languages and development fundamentals used to implement, test, and maintain data solutions.",
    icon: <FaCode className="text-2xl text-blue-400" />,
    skills: [
      { name: "Python", icon: <SiPython className="text-yellow-400" /> },
      { name: "Java", icon: <FaJava className="text-red-500" /> },
      { name: "REST APIs", icon: <FaProjectDiagram className="text-green-400" /> },
      { name: "Object-Oriented Programming", icon: <FaCodeBranch className="text-cyan-400" /> },
      { name: "Jupyter Notebook", icon: <FaCode className="text-purple-400" /> },
    ],
  },
  {
    title: "Tools & Deployment",
    summary:
      "Infrastructure, automation, version control, and deployment tools for dependable delivery.",
    icon: <FaTools className="text-2xl text-orange-400" />,
    skills: [
      { name: "Docker", icon: <SiDocker className="text-sky-500" /> },
      { name: "Kubernetes", icon: <FaServer className="text-blue-400" /> },
      { name: "K3s", icon: <FaServer className="text-cyan-400" /> },
      { name: "Tailscale", icon: <FaCloud className="text-purple-400" /> },
      { name: "Git & GitHub", icon: <SiGithub className="text-gray-200" /> },
      { name: "GitHub Actions", icon: <SiGithub className="text-purple-400" /> },
      { name: "Streamlit", icon: <SiStreamlit className="text-cyan-400" /> },
      { name: "Linux", icon: <SiLinux className="text-yellow-500" /> },
      { name: "PostgreSQL", icon: <FaDatabase className="text-blue-400" /> },
    ],
  },
  {
    title: "Machine Learning",
    summary:
      "Complementary skills for modeling, evaluation, and turning analytics-ready data into predictive applications.",
    icon: <FaBrain className="text-2xl text-pink-400" />,
    skills: [
      { name: "Scikit-Learn", icon: <SiScikitlearn className="text-orange-400" /> },
      { name: "CatBoost", icon: <FaBrain className="text-amber-400" /> },
      { name: "XGBoost", icon: <FaBrain className="text-green-400" /> },
      { name: "Feature Engineering", icon: <FaCodeBranch className="text-purple-400" /> },
      { name: "Model Evaluation", icon: <FaProjectDiagram className="text-emerald-400" /> },
      { name: "Model Tuning", icon: <FaTools className="text-amber-400" /> },
      { name: "Pandas", icon: <SiPandas className="text-cyan-500" /> },
      { name: "NumPy", icon: <SiNumpy className="text-blue-500" /> },
      { name: "NLP", icon: <FaCode className="text-blue-400" /> },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative px-5 py-24 sm:px-6 sm:py-28">
      <div className="absolute right-0 top-20 h-[320px] w-[320px] rounded-full bg-blue-500/[0.08] blur-[125px]" />

      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-cyan-400">
            Expertise
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Technical Stack</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-400">
            Organized by professional focus: Data Engineering first, Big Data
            and distributed systems second, with Machine Learning as a
            complementary capability.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((group) => (
            <motion.div
              key={group.title}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl border border-cyan-400/10 bg-[#08111f] p-6 transition hover:border-cyan-400/30 sm:p-7"
            >
              <div className="flex items-center gap-3">
                {group.icon}
                <div>
                  <h3 className="text-lg font-bold text-white">{group.title}</h3>
                  <p className="mt-1 text-xs leading-5 text-gray-400">{group.summary}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs text-gray-300 transition duration-300 hover:border-cyan-400/40 hover:text-cyan-300"
                  >
                    <span className="text-sm">{skill.icon}</span>
                    <span>{skill.name}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
