
const projects = [
  {
      slug: "egypt-air-quality-intelligence-platform",
      anchor: "air-quality",
      shortTitle: "Air Quality Intelligence Platform",
      filters: ["Data Engineering", "Streaming", "Big Data", "ETL", "Cloud", "Analytics"],
      status: "Implemented",
      result: "3 implemented API adapters · 27 governorates in platform scope",
      title: "Egypt Air Quality Intelligence Platform",
      seoDescription: "Governed 27-governorate air-quality platform with modeled AQI, monthly PM2.5, historical reanalysis, lineage, and product-specific quality gates.",
      category: "End-to-End Data Engineering & Cloud Lakehouse",
      image: "/images/projects/egypt-air-quality.webp",
      problem:
        "Air-quality and weather data for Egypt comes from independent providers with different schemas, timestamps, geographic coverage, and measurement semantics. The platform needs a traceable pipeline that can publish reliable products without confusing station observations, provider AQI, and research model outputs.",
      solution:
        "Implemented a governed source-to-consumption platform with three distinct API adapters, Python normalization and validation, Kafka-compatible event transport, Airflow orchestration, and a Databricks / PySpark / Delta Lake lakehouse. The hourly AQI workflow is orchestrated as source publishing → Bronze AvailableNow → Silver AvailableNow → AQI Gold → validated snapshot export. Separate workflows publish monthly PM2.5 analytics and historical CAMS EAC4 products. Local Kafka / Spark support development; they are not interchangeable with the Azure Event Hubs / ADLS / Databricks cloud path. Operational telemetry, notification history, and audit records remain in an isolated PostgreSQL OLTP boundary.",
      impact:
        "Established a 27-governorate reporting platform with independently qualified data products, explicit source semantics, dimensional Silver processing, and validated Gold snapshots. The implementation separates hourly modeled US AQI, 12-month governorate PM2.5 rankings, historical CAMS EAC4 analysis, and exploratory cross-source / seasonal research. Its strongest engineering contribution is the governance around freshness, coverage, event-time lineage, snapshot integrity, and model-release eligibility—not a claim that sparse station data or research forecasts are production ground truth. The separate PostgreSQL 16 operations schema contains 10 public tables and 6 foreign-key relationships; the six-tab Operations dashboard was locally tested with zero AppTest exceptions in the 11 December 2026 closeout.",
      architecture:
        "Cloud target: OpenAQ v3 + Open-Meteo Air Quality (CAMS Global modeled output) + Open-Meteo Weather → Python ingestion / normalization / validation → Azure Event Hubs Kafka endpoint (air-quality, weather, openaq-measurements) → ADLS Gen2 Bronze → Azure Databricks Serverless / PySpark → Delta Silver → separate Gold publishers and consumer snapshots → Streamlit. Airflow coordinates the defined workflow sequence: source publishing → Bronze AvailableNow → Silver AvailableNow → AQI Gold → export. Monthly PM2.5 analytics and historical CAMS EAC4 use separate Silver / Gold / export workflows. Local Kafka also defines silver-batch-notifications for the local development path. Checkpoints are isolated from business-data filesystems. PostgreSQL stores operations only; Airflow metadata uses a different PostgreSQL service, while analytical facts and dimensions remain in Delta Lake / Unity Catalog.",
      flow: [
        "Provider APIs",
        "Python adapters & validation",
        "Azure Event Hubs",
        "ADLS Gen2 Bronze",
        "Databricks / PySpark Silver",
        "Gold publishers & snapshots",
        "Streamlit consumers",
      ],
      facts: [
        { value: "3", label: "Implemented API adapters", note: "OpenAQ v3 · Open-Meteo Air Quality · Open-Meteo Weather" },
        { value: "27", label: "Governorates in reporting scope", note: "Coverage is qualified separately for each product" },
        { value: "324", label: "Monthly PM2.5 Gold rows", note: "27 governorates × 12 months" },
        { value: "6,696", label: "Historical EAC4 3-hourly rows", note: "Separate atmospheric reanalysis product" },
      ],
      architectureLayers: [
        {
          title: "Source adapters",
          summary: "Implemented provider integrations with distinct data semantics.",
          details: [
            "OpenAQ API v3: optional-key, per-sensor station measurements with sensor-declared parameters and units; /measurements and /hours remain separate resources.",
            "Open-Meteo Air Quality: 15 requested variables from CAMS Global model output, including U.S. AQI sub-indices.",
            "Open-Meteo Weather: six hourly gridded variables using provider-default Best Match selection.",
            "CAMS EAC4: a separate atmospheric reanalysis cohort, not another CAMS Global forecast feed.",
          ],
        },
        {
          title: "Ingestion & event transport",
          summary: "Python normalization with explicit cloud and local-development boundaries.",
          details: [
            "Python adapters validate source schemas, finite values, geographic bounds, units, UTC timestamps, and source / sensor lineage.",
            "Azure Event Hubs Kafka endpoint topics: air-quality, weather, and openaq-measurements.",
            "The local Kafka development path also defines silver-batch-notifications; it is not an Azure Event Hubs topic.",
          ],
        },
        {
          title: "Orchestration & distributed processing",
          summary: "Airflow coordinates separate product workflows; compute and orchestration are distinct concerns.",
          details: [
            "Hourly AQI sequence: source publishing → Bronze AvailableNow → Silver AvailableNow → AQI Gold → validated consumer snapshot export.",
            "Monthly PM2.5 and historical CAMS EAC4 have separate Silver, Gold, verification, and export workflows.",
            "The cloud target uses Azure Databricks Serverless, PySpark, and Delta Lake; local Kafka / Spark support development and diagnostics.",
          ],
        },
        {
          title: "Lakehouse & consumer products",
          summary: "Layered analytical storage with independent, versioned outputs.",
          details: [
            "ADLS Gen2 holds the cloud Bronze landing layer; Databricks Delta tables provide dimensional Silver and separate Gold products.",
            "Snapshot publishers validate product-specific grain, coverage, freshness, and required fields before consumer publication.",
            "The Streamlit app consumes versioned snapshots and research artifacts; it does not run Kafka, Airflow, Spark, PostgreSQL, or Databricks.",
          ],
        },
        {
          title: "Operational plane & governance",
          summary: "Operational state remains isolated from analytical facts and model-release controls.",
          details: [
            "PostgreSQL operations schema: 10 public tables and six foreign-key relationships, separate from Airflow metadata PostgreSQL and the Delta analytical lakehouse.",
            "Quality controls cover event-time lineage, product-specific coverage, freshness, independent snapshot verification, and exact-UTC research joins.",
            "ML training is fail-closed behind scoped human approval, immutable manifests and hashes, source-cohort alignment, and point-in-time availability checks.",
          ],
        },
      ],
      dataset:
        "OpenAQ API v3 contributes optional-key, per-sensor station measurement records with sensor-declared parameters and units; /measurements and /hours remain distinct resources. Open-Meteo Air Quality contributes 15 requested CAMS Global model variables and U.S. AQI indices, while Open-Meteo Weather supplies gridded hourly forecasts using provider-default Best Match selection; a seven-day request does not guarantee seven complete forecast days. CAMS EAC4 reanalysis and archived CAMS Global forecast vintages are separate modeled research cohorts. The data model preserves source identity, sensor identity, event-time and retrieval-time lineage, provider units, multiple readings within an hour, and Africa/Cairo reporting context. The latest qualified OpenAQ inventory reviewed on 10 December 2026 approved zero sensors as ground-truth labels; a fresh inventory was not available in the 25 December review.",
      challenges: [
        "Preserving source, sensor, cohort, and extraction-run lineage while preventing duplicate or conflicting events from collapsing into one hourly row.",
        "Keeping station observations, CAMS reanalysis, forecast vintages, derived indices, and weather-model outputs semantically distinct.",
        "Building point-in-time feature checks so an operational predictor cannot use information that became available after the prediction origin.",
        "Handling incomplete governorate coverage, stale source snapshots, spatial-support mismatch, and sparse OpenAQ station evidence without inventing measurements.",
        "Separating the analytical lakehouse from operational PostgreSQL and keeping local development services distinct from the Azure execution path.",
      ],
      learned:
        "How to build cloud-oriented lakehouse systems with event-time governance, source-vintage contracts, dimensional modeling, publication validation, operational observability, and fail-closed ML release controls. The project also demonstrates why model output, reanalysis, station observations, and regulatory AQI must never be presented as interchangeable evidence.",
      highlights: [
        "Three implemented API adapters with different activation and measurement semantics: OpenAQ v3, Open-Meteo Air Quality, and Open-Meteo Weather.",
        "Airflow-controlled hourly pipeline: source publishing → Bronze AvailableNow → Silver AvailableNow → AQI Gold → snapshot export.",
        "Event Hubs Kafka topics for air-quality, weather, and OpenAQ measurements; local Kafka has a separate Silver batch-notification topic.",
        "Hourly modeled US AQI product for 27 governorates with six pollutant sub-indices and a common-horizon / freshness validation contract.",
        "Monthly PM2.5 Gold ranking: 27 governorates × 12 months = 324 fact rows, with minimum 95% temporal and spatial coverage requirements.",
        "Historical CAMS EAC4 snapshot contract: 6,696 three-hourly, 837 daily, and 27 monthly rows, plus an independent monthly verification gate.",
        "Exact-UTC cross-source joins with no interpolation, forward-fill, or backfill; spatial mismatch and research-only map status remain visible.",
        "Fail-closed model training approvals, immutable manifest hashes, source-vintage checks, and prediction-origin availability validation.",
        "Five-day forecast emulation and archived CAMS ML comparisons remain research-only; the latest stored daily forecast covered 26 of 27 governorates.",
        "Separate PostgreSQL 16 OLTP boundary: 10 operational tables, six foreign keys, service telemetry, notification lifecycle, and audit.",
      ],
      dataProducts: [
        {
          title: "Hourly AQI monitoring & outlook",
          detail: "A validated consumer snapshot for 27 governorates, including overall U.S. AQI, six pollutant sub-indices, and an hourly model outlook. Publication checks enforce 27 unique governorates, unique governorate-hour grains, a complete common forecast horizon, and a 180-minute freshness threshold. The index is based on CAMS Global model output; it is not an official Egyptian regulatory AQI or a set of ground-station readings.",
        },
        {
          title: "12-month governorate PM2.5 ranking",
          detail: "A separate Databricks Gold product built from spatially weighted CAMS Global grid cells. Its publication contract expects 324 monthly fact rows across 27 governorates and 12 complete months, with at least 95% minimum temporal and spatial coverage for each governorate-month. The national comparison is an unweighted mean across governorates.",
        },
        {
          title: "Historical CAMS EAC4 analysis",
          detail: "A distinct atmospheric reanalysis product—not a forecast—with three-hourly, daily, and monthly aggregates. The consumer snapshot validator requires independent monthly verification and exact row counts of 6,696, 837, and 27 respectively. The larger 2024–2025 seasonal map is explicitly classified as research-only, not validated Gold or production.",
        },
        {
          title: "Cross-source and seasonal research",
          detail: "Exploratory comparisons join OpenAQ station measurements to weather and CAMS products on exact UTC timestamps only; no interpolation, forward-fill, or backfill is applied. The reviewed local comparison artifact contained 703 readings from one Cairo sensor, with a weather grid point about 43 km away, so it cannot establish national model accuracy or causality.",
        },
        {
          title: "Five-day forecast emulation",
          detail: "A separately versioned research output for PM2.5, PM10, and derived U.S. AQI. The latest stored run is labelled SUCCESS_RESEARCH_EMULATION_ONLY and covers 26 of 27 governorates; Damietta is excluded. It is not an approved operational forecast or a deployed production ML service.",
        },
      ],
      qualityGates: [
        "Ingestion validates source schema, finite measurements, geographic bounds, ISO timestamps, and explicit UTC normalization while retaining Africa/Cairo reporting context.",
        "Silver processing preserves source and sensor identity, event-time lineage, and distinct measurement grains instead of treating every station reading as an hourly mean.",
        "AQI snapshots require 27 unique governorates, unique governorate-hour keys, complete pollutant/index fields, and an eligible common forecast horizon.",
        "Freshness is checked independently of snapshot existence; stale published AQI is surfaced as stale rather than being described as live.",
        "Monthly Gold publication requires 27 unique governorates, 324 fact rows, 12 months per governorate, and at least 95% temporal and spatial coverage.",
        "Historical EAC4 publication requires exact snapshot row counts and an independent monthly verification result.",
        "Cross-source research uses exact UTC joins and records spatial-support differences; missing intervals are not silently imputed.",
        "ML release gates require task-scoped human approval, immutable dataset and artifact hashes, source-cohort binding, and point-in-time availability checks for operational predictors.",
      ],
      modelStatus:
        "ML boundary: the archived CAMS forecast comparisons and five-day daily emulation are research products, not operational pollution forecasts. The separate Cairo PM2.5 v3 candidate failed its cross-validation and holdout qualification gates. No Model Registry deployment, operational Delta Gold model release, or scheduled production inference is claimed.",
      stack: [
        "Python",
        "Apache Kafka",
        "Azure Event Hubs",
        "Apache Airflow",
        "Azure Databricks",
        "Apache Spark",
        "PySpark",
        "ADLS Gen2",
        "Delta Lake",
        "PostgreSQL",
        "Docker",
        "Streamlit",
        "Pytest",
      ],
      github: "https://github.com/Saadawy-AI/Egypt-Air-Quality-Intelligence-Platform",
      erdImage: "https://github.com/Saadawy-AI/Egypt-Air-Quality-Intelligence-Platform/blob/main/docs/architecture/erd/OLTP_OPERATIONS_ERD.png",
      erdSource: "https://github.com/Saadawy-AI/Egypt-Air-Quality-Intelligence-Platform/blob/main/docs/architecture/erd/OLTP_OPERATIONS_ERD.drawio",
      sourceAudit: "https://github.com/Saadawy-AI/Egypt-Air-Quality-Intelligence-Platform/blob/main/docs/reports/EAQI_SOURCE_CATALOG_CORRECTION_2026-12-25.md",
      demo: "https://egypt-air-quality-intelligence-platform.streamlit.app/",
      demoLabel: "Open Dashboard",
      operationalNote: "This case study distinguishes implementation from runtime claims. The public Streamlit site is a consumer of versioned snapshots and archived research artifacts; it does not start Kafka, Airflow, Spark, PostgreSQL, or Databricks. Local Kafka / Spark are development and diagnostic services, while the cloud path depends on Azure Event Hubs, ADLS Gen2, Databricks Serverless, and Airflow. The hourly anomaly detector is parked, so persisted alert records are historical rather than evidence of live pollutant scoring. OpenAQ remains sparse station-point evidence and is not approved as ground truth. All five-day and archived CAMS ML forecast work remains research-only; no production ML deployment is represented.",
    },
  {
      slug: "distributed-kubernetes-cluster-for-nyc-fhvhv-trip-duration-prediction",
      anchor: "fhvhv",
      shortTitle: "Distributed Kubernetes Big Data Platform",
      filters: ["Data Engineering", "Distributed Systems", "Big Data", "ETL", "Analytics", "Machine Learning"],
      status: "Completed",
      result: "4 physical devices · 3 Spark workers",
      title: "Big Data Project — Distributed Kubernetes Cluster for NYC FHVHV Trip Duration Prediction",
      seoDescription: "Built a four-device Kubernetes data platform with distributed Spark processing, MinIO storage, Airflow orchestration, and trip-duration prediction.",
      category: "Big Data & Distributed Data Engineering",
      image:
        "/images/projects/fhvhv-distributed-cluster.webp",
      problem:
        "A distributed Big Data platform was needed to handle the full lifecycle of NYC FHVHV trip data across multiple physical machines instead of a single local environment.",
      solution:
        "Worked on a 4-device Kubernetes (K3s) cluster connected through a private Tailscale mesh network, integrating Spark, MinIO, Airflow, Kafka, PostgreSQL, JupyterLab, and Streamlit as one platform.",
      impact:
        "Created a working end-to-end data platform that distributed processing across 3 Spark worker nodes and enabled ML-driven trip duration prediction with analytics dashboards.",
      architecture:
        "NYC TLC Data -> MinIO Bronze -> Spark transformation -> MinIO Silver -> ML / analytics -> MinIO Gold -> Streamlit dashboard, orchestrated by Airflow.",
      flow: [
        "NYC TLC Data",
        "MinIO Bronze",
        "Spark Transform",
        "MinIO Silver",
        "ML / Analytics",
        "MinIO Gold",
        "Streamlit",
      ],
      dataset:
        "NYC TLC FHVHV trip dataset processed in distributed stages with MinIO as the data lake and Spark as the compute engine.",
      challenges: [
        "Connecting four separate physical machines into one private Kubernetes cluster.",
        "Distributing Spark workloads across 3 worker nodes with 32 CPU cores and ~20 GiB RAM in total.",
        "Coordinating ingestion, orchestration, storage, and analytics across multiple services.",
      ],
      learned:
        "How to design and operate a real distributed Big Data platform where infrastructure, orchestration, and machine learning all work together as a single system.",
      highlights: [
        "4-device K3s cluster with private Tailscale networking.",
        "3 Spark worker nodes with 32 cores and ~20 GiB RAM.",
        "MinIO Bronze / Silver / Gold layered data lake.",
        "Airflow orchestration, Kafka for pipeline events (not trip-data streaming), and Streamlit analytics.",
      ],
      stack: [
        "Kubernetes",
        "K3s",
        "Spark",
        "MinIO",
        "Airflow",
        "Kafka",
        "PySpark",
        "PostgreSQL",
        "JupyterLab",
        "Streamlit",
      ],
      github: "https://github.com/Saadawy-AI/fhvhv-distributed-data-cluster",
      demo: "https://fhvhv-distributed-data-cluster.streamlit.app/",
    },
  {
      slug: "ikea-shopping-analytics-platform",
      anchor: "ikea",
      shortTitle: "IKEA Shopping Analytics Platform",
      filters: ["Data Engineering", "ETL", "Analytics", "Machine Learning"],
      status: "Deployed",
      result: "18 months synthetic history · 14-day forecast",
      title: "IKEA Shopping Analytics Platform",
      seoDescription: "Built an OLTP-to-warehouse analytics platform with SQL Server, Python ETL, a star-schema warehouse, XGBoost forecasting, and Streamlit.",
      category: "Data Engineering & Analytics",
      image: "/images/projects/ikea-analytics.webp",
      problem:
        "An e-commerce admin workflow needed a cleaner way to move transactional sales data into analytics and forecasting.",
      solution:
        "Built a Java Swing and SQL Server OLTP layer, then designed ETL jobs, a star-schema warehouse, XGBoost forecasting, and a Streamlit analytics dashboard.",
      impact:
        "Delivered a complete OLTP to warehouse to forecasting flow with a deployed dashboard for business-style analysis.",
      architecture:
        "Java Swing App -> SQL Server -> Python ETL -> SQLite star schema -> XGBoost forecasting -> Streamlit dashboard.",
      flow: [
        "Java Swing App",
        "SQL Server OLTP",
        "Python ETL",
        "Star Schema",
        "XGBoost",
        "Streamlit",
      ],
      dataset:
        "Operational SQL Server data extended with reproducible synthetic historical sales because the original demo database was too small for time-series training.",
      challenges: [
        "Keeping the operational Java app separate from the analytics layer.",
        "Designing a star schema from transactional order data.",
        "Using time-based features, lag values, and rolling means for forecasting.",
      ],
      learned:
        "How to connect OLTP systems to analytics and ML workflows without changing the original application code.",
      highlights: [
        "10-table SQL Server operational schema.",
        "SHA-256 password hashing and role-based admin/user access.",
        "18 months of reproducible historical sales simulation.",
        "14-day recursive forecasting workflow.",
      ],
      stack: ["Java", "SQL Server", "Python", "SQLite", "ETL", "XGBoost", "Streamlit"],
      github: "https://github.com/Saadawy-AI/Ikea-Shopping-Data-ML-Platform",
      demo: "https://saadawy-ai-ikea-shopping-dashboardapp-kpdswe.streamlit.app/",
    },
  {
      slug: "smart-city-real-time-pipeline",
      anchor: "smart-city",
      shortTitle: "Smart City Real-Time Pipeline",
      filters: ["Data Engineering", "Distributed Systems", "Streaming", "Big Data", "ETL"],
      status: "Implemented",
      result: "5 Kafka topics · 2 Spark workers",
      title: "Smart City Real-Time Pipeline",
      seoDescription: "Implemented a real-time smart-city pipeline using five Kafka topics, Spark Structured Streaming, Docker, checkpointing, and Parquet storage.",
      category: "Streaming Data Engineering",
      image: "/images/projects/smart-city-streaming-architecture.svg",
      problem:
        "Smart city sensor events need continuous ingestion, transformation, and storage without waiting for batch windows.",
      solution:
        "Simulated IoT producers, streamed 5 Kafka topics into Spark Structured Streaming, orchestrated services with Docker, and wrote curated Parquet outputs.",
      impact:
        "Created a distributed real-time architecture with checkpointing and scalable storage patterns.",
      architecture:
        "Python IoT simulation -> Kafka topics -> Spark Structured Streaming -> checkpointed Parquet storage.",
      flow: [
        "IoT Simulation",
        "Kafka Topics",
        "Spark Streaming",
        "Watermarking",
        "Checkpoints",
        "Parquet",
      ],
      dataset:
        "Simulated smart city events covering vehicle movement, GPS, traffic cameras, weather readings, and emergency alerts.",
      challenges: [
        "Processing five independent Kafka topics at the same time.",
        "Defining schemas for JSON streams before writing reliable outputs.",
        "Managing Docker services for Kafka, Zookeeper, Spark master, and workers.",
      ],
      learned:
        "How streaming platforms separate ingestion, processing, and storage in real-time data systems.",
      highlights: [
        "5 Kafka topics for city sensor data.",
        "Spark master with 2 active workers.",
        "2-minute watermarking and checkpointed writes.",
        "Use cases for traffic, weather, GPS, and emergency monitoring.",
      ],
      stack: ["Kafka", "Spark", "Docker", "Python", "Parquet", "Streaming"],
      github: "https://github.com/Saadawy-AI/SmartCity",
    },
  {
      slug: "road-collisions-prediction",
      anchor: "road-collisions",
      shortTitle: "Road Collisions Prediction",
      filters: ["Analytics", "Machine Learning"],
      status: "Evaluated",
      result: "46,707 records · leakage-free evaluation",
      title: "Road Collisions Prediction",
      seoDescription: "Evaluated CatBoost for UK road-collision severity with leakage controls, held-out metrics, and a majority-class baseline; not safety-critical.",
      category: "Machine Learning",
      image: "/images/projects/road-collisions-feature-distribution.webp",
      imageFit: "contain",
      imageAlt: "Distribution of important features in the UK road-collisions dataset, including collision severity and vehicle, casualty, speed, weekday, and weather distributions.",
      imageCaption: "Exploratory feature distributions and collision-severity class balance from the road-collisions dataset.",
      problem:
        "Road collision severity is hard to estimate from messy, imbalanced real-world accident data.",
      solution:
        "Rebuilt the CatBoost workflow for UK STATS19 severity labels, excluding the outcome-derived enhanced severity field and post-event information; used independent train, validation, and test partitions.",
      impact:
        "On a leakage-free held-out test split, CatBoost reached 51.78% accuracy and 0.369 Macro F1; the always-Slight baseline reached 75.17% accuracy and 0.286 Macro F1. The model is not suitable for safety-critical use.",
      architecture:
        "CSV dataset -> cleaning and EDA -> feature engineering -> CatBoost model -> evaluation -> Streamlit app.",
      flow: [
        "CSV Dataset",
        "Cleaning",
        "EDA",
        "Features",
        "CatBoost",
        "Streamlit",
      ],
      dataset:
        "Road collision dataset with dates, locations, road conditions, weather, vehicle details, and a 3-class severity target.",
      challenges: [
        "Handling a highly imbalanced target where slight collisions dominate.",
        "Engineering useful temporal and categorical features.",
        "Choosing metrics beyond accuracy, including weighted F1 and class-level performance.",
      ],
      learned:
        "Why CatBoost is useful for categorical-heavy data and how evaluation changes when classes are imbalanced.",
      highlights: [
        "CatBoost multi-class classifier (Fatal / Serious / Slight).",
        "Leakage controls exclude target-derived and post-event features.",
        "Held-out metrics and majority-class baseline are documented in the repository; no production claim.",
      ],
      stack: ["Python", "CatBoost", "Scikit-learn", "Pandas", "EDA", "Streamlit"],
      github: "https://github.com/Saadawy-AI/Road-Collisions-ML",
      demo: "https://road-collision-severity-app.streamlit.app/",
      demoLabel: "Live Demo",
    },

];

export const projectFilters = [
  "All",
  "Data Engineering",
  "Distributed Systems",
  "Streaming",
  "Big Data",
  "ETL",
  "Cloud",
  "Analytics",
  "Machine Learning",
];

export function filterProjectsByCategory(projectList, activeFilter) {
  if (activeFilter === "All") return projectList;
  return projectList.filter((project) => project.filters?.includes(activeFilter));
}

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}

export default projects;
