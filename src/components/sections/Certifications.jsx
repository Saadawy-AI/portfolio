import { motion } from "framer-motion";
import depiImg from "../../assets/certificates/depi-achievement.png";
import gdgImg from "../../assets/certificates/gdg-ai.png";
import ntiImg from "../../assets/certificates/NTI Certification.jpg";
import topPerformerImg from "../../assets/certificates/top-performer.png";
import huaweiImg from "../../assets/certificates/huawei-big-data-associate.webp";

const certifications = [
  {
    title: "Huawei Big Data Associate",
    issuer: "Huawei ICT Academy-Egypt",
    date: "August 2026",
    subtitle: "Associate Training Certificate",
    description:
      "Completed an 80-hour, hands-on Big Data program covering distributed storage, batch and stream processing, data querying, and core Hadoop ecosystem technologies. Achieved a 95% final score and completed a practical graduation project.",
    tech: [
      "95% Final Score",
      "80 Training Hours",
      "Hadoop",
      "Spark",
      "Flink",
      "Kafka",
      "Hive",
      "HBase",
    ],
    badge: "🏆",
    featured: true,
    image: huaweiImg,
    link: "https://github.com/Saadawy-AI/Certifications/blob/main/09_Huawei_Big_Data_Associate_Certificate.pdf",
  },
  {
    title: "Microsoft Data Engineer",
    issuer: "Digital Egypt Pioneers Program (DEPI) · MCIT",
    date: "Jun – Dec 2025",
    subtitle: "Certificate of Achievement",
    description:
      "Completed a six-month Data Engineering track covering data integration, ETL pipelines, data modeling, warehousing, big data processing, and Microsoft Azure analytics services through practical projects.",
    tech: [
      "Data Engineering",
      "ETL",
      "Data Modeling",
      "Data Warehousing",
      "Apache Spark",
      "Kafka",
      "Airflow",
      "Azure",
    ],
    badge: "🚀",
    image: depiImg,
    link: "https://github.com/Saadawy-AI/Certifications/blob/main/02_DEPI_Microsoft_Data_Engineer_Certificate_of_Achievement.pdf",
  },
  {
    title: "Machine Learning for Data Analysis",
    issuer: "National Telecommunication Institute (NTI)",
    date: "Aug – Sep 2025",
    subtitle: "Certificate of Achievement",
    description:
      "Completed 90 technical training hours in data analysis and applied machine learning, with practical work across data preparation, feature engineering, model development, and evaluation.",
    tech: [
      "92% Final Score",
      "90 Technical Hours",
      "Machine Learning",
      "Data Analysis",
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
  {
    title: "Build with AI",
    issuer: "Google Developer Groups OnCampus · Arab Open University",
    date: "2026",
    subtitle: "Certificate of Attendance & Completion",
    description:
      "Completed a practical workshop covering Generative AI, prompt engineering, and the use of modern AI tools to explore and build useful solutions.",
    tech: ["Generative AI", "Prompt Engineering", "AI Tools"],
    badge: "🤖",
    image: gdgImg,
    link: "https://github.com/Saadawy-AI/Certifications/blob/main/05_Build_with_AI_GDG_Certificate.pdf",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative overflow-hidden px-6 py-32"
    >
      <div className="pointer-events-none absolute right-0 top-20 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-blue-500/[0.07] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-400">
            Certifications & Achievements
          </p>
          <h2 className="text-4xl font-black text-white lg:text-5xl">
            Proof of Continuous Learning
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-400">
            Selected credentials and training milestones across Big Data,
            Data Engineering, Machine Learning, and Artificial Intelligence.
          </p>
        </motion.div>

        <div className="grid gap-7 md:grid-cols-2">
          {certifications.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className={`group overflow-hidden rounded-3xl border bg-[#08111f]/90 p-6 backdrop-blur-xl transition duration-300 hover:border-cyan-400/30 hover:shadow-[0_20px_70px_rgba(6,182,212,0.08)] sm:p-7 ${item.featured ? "border-red-400/25 ring-1 ring-red-400/10" : "border-white/10"}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.08] text-2xl">
                    {item.badge}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    <p className="mt-1 text-sm text-cyan-300">{item.subtitle}</p>
                  </div>
                </div>
                {item.featured && (
                  <span className="shrink-0 rounded-full border border-red-400/25 bg-red-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-red-200">
                    Featured
                  </span>
                )}
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
                {item.image ? (
                  <div className="bg-white/95">
                    <img
                      src={item.image}
                      alt={`${item.title} certificate preview`}
                      loading="lazy"
                      className="h-56 w-full object-contain p-3 sm:h-64"
                    />
                  </div>
                ) : (
                  <div className="relative flex h-56 flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_85%_15%,rgba(239,68,68,0.24),transparent_35%),linear-gradient(135deg,#101827_0%,#1f2937_55%,#111827_100%)] p-6 sm:h-64 sm:p-8">
                    <div className="absolute -right-12 -top-16 h-52 w-52 rounded-full border border-red-300/15" />
                    <div className="absolute -right-5 -top-9 h-40 w-40 rounded-full border border-red-300/15" />
                    <div className="relative flex items-center gap-2 text-sm font-black tracking-[0.28em] text-white">
                      <span className="h-2 w-2 rounded-full bg-red-400" />
                      HUAWEI
                    </div>
                    <div className="relative">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-red-200">
                        Big Data Certification
                      </p>
                      <p className="mt-2 max-w-sm text-3xl font-black leading-tight text-white sm:text-4xl">
                        BIG DATA
                        <span className="block text-red-300">ASSOCIATE</span>
                      </p>
                      <div className="mt-5 flex items-end justify-between border-t border-white/15 pt-4">
                        <div>
                          <p className="text-3xl font-black text-white">95%</p>
                          <p className="text-[10px] uppercase tracking-[0.16em] text-gray-400">
                            Final Score
                          </p>
                        </div>
                        <p className="text-right text-xs font-medium text-gray-300">
                          80 HOURS
                          <br />
                          AUGUST 2026
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.08] px-3 py-1.5 text-cyan-200">
                  {item.date}
                </span>
                <span className="text-gray-400">{item.issuer}</span>
              </div>

              <p className="mt-5 text-sm leading-7 text-gray-400">
                {item.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {item.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[11px] text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-full border border-cyan-400/25 px-5 py-2.5 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/10"
              >
                View credential <span aria-hidden="true">↗</span>
              </a>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center">
          <p className="text-sm text-gray-400">
            Nine certificates and recognitions across technical and professional development.
          </p>
          <a
            href="https://github.com/Saadawy-AI/Certifications"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-white"
          >
            Explore the complete certificates collection <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
