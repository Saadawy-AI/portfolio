import { FaAward } from "react-icons/fa";

const certifications = [
  {
    title: "Huawei Big Data Associate",
    issuer: "Huawei ICT Academy / NTI",
    date: "4–30 Aug 2026",
    note: "80 training hours · 95% score",
    href: "https://github.com/Saadawy-AI/Certifications/blob/main/09_Huawei_Big_Data_Associate_Certificate.pdf",
  },
  {
    title: "Microsoft Data Engineer",
    issuer: "DEPI · MCIT",
    date: "Jun–Dec 2025",
    note: "Certificate of Achievement",
    href: "https://github.com/Saadawy-AI/Certifications/blob/main/02_DEPI_Microsoft_Data_Engineer_Certificate_of_Achievement.pdf",
  },
  {
    title: "Machine Learning for Data Analysis",
    issuer: "National Telecommunication Institute",
    date: "Aug–Sep 2025",
    note: "92% course score",
    href: "https://github.com/Saadawy-AI/Certifications/blob/main/03_NTI_Machine_Learning_for_Data_Analysis_Certificate_of_Achievement.pdf",
  },
  {
    title: "DEPI Top Performer Recognition",
    issuer: "MCIT · Egypt",
    date: "2025",
    note: "Top-Performing Student Recognition",
    href: "https://github.com/Saadawy-AI/Certifications/blob/main/01_DEPI_Microsoft_Data_Engineer_Top_Performer_Recognition.pdf",
  },
  {
    title: "Business English Track",
    issuer: "DEPI",
    date: "2025",
    note: "Certified",
    href: "https://github.com/Saadawy-AI/Certifications/blob/main/04_DEPI_English_Business_Track_Certified.pdf",
  },
  {
    title: "Clean Code",
    issuer: "Mahara-Tech · ITI",
    date: "2026",
    note: "Course certificate",
    href: "https://github.com/Saadawy-AI/Certifications/blob/main/06_Mahara_Tech_Clean_Code_Certificate.pdf",
  },
];

export default function Certifications() {
  return (
    <section aria-labelledby="certifications-title" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="familiar-skills-panel credentials-panel overflow-hidden rounded-2xl p-5 sm:p-6">
          <div className="mb-6 max-w-2xl">
            <p className="credentials-eyebrow mb-2 text-xs font-semibold tracking-[0.12em]">CERTIFICATIONS</p>
            <h2 id="certifications-title" className="credentials-heading text-3xl font-semibold tracking-tight sm:text-4xl">Training backed by credentials.</h2>
            <p className="credentials-copy mt-3 text-sm leading-6">Selected professional and technical certificates, with links to the source documents.</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {certifications.map((item) => (
              <article
                key={item.title}
                className="credentials-card flex min-h-[150px] flex-col rounded-xl border p-4 transition hover:-translate-y-0.5"
              >
                <div className="flex items-start gap-3">
                  <div className="credentials-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border">
                    <FaAward />
                  </div>
                  <div className="min-w-0">
                    <h3 className="credentials-title text-sm font-semibold leading-5">{item.title}</h3>
                    <p className="credentials-issuer mt-1 text-xs">{item.issuer}</p>
                  </div>
                </div>
                <p className="credentials-meta mt-4 text-xs">{item.date} · {item.note}</p>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="credentials-link mt-auto pt-4 text-xs font-semibold transition">
                  View credential ↗
                </a>
              </article>
            ))}
          </div>

          <a href="https://github.com/Saadawy-AI/Certifications" target="_blank" rel="noopener noreferrer" className="credentials-all-link mt-6 inline-flex rounded-lg border px-4 py-2.5 text-sm font-semibold transition">
            Explore all certificates →
          </a>
        </div>
      </div>
    </section>
  );
}
