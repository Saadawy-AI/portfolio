import { motion, useReducedMotion } from "framer-motion";

export default function About() {
  const shouldReduceMotion = useReducedMotion() !== false;

  return (
    <section aria-labelledby="about-title" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-9 lg:grid-cols-[0.72fr_1.28fr]">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="flex justify-center"
        >
          <img
            src="/images/profile-360.webp"
            srcSet="/images/profile-360.webp 360w, /images/profile-560.webp 560w, /images/profile.webp 760w"
            sizes="280px"
            alt="Muhammad Saadawy"
            width="560"
            height="700"
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full max-w-[280px] rounded-3xl border border-white/10 object-cover"
          />
        </motion.div>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl"
        >
          <p className="mb-2 text-xs font-semibold tracking-[0.12em] text-amber-300">ABOUT</p>
          <h2 id="about-title" className="text-3xl font-semibold tracking-tight text-[#E8ECF4] sm:text-4xl">I care about the work before the dashboard.</h2>
          <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base">
            I like the part of data work that happens before the dashboard: getting messy sources to arrive on time, in the right shape, with a clear history.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">
            My largest project is an air-quality data platform designed around Egypt's 27 governorates. Actual observation coverage varies by provider, so I distinguish platform scope from confirmed data coverage.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">
            I'm studying for a B.Sc. in Computers and Artificial Intelligence at Minia National University (expected 2027). I build with Python, SQL, Spark, Kafka, and Airflow, with Big Data systems and applied Machine Learning supporting my core Data Engineering work.
          </p>
          <a href="#experience" className="mt-5 inline-flex text-sm font-semibold text-amber-300 hover:text-amber-200">View training and education →</a>
        </motion.div>
      </div>
    </section>
  );
}
