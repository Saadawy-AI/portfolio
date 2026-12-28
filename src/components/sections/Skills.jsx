import { motion, useReducedMotion } from "framer-motion";

const coreSkills = [
  { name: "Python", evidence: "EAQI · Smart City · IKEA", href: "#air-quality" },
  { name: "SQL", evidence: "IKEA · DEPI training", href: "#ikea" },
  { name: "Apache Spark", evidence: "EAQI · FHVHV · Smart City", href: "#fhvhv" },
  { name: "PySpark", evidence: "EAQI · FHVHV", href: "#fhvhv" },
  { name: "Apache Kafka", evidence: "Smart City streaming", href: "#smart-city" },
  { name: "Apache Airflow", evidence: "EAQI · FHVHV orchestration", href: "#fhvhv" },
  { name: "ETL / ELT", evidence: "EAQI · IKEA", href: "#ikea" },
  { name: "Dimensional Modeling", evidence: "EAQI Silver DWH · IKEA Star Schema", href: "#air-quality" },
  { name: "PostgreSQL", evidence: "EAQI OLTP · FHVHV metadata", href: "#air-quality" },
  { name: "SQL Server", evidence: "IKEA transactional system", href: "#ikea" },
  { name: "Azure Data Factory", evidence: "DEPI training exercises", href: "#experience" },
  { name: "Azure Synapse", evidence: "DEPI training exercises", href: "#experience" },
  { name: "Azure Databricks / ADLS", evidence: "EAQI cloud target architecture", href: "#air-quality" },
  { name: "Docker / Kubernetes", evidence: "FHVHV · Smart City", href: "#fhvhv" },
  { name: "MinIO / Parquet", evidence: "FHVHV distributed lake", href: "#fhvhv" },
];

const familiar = [
  "Hadoop", "HDFS", "YARN", "MapReduce", "Hive", "HBase", "Apache Flink",
  "Flume", "ZooKeeper", "Linux", "GitHub Actions", "CatBoost", "XGBoost",
  "scikit-learn", "Pandas", "NumPy", "Streamlit", "REST APIs",
];

export default function Skills() {
  const shouldReduceMotion = useReducedMotion() !== false;

  return (
    <section aria-labelledby="skills-title" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-8 max-w-2xl"
        >
          <p className="mb-2 text-xs font-semibold tracking-[0.12em] text-amber-300">TECHNICAL SKILLS</p>
          <h2 id="skills-title" className="text-3xl font-semibold tracking-tight text-[#E8ECF4] sm:text-4xl">Tools I use to build data systems.</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">Each core skill links to a project or training experience that demonstrates how I have used it.</p>
        </motion.div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {coreSkills.map((skill, index) => (
            <motion.a
              key={skill.name}
              href={skill.href}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.25, delay: Math.min(index * 0.02, 0.2) }}
              className="glass-surface rounded-xl p-4 transition hover:-translate-y-0.5 hover:border-amber-300/35"
            >
              <span className="block text-sm font-semibold text-[#E8ECF4]">{skill.name}</span>
              <span className="mt-1 block text-xs leading-5 text-slate-400">{skill.evidence}</span>
            </motion.a>
          ))}
        </div>

        <details className="mt-6 rounded-xl border border-white/10 bg-[#172033] p-4">
          <summary className="cursor-pointer text-sm font-semibold text-slate-300">Also familiar with</summary>
          <div className="mt-4 flex flex-wrap gap-2">
            {familiar.map((skill) => (
              <span key={skill} className="rounded-lg border border-white/10 px-3 py-1.5 font-mono text-[11px] text-slate-400">{skill}</span>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
