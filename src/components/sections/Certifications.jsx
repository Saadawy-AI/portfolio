import { motion } from "framer-motion";
import depiImg from "../../assets/certificates/depi-achievement.png";
import huaweiImg from "../../assets/certificates/huawei-big-data-associate.png";
import ntiImg from "../../assets/certificates/NTI Certification.jpg";
import topPerformerImg from "../../assets/certificates/top-performer.png";

const certifications = [
  {
    title: "Microsoft Data Engineer",
    issuer: "Digital Egypt Pioneers Program (DEPI) · MCIT",
    date: "Jun – Dec 2025",
    subtitle: "Certificate of Achievement",
    description:
      "Completed a six-month Data Engineering track covering data integration, ETL pipelines, dimensional modeling, data warehousing, distributed processing, and Microsoft Azure analytics services through practical projects.",
    tech: [
      "Data Engineering",
      "ETL Pipelines",
      "Star Schema",
      "Apache Spark",
      "Kafka",
      "Airflow",
      "Azure",
    ],
    badge: "🚀",
    featured: true,
    image: depiImg,
    link: "https://github.com/Saadawy-AI/Certifications/blob/main/02_DEPI_Microsoft_Data_Engineer_Certificate_of_Achievement.pdf",
  },
  {
    title: "Huawei Big Data Associate",
    issuer: "Huawei ICT Academy-Egypt",
    date: "August 2026",
    subtitle: "Certificate of Completion",
    status: "Completed",
    description:
      "Completed practical Big Data training covering distributed storage, batch and stream processing, querying, and core Hadoop ecosystem technologies, supported by hands-on exercises and a graduation project.",
    tech: [
      "Hadoop",
      "HDFS",
      "MapReduce",
      "YARN",
      "Spark",
      "Flink",
      "Kafka",
      "Hive",
      "HBase",
    ],
    badge: "🏆",
    image: huaweiImg,
    link: "https://github.com/Saadawy-AI/Certifications/blob/main/09_Huawei_Big_Data_Associate_Certificate.pdf",
  },
  {
    title: "Machine Learning for Data Analysis",
    issuer: "National Telecommunication Institute (NTI)",
    date: "Aug – Sep 2025",
    subtitle: "Certificate of Achievement",
    description:
      "Completed practical training in data analysis and applied machine learning, with work across data preparation, feature engineering, model development, and evaluation.",
    tech: [
      "Machine Learning",
      "Data Analysis",
      "Python",
      "Scikit-learn",
      "Predictive Modeling",
    ],
    badge: "📊",
    image: ntiImg,
    link: "https://github.com/Saadawy-AI/Certifications/blob/main/03_NTI_Machine_Learning_for_Data_Analysis_Certificate_of_Achievement.pdf",
  },
  {
    title: "DEPI Top Performer Recognition",
    issuer: "Ministry of Communications and Information Technology (Egypt)",
    date: "2025",
    subtitle: "Top-Performing Student Recognition",
    description:
      "Recognized among the top-performing students in the DEPI Microsoft Data Engineer track across my governorate for strong performance and commitment throughout the program.",
    tech: ["Recognition", "DEPI", "Data Engineering", "Achievement"],
    badge: "🏅",
    image: topPerformerImg,
    link: "https://github.com/Saadawy-AI/Certifications/blob/main/01_DEPI_Microsoft_Data_Engineer_Top_Performer_Recognition.pdf",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative overflow-hidden px-5 py-24 sm:px-6 sm:py-28"
    >
      <div className="pointer-events-none absolute right-0 top-20 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-blue-500/[0.07] blur-[130px]" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-cyan-400">
            Certifications & Achievements
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Learning Backed by Credentials
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-400">
            Focused first on Data Engineering, strengthened by Big Data
            foundations, and complemented by applied Machine Learning.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2">
          {certifications.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className={`group overflow-hidden rounded-2xl border bg-[#08111f]/90 p-5 backdrop-blur-xl transition duration-300 hover:border-cyan-400/30 hover:shadow-[0_16px_48px_rgba(242,184,75,0.07)] sm:p-6 ${item.featured ? "border-cyan-400/25 ring-1 ring-cyan-400/10" : "border-white/10"}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/[0.08] text-xl">
                    {item.badge}
                  </div>
                  <div>
                    <h3 className="text-base font-bold leading-snug text-white sm:text-lg">{item.title}</h3>
                    <p className="mt-1 text-xs text-cyan-300">{item.subtitle}</p>
                  </div>
                </div>
                {item.featured && (
                  <span className="shrink-0 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-200">
                    Core Focus
                  </span>
                )}
                {item.status && (
                  <span className="shrink-0 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-200">
                    {item.status}
                  </span>
                )}
              </div>

              <div className="mt-5 overflow-hidden rounded-xl border border-white/10">
                {item.image ? (
                  <div className="bg-white/95">
                    <img
                      src={item.image}
                      alt={`${item.title} certificate preview`}
                      loading="lazy"
                      className="h-48 w-full object-contain p-3 sm:h-56"
                    />
                  </div>
                ) : (
                  <div className="relative flex h-56 flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_85%_15%,rgba(239,68,68,0.24),transparent_35%),linear-gradient(135deg,#101827_0%,#1f2937_55%,#111827_100%)] p-6 sm:h-64 sm:p-8">
                    <div className="absolute -right-12 -top-16 h-52 w-52 rounded-full border border-red-300/15" />
                    <div className="absolute -right-5 -top-9 h-40 w-40 rounded-full border border-red-300/15" />
                    <div className="relative flex items-center gap-2 text-sm font-black tracking-[0.28em] text-white">
                      <span className="h-2 w-2 rounded-full bg-red-400" />
                      {item.brand}
                    </div>
                    <div className="relative">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-red-200">
                        Big Data Certification
                      </p>
                      <p className="mt-2 max-w-sm text-3xl font-black leading-tight text-white sm:text-4xl">
                        BIG DATA
                        <span className="block text-red-300">ASSOCIATE</span>
                      </p>
                      <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4">
                        <span className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
                          Completed
                        </span>
                        <span className="text-xs font-medium text-gray-300">
                          AUGUST 2026
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px]">
                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.08] px-3 py-1.5 text-cyan-200">
                  {item.date}
                </span>
                <span className="text-gray-400">{item.issuer}</span>
              </div>

              <p className="mt-4 text-xs leading-6 text-gray-400 sm:text-sm">
                {item.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-[10px] text-gray-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-cyan-400/25 px-4 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/10"
              >
                View credential <span aria-hidden="true">↗</span>
              </a>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center">
          <p className="text-sm text-gray-400">
            Explore the complete collection of professional and technical credentials.
          </p>
          <a
            href="https://github.com/Saadawy-AI/Certifications"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-white"
          >
            Explore all certificates <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
