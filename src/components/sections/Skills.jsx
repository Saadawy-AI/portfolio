import { useState } from "react";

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
  { name: "Hadoop", category: "Big Data", detail: "A framework and ecosystem for distributed storage and large-scale data processing." },
  { name: "HDFS", category: "Big Data", detail: "Distributed file storage designed for large datasets across a cluster." },
  { name: "YARN", category: "Big Data", detail: "Cluster resource management and workload scheduling in the Hadoop ecosystem." },
  { name: "MapReduce", category: "Big Data", detail: "A distributed programming model for parallel batch processing." },
  { name: "Hive", category: "Big Data", detail: "SQL-style querying and data warehousing over distributed datasets." },
  { name: "HBase", category: "Big Data", detail: "A distributed column-family NoSQL database built for large, sparse tables." },
  { name: "Apache Flink", category: "Big Data", detail: "A distributed engine for stateful stream processing and event-time workloads." },
  { name: "Flume", category: "Big Data", detail: "A service for collecting and moving event and log data into data stores." },
  { name: "ZooKeeper", category: "Big Data", detail: "Coordination services for distributed applications and cluster components." },
  { name: "CatBoost", category: "ML & Analytics", detail: "Gradient-boosting library for classification, regression, and other predictive tasks." },
  { name: "XGBoost", category: "ML & Analytics", detail: "Gradient-boosted decision trees for structured-data machine learning." },
  { name: "scikit-learn", category: "ML & Analytics", detail: "Python tools for preprocessing, model selection, and classical machine learning." },
  { name: "Pandas", category: "ML & Analytics", detail: "Data manipulation, cleaning, and exploratory analysis with tabular datasets." },
  { name: "NumPy", category: "ML & Analytics", detail: "Numerical computing and array operations in Python." },
  { name: "Linux", category: "Platforms & Tools", detail: "Command-line workflows and the operating-system environment used in development." },
  { name: "GitHub Actions", category: "Platforms & Tools", detail: "Automated repository workflows for checks, testing, and CI/CD." },
  { name: "Streamlit", category: "Platforms & Tools", detail: "Python framework for interactive data apps and analytics dashboards." },
  { name: "REST APIs", category: "Platforms & Tools", detail: "HTTP-based API integration for retrieving and exchanging structured data." },
];

const filters = [
  { label: "All tools", value: "All" },
  { label: "Big Data", value: "Big Data" },
  { label: "ML & Analytics", value: "ML & Analytics" },
  { label: "Platforms & Tools", value: "Platforms & Tools" },
];

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedSkill, setSelectedSkill] = useState(null);
  const visibleSkills = activeFilter === "All"
    ? familiar
    : familiar.filter((skill) => skill.category === activeFilter);
  const selectedDetails = familiar.find((skill) => skill.name === selectedSkill);

  return (
    <section aria-labelledby="skills-title" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 max-w-2xl">
          <p className="mb-2 text-xs font-semibold tracking-[0.12em] text-amber-300">TECHNICAL SKILLS</p>
          <h2 id="skills-title" className="text-3xl font-semibold tracking-tight text-[#E8ECF4] sm:text-4xl">Tools I use to build data systems.</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">Each core skill links to a project or training experience that demonstrates how I have used it.</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {coreSkills.map((skill) => (
            <a
              key={skill.name}
              href={skill.href}
              className="glass-surface rounded-xl p-4 transition hover:-translate-y-0.5 hover:border-amber-300/35"
            >
              <span className="block text-sm font-semibold text-[#E8ECF4]">{skill.name}</span>
              <span className="mt-1 block text-xs leading-5 text-slate-400">{skill.evidence}</span>
            </a>
          ))}
        </div>

        <div className="familiar-skills-panel mt-6 overflow-hidden rounded-2xl p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="familiar-skills-eyebrow mb-1 text-[10px] font-bold uppercase tracking-[0.18em]">Beyond the core stack</p>
              <h3 className="familiar-skills-heading text-lg font-semibold sm:text-xl">Also familiar with</h3>
              <p className="familiar-skills-copy mt-1 max-w-2xl text-xs leading-5 sm:text-sm">
                Explore additional technologies by area. Select any tool to see where it fits.
              </p>
            </div>
            <span className="familiar-skills-count inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              {familiar.length} technologies
            </span>
          </div>

          <div className="mt-5 flex flex-wrap gap-2" aria-label="Filter additional skills">
            {filters.map((filter) => {
              const count = filter.value === "All"
                ? familiar.length
                : familiar.filter((skill) => skill.category === filter.value).length;
              const isActive = activeFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter.value);
                    setSelectedSkill(null);
                  }}
                  aria-pressed={isActive}
                  className={`familiar-skills-filter rounded-full px-3 py-2 text-xs font-semibold transition-all duration-200 ${isActive ? "is-active" : ""}`}
                >
                  {filter.label}
                  <span className="ml-1.5 opacity-70">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap gap-2" aria-label={`${activeFilter} technologies`}>
            {visibleSkills.map((skill) => {
              const isSelected = selectedSkill === skill.name;
              return (
                <button
                  key={skill.name}
                  type="button"
                  onClick={() => setSelectedSkill(isSelected ? null : skill.name)}
                  aria-pressed={isSelected}
                  className={`familiar-skills-chip rounded-lg px-3 py-2 font-mono text-[11px] sm:text-xs ${isSelected ? "is-selected" : ""}`}
                >
                  {skill.name}
                </button>
              );
            })}
          </div>

          {selectedDetails && (
            <div className="familiar-skills-detail mt-5 flex items-start gap-3 rounded-xl p-3.5 sm:p-4" role="status" aria-live="polite">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-cyan-400" aria-hidden="true" />
              <div>
                <p className="familiar-skills-detail-title text-sm font-semibold">{selectedDetails.name}</p>
                <p className="familiar-skills-detail-copy mt-1 text-xs leading-5 sm:text-sm">{selectedDetails.detail}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="familiar-skills-dismiss ml-auto rounded-md px-2 py-1 text-xs"
                aria-label={`Clear ${selectedDetails.name} selection`}
              >
                Clear
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
