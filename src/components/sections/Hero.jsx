import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import { FaGithub, FaLinkedin } from "react-icons/fa";
 
import { MdEmail } from "react-icons/md";
import { HiArrowRight } from "react-icons/hi";
import { FiDownload } from "react-icons/fi";
import { BsChatDots } from "react-icons/bs";
import profile from "../../assets/profile.webp";

import Container from "../common/Container";
import Button from "../common/Button";
import { trackEvent } from "../../utils/analytics";
 
export default function Hero() {
  const resumeUrl = `${import.meta.env.BASE_URL}cv.pdf`;

  return (
    <section id="top" aria-labelledby="hero-title" className="relative flex min-h-screen items-center overflow-hidden px-0 pb-16 pt-28 lg:pt-32">
      {/* Background Glow */}
 
      <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-cyan-500/20 blur-[140px]" />

      <div className="pointer-events-none absolute right-0 bottom-0 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[160px]" />

      <div className="pointer-events-none absolute inset-0 
      bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),
      linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px)] 
      bg-[size:50px_50px]" />

      <Container className="relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* LEFT SIDE */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
          >

            <div className="mb-7 flex items-center gap-3 lg:hidden">
              <img src={profile} alt="Muhammad Mostafa Saadawy" className="h-16 w-16 rounded-2xl border border-cyan-400/25 object-cover" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-300">Data Engineering</p>
                <p className="mt-1 text-[11px] text-gray-400">Data Insights · Analytics</p>
              </div>
            </div>

            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-400">

              Hello, I'm

            </p>

            <h1 id="hero-title" className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">

              Muhammad{" "}

              <span className="text-cyan-400">

                Mostafa Saadawy

              </span>

            </h1>

            <div className="mt-5 h-10 text-xl font-semibold text-gray-300 sm:text-2xl">

              <TypeAnimation
                sequence={[
                  "Data Engineer",
                  2200,
                  "Big Data Engineer",
                  1800,
                  "Analytics Engineer",
                  1800,
                ]}
                speed={50}
                repeat={Infinity}
              />

            </div>
 
            <p className="mt-6 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base sm:leading-8">

              I build end-to-end Data Engineering solutions — from batch and
              streaming ETL pipelines to orchestration, dimensional warehouses,
              and cloud analytics. My core toolkit includes Python, SQL, Spark,
              Kafka, Airflow, and Azure, complemented by Big Data and practical
              Machine Learning experience.

            </p>

            <div className="mt-5 flex flex-wrap gap-2 text-xs text-gray-300">
              <span className="rounded-lg border border-cyan-400/20 bg-cyan-400/[0.08] px-3 py-1.5">
                End-to-End ETL
              </span>

              <span className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-2">
                Data Warehousing
              </span>

              <span className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-2">
                Batch & Streaming
              </span>
            </div>
            {/* BUTTONS */}

            <div className="mt-8 flex flex-wrap gap-3">

              <Button
 
                onClick={() =>
                  document
                    .getElementById("projects")
                    ?.scrollIntoView({
                      behavior: "smooth",
                    })
                }
                onTrack={() => trackEvent("hero_view_projects")}
              >
                View Projects

                <HiArrowRight className="ml-2 h-5 w-5" />

              </Button>
 
              <Button
              variant="outline"
              href={resumeUrl}
              download
              onTrack={() => trackEvent("resume_download", { source: "hero" })}
            >
              <FiDownload className="mr-2 h-5 w-5" />
              Download Resume
            </Button>

              <Button
                variant="ghost"
                href="mailto:elsameenm@gmail.com"
                className="border border-white/10 bg-white/5"
                onTrack={() => trackEvent("contact_click", { source: "hero" })}
              >
                <BsChatDots className="mr-2 h-5 w-5" />
                Contact Me
              </Button>

            </div>
            {/* SOCIALS */}

            <div className="mt-8 flex gap-5">

              <a
                href="https://github.com/Saadawy-AI"
                aria-label="GitHub profile"
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent("social_click", { platform: "github", source: "hero" })}
                className="transition hover:text-cyan-400"
              >
                <FaGithub size={23} />
              </a>

              <a
                href="https://www.linkedin.com/in/muhammad-saadawy-b52b01226/"
                aria-label="LinkedIn profile"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("social_click", { platform: "linkedin", source: "hero" })}
                className="transition hover:text-cyan-400"
              >
                <FaLinkedin size={23} />
              </a>
 
              <a
                href="mailto:elsameenm@gmail.com"
                aria-label="Send email"
                onClick={() => trackEvent("contact_click", { source: "hero_email_icon" })}
                className="transition hover:text-cyan-400"
              >
                <MdEmail size={23} />
              </a>

            </div>

            {/* STATS */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-10 grid grid-cols-3 gap-2 sm:gap-4"
            >

              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-center backdrop-blur-xl sm:rounded-2xl sm:p-5">

                <h2 className="text-2xl font-bold text-cyan-400 sm:text-3xl">

                  10+

                </h2>

                <p className="mt-1.5 text-[10px] leading-4 text-gray-400 sm:mt-2 sm:text-sm">

                  ETL Pipelines Built

                </p>

              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-center backdrop-blur-xl sm:rounded-2xl sm:p-5">

                <h2 className="text-2xl font-bold text-cyan-400 sm:text-3xl">

                  5+

                </h2>

                <p className="mt-1.5 text-[10px] leading-4 text-gray-400 sm:mt-2 sm:text-sm">

                  Warehouse Schemas

                </p>

              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-center backdrop-blur-xl sm:rounded-2xl sm:p-5">

                <h2 className="text-2xl font-bold text-cyan-400 sm:text-3xl">

                  27

                </h2>

                <p className="mt-1.5 text-[10px] leading-4 text-gray-400 sm:mt-2 sm:text-sm">

                  Governorates in platform scope

                </p>

              </div>

            </motion.div>

          </motion.div>

          {/* RIGHT SIDE */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="relative hidden h-[560px] w-full max-w-[620px] items-center justify-center lg:flex xl:h-[600px]"
          >

            {/* Glow */}

            <div className="pointer-events-none absolute h-[470px] w-[470px] rounded-full bg-cyan-500/10 blur-[100px]" />

            {/* IMAGE CARD */}

            <motion.div
              whileHover={{
                scale: 1.03,
              }}
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10 overflow-hidden rounded-[35px]
              border border-cyan-400/20
              bg-white/5
              p-3 xl:p-4
              backdrop-blur-xl
              shadow-[0_0_70px_rgba(34,211,238,.15)]"
            >
 
              <img
                src={profile}
                alt="Muhammad Mostafa Saadawy portrait"
                loading="eager"
                fetchPriority="high"
                className="h-[340px] w-[190px] rounded-[25px] object-cover xl:h-[410px] xl:w-[260px]"
              />
            </motion.div>

            {/* FLOATING SKILLS — six balanced labels around the portrait, with clear space between labels and image */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ repeat: Infinity, duration: 3.4, ease: "easeInOut" }}
              className="absolute left-1/2 top-2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-cyan-400/30 bg-[#111827]/95 px-3 py-1.5 text-xs font-semibold shadow-lg shadow-cyan-950/30 backdrop-blur-lg xl:px-4 xl:py-2 xl:text-sm"
            >
              Data Engineering
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 3.8, ease: "easeInOut" }}
              className="absolute left-0 top-[27%] z-20 whitespace-nowrap rounded-full border border-cyan-400/30 bg-[#111827]/95 px-2 py-1.5 text-[10px] font-semibold shadow-lg shadow-cyan-950/30 backdrop-blur-lg xl:px-3 xl:py-2 xl:text-xs"
            >
              Data Insights
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4.1, ease: "easeInOut" }}
              className="absolute right-0 top-[27%] z-20 whitespace-nowrap rounded-full border border-cyan-400/30 bg-[#111827]/95 px-2 py-1.5 text-[10px] font-semibold shadow-lg shadow-cyan-950/30 backdrop-blur-lg xl:px-3 xl:py-2 xl:text-xs"
            >
              Data Orchestration
            </motion.div>

            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ repeat: Infinity, duration: 3.6, ease: "easeInOut" }}
              className="absolute bottom-[27%] left-0 z-20 whitespace-nowrap rounded-full border border-cyan-400/30 bg-[#111827]/95 px-2 py-1.5 text-[10px] font-semibold shadow-lg shadow-cyan-950/30 backdrop-blur-lg xl:px-3 xl:py-2 xl:text-xs"
            >
              Data Warehousing
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 4.2, ease: "easeInOut" }}
              className="absolute bottom-[27%] right-0 z-20 whitespace-nowrap rounded-full border border-cyan-400/30 bg-[#111827]/95 px-2 py-1.5 text-[10px] font-semibold shadow-lg shadow-cyan-950/30 backdrop-blur-lg xl:px-3 xl:py-2 xl:text-xs"
            >
              Azure Cloud
            </motion.div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 3.8, ease: "easeInOut" }}
              className="absolute bottom-2 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-cyan-400/30 bg-[#111827]/95 px-4 py-1.5 text-xs font-semibold shadow-lg shadow-cyan-950/30 backdrop-blur-lg xl:px-5 xl:py-2 xl:text-sm"
            >
              ETL Pipelines
            </motion.div>

          </motion.div>

        </div>

      </Container>

      {/* SCROLL INDICATOR */}

      <motion.div
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 1.6,
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >

        <div className="flex h-12 w-7 justify-center rounded-full border border-gray-500">

          <motion.div
            animate={{
              y: [4, 18, 4],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.6,
            }}
            className="mt-2 h-3 w-3 rounded-full bg-cyan-400"
          />

        </div>

      </motion.div>

    </section>
  );
 
}
