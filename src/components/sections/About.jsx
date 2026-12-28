
export default function About() {
  return (
    <section aria-labelledby="about-title" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-9 lg:grid-cols-[0.72fr_1.28fr]">
        <dl className="glass-surface grid gap-5 rounded-2xl p-6">
          {[["Focus", "Batch and streaming pipelines"], ["Platform scope", "27 governorates, air quality"], ["Studying", "Computers and AI, class of 2027"], ["Looking for", "Internship or junior data engineering role"]].map(([term, value]) => (
            <div key={term} className="border-l-2 border-amber-300 pl-4">
              <dt className="text-xs text-slate-400">{term}</dt>
              <dd className="mt-1 text-base font-semibold text-[#E8ECF4]">{value}</dd>
            </div>
          ))}
        </dl>
        <div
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
        </div>
      </div>
    </section>
  );
}
