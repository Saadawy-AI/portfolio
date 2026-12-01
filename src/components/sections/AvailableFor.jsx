import { motion } from "framer-motion";
import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";

const items = [
  "Data Engineering Internships",
  "Junior Data Engineer Roles",
  "Big Data & Analytics Opportunities",
  "Cairo · Hybrid · Remote",
];

export default function AvailableFor() {
  return (
    <section className="border-y border-cyan-400/10 bg-gradient-to-r from-cyan-400/[0.05] via-blue-500/[0.035] to-cyan-400/[0.05] px-6 py-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        viewport={{ once: true }}
        className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-300">
            <BriefcaseBusiness size={19} />
          </span>
          <div>
            <p className="text-sm font-bold text-white">
              Open to new opportunities
            </p>
            <p className="mt-0.5 text-xs text-gray-400">
              Ready to contribute, learn, and grow with a data-focused team.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {items.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-black/20 px-3.5 py-2 text-xs font-medium text-gray-300"
            >
              {item}
            </span>
          ))}
        </div>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-white"
        >
          Let's connect <ArrowUpRight size={16} />
        </a>
      </motion.div>
    </section>
  );
}
