import { FaDatabase, FaGraduationCap, FaBrain, FaAward } from "react-icons/fa";

const experiences = [
  {
    title: "Huawei Big Data Associate Trainee",
    organization: "Huawei ICT Academy / NTI",
    period: "4–30 August 2026",
    score: "95% certificate score",
    summary: "Completed an 80-hour practical Big Data programme covering distributed storage, processing, querying, and the Hadoop ecosystem.",
    highlights: [
      "Practised HDFS, MapReduce, and YARN for distributed storage and batch processing.",
      "Worked with Spark, Flink, Hive, HBase, Kafka, Flume, ZooKeeper, Python, SQL, and Linux.",
    ],
    icon: <FaDatabase />,
    credential: "https://github.com/Saadawy-AI/Certifications/blob/main/09_Huawei_Big_Data_Associate_Certificate.pdf",
  },
  {
    title: "Data Engineer Trainee",
    organization: "Digital Egypt Pioneers Initiative (DEPI) · MCIT",
    period: "June–December 2025",
    summary: "Completed a six-month Data Engineering track focused on batch and streaming pipelines, dimensional warehouses, distributed processing, and Azure analytics.",
    highlights: [
      "Built 10+ batch and streaming ETL pipelines using Python, SQL, Spark, Kafka, and Airflow.",
      "Designed 5+ Star Schema warehouses; improved analytical query performance by 30–40% in training exercises (not production workloads).",
    ],
    more: [
      "Processed large datasets with Hadoop, Hive, and Spark.",
      "Practised Azure Data Factory, Synapse Dedicated SQL Pools, and Azure Stream Analytics.",
      "Used Git and GitHub Actions for version control and workflow automation.",
    ],
    icon: <FaDatabase />,
    credential: "https://github.com/Saadawy-AI/Certifications/blob/main/02_DEPI_Microsoft_Data_Engineer_Certificate_of_Achievement.pdf",
  },
  {
    title: "Machine Learning Trainee",
    organization: "National Telecommunication Institute (NTI)",
    period: "August–September 2025",
    score: "92% course score",
    summary: "Completed practical training in Machine Learning for Data Analysis, from data preparation and feature engineering to evaluation and deployment.",
    highlights: [
      "Developed and evaluated supervised and unsupervised models using Python and scikit-learn.",
      "Applied preprocessing, exploratory analysis, feature engineering, and Streamlit deployment.",
    ],
    icon: <FaBrain />,
    credential: "https://github.com/Saadawy-AI/Certifications/blob/main/03_NTI_Machine_Learning_for_Data_Analysis_Certificate_of_Achievement.pdf",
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
  return (
    <section aria-labelledby="experience-title" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="training-journey-panel relative isolate overflow-hidden rounded-[1.75rem] p-5 sm:p-7 lg:p-8">
          <div className="training-journey-content relative z-10">
            <div className="mb-8 max-w-2xl">
              <p className="training-journey-eyebrow mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em]">
                <FaGraduationCap size={13} aria-hidden="true" />
                EXPERIENCE & EDUCATION
              </p>
              <h2 id="experience-title" className="training-journey-heading text-3xl font-semibold tracking-tight sm:text-4xl">Training, practice and learning.</h2>
              <p className="training-journey-copy mt-3 max-w-xl text-sm leading-6">A continuous path of structured training, hands-on practice, and academic growth.</p>
            </div>

            <div className="training-journey-grid grid items-start gap-8 lg:grid-cols-[1.25fr_0.75fr]">
              <div className="training-journey-timeline relative space-y-4 before:absolute before:bottom-5 before:left-[17px] before:top-5 before:w-px before:bg-white/10">
            {experiences.map((item) => (
              <article
                key={item.title}
                className="relative pl-12"
              >
                <div className="training-journey-node absolute left-0 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border text-sm">
                  {item.icon}
                </div>
                <div className="training-journey-card rounded-2xl p-4 sm:p-5">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-base font-semibold text-[#E8ECF4]">{item.title}</h3>
                      <p className="mt-1 text-xs text-slate-400">{item.organization}</p>
                    </div>
                    <span className="training-journey-date mt-1 w-fit rounded-md px-2.5 py-1 text-[11px]">{item.period}</span>
                  </div>
                  <p className="mt-3 text-xs leading-6 text-slate-400">{item.summary}</p>
                  {item.score && <p className="mt-2 text-xs font-semibold text-amber-200">{item.score}</p>}
                  <ul className="mt-3 space-y-2">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2 text-xs leading-5 text-slate-300">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                  {item.more?.length > 0 && (
                    <details className="mt-3">
                      <summary className="cursor-pointer text-xs font-semibold text-slate-400 hover:text-amber-200">Additional contributions</summary>
                      <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-5 text-slate-400">
                        {item.more.map((point) => <li key={point}>{point}</li>)}
                      </ul>
                    </details>
                  )}
                  <a href={item.credential} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-amber-300 hover:text-amber-200">
                    <FaAward /> View certificate
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="space-y-4">
            <article className="training-journey-card rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <FaGraduationCap className="text-xl text-amber-300" />
                <div>
                  <p className="text-xs font-semibold text-amber-300">EDUCATION</p>
                  <h3 className="mt-1 text-base font-semibold text-[#E8ECF4]">B.Sc. in Computers and Artificial Intelligence</h3>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-300">Minia National University · Egypt</p>
              <p className="mt-1 text-xs text-slate-400">Expected graduation: 2027</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {coursework.map((item) => <span key={item} className="rounded-md border border-white/10 px-2.5 py-1.5 text-[10px] text-slate-400">{item}</span>)}
              </div>
            </article>

            <article className="training-journey-card rounded-2xl p-5">
              <p className="text-xs font-semibold text-amber-300">LEADERSHIP</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                <li>ICPC MNU Team Mentor</li>
                <li>MENTOR Network Mentor</li>
                <li>Student Activities Administrator</li>
              </ul>
            </article>
          </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
