import { motion } from "framer-motion";
import myPhoto from "../../assets/about.webp";

const stats = [
  { number: "10+", label: "ETL Pipelines Built" },
  { number: "5+", label: "Warehouse Schemas Designed" },
  { number: "4", label: "Devices in Distributed Cluster" },
  { number: "2027", label: "Expected Graduation" },
];

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-10 text-center"
      >
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-cyan-400">
          The Engineer Behind the Work
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">About Me</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-400">
          Focused on building reliable data pipelines, analytics-ready
          warehouses, and scalable data platforms.
        </p>
      </motion.div>

      <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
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
                className="w-full max-w-[300px] rounded-[1.5rem] object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 rounded-xl border border-cyan-400/20 bg-[#08111f] px-4 py-2.5 shadow-xl">
              <p className="text-[11px] text-gray-400">Core specialization</p>
              <p className="mt-0.5 text-sm font-bold text-cyan-300">Data Engineering</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-400">
            From raw data to reliable insight
          </p>
          <h3 className="text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
            I build the systems that make data useful.
          </h3>

          <p className="mt-4 text-sm leading-7 text-gray-300">
            I'm a final-year B.Sc. Computer Science and Artificial Intelligence
            student at Minya National University (Class of 2027), specializing
            in Data Engineering. I design end-to-end workflows for data
            ingestion, transformation, orchestration, warehousing, and
            analytics — with a strong focus on reliability and maintainability.
          </p>

          <p className="mt-3 text-sm leading-7 text-gray-400">
            My core experience comes from building batch and streaming ETL
            pipelines, dimensional data models, and cloud analytics workflows
            through the DEPI Data Engineering track. I also build distributed
            data platforms and have hands-on experience with Hadoop, Spark,
            Kafka, Flink, and the wider Big Data ecosystem.
          </p>

          <p className="mt-4 text-base leading-8 text-gray-400">
            Machine Learning is a complementary skill set: it helps me prepare
            analytics-ready data and connect robust data pipelines to practical
            predictive applications.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {[
              "DEPI Data Engineering",
              "ETL & Data Warehousing",
              "Huawei Big Data Associate",
              "Distributed Data Systems",
              "NTI Machine Learning",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-3 py-1.5 text-[11px] font-medium text-cyan-200"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08, duration: 0.5 }}
            className="rounded-xl border border-white/10 bg-[#08111f]/90 p-5 text-center transition hover:-translate-y-1 hover:border-cyan-400/30"
          >
            <p className="text-2xl font-bold text-cyan-300">{item.number}</p>
            <p className="mt-1.5 text-xs leading-5 text-gray-400">{item.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
