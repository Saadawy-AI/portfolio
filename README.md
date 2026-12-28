<div align="center">

# Muhammad Saadawy | Data Engineering Portfolio

### Data Engineering · Big Data · Applied Machine Learning

<p>
  <a href="https://saadawy-portfolio.vercel.app/"><img src="https://img.shields.io/badge/Live%20Portfolio-Visit-0A66C2?style=for-the-badge" alt="Live portfolio"></a>
  <a href="https://github.com/Saadawy-AI/portfolio/actions/workflows/ci.yml"><img src="https://github.com/Saadawy-AI/portfolio/actions/workflows/ci.yml/badge.svg?branch=main" alt="Portfolio CI"></a>
  <a href="public/cv.pdf"><img src="https://img.shields.io/badge/Resume-PDF-BD5D38?style=for-the-badge&logo=adobeacrobatreader&logoColor=white" alt="Resume PDF"></a>
  <a href="https://www.linkedin.com/in/muhammad-saadawy"><img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
  <a href="https://github.com/Saadawy-AI"><img src="https://img.shields.io/badge/GitHub-Projects-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"></a>
</p>

**Source code for my personal portfolio website, highlighting data platforms, distributed processing, and applied ML projects.**

</div>

---

## 🧭 About the portfolio

The site presents my technical work with **Data Engineering as the primary focus**, **Big Data and distributed systems as a supporting area**, and **Machine Learning as a complementary skill set**.

It brings together selected projects, technical skills, training, certifications, and a downloadable CV.

## 🧱 What visitors can explore

| Area | Focus |
|---|---|
| Data Engineering | ETL pipelines, orchestration, dimensional modelling, cloud lakehouse engineering, analytics |
| Big Data | Apache Spark, distributed processing, Kubernetes, and data-lake architecture |
| Applied ML | Predictive modelling and deployed machine-learning applications |
| Training and credentials | DEPI Data Engineering, Huawei Big Data Associate, NTI Machine Learning, and certificates |
| Projects | Five selected case studies with architecture, challenges, technology stacks, repositories, and available live demos |
| Portfolio assistant | Instant answers grounded in the published project, skills, training, and contact information |

## ⭐ Featured projects

| Project | Main focus | Technologies |
|---|---|---|
| [Egypt Air Quality Intelligence Platform](https://github.com/Saadawy-AI/Egypt-Air-Quality-Intelligence-Platform) · [Live Streamlit App](https://egypt-air-quality-intelligence-platform.streamlit.app/) | Air-quality platform designed for all 27 governorates (feed coverage varies by provider), with a documented Azure lakehouse target and a separately validated local PostgreSQL OLTP / Operations layer | Python, Kafka, Airflow, Databricks, PySpark, ADLS Gen2, Delta Lake, PostgreSQL 16 |
| [FHVHV Distributed Kubernetes Cluster](https://github.com/Saadawy-AI/fhvhv-distributed-data-cluster) | Four-device distributed data platform for NYC trip-duration prediction | K3s, Spark, MinIO, Airflow, Kafka pipeline events, PostgreSQL |
| [IKEA Shopping Analytics Platform](https://github.com/Saadawy-AI/Ikea-Shopping-Data-ML-Platform) | OLTP-to-warehouse analytics and sales forecasting | SQL Server, Python, Star Schema, XGBoost, Streamlit |
| [Smart City Real-Time Pipeline](https://github.com/Saadawy-AI/SmartCity) | Real-time multi-topic streaming and distributed processing | Kafka, Spark Structured Streaming, Docker, Parquet |
| [Road Collisions Prediction](https://github.com/Saadawy-AI/Road-Collisions-ML) · [Live Streamlit Demo](https://road-collision-severity-app.streamlit.app/) | Road-collision severity classification | CatBoost, scikit-learn, Pandas, Streamlit |

### EAQI source semantics and evidence limits

The project has **three implemented external API adapters**, not three equivalent observation feeds:

- **OpenAQ API v3:** station/sensor-reported measurements with dynamic sensor parameters and sensor-declared units. The main collector uses /measurements (original source measurement periods), while hourly means are a separate /hours resource. OpenAQ is optional and requires OPENAQ_API_KEY; the ingestion orchestrator skips it when the key is empty.
- **Open-Meteo Air Quality:** CAMS Global model output, including 15 requested variables and U.S. AQI indices. us_aqi is not an Egyptian regulatory AQI. The API request can ask for seven days, but the documented CAMS Global forecast product is five days; the actual returned time range must be checked.
- **Open-Meteo Weather:** hourly gridded weather forecasts using provider-default Best Match selection because the client sends no explicit models parameter. These are not weather-station observations.

The 27 governorates are the platform reporting scope, not a promise of complete coverage from each source. The latest qualified OpenAQ inventory (10 December 2026) approved zero sensors for ground-truth labels and is historical; no fresh inventory was available in the 25 December review. CAMS Global and the Open-Meteo Air Quality CAMS Global route are correlated access paths, not independent model ensemble members. See the [source correction audit](https://github.com/Saadawy-AI/Egypt-Air-Quality-Intelligence-Platform/blob/main/docs/reports/EAQI_SOURCE_CATALOG_CORRECTION_2026-12-25.md).

### EAQI data products and publication controls

The portfolio case study separates the platform's products instead of presenting every dataset as one live AQI feed:

- **Hourly AQI:** a CAMS Global modeled U.S. AQI snapshot for 27 governorates, with six pollutant sub-indices. Snapshot checks enforce governorate and governorate-hour uniqueness, forecast-horizon completeness, and source freshness. It is not an Egyptian regulatory AQI or a ground-monitoring network.
- **Monthly PM2.5 ranking:** a spatially weighted CAMS Global Gold product with 324 monthly facts (27 governorates × 12 months), 12-month completeness, and at least 95% temporal and spatial coverage per governorate-month.
- **Historical CAMS EAC4:** a separate reanalysis product with three-hourly, daily, and monthly outputs. Its consumer contract checks 6,696 / 837 / 27 rows and requires independent monthly verification.
- **Cross-source and seasonal research:** exact-UTC joins only; no interpolation, forward-fill, or backfill. The reviewed local OpenAQ comparison contained 703 observations from one Cairo sensor and a weather grid point roughly 43 km away, so it is exploratory rather than national validation.
- **Five-day forecast emulation:** a versioned research artifact, explicitly marked SUCCESS_RESEARCH_EMULATION_ONLY; the latest stored run covered 26 governorates, excluding Damietta. It is not an approved operational forecast.

Engineering controls include source-vintage and point-in-time feature checks, immutable dataset-manifest and artifact hashes, fail-closed human training approvals, snapshot freshness checks, Gold row-count and coverage contracts, and explicit separation of station observations from forecast and reanalysis model outputs. A separate Cairo PM2.5 v3 model candidate failed its cross-validation and holdout qualification gates; the portfolio does not claim a production ML deployment.

### EAQI architecture layers

| Layer | Responsibility | Principal components |
|---|---|---|
| Source adapters | Preserve provider-specific semantics and units | OpenAQ v3, Open-Meteo Air Quality / CAMS Global, Open-Meteo Weather, CAMS EAC4 reanalysis |
| Ingestion and transport | Normalize and validate events before transport | Python adapters, UTC and geographic validation, Azure Event Hubs topics (`air-quality`, `weather`, `openaq-measurements`); separate local Kafka notification topic |
| Orchestration and compute | Coordinate independent hourly, monthly, and historical products | Airflow workflow chain, Azure Databricks Serverless, PySpark, Delta Lake |
| Lakehouse and consumers | Publish independently validated analytical products | ADLS Gen2 Bronze, Delta Silver / Gold, versioned snapshots, Streamlit consumer |
| Operations and governance | Isolate service state and enforce publication / ML controls | PostgreSQL OLTP, freshness and coverage contracts, event-time lineage, immutable manifests, fail-closed training approval |

The Azure architecture is documented as the cloud target, while local Kafka / Spark are development services. Airflow workflow definitions describe orchestration; they are not evidence that the cloud pipeline is currently running. The Streamlit app reads versioned consumer snapshots and does not host the pipeline services.

## 🧰 Portfolio technology

| Layer | Tools |
|---|---|
| Frontend | React, Vite |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Icons | Lucide React, React Icons |
| Navigation | Responsive anchor navigation, independent project URLs, and a dedicated not-found page |
| Rendering and performance | Static HTML prerendering for project case studies, viewport-triggered section chunks, and optimized WebP screenshots |
| SEO | Per-project canonical URLs, Open Graph / Twitter cards, CreativeWork structured data, sitemap, and robots.txt |
| Code quality | ESLint and automated smoke tests |
| Package manager | npm |

## 🗺️ Application structure

```mermaid
flowchart TD
    A[Portfolio website] --> B[Home and introduction]
    A --> C[Projects]
    A --> D[Skills and experience]
    A --> E[Certifications]
    A --> F[Resume]
    C --> G[Project repositories]
    C --> H[Live demonstrations]
```

### EAQI: verified local OLTP implementation

The EAQI case study documents a distinct **PostgreSQL 16** operations database, egypt_air_operations, not a PostgreSQL analytics warehouse. Its canonical schema contains 10 public tables and six FK relationships across service registry/telemetry, control-action audit, stored anomaly-alert history, and notification recipients/preferences/events/deliveries/attempts. Airflow metadata uses a separate PostgreSQL service; the analytical dimensional warehouse belongs to Databricks / Delta Lake on ADLS Gen2.

The 11 December 2026 local implementation closeout recorded a six-tab Platform Operations Center, HTTP 200 health endpoint, and a Streamlit AppTest with zero exceptions. The hourly pollutant anomaly detector is parked; the record store is for historical alerts, not proof of live scoring. See the [EAQI OLTP ERD (PNG)](https://github.com/Saadawy-AI/Egypt-Air-Quality-Intelligence-Platform/blob/main/docs/architecture/erd/OLTP_OPERATIONS_ERD.png) and its [editable draw.io source](https://github.com/Saadawy-AI/Egypt-Air-Quality-Intelligence-Platform/blob/main/docs/architecture/erd/OLTP_OPERATIONS_ERD.drawio).

## Contact form and analytics

The contact form sends messages through the Vercel serverless endpoint at `/api/contact/` using Resend. Add these environment variables to the Vercel project before using the form:

- `RESEND_API_KEY`: Resend API key (keep it server-side; never expose it as a `VITE_*` variable).
- `CONTACT_TO_EMAIL`: inbox that should receive enquiries.
- `CONTACT_FROM_EMAIL`: sender address permitted by your Resend account. For production delivery to arbitrary recipients, verify a domain in Resend and use an address on that domain.
- `CONTACT_ALLOWED_ORIGINS` (optional): comma-separated exact origins allowed to submit the contact form. When empty, only `https://saadawy-portfolio.vercel.app` is allowed for browser-originated submissions.
- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (optional but strongly recommended): Upstash Redis REST credentials for shared IP-based rate limiting. When configured, the endpoint allows up to five valid contact-form requests per IP per 10-minute window. If the configured rate-limit service is unavailable, the endpoint fails closed; without these two variables, rate limiting is not active.

Copy `.env.example` for local configuration. Keep all secrets server-side; never use a `VITE_*` prefix for them. The form reports an unconfigured email service clearly and provides a visible direct-email fallback below the status message.

### Resend sender and free hosting domain

A Vercel `.vercel.app` address is a hosting URL, not a sending domain that you own or can verify in Resend. Resend's shared `onboarding@resend.dev` sender is intended for testing and may restrict recipients to the account owner or verified recipients. The current contact-form delivery test succeeded for the configured inbox, but that does not prove unrestricted delivery to every visitor. For public production enquiries, verify a domain you control in Resend and set `CONTACT_FROM_EMAIL` to an address on that verified domain. You do not need to purchase a domain just to keep the current portfolio online; until then, treat contact email as a limited test configuration.

Vercel Web Analytics uses the HTML script integration. Enable **Web Analytics** for the production Vercel project, then deploy; the custom-event helper queues events until the script loads.

## Interview preparation

A representative before/after SQL Server query example for the DEPI query-tuning exercises is available in [docs/query-optimization-example.md](docs/query-optimization-example.md). The 30–40% improvement stated in the CV and site refers to training exercises, not a production workload.

## 🚀 Run locally

### Prerequisites

- Node.js **20.19+** or **22.12+**
- npm

### Install and start

```bash
git clone https://github.com/Saadawy-AI/portfolio.git
cd portfolio
npm ci
npm run dev
```

Vite prints the local development URL after startup.

## 🏗️ Production build

```bash
npm run test:portfolio
npm run lint
npm run build
npm run preview
```

The production-ready static site is generated in `dist/`. The build also creates a crawlable HTML entry for each project at `dist/projects/<slug>/index.html`, project-specific social and canonical metadata, a `CreativeWork` JSON-LD block, a dated sitemap, and a custom 404 page. Below-the-fold sections are imported only when they approach the viewport.

## 📁 Source layout

```text
src/
├── components/
│   ├── chatbot/
│   ├── common/
│   ├── layout/
│   └── sections/
├── data/                        # Canonical project case-study data
├── assets/
└── utils/
public/
└── static assets, resume, robots.txt, and sitemap.xml
```

## 🔗 Links

- **Live website:** [saadawy-portfolio.vercel.app](https://saadawy-portfolio.vercel.app/)
- **Resume:** [public/cv.pdf](public/cv.pdf)
- **LinkedIn:** [Muhammad Saadawy](https://www.linkedin.com/in/muhammad-saadawy)
- **GitHub:** [Saadawy-AI](https://github.com/Saadawy-AI)

---

<div align="center"><sub>Designed and developed by Muhammad Mostafa Saadawy.</sub></div>

<!-- Profile repository ordering refresh: position 9 of 14 -->
