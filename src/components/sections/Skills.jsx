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
  SiFastapi,
  SiMysql,
} from "react-icons/si";

const skillGroups = [
  {
    title: "Data Engineering",
    summary:
      "Core focus: reliable ingestion, ETL, orchestration, dimensional modeling, and analytics-ready data platforms.",
    icon: <FaDatabase className="text-3xl text-cyan-400" />,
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
      { name: "SQL", icon: <SiMysql className="text-orange-500" /> },
      { name: "Batch & Streaming", icon: <FaProjectDiagram className="text-emerald-400" /> },
    ],
  },
  {
    title: "Big Data & Distributed Systems",
    summary:
      "Distributed storage, large-scale computation, and stream-processing technologies.",
    icon: <FaServer className="text-3xl text-violet-400" />,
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
    icon: <FaCode className="text-3xl text-blue-400" />,
    skills: [
      { name: "Python", icon: <SiPython className="text-yellow-400" /> },
      { name: "Java", icon: <FaJava className="text-red-500" /> },
      { name: "REST APIs", icon: <SiFastapi className="text-green-500" /> },
      { name: "Object-Oriented Programming", icon: <FaCodeBranch className="text-cyan-400" /> },
      { name: "Jupyter Notebook", icon: <FaCode className="text-purple-400" /> },
    ],
  },
  {
    title: "Tools & Deployment",
    summary:
      "Infrastructure, automation, version control, and deployment tools for dependable delivery.",
    icon: <FaTools className="text-3xl text-orange-400" />,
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
    icon: <FaBrain className="text-3xl text-pink-400" />,
    skills: [
      { name: "Scikit-Learn", icon: <SiScikitlearn className="text-orange-400" /> },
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
    <section id="skills" className="relative px-6 py-32">
      <div className="absolute right-0 top-20 h-[450px] w-[450px] rounded-full bg-blue-500/10 blur-[150px]" />

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <p className="mb-3 uppercase tracking-[4px] text-cyan-400">
            Expertise
          </p>
          <h2 className="text-4xl font-black lg:text-5xl">Technical Stack</h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Organized by professional focus: Data Engineering first, Big Data
            and distributed systems second, with Machine Learning as a
            complementary capability.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {skillGroups.map((group) => (
            <motion.div
              key={group.title}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="rounded-3xl border border-cyan-400/10 bg-[#08111f] p-8 transition hover:border-cyan-400/30"
            >
              <div className="flex items-center gap-4">
                {group.icon}
                <div>
                  <h3 className="text-2xl font-bold text-white">{group.title}</h3>
                  <p className="mt-1 text-sm text-gray-400">{group.summary}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-2 rounded-xl border border-gray-700 px-4 py-2 text-sm text-gray-300 transition duration-300 hover:border-cyan-400 hover:text-cyan-400"
                  >
                    <span className="text-base">{skill.icon}</span>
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
