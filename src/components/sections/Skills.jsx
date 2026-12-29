import { useState } from "react";
import { getSkillAssessmentLabel, getSkillLevel, getSkillPercentage, rankedCoreSkills, skillCriteria, skillLevels, skillScoreScale } from "../../data/coreSkills";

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
  { label: "All tools", value: "All", tone: "all" },
  { label: "Big Data", value: "Big Data", tone: "big-data" },
  { label: "ML & Analytics", value: "ML & Analytics", tone: "ml" },
  { label: "Platforms & Tools", value: "Platforms & Tools", tone: "platforms" },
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
        <div className="technical-skills-panel relative isolate overflow-hidden rounded-3xl p-5 sm:p-7 lg:p-8">
          <div className="technical-skills-content relative z-10">
            <div className="mb-8 max-w-2xl">
              <p className="technical-skills-eyebrow mb-3 inline-flex items-center rounded-full border px-3 py-1.5 text-[10px] font-bold tracking-[0.18em]">TECHNICAL SKILLS</p>
              <h2 id="skills-title" className="technical-skills-heading text-3xl font-semibold tracking-tight sm:text-4xl">Tools I use to build data systems.</h2>
              <p className="technical-skills-copy mt-3 text-sm leading-6">Each percentage is calculated directly from the same five weighted criteria, scored from 0 to 4. Skills are ranked from the highest result to the lowest.</p>
              <p className="technical-skills-scale mt-2 text-[11px] leading-5">Evidence-based self-assessment · Ratings reflect demonstrated work and current hands-on depth.</p>
            </div>

            <details className="skill-rating-method mt-5 rounded-2xl">
              <summary className="skill-rating-method-summary">
                <span>How skill ratings are calculated</span>
                <span>Five weighted criteria · One consistent scale</span>
              </summary>
              <div className="skill-rating-method-content">
                <div className="skill-rating-criteria-grid">
                  {skillCriteria.map((criterion) => (
                    <div className="skill-rating-criterion" key={criterion.key}>
                      <div className="flex items-start justify-between gap-3">
                        <span className="skill-rating-criterion-name">{criterion.label}</span>
                        <strong className="skill-rating-criterion-weight">{criterion.weight}% weight</strong>
                      </div>
                      <p className="skill-rating-criterion-description mt-2">{criterion.description}</p>
                    </div>
                  ))}
                </div>

                <div className="skill-rating-guide-grid mt-4">
                  <div className="skill-rating-guide-panel">
                    <h3 className="skill-rating-guide-title">Score guide</h3>
                    <div className="skill-rating-score-list mt-3">
                      {skillScoreScale.map((item) => (
                        <div className="skill-rating-score-item" key={item.score}>
                          <span className="skill-rating-score-value">{item.score}</span>
                          <span>{item.description}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="skill-rating-guide-panel">
                    <h3 className="skill-rating-guide-title">Skill levels</h3>
                    <div className="skill-rating-level-list mt-3">
                      {skillLevels.map((level) => (
                        <span className="skill-rating-level-chip" key={level.name} title={level.description}>
                          {level.name} · {level.range}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </details>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {rankedCoreSkills.map((skill, index) => {
                const percentage = getSkillPercentage(skill.assessment);
                const skillLevel = getSkillLevel(skill.assessment);
                return (
                  <a
                    key={skill.name}
                    href={skill.href}
                    className="technical-skill-card group rounded-xl p-4"
                  >
                    <span className="technical-skill-name block text-sm font-semibold">
                      <span className="technical-skill-rank" aria-label={"Rank " + String(index + 1)}>{String(index + 1).padStart(2, "0")}</span>
                      {skill.name}
                    </span>
                    <span className="technical-skill-rating-row mt-2">
                      <span
                        className="technical-skill-meter"
                        role="meter"
                        aria-label={skill.name + ", " + percentage.toFixed(2) + " percent. " + getSkillAssessmentLabel(skill)}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={percentage}
                        title={skill.name + ", " + percentage.toFixed(2) + " percent. " + getSkillAssessmentLabel(skill)}
                      >
                        <span className="technical-skill-meter-fill block" style={{ width: String(percentage) + "%" }} />
                      </span>
                      <span className="technical-skill-percent tabular-nums">{percentage.toFixed(2)}%</span>
                      <span className="technical-skill-level">{skillLevel}</span>
                    </span>
                    <span className="technical-skill-evidence mt-2 block text-xs leading-5">{skill.evidence}</span>
                  </a>
                );
              })}
            </div>
          </div>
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

          <div className="familiar-skills-filter-section mt-5 rounded-2xl p-3.5 sm:p-4" aria-label="Filter additional skills">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="familiar-skills-filter-caption text-[10px] font-bold uppercase tracking-[0.16em]">Filter by category</p>
              <span className="familiar-skills-filter-hint text-[11px]">Choose an area to explore</span>
            </div>
            <div className="familiar-skills-filter-grid mt-3">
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
                    aria-label={`${filter.label}, ${count} tools`}
                    aria-pressed={isActive}
                    className={`familiar-skills-filter familiar-skills-filter-${filter.tone} ${isActive ? "is-active" : ""}`}
                  >
                    <span className="familiar-skills-filter-name">
                      <span className="familiar-skills-filter-dot" aria-hidden="true" />
                      {filter.label}
                    </span>
                    <span className="familiar-skills-filter-count tabular-nums">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="familiar-skills-tools-panel mt-4 rounded-2xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="familiar-skills-tools-kicker text-[10px] font-bold uppercase tracking-[0.16em]">Available technologies</p>
                <h4 className="familiar-skills-tools-title mt-1 text-sm font-semibold">{activeFilter === "All" ? "All tools" : activeFilter}</h4>
              </div>
              <span className="familiar-skills-tools-count rounded-full px-3 py-1.5 text-[11px] font-semibold tabular-nums">{visibleSkills.length} tools</span>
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
      </div>
    </section>
  );
}
