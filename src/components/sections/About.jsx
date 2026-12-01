import { motion } from "framer-motion";
import myPhoto from "../../assets/about.webp";

const stats = [
  { number: "4", label: "Devices in Distributed Cluster" },
  { number: "32", label: "Spark Cluster CPU Cores" },
  { number: "95%", label: "Huawei Big Data Score" },
  { number: "2027", label: "Expected Graduation" },
];

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center"
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-400">
          The Engineer Behind the Work
        </p>
        <h2 className="text-4xl font-black text-white lg:text-5xl">About Me</h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-400">
          A practical, project-driven approach to building data platforms,
          reliable pipelines, and intelligent applications.
        </p>
      </motion.div>

      <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-white/[0.04] p-2 shadow-[0_20px_80px_rgba(6,182,212,0.10)]">
              <img
                src={myPhoto}
                alt="Muhammad Mostafa Saadawy"
                loading="lazy"
                className="w-full max-w-[360px] rounded-[1.5rem] object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-5 rounded-2xl border border-cyan-400/20 bg-[#08111f] px-5 py-3 shadow-xl">
              <p className="text-xs text-gray-400">Focused on</p>
              <p className="mt-1 font-bold text-cyan-300">Data Engineering</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-cyan-400">
            From raw data to reliable insight
          </p>
          <h3 className="text-3xl font-black leading-tight text-white sm:text-4xl">
            I build the systems that make data useful.
          </h3>

          <p className="mt-6 text-base leading-8 text-gray-300">
            I'm a final-year B.Sc. Computer Science and Artificial Intelligence
            student at Minya National University (Class of 2027), specializing
            in Data Engineering and Big Data. I enjoy designing complete data
            workflows — from ingestion and transformation to distributed
            processing, orchestration, storage, and analytics.
          </p>

          <p className="mt-4 text-base leading-8 text-gray-400">
            My learning journey combines the DEPI Microsoft Data Engineer track,
            Huawei Big Data Associate training, and NTI Machine Learning for
            Data Analysis. Across hands-on work, I've used Python, SQL, Spark,
            Kafka, Airflow, Hadoop, Azure analytics services, and modern
            machine learning tools.
          </p>

          <p className="mt-4 text-base leading-8 text-gray-400">
            I care about more than getting a pipeline to run. I focus on clear
            data models, dependable processing, maintainable code, and systems
            that make downstream analytics and decision-making easier.
          </p>

          <div className="mt-7 flex flex-wrap gap-2.5">
            {[
              "Huawei Big Data Associate",
              "DEPI Data Engineering",
              "NTI Machine Learning",
              "Distributed Data Systems",
              "Azure Analytics",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-4 py-2 text-xs font-medium text-cyan-200"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08, duration: 0.5 }}
            className="rounded-2xl border border-white/10 bg-[#08111f]/90 p-6 text-center transition hover:-translate-y-1 hover:border-cyan-400/30"
          >
            <p className="text-3xl font-black text-cyan-300">{item.number}</p>
            <p className="mt-2 text-sm leading-6 text-gray-400">{item.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
